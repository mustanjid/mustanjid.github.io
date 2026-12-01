import type {CollectionEntry} from 'astro:content';

/** Words per minute used for the "x min read" estimate. */
const WORDS_PER_MINUTE = 220;

/** Rough reading time in minutes: strips code blocks, inline code, HTML/JSX tags and link targets first. */
export function readingTime(body: string | undefined): number {
    const text = (body ?? '')
        .replace(/```[\s\S]*?```/g, ' ')
        .replace(/`[^`]*`/g, ' ')
        .replace(/<[^>]*>/g, ' ')
        .replace(/!?\[([^\]]*)\]\([^)]+\)/g, '$1');
    const words = text.trim().split(/\s+/).filter(Boolean).length;
    return Math.max(1, Math.ceil(words / WORDS_PER_MINUTE));
}

export const hasBengaliText = (text: string) => /[ঀ-৿]/.test(text);

export const tagSlugs = (post: CollectionEntry<'blog'>): string[] =>
    post.data.tags.map((ref) => (ref as { id?: string; slug?: string }).id ?? (ref as { slug: string }).slug);
