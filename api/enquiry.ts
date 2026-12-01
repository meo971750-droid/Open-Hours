import type { IncomingMessage, ServerResponse } from 'node:http';

const MAX_BODY_BYTES = 20 * 1024; // 20 KB
const RATE_LIMIT_WINDOW_MS = 10 * 60 * 1000; // 10 minutes
const RATE_LIMIT_PER_IP = 5;
const HEALTH_RATE_LIMIT_PER_IP = 30;
const GLOBAL_WINDOW_MS = 60 * 60 * 1000; // 1 hour
const GLOBAL_LIMIT = 60;
const MIN_SUBMIT_MS = 1000;
const TELEGRAM_TIMEOUT_MS = 8000;
const MAX_MESSAGE_CHARS = 4000;

const DEFAULT_ALLOWED_DOMAINS = ['openhoursstudio.digital'];

const ipHits = new Map<string, number[]>();
const healthIpHits = new Map<string, number[]>();
let globalHits: number[] = [];

type ApiReq = IncomingMessage & { body?: unknown };

interface CleanPayload {
  formId: string;
  formLabel: string;
  name: string;
  email: string;
  phone: string;
  trade: string;
  packageName: string;
  message: string;
  builderSummaryText: string;
  pagePath: string;
  referrer: string;
  consent: boolean;
  honeypot: string;
  startedAtMs: number | null;
}

function sendJson(res: ServerResponse, statusCode: number, body: Record<string, unknown>) {
  if (res.writableEnded) return;
  res.statusCode = statusCode;
  res.setHeader('Content-Type', 'application/json; charset=utf-8');
  res.setHeader('Cache-Control', 'no-store');
  res.end(JSON.stringify(body));
}

function cleanEnvValue(val: string | undefined): string {
  let s = (val || '').trim();
  if (
    s.length >= 2 &&
    ((s.startsWith('"') && s.endsWith('"')) || (s.startsWith("'") && s.endsWith("'")))
  ) {
    s = s.slice(1, -1).trim();
  }
  return s;
}

function getHeader(req: IncomingMessage, name: string): string {
  const val = req.headers[name.toLowerCase()];
  if (Array.isArray(val)) return (val[0] || '').trim();
  return (val || '').trim();
}

function normalizeHost(input: string): string {
  const cleaned = cleanEnvValue(input);
  if (!cleaned) return '';
  const withProto = /^https?:\/\//i.test(cleaned) ? cleaned : `https://${cleaned}`;
  try {
    const parsed = new URL(withProto);
    return parsed.hostname.toLowerCase().replace(/^www\./, '');
  } catch {
    return '';
  }
}

function parseAllowedHosts(): Set<string> {
  const hosts = new Set<string>(DEFAULT_ALLOWED_DOMAINS.map((d) => normalizeHost(d)).filter(Boolean));

  for (const vercelHostVar of [
    process.env.VERCEL_URL,
    process.env.VERCEL_BRANCH_URL,
    process.env.VERCEL_PROJECT_PRODUCTION_URL,
  ]) {
    const normalized = normalizeHost(vercelHostVar || '');
    if (normalized) hosts.add(normalized);
  }

  const raw = cleanEnvValue(process.env.ALLOWED_ORIGINS);
  if (raw) {
    for (const entry of raw.split(',')) {
      const normalized = normalizeHost(entry);
      if (normalized) hosts.add(normalized);
    }
  }

  return hosts;
}

function isOriginAllowed(req: IncomingMessage): boolean {
  const originHeader = getHeader(req, 'origin');
  const refererHeader = getHeader(req, 'referer');
  const candidate = originHeader || refererHeader;
  if (!candidate) return false;

  let parsed: URL;
  try {
    parsed = new URL(candidate);
  } catch {
    return false;
  }

  if (parsed.protocol !== 'https:' && parsed.protocol !== 'http:') {
    return false;
  }

  const candidateHost = parsed.hostname.toLowerCase().replace(/^www\./, '');
  if (!candidateHost) return false;

  const allowedHosts = parseAllowedHosts();
  if (allowedHosts.has(candidateHost)) {
    return true;
  }

  // Allow same-origin requests matching the Vercel deployment's own request host
  const requestHostHeader = getHeader(req, 'x-forwarded-host') || getHeader(req, 'host');
  const requestHost = normalizeHost(requestHostHeader.split(',')[0] || '');
  if (requestHost && requestHost === candidateHost) {
    return true;
  }

  if (
    cleanEnvValue(process.env.VERCEL_ENV) !== 'production' &&
    parsed.protocol === 'https:' &&
    (candidateHost === 'vercel.app' || candidateHost.endsWith('.vercel.app'))
  ) {
    return true;
  }

  return false;
}

