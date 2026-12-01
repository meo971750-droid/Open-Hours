import { config } from '../config';

export interface BuilderSummaryPayload {
  startingPackage: string;
  pages: number;
  selectedFeatures: Array<{
    id: string;
    name: string;
    price: number;
    billing: 'one-time' | 'monthly';
  }>;
  oneTimeTotal: number;
  monthlyTotal: number;
}

export interface SubmitEnquiryFields {
  name?: string;
  email?: string;
  phone?: string;
  trade?: string;
  package?: string;
  message?: string;
  builderSummary?: BuilderSummaryPayload | string;
}

export interface SubmitEnquiryParams {
  formId: string;
  formLabel: string;
  fields: SubmitEnquiryFields;
  consent: boolean;
  startedAt: number;
  honeypot?: string;
}

export interface SubmitEnquiryResult {
  ok: boolean;
  error?: string;
}

const REQUEST_TIMEOUT_MS = 12000;
const inFlightForms = new Set<string>();

export async function submitEnquiry({
  formId,
  formLabel,
  fields,
  consent,
  startedAt,
  honeypot = '',
}: SubmitEnquiryParams): Promise<SubmitEnquiryResult> {
  if (inFlightForms.has(formId)) {
    return { ok: false, error: 'in_progress' };
  }

  inFlightForms.add(formId);

  const controller = new AbortController();
  const timeoutId = window.setTimeout(() => controller.abort(), REQUEST_TIMEOUT_MS);

  try {
    const endpoint = (config.formEndpoint || '').trim() || '/api/enquiry';
    const pagePath = typeof window !== 'undefined' ? window.location.pathname || '/' : '/';
    const referrer = typeof document !== 'undefined' ? document.referrer || '' : '';

    const response = await fetch(endpoint, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        formId,
        formLabel,
        fields,
        consent,
        startedAt,
        honeypot,
        pagePath,
        referrer,
      }),
      signal: controller.signal,
    });

    let data: { ok?: boolean; error?: string; field?: string; detail?: string } | null = null;
    try {
      data = (await response.json()) as {
        ok?: boolean;
        error?: string;
        field?: string;
        detail?: string;
      };
    } catch {
      data = null;
    }

    if (!response.ok || data?.ok !== true) {
      const status = response.status || 0;
      const errorCode =
        typeof data?.error === 'string' && data.error.trim()
          ? data.error.trim()
          : data === null
            ? 'non_json_response'
            : `http_${status}`;
      const field = typeof data?.field === 'string' && data.field.trim() ? data.field.trim() : '';
      const detail =
        typeof data?.detail === 'string' && data.detail.trim()
          ? data.detail.trim().slice(0, 100)
          : '';
      console.warn('[enquiry]', status, errorCode, field, detail);
      return {
        ok: false,
        error: errorCode,
      };
    }

    return { ok: true };
  } catch {
    console.warn('[enquiry]', 0, 'network_error', '', '');
    return { ok: false, error: 'network_error' };
  } finally {
    window.clearTimeout(timeoutId);
    inFlightForms.delete(formId);
  }
}
