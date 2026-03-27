export type NormalizedNetworkError = {
  type: 'timeout' | 'network' | 'cors-like' | 'server' | 'unknown';
  message: string;
  isCorsLike: boolean;
  code?: string;
};

export const isCorsLikeError = (err: unknown) => {
  if (!(err instanceof Error)) return false;
  const message = err.message.toLowerCase();
  const hasKnownMessage =
    message.includes('failed to fetch') ||
    message.includes('networkerror when attempting to fetch resource');
  const looksLikeTypeErrorWithoutResponse = err.name === 'TypeError';
  return hasKnownMessage || looksLikeTypeErrorWithoutResponse;
};

export const normalizeNetworkError = (err: unknown): NormalizedNetworkError => {
  if (err instanceof DOMException && err.name === 'AbortError') {
    return {
      type: 'timeout',
      message: 'La solicitud tardó demasiado. Intenta nuevamente.',
      isCorsLike: false,
      code: 'TIMEOUT',
    };
  }

  if (isCorsLikeError(err)) {
    return {
      type: 'cors-like',
      message: 'No fue posible completar la solicitud por un problema de red.',
      isCorsLike: true,
      code: 'CORS_LIKE',
    };
  }

  if (err instanceof Error) {
    return {
      type: 'network',
      message: err.message || 'Error de red desconocido.',
      isCorsLike: false,
      code: 'NETWORK_ERROR',
    };
  }

  return {
    type: 'unknown',
    message: 'Ocurrió un error inesperado.',
    isCorsLike: false,
    code: 'UNKNOWN',
  };
};
