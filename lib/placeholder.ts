/**
 * Placeholders stay in content/site.ts in [square brackets] so nothing fake
 * ships, but they are hidden on the page. Set NEXT_PUBLIC_SHOW_PLACEHOLDERS=true
 * to see every bracketed label while filling in real content.
 */
export const showPlaceholders = process.env.NEXT_PUBLIC_SHOW_PLACEHOLDERS === "true";

const BRACKETS = /\s*\[[^\]]*\]/g;

/** True when the text still holds a [placeholder]. */
export const hasPlaceholder = (text: string) => /\[[^\]]*\]/.test(text);

/** The text with any [placeholder] parts removed, unless placeholders are shown. */
export const ph = (text: string) => (showPlaceholders ? text : text.replace(BRACKETS, "").trim());

/** Show this text only if it is real content (or placeholders are shown). */
export const real = (text: string) => showPlaceholders || !hasPlaceholder(text);
