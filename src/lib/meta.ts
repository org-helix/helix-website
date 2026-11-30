/** Base-relative path of a page's share image (see src/pages/og/[...path].png.ts). */
export function ogImage(slug?: string): string {
  return slug ? `og/apps/${slug}.png` : 'og/default.png';
}
