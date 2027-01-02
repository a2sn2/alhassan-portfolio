import type { SupportedLocale } from "./profileMedia";

/** Owner-supplied updates only. Add real, approved content here; no demo news. */
export interface HomeUpdate {
  id: string;
  published: boolean;
  pinned?: boolean;
  publishedAt: `${number}-${number}-${number}`;
  title: Record<SupportedLocale, string>;
  summary: Record<SupportedLocale, string>;
  image?: { src: string; alt: Record<SupportedLocale, string>; width: number; height: number };
  href?: Record<SupportedLocale, string>;
}

// Intentionally empty until the owner supplies an event, photo or announcement.
// The entire updates section is hidden while this list has no published items.
export const homeUpdates: HomeUpdate[] = [];

export function getPublishedHomeUpdates() {
  return homeUpdates
    .filter((item) => item.published)
    .toSorted((a, b) => Number(Boolean(b.pinned)) - Number(Boolean(a.pinned)) || b.publishedAt.localeCompare(a.publishedAt))
    .slice(0, 3);
}
