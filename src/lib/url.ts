/**
 * Builds an internal URL that respects the site's base path (see `base` in astro.config.mjs).
 * Under a sub-path base such as /helix-website/, a bare "/" would leave the site.
 *
 *   withBase('', '/helix-website')            → '/helix-website/'
 *   withBase('favicon.svg', '/helix-website') → '/helix-website/favicon.svg'
 *   withBase('favicon.svg', '/')              → '/favicon.svg'
 */
export function withBase(path: string, base: string = import.meta.env.BASE_URL): string {
  return `${base.replace(/\/+$/, '')}/${path.replace(/^\/+/, '')}`;
}
