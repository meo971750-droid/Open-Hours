import type { AppConfig, FaqItemConfig } from '../config';

export const PRICING_FAQ_IDS = [
  'cost',
  'monthly',
  'cancel',
  'time',
  'payments',
  'vat',
  'custom',
] as const;

export interface ResolvedFaqItem {
  id: string;
  q: string;
  a: string;
}

const euroFormatter = new Intl.NumberFormat('en-IE', {
  style: 'currency',
  currency: 'EUR',
  maximumFractionDigits: 0,
});

function joinWithAnd(items: string[]): string {
  if (items.length === 0) return '';
  if (items.length === 1) return items[0];
  if (items.length === 2) return `${items[0]} and ${items[1]}`;
  return `${items.slice(0, -1).join(', ')} and ${items[items.length - 1]}`;
}

export function buildFaqTokens(cfg: AppConfig): Record<string, string> {
  const tiers = cfg.pricing?.tiers || [];

  const tiersList = joinWithAnd(
    tiers
      .filter(
        (t) =>
          Boolean(t.name?.trim()) &&
          typeof t.price === 'number' &&
          Number.isFinite(t.price) &&
          typeof t.monthlyPrice === 'number' &&
          Number.isFinite(t.monthlyPrice)
      )
      .map(
        (t) =>
          `${t.name.trim()} from ${euroFormatter.format(t.price)} plus ${euroFormatter.format(t.monthlyPrice)} a month`
      )
  );

  const deliveryDaysList = tiers
    .map((t) => t.deliveryDays)
    .filter((d): d is number => typeof d === 'number' && Number.isFinite(d) && d > 0);

  const deliveryMin = deliveryDaysList.length > 0 ? String(Math.min(...deliveryDaysList)) : '';
  const deliveryMax = deliveryDaysList.length > 0 ? String(Math.max(...deliveryDaysList)) : '';

  const activeMonthlyLabels: string[] = [];
  const seenLabels = new Set<string>();
  for (const tier of tiers) {
    for (const item of tier.monthlyItems || []) {
      const isEnabled = !item.flag || Boolean(cfg.features?.[item.flag]);
      const label = (item.label || '').trim();
      if (!isEnabled || !label) continue;
      const key = label.toLowerCase();
      if (seenLabels.has(key)) continue;
      seenLabels.add(key);
      activeMonthlyLabels.push(label);
      if (activeMonthlyLabels.length === 4) break;
    }
    if (activeMonthlyLabels.length === 4) break;
  }
  const monthlyItems = activeMonthlyLabels.join(', ');

  const channels: string[] = [];
  if (cfg.phone?.trim()) channels.push('phone');
  if (cfg.bookingUrl?.trim()) channels.push('video call');
  if ((cfg.whatsapp || cfg.socials?.whatsapp || '').trim()) channels.push('WhatsApp');
  if (cfg.email?.trim()) channels.push('email');
  const contactChannels = joinWithAnd(channels);

  const rawWorkingModel = (cfg.workingModelLine || '').trim();
  const workingModelLine = rawWorkingModel
    ? /[.!?]$/.test(rawWorkingModel)
      ? rawWorkingModel
      : `${rawWorkingModel}.`
    : 'Open Hours is a remote studio working Irish and Maltese business hours.';

  return {
    'faqVars.cancelTerms': (cfg.faqVars?.cancelTerms || '').trim(),
    'faqVars.enquiryDelivery': (cfg.faqVars?.enquiryDelivery || '').trim(),
    'faqVars.changesAfterLaunch': (cfg.faqVars?.changesAfterLaunch || '').trim(),
    'faqVars.paymentTerms': (cfg.faqVars?.paymentTerms || '').trim(),
    'pricing.vatNote': (cfg.pricing?.vatNote || '').trim(),
    deliveryMin,
    deliveryMax,
    tiersList,
    monthlyItems,
    contactChannels,
    workingModelLine,
  };
}

export function resolveFaqItem(
  item: FaqItemConfig,
  cfg: AppConfig,
  tokens: Record<string, string>
): ResolvedFaqItem | null {
  if (typeof item.showIf === 'boolean' && !item.showIf) return null;
  if (typeof item.showIf === 'function' && !item.showIf(cfg)) return null;

  const q = (item.q || '').trim();
  if (!q || !item.a) return null;

  let missingToken = false;
  let answer = item.a.replace(/\{\{\s*([a-zA-Z0-9_.]+)\s*\}\}/g, (_, key: string) => {
    const val = tokens[key];
    if (!val || !val.trim()) {
      missingToken = true;
      return '';
    }
    return val.trim();
  });

  if (missingToken) return null;

  if (item.id === 'enquiries' && cfg.features?.missedCallTextBack) {
    answer = `${answer.trim()} If you miss a call, the caller can get an automatic text so they know you will get back to them.`;
  }

  const trimmedAnswer = answer.trim();
  if (!trimmedAnswer) return null;

  return {
    id: item.id,
    q,
    a: trimmedAnswer,
  };
}

export function resolveFaqs(cfg: AppConfig, maxItems = 12): ResolvedFaqItem[] {
  const tokens = buildFaqTokens(cfg);
  const resolved: ResolvedFaqItem[] = [];

  for (const item of cfg.faqs || []) {
    const filled = resolveFaqItem(item, cfg, tokens);
    if (filled) {
      resolved.push(filled);
    }
    if (resolved.length >= maxItems) break;
  }

  return resolved;
}

export function resolvePricingFaqs(cfg: AppConfig): ResolvedFaqItem[] {
  const tokens = buildFaqTokens(cfg);
  const byId = new Map((cfg.faqs || []).map((item) => [item.id, item]));
  const resolved: ResolvedFaqItem[] = [];

  for (const id of PRICING_FAQ_IDS) {
    const item = byId.get(id);
    if (!item) continue;
    const filled = resolveFaqItem(item, cfg, tokens);
    if (filled) {
      resolved.push(filled);
    }
  }

  return resolved;
}
