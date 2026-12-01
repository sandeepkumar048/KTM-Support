/**
 * Resolves static asset URLs so they work both at root ("/") and under
 * GitHub Pages repository subpaths (e.g. "https://<user>.github.io/<repo>/").
 */
const DEFAULT_BASE_URL =
  typeof import.meta !== 'undefined' &&
  typeof (import.meta as { env?: { BASE_URL?: string } }).env?.BASE_URL === 'string'
    ? (import.meta as { env: { BASE_URL: string } }).env.BASE_URL
    : './';

const EXTERNAL_URL_PATTERN = /^(?:https?:|data:|blob:|\/\/)/i;

export function resolveAssetUrl(
  assetPath: string,
  baseUrl: string = DEFAULT_BASE_URL,
): string {
  if (!assetPath) {
    return '';
  }

  if (EXTERNAL_URL_PATTERN.test(assetPath)) {
    return assetPath;
  }

  const cleanAssetPath = assetPath.replace(/^(?:\.\/|\/)+/, '');
  const trimmedBase = baseUrl.trim();

  if (!trimmedBase || trimmedBase === '.') {
    return `./${cleanAssetPath}`;
  }

  const normalizedBase = trimmedBase.endsWith('/') ? trimmedBase : `${trimmedBase}/`;
  return `${normalizedBase}${cleanAssetPath}`;
}