function getClientIp(req: IncomingMessage): string {
  const xff = getHeader(req, 'x-forwarded-for');
  if (xff) {
    const first = xff.split(',')[0].trim();
    if (first) return first;
  }
  return req.socket?.remoteAddress || 'unknown';
}

function checkRateLimit(ip: string): boolean {
  const now = Date.now();

  globalHits = globalHits.filter((ts) => now - ts < GLOBAL_WINDOW_MS);
  if (globalHits.length >= GLOBAL_LIMIT) {
    return false;
  }

  for (const [key, timestamps] of ipHits.entries()) {
    const recent = timestamps.filter((ts) => now - ts < RATE_LIMIT_WINDOW_MS);
    if (recent.length === 0) {
      ipHits.delete(key);
    } else {
      ipHits.set(key, recent);
    }
  }

  const ipTimestamps = ipHits.get(ip) || [];
  if (ipTimestamps.length >= RATE_LIMIT_PER_IP) {
    return false;
  }

  ipTimestamps.push(now);
  ipHits.set(ip, ipTimestamps);
  globalHits.push(now);
  return true;
}

function checkHealthRateLimit(ip: string): boolean {
  const now = Date.now();
  for (const [key, timestamps] of healthIpHits.entries()) {
    const recent = timestamps.filter((ts) => now - ts < RATE_LIMIT_WINDOW_MS);
    if (recent.length === 0) {
      healthIpHits.delete(key);
    } else {
      healthIpHits.set(key, recent);
    }
  }

  const ipTimestamps = healthIpHits.get(ip) || [];
  if (ipTimestamps.length >= HEALTH_RATE_LIMIT_PER_IP) {
    return false;
  }

  ipTimestamps.push(now);
  healthIpHits.set(ip, ipTimestamps);
  return true;
}

function parseThreadId(raw: string): number | undefined {
  if (!raw || !/^\d+$/.test(raw)) return undefined;
  const num = Number(raw);
  return Number.isSafeInteger(num) && num > 0 ? num : undefined;
}

async function readRawBody(req: ApiReq): Promise<string | null> {
  const contentLengthHeader = getHeader(req, 'content-length');
  if (contentLengthHeader) {
    const len = Number(contentLengthHeader);
    if (Number.isFinite(len) && len > MAX_BODY_BYTES) {
      return null;
    }
  }

  if (Buffer.isBuffer(req.body)) {
    if (req.body.length > MAX_BODY_BYTES) return null;
    return req.body.toString('utf8');
  }

  if (typeof req.body === 'string') {
    if (Buffer.byteLength(req.body, 'utf8') > MAX_BODY_BYTES) return null;
    return req.body;
  }

  if (req.body && typeof req.body === 'object') {
    const serialized = JSON.stringify(req.body);
    if (Buffer.byteLength(serialized, 'utf8') > MAX_BODY_BYTES) return null;
    return serialized;
  }

  return await new Promise<string | null>((resolve, reject) => {
    const chunks: Buffer[] = [];
    let totalBytes = 0;
    let oversized = false;

    req.on('data', (chunk: Buffer | string) => {
      if (oversized) return;
      const buf = Buffer.isBuffer(chunk) ? chunk : Buffer.from(chunk, 'utf8');
      totalBytes += buf.length;
      if (totalBytes > MAX_BODY_BYTES) {
        oversized = true;
        req.destroy();
        resolve(null);
        return;
      }
      chunks.push(buf);
    });

    req.on('end', () => {
      if (!oversized) {
        resolve(Buffer.concat(chunks).toString('utf8'));
      }
    });

    req.on('error', (err) => {
      if (!oversized) reject(err);
    });
  });
}

