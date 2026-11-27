/** Public files under `/public`. Keep in sync if `basePath` is reintroduced. */
export const basePath = "";

export function publicAsset(path: string): string {
  const normalized = path.startsWith("/") ? path : `/${path}`;
  if (!basePath) {
    return normalized;
  }
  if (normalized.startsWith(`${basePath}/`) || normalized === basePath) {
    return normalized;
  }
  return `${basePath}${normalized}`;
}