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