function parseBody(req: ApiReq, raw: string): Record<string, unknown> | null {
  const contentType = getHeader(req, 'content-type').toLowerCase();

  if (req.body && typeof req.body === 'object' && !Buffer.isBuffer(req.body) && !Array.isArray(req.body)) {
    return req.body as Record<string, unknown>;
  }

  const trimmed = raw.trim();
  if (!trimmed) return null;

  if (contentType.includes('application/x-www-form-urlencoded')) {
    const params = new URLSearchParams(raw);
    const out: Record<string, unknown> = {};
    for (const [k, v] of params.entries()) {
      out[k] = v;
    }
    if (typeof out.fields === 'string') {
      try {
        out.fields = JSON.parse(out.fields);
      } catch {
        // Ignore malformed nested fields
      }
    }
    return Object.keys(out).length > 0 ? out : null;
  }

  if (!contentType || contentType.includes('application/json') || contentType.includes('text/plain')) {
    try {
      const parsed = JSON.parse(trimmed);
      if (parsed && typeof parsed === 'object' && !Array.isArray(parsed)) {
        return parsed as Record<string, unknown>;
      }
    } catch {
      if (trimmed.includes('=')) {
        const params = new URLSearchParams(trimmed);
        const out: Record<string, unknown> = {};
        for (const [k, v] of params.entries()) {
          out[k] = v;
        }
        return Object.keys(out).length > 0 ? out : null;
      }
      return null;
    }
  }

  return null;
}

function cleanSingleLine(val: unknown, maxLen: number): string {
  if (typeof val !== 'string') return '';
  return val
    .replace(/[\r\n\t]+/g, ' ')
    .replace(/[\u0000-\u001F\u007F]/g, '')
    .trim()
    .slice(0, maxLen)
    .trim();
}

function cleanMultiline(val: unknown, maxLen: number): string {
  if (typeof val !== 'string') return '';
  return val
    .replace(/\r\n?/g, '\n')
    .replace(/[\u0000-\u0009\u000B-\u001F\u007F]/g, '')
    .trim()
    .slice(0, maxLen)
    .trim();
}

function formatBuilderSummary(raw: unknown): string {
  if (typeof raw === 'string') {
    return cleanMultiline(raw, 3000);
  }
  if (!raw || typeof raw !== 'object' || Array.isArray(raw)) {
    return '';
  }

  const summary = raw as Record<string, unknown>;
  const lines: string[] = [];

  const startingPackage = cleanSingleLine(summary.startingPackage, 80);
  if (startingPackage) {
    lines.push(`Starting package: ${startingPackage}`);
  }

  if (typeof summary.pages === 'number' && Number.isFinite(summary.pages)) {
    lines.push(`Pages: ${Math.max(1, Math.round(summary.pages))}`);
  }

  if (Array.isArray(summary.selectedFeatures) && summary.selectedFeatures.length > 0) {
    const featLines: string[] = [];
    for (const entry of summary.selectedFeatures.slice(0, 40)) {
      if (!entry || typeof entry !== 'object') continue;
      const item = entry as Record<string, unknown>;
      const featName = cleanSingleLine(item.name, 80);
      if (!featName) continue;
      const billing = item.billing === 'monthly' ? '/month' : 'one-time';
      const priceNum = typeof item.price === 'number' && Number.isFinite(item.price) ? item.price : 0;
      const priceStr = priceNum > 0 ? `€${Math.round(priceNum)} ${billing}` : `Included (${billing})`;
      featLines.push(`- ${featName}: ${priceStr}`);
    }
    if (featLines.length > 0) {
      lines.push('Selected features:');
      lines.push(...featLines);
    }
  }

  if (typeof summary.oneTimeTotal === 'number' && Number.isFinite(summary.oneTimeTotal)) {
    lines.push(`One-time total: €${Math.round(summary.oneTimeTotal)}`);
  }
  if (typeof summary.monthlyTotal === 'number' && Number.isFinite(summary.monthlyTotal)) {
    lines.push(`Monthly total: €${Math.round(summary.monthlyTotal)}`);
  }

  return cleanMultiline(lines.join('\n'), 3000);
}

function parseConsent(rawConsent: unknown): boolean {
  if (rawConsent === true || rawConsent === 1) return true;
  if (typeof rawConsent === 'string') {
    const norm = rawConsent.trim().toLowerCase();
    return norm === 'true' || norm === 'on' || norm === '1';
  }
  return false;
}

