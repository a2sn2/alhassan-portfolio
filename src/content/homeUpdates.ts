import type { SupportedLocale } from "./profileMedia";

/** Owner-supplied updates only. Add real, approved content here; no demo news. */
export interface HomeUpdate {
  id: string;
  published: boolean;
  pinned?: boolean;
  kind?: "between-years";
  publishedAt: `${number}-${number}-${number}`;
  title: Record<SupportedLocale, string>;
  summary: Record<SupportedLocale, string>;
  image?: { src: string; alt: Record<SupportedLocale, string>; width: number; height: number };
  href?: Record<SupportedLocale, string>;
}

// The owner approved this editorial story based on their supplied year-end film.
// Owner-selected editorial publication date. Keep published until the owner updates it.
export const homeUpdates: HomeUpdate[] = [{
  id: "between-years-2026-2027",
  kind: "between-years",
  published: true,
  pinned: true,
  publishedAt: "2026-12-31",
  title: {
    ar: "عامٌ مضى… وأفقٌ يتّسع",
    en: "A year behind. A wider horizon ahead.",
    de: "Ein Jahr liegt hinter uns. Der Horizont wird weiter.",
  },
  summary: {
    ar: "أفكار تحولت إلى حلول، وتفاصيل صنعت التجربة. بين 2026 و2027، تستمر الرحلة.",
    en: "Ideas became solutions. Details shaped the experience. Between 2026 and 2027, the journey continues.",
    de: "Aus Ideen wurden Lösungen. Details prägten die Erfahrung. Zwischen 2026 und 2027 geht der Weg weiter.",
  },
}];

export function getPublishedHomeUpdates() {
  return homeUpdates
    .filter((item) => item.published)
    .toSorted((a, b) => Number(Boolean(b.pinned)) - Number(Boolean(a.pinned)) || b.publishedAt.localeCompare(a.publishedAt))
    .slice(0, 3);
}
