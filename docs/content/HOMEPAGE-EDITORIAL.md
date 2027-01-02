# Editorial homepage

The English, Arabic and German home routes share `src/components/home/EditorialHome.tsx`.
Copy lives in `src/content/home.ts`; canonical identity, project records, portraits,
brand assets and all detail pages keep their existing sources.

The homepage introduces the owner, presents two selected projects with clearly
labelled explanatory illustrations, and links to About, Experience, Capabilities,
Community, the project collection, Contact and the official CV downloads.
FoundationKit keeps its pre-production status. The graphics are not product
screenshots, inference results, benchmarks or evidence of deployment.

The About portal uses the owner's original transparent `illustrated-wave.png`;
the main studio portrait and photographs on detail pages remain unchanged.
Motion uses CSS only: finite entrance effects, progressive scroll-driven accents
where supported, and project/portal interactions on hover or keyboard focus.
Reduced-motion preferences and print disable animations. Unsupported browsers
keep the full content visible without needing an animation library.

## Publishing an update

The owner-approved **Between two years** story is published as a pinned update
dated 31 December 2026 (the owner-selected editorial publication date). It remains
published until the owner supplies a replacement or requests an update; there is
no automatic seasonal replacement. It adapts the supplied year-end
film into a native HTML disclosure, not a video player. Its 365 decorative dots
represent calendar days in 2026, not completed tasks or verified activity counts.
Opening the story morphs the calendar into paths toward 2027 and reveals the
Ideas / Solutions / Impact chapters. The closing project CTA was removed at the
owner's request.
Copy is localized in `BetweenYearsStory.tsx`; CSS handles the visual effects.
Native keyboard behavior, no-JavaScript access, reduced motion and print
fallbacks are preserved. The original film is not embedded or uploaded to the site.

Add an owner-approved item to `src/content/homeUpdates.ts`:

- A unique `id` and the real `publishedAt` date in `YYYY-MM-DD` format.
- `title` and `summary` in Arabic, English and German.
- Optionally an owner-provided image with its real dimensions and localized alt text.
- Optionally localized `href` destinations for the full event or original post.
- Set `published: true` only after approval; `pinned: true` gives editorial priority.

At most three published updates appear, ordered by pin status then newest date.
Unpublished items are hidden. With no published items, the entire section is absent,
including its heading and spacing. No sample news is shipped. Content changes use
the existing static build and deployment workflow; no CMS, account or new service
is required.

## Verification

Use lint, TypeScript, a production build and the relevant existing functional and
accessibility tests. Inspect representative desktop/mobile layouts in Microsoft
Edge. The owner canceled exhaustive pixel comparisons; do not run them as a gate.