function parseStartedAtMs(raw: unknown): number | null {
  let num: number | null = null;
  if (typeof raw === 'number' && Number.isFinite(raw)) {
    num = raw;
  } else if (typeof raw === 'string' && raw.trim()) {
    const parsedNum = Number(raw.trim());
    if (Number.isFinite(parsedNum)) {
      num = parsedNum;
    } else {
      const parsedDate = Date.parse(raw);
      if (Number.isFinite(parsedDate)) num = parsedDate;
    }
  }
  if (num === null || !Number.isFinite(num) || num <= 0) return null;
  // Treat values < 1e12 as Unix epoch seconds and convert to milliseconds
  return num < 1e12 ? num * 1000 : num;
}

function normalizePayload(body: Record<string, unknown>): CleanPayload | null {
  const fieldsObj =
    body.fields && typeof body.fields === 'object' && !Array.isArray(body.fields)
      ? (body.fields as Record<string, unknown>)
      : body;

  const formId = cleanSingleLine(body.formId, 60);
  const formLabel = cleanSingleLine(body.formLabel, 80) || 'Website enquiry';
  const name = cleanSingleLine(fieldsObj.name ?? fieldsObj.fullName, 100);
  const email = cleanSingleLine(fieldsObj.email, 200);
  const phone = cleanSingleLine(fieldsObj.phone, 40);
  const trade = cleanSingleLine(fieldsObj.trade, 80);
  const packageName = cleanSingleLine(fieldsObj.package ?? fieldsObj.packageOption, 80);
  const message = cleanMultiline(fieldsObj.message, 4000);
  const builderSummaryText = formatBuilderSummary(fieldsObj.builderSummary ?? body.builderSummary);
  const pagePath = cleanSingleLine(body.pagePath, 200) || '/';
  const referrer = cleanSingleLine(body.referrer, 300);

  const consent = parseConsent(body.consent);
  const honeypot = cleanSingleLine(body.honeypot, 200);
  const startedAtMs = parseStartedAtMs(body.startedAt);

  return {
    formId,
    formLabel,
    name,
    email,
    phone,
    trade,
    packageName,
    message,
    builderSummaryText,
    pagePath,
    referrer,
    consent,
    honeypot,
    startedAtMs,
  };
}

function isValidEmail(email: string): boolean {
  if (!email || email.length > 200) return false;
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email);
}

function escapeTelegramHtml(text: string): string {
  return text.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}

function extractReferrerHost(referrer: string): string {
  if (!referrer) return 'direct';
  try {
    const parsed = new URL(referrer);
    return parsed.hostname || 'direct';
  } catch {
    return 'direct';
  }
}

function formatInTimezone(date: Date, timeZone: string): string {
  try {
    return new Intl.DateTimeFormat('en-GB', {
      timeZone,
      year: 'numeric',
      month: 'short',
      day: '2-digit',
      hour: '2-digit',
      minute: '2-digit',
      hour12: false,
    }).format(date);
  } catch {
    return date.toISOString();
  }
}

function buildTelegramText(payload: CleanPayload): string {
  const now = new Date();
  const dublinTime = formatInTimezone(now, 'Europe/Dublin');
  const dhakaTime = formatInTimezone(now, 'Asia/Dhaka');
  const sourceHost = extractReferrerHost(payload.referrer);

  const buildWithMessage = (msgValue: string): string => {
    const lines: string[] = [`New enquiry: ${escapeTelegramHtml(payload.formLabel)}`];

    if (payload.name) lines.push(`Name: ${escapeTelegramHtml(payload.name)}`);
    if (payload.email) lines.push(`Email: ${escapeTelegramHtml(payload.email)}`);
    if (payload.phone) lines.push(`Phone: ${escapeTelegramHtml(payload.phone)}`);
    if (payload.trade) lines.push(`Trade: ${escapeTelegramHtml(payload.trade)}`);
    if (payload.packageName) lines.push(`Package: ${escapeTelegramHtml(payload.packageName)}`);
    if (msgValue) lines.push(`Message: ${escapeTelegramHtml(msgValue)}`);
    if (payload.builderSummaryText) {
      lines.push('', escapeTelegramHtml(payload.builderSummaryText));
    }

    lines.push(
      '',
      `Page: ${escapeTelegramHtml(payload.pagePath)}`,
      `Source: ${escapeTelegramHtml(sourceHost)}`,
      `Dublin: ${escapeTelegramHtml(dublinTime)}`,
      `Dhaka: ${escapeTelegramHtml(dhakaTime)}`
    );

    return lines.join('\n');
  };

  const text = buildWithMessage(payload.message);
  if (text.length <= MAX_MESSAGE_CHARS) {
    return text;
  }

  let low = 0;
  let high = payload.message.length;
  let best = buildWithMessage('');

  while (low <= high) {
    const mid = Math.floor((low + high) / 2);
    const candidateMsg =
      mid < payload.message.length ? `${payload.message.slice(0, mid).trimEnd()}...` : payload.message;
    const candidateText = buildWithMessage(candidateMsg);
    if (candidateText.length <= MAX_MESSAGE_CHARS) {
      best = candidateText;
      low = mid + 1;
    } else {
      high = mid - 1;
    }
  }

  return best.slice(0, MAX_MESSAGE_CHARS).replace(/&(?:amp|lt|gt)?$/, '');
}

