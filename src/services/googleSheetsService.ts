import { normalizeNetworkError } from '../utils/errorHandling';

type SubmitResponse = {
  ok: boolean;
  data?: unknown;
  error?: { message: string; code?: string };
};

const REQUEST_TIMEOUT_MS = 12_000;

export const submitForm = async (payload: unknown): Promise<SubmitResponse> => {
  const url = import.meta.env.VITE_GOOGLE_APPS_SCRIPT_URL;

  if (!url) {
    return {
      ok: false,
      error: {
        message: 'Falta configurar VITE_GOOGLE_APPS_SCRIPT_URL en el entorno.',
        code: 'MISSING_URL',
      },
    };
  }

  const controller = new AbortController();
  const timeoutId = window.setTimeout(() => controller.abort(), REQUEST_TIMEOUT_MS);

  try {
    const response = await fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
      signal: controller.signal,
    });

    const text = await response.text();
    let parsed: unknown = null;

    if (text) {
      try {
        parsed = JSON.parse(text);
      } catch {
        parsed = text;
      }
    }

    if (!response.ok) {
      return {
        ok: false,
        error: {
          message: 'No se pudo guardar el registro. Intenta nuevamente.',
          code: `HTTP_${response.status}`,
        },
      };
    }

    return { ok: true, data: parsed };
  } catch (err) {
    const normalized = normalizeNetworkError(err);
    return {
      ok: false,
      error: {
        message: normalized.message,
        code: normalized.code,
      },
    };
  } finally {
    clearTimeout(timeoutId);
  }
};
