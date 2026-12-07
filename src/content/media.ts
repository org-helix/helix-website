/**
 * Images of each app, kept apart from site.ts so the copy stays plain data
 * (unit tests import site.ts without Astro's image pipeline).
 * `shots` follow the order of the app's `screens.alts` in site.ts.
 */
import type { ImageMetadata } from 'astro';
import almaexIcon from '../assets/apps/almaex.png';
import hshareIcon from '../assets/apps/hshare.png';
import almaexShot from '../assets/almaex.png';
import isolixIcon from '../assets/apps/isolix.png';
import isolixShot from '../assets/isolix.png';
import hshareShot from '../assets/hshare.png';
import codixIcon from '../assets/apps/codix.png';
import hertxIcon from '../assets/apps/hertx.png';
import netlixIcon from '../assets/apps/netlix.png';
import survixIcon from '../assets/apps/survix.png';
import codixShot from '../assets/codix.png';
import hertxShot from '../assets/hertx.png';
import netlixShot from '../assets/netlix.png';
import survixEditor from '../assets/survix-editor.png';
import survixPreview from '../assets/survix-preview.png';

export const appMedia: Record<string, { icon: ImageMetadata; shots: readonly ImageMetadata[] }> = {
  netlix: { icon: netlixIcon, shots: [netlixShot] },
  survix: { icon: survixIcon, shots: [survixEditor, survixPreview] },
  hertx: { icon: hertxIcon, shots: [hertxShot] },
  codix: { icon: codixIcon, shots: [codixShot] },
  almaex: { icon: almaexIcon, shots: [almaexShot] },
  hshare: { icon: hshareIcon, shots: [hshareShot] },
  isolix: { icon: isolixIcon, shots: [isolixShot] },
};

export function mediaFor(slug: string) {
  const media = appMedia[slug];
  if (!media) throw new Error(`No images for the app "${slug}" in src/content/media.ts`);
  return media;
}