async function sleep(ms: number): Promise<void> {
  await new Promise((resolve) => setTimeout(resolve, ms));
}

function sanitizeDetail(raw: string, secret: string): string {
  let clean = raw.replace(/[\r\n\t]+/g, ' ').replace(/[\u0000-\u001F\u007F]/g, '').trim();
  if (secret) {
    clean = clean.split(secret).join('[redacted]');
  }
  return clean.slice(0, 100);
}

async function sendTelegramMessage(
  botToken: string,
  chatId: string,
  threadId: number | undefined,
  text: string
): Promise<{ ok: boolean; status: number; detail: string }> {
  const url = `https://api.telegram.org/bot${botToken}/sendMessage`;
  const bodyPayload: Record<string, unknown> = {
    chat_id: chatId,
    text,
    parse_mode: 'HTML',
    disable_web_page_preview: true,
  };
  if (threadId !== undefined) {
    bodyPayload.message_thread_id = threadId;
  }

  const attemptSend = async (): Promise<{
    ok: boolean;
    status: number;
    detail: string;
    retryAfterMs?: number;
  }> => {
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), TELEGRAM_TIMEOUT_MS);

    try {
      const response = await fetch(url, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(bodyPayload),
        signal: controller.signal,
      });

      let parsed: { ok?: boolean; description?: string; parameters?: { retry_after?: number } } | null = null;
      try {
        parsed = (await response.json()) as {
          ok?: boolean;
          description?: string;
          parameters?: { retry_after?: number };
        };
      } catch {
        parsed = null;
      }

      if (response.ok && parsed?.ok !== false) {
        return { ok: true, status: response.status, detail: '' };
      }

      let retryAfterMs: number | undefined;
      if (response.status === 429) {
        const sec = parsed?.parameters?.retry_after;
        retryAfterMs =
          typeof sec === 'number' && Number.isFinite(sec) && sec > 0
            ? Math.min(sec * 1000, 3000)
            : 1000;
      }

      const rawDesc =
        typeof parsed?.description === 'string' && parsed.description.trim()
          ? parsed.description
          : `Telegram HTTP ${response.status}`;

      return {
        ok: false,
        status: response.status,
        detail: sanitizeDetail(rawDesc, botToken),
        retryAfterMs,
      };
    } catch {
      return { ok: false, status: 0, detail: 'Telegram request timed out or failed' };
    } finally {
      clearTimeout(timeoutId);
    }
  };

  const first = await attemptSend();
  if (first.ok) return { ok: true, status: first.status, detail: '' };

  if (first.status === 429) {
    await sleep(first.retryAfterMs ?? 1000);
    const retry = await attemptSend();
    return { ok: retry.ok, status: retry.status, detail: retry.detail };
  }

  if (first.status === 0 || first.status >= 500) {
    const retry = await attemptSend();
    return { ok: retry.ok, status: retry.status, detail: retry.detail };
  }

  return { ok: false, status: first.status, detail: first.detail };
}

