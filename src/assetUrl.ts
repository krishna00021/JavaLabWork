/** Prefix a root-relative public asset path (e.g. `/images/x.png`) with Vite's base URL. */
export function assetUrl(path: string): string {
  // import.meta.env is undefined outside Vite (e.g. the CJS render test), so fall back to '/'
  const base = import.meta.env?.BASE_URL ?? '/'
  return base + path.replace(/^\//, '')
}
