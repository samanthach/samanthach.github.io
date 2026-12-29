import type { ImageMetadata } from 'astro';
import { artDetails } from './site';

export type Artwork = { image: ImageMetadata; alt: string; position?: string };

const files = import.meta.glob<{ default: ImageMetadata }>('../assets/art/*.{jpg,jpeg,png,webp}', { eager: true });

// Shown in file name order, so the number at the start of each name sets its place.
export const artworks: Artwork[] = Object.entries(files).map(([path, file]) => {
    const fileName = path.split('/').pop()!;
    const words = fileName.replace(/\.\w+$/, '').replace(/^\d+-/, '').replace(/[-_]+/g, ' ');
    return { image: file.default, alt: `Illustration: ${words}`, ...artDetails[fileName] };
});