export default async function handler(req: ApiReq, res: ServerResponse) {
  try {
    if (req.method === 'GET') {
      const parsedUrl = new URL(req.url || '/', 'http://localhost');
      if (parsedUrl.searchParams.get('check') === '1') {
        const clientIp = getClientIp(req);
        if (!checkHealthRateLimit(clientIp)) {
          return sendJson(res, 429, { ok: false, error: 'rate_limited' });
        }

        const botToken = cleanEnvValue(process.env.TELEGRAM_BOT_TOKEN);
        const chatId = cleanEnvValue(process.env.TELEGRAM_CHAT_ID);
        const threadId = parseThreadId(cleanEnvValue(process.env.TELEGRAM_THREAD_ID));

        return sendJson(res, 200, {
          ok: true,
          env: {
            token: Boolean(botToken),
            chatId: Boolean(chatId),
            threadId: threadId !== undefined,
          },
          runtime: 'node',
          version: '1',
        });
      }

      return sendJson(res, 405, { ok: false, error: 'method_not_allowed' });
    }

    if (req.method !== 'POST') {
      return sendJson(res, 405, { ok: false, error: 'method_not_allowed' });
    }

    if (!isOriginAllowed(req)) {
      return sendJson(res, 403, { ok: false, error: 'origin_not_allowed' });
    }

    const contentType = getHeader(req, 'content-type').toLowerCase();
    if (
      contentType &&
      !contentType.includes('application/json') &&
      !contentType.includes('application/x-www-form-urlencoded') &&
      !contentType.includes('text/plain')
    ) {
      return sendJson(res, 400, { ok: false, error: 'validation', field: 'content_type' });
    }

    let rawBody: string | null = null;
    try {
      rawBody = await readRawBody(req);
    } catch {
      return sendJson(res, 400, { ok: false, error: 'validation', field: 'body' });
    }

    if (rawBody === null) {
      return sendJson(res, 400, { ok: false, error: 'validation', field: 'body' });
    }

    const parsedBody = parseBody(req, rawBody);
    if (!parsedBody) {
      return sendJson(res, 400, { ok: false, error: 'validation', field: 'body' });
    }

    const payload = normalizePayload(parsedBody);
    if (!payload) {
      return sendJson(res, 400, { ok: false, error: 'validation', field: 'body' });
    }

    // Silent spam drop for honeypot or faster-than-1s submission
    if (payload.honeypot.length > 0) {
      return sendJson(res, 200, { ok: true });
    }
    if (payload.startedAtMs !== null) {
      const elapsedMs = Date.now() - payload.startedAtMs;
      if (elapsedMs >= 0 && elapsedMs < MIN_SUBMIT_MS) {
        return sendJson(res, 200, { ok: true });
      }
    }

    // Rate limit per IP and globally
    const clientIp = getClientIp(req);
    if (!checkRateLimit(clientIp)) {
      return sendJson(res, 429, { ok: false, error: 'rate_limited' });
    }

    // Required field validation (message, phone, trade, and package are optional)
    if (!payload.consent) {
      return sendJson(res, 400, { ok: false, error: 'validation', field: 'consent' });
    }
    if (payload.email && !isValidEmail(payload.email)) {
      return sendJson(res, 400, { ok: false, error: 'validation', field: 'email' });
    }
    if (!payload.name && !payload.email) {
      return sendJson(res, 400, { ok: false, error: 'validation', field: 'name' });
    }

    const botToken = cleanEnvValue(process.env.TELEGRAM_BOT_TOKEN);
    const chatId = cleanEnvValue(process.env.TELEGRAM_CHAT_ID);
    const missing: string[] = [];
    if (!botToken) missing.push('TELEGRAM_BOT_TOKEN');
    if (!chatId) missing.push('TELEGRAM_CHAT_ID');

    if (missing.length > 0) {
      return sendJson(res, 503, { ok: false, error: 'missing_env', missing });
    }

    const threadId = parseThreadId(cleanEnvValue(process.env.TELEGRAM_THREAD_ID));

    const text = buildTelegramText(payload);
    const delivery = await sendTelegramMessage(botToken, chatId, threadId, text);

    if (!delivery.ok) {
      console.error('[enquiry] delivery_failed', delivery.status, delivery.detail);
      return sendJson(res, 502, {
        ok: false,
        error: 'delivery_failed',
        detail: delivery.detail,
      });
    }

    return sendJson(res, 200, { ok: true });
  } catch {
    return sendJson(res, 500, {
      ok: false,
      error: 'delivery_failed',
      detail: 'Unexpected server error',
    });
  }
}
