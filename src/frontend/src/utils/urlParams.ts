// URL param utilities
export function getSecretParameter(key: string): string | null {
  try {
    const params = new URLSearchParams(window.location.search);
    return params.get(key);
  } catch {
    return null;
  }
}
