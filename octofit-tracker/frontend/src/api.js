function inferCodespaceName(hostname) {
  const match = hostname.match(/^([a-z0-9-]+)-\d+\.app\.github\.dev$/i);
  return match ? match[1] : '';
}

export function getApiBaseUrl() {
  const configuredCodespaceName = import.meta.env.VITE_CODESPACE_NAME;
  const codespaceName = configuredCodespaceName?.trim() || '';

  if (codespaceName) {
    return `https://${codespaceName}-8000.app.github.dev`;
  }

  if (typeof window !== 'undefined') {
    const inferredCodespaceName = inferCodespaceName(window.location.hostname);
    if (inferredCodespaceName) {
      return `https://${inferredCodespaceName}-8000.app.github.dev`;
    }
  }

  return 'http://localhost:8000';
}

export function buildApiUrl(resource) {
  const baseUrl = getApiBaseUrl();
  return `${baseUrl}/api/${resource}`;
}

export function normalizeRecords(payload) {
  if (Array.isArray(payload)) {
    return payload;
  }

  if (payload && Array.isArray(payload.items)) {
    return payload.items;
  }

  if (payload && Array.isArray(payload.data)) {
    return payload.data;
  }

  if (payload && Array.isArray(payload.results)) {
    return payload.results;
  }

  return [];
}
