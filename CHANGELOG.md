# Change log

## 2026-12-21 — Sacred Heritage colour palette

- The website's colours are now the Sacred Heritage palette ([D-008](docs/governance/decisions.md#d-008--sacred-heritage-colour-palette)):
  - Sacred Crimson for links, labels and buttons, with Deep Crimson on hover.
  - A Parchment Ivory page, Pearl White boxes, Charcoal Ink text and Warm Sand dividers.
  - A Deep Forest footer with Soft Gold links.
  - An Antique Gold rule under the landing hero.
- Dark mode keeps its lamp-lit paper, with a light rose accent.
- Every text pair still passes WCAG AA in both themes, and the token test enforces it.
- Typefaces are unchanged: Literata, and Tiro Devanagari Sanskrit. Lora and Cinzel, which the proposal suggested, can't set IAST.
- Nothing is deployed yet. The pull request is still to be opened.

## 2026-10-19 — Hosted environment set up

- Supabase `sagevani` created in `us-east-2` (Ohio), with its media bucket, migrations applied, and schema hardened. Started as a separate staging project; [D-007](docs/governance/decisions.md#d-007--one-environment-production-only) collapsed staging and production into this one project, renamed.
- The owner account exists.
- Netlify site `sagevani` linked to this repository, with environment variables set for every hosted context.
- Found and fixed: `@netlify/plugin-nextjs` wasn't actually running on real Netlify CI builds, only on local CLI runs, so `.next` was deployed as a raw static folder with no functions and every route 404'd. Now pinned explicitly in `netlify.toml`.
- This entry's pull request checks that a deploy preview builds and serves real pages, including `/admin`.

## 2026-10-13 — Website stage 3b: the rest of the site

- The landing page at `/` shows the featured article, the Featured picks, the Latest articles and a sidebar with About SageVani, Start here and the topics. The Four questions band links to each topic. Until something is published, the page says so.
- The archive at `/articles` lists every published article, newest first, 12 to a page, and filters by topic, shape and difficulty. Topic pages at `/topics/[slug]` list each topic's articles in the same way.
- Start here at `/start-here` shows the Start-here page's body, then its reading list. `/corrections` lists every public correction, newest first, with a link to its article.
- Fixed pages such as About, How SageVani writes and Privacy have public pages at `/[slug]`. The page editor refuses the slugs that fixed routes use, and `start-here` stays allowed.
- Added the 404 page, for unknown and unpublished addresses, and the error page, which shows no stack trace and logs the error on the server. Both use the site's design.
- Link-preview images at `/og/[slug]` draw each article's cover at 1200 × 630. An article with a cover photo gets its photo, cropped to 1200 × 630 as a JPEG.
- Added the About SageVani text in site settings (`aboutText`), which the landing page's About box shows, falling back to the tagline. One migration adds its column, and it must be applied to staging before the deploy preview builds.
- The cover term's description now says it must be Latin script with IAST, because link-preview images can't draw Devanagari.
- The new interface wording is placeholder copy until the owner approves it (stage 3 design, section 9).
- Nothing is deployed or published yet. The pull request is still to be opened.

## 2026-10-12 — Website stage 3a: the reading experience

- Published articles have a public page at `/articles/[slug]`, in the "Manuscript" design: Literata, warm paper and a lamp-lit dark theme that follows the device, with a toggle that remembers the choice and never flashes the wrong theme.
- The article page shows the topic and shape, the byline, a generated cover (or the cover photo), the Before you read box, the body with the Verse, Tradition and Practice blocks in the gloss style, share links, sources grouped by tier, public correction notes, and up to three more articles from the topic. The sources format is a proposal until Q-07 is decided.
- Public pages read only published content, as an anonymous visitor, and never staff-only fields. Links to anything unpublished show as plain text, and only http, https, mailto and on-site addresses become links.
- Pages are cached and refresh when published content changes: a publish, an unpublish, a deletion, or an edit to topics, levels, site settings or an image. Saving a draft never refreshes anything.
- Live preview shows the latest draft of an article or a page beside the editor and follows each autosave. The preview routes show a 404 to anyone not signed in as staff, and are never cached.
- Every page says `noindex` until `SITE_INDEXING=on` at launch. `SITE_URL` gives links their address and is required on hosted sites.
- Slugs are capped at 200 characters, the longest a page address accepts, and media can no longer be duplicated, so every stored file keeps a plain random name. Tests confirm that an edit through the API that leaves out the slug keeps the published address.
- The reader-facing wording that is new here is placeholder copy until the owner approves it (stage 3 design, section 9).
- The landing, archive, topic and fixed pages, and link-preview images, follow in stage 3b.

## 2026-10-08 — Website stage 2: content model and admin

- Added the content collections: articles, pages, topics, difficulty levels and media, plus site settings. The editor has Verse, Tradition and Practice blocks and images.
- Only the owner publishes, one article at a time. Publishing records the approver, the time and exactly the published version; the save fails rather than record a wrong or empty one. A difficulty level is required, a level marked "needs prior reading" requires a prior reading (one that points at a SageVani article must point at a published one), a Text / Story Study requires a source, and every image needs alt text.
- The assistant only adds draft versions, through its API key. It is refused publishing, unpublishing, version restores, duplicating, bulk updates, deleting, the publication and locale flags, and autosave.
- Article and page bodies can link only to articles and pages, by id, and show images only from media. The server enforces this. A body image whose media is gone stops publishing with "no longer exists".
- Site settings: the featured article, featured picks (at most 3, each once) and Start here must be published articles. One unpublished later stays listed, isn't shown, and doesn't block saving. Navigation links must be paths on this site.
- Images go to Supabase Storage under random names. The media API is staff-only. Uploads are capped at 4 MB, because Netlify functions accept about 6 MB request bodies. They are re-encoded, capped at 2,400 pixels and stripped of metadata such as GPS location. `MEDIA_PUBLIC_URL` must be an https URL with no `?` or `#`.
- Search text keeps Devanagari intact; only Latin diacritics are folded.
- A migration adds the four topics with the charter's questions and the three proposed difficulty levels, and can be rolled back.
- Nothing public is built yet.

## 2026-10-08 — Default branch renamed to `master`

- Renamed the repository's default branch from `main` to `master` at the owner's request. GitHub redirects old `main` links.
- Website CI now runs on pushes to `master`. The environments guide and the website design spec say `master`, so importing the site makes Netlify deploy `master` to production.
- The JapaDhyan move plan's remaining steps now target `master`, open draft pull requests, and leave the Copilot review to the owner.

## 2026-10-06 — JapaDhyan's domain logic and catalog

- Moved JapaDhyan's types, schemas and pure logic into `website/src/japa/domain`, with their tests, under the 80% coverage floor. A lint rule keeps it free of React, Next, Payload, Node and browser globals.
- Moved the catalog to `website/japa-catalog/` and its content build to `website/src/japa/catalog-build`, run with `npm run japa:content:validate` and `npm run japa:content:build`. A development build in the new place matches the old repository's byte for byte.
- Dropped content signing, the PowerSync row codecs, and the volume-button, watch and ring chanting modes (D-006).
- Dropped the hard-coded development mantras (`devPractices`). They had fallen behind the catalog, and a development content build gives `/japa` the same practices from `japa-catalog/content/`.
- Likhita typing no longer counts the mantra inside a longer word ("Om" in "Soma"), and compares case the same way in every locale.
- Nothing is wired into the site or its deploys yet.

## 2026-10-06 — JapaDhyan joins the website

- Recorded [D-006](docs/governance/decisions.md#d-006--japadhyan-joins-sagevani-at-japa): JapaDhyan, the owner's naam japam app, becomes the website's `/japa` section, for browsers only, with its own offline storage and sync.
- Added the [design spec](website/docs/specs/2026-10-06-japadhyan-in-sagevani-design.md), the [move plan](website/docs/plans/2026-10-06-japadhyan-move.md), and JapaDhyan's documents in [`website/docs/japa/`](website/docs/japa/README.md).
- Added Q-11 (sign-in for JapaDhyan) and Q-12 (web-push reminders). Updated the project brief, the website design spec, `AGENTS.md` and the README.
- No JapaDhyan code is in the website yet.

## 2026-10-06 — Website stage 1 merged

- The owner merged [pull request #1](https://github.com/shashesh/sagevani/pull/1) into `main`. Nothing is deployed yet.
- Updated the [environments guide](website/docs/environments.md) for the merge-first order. Importing the site into Netlify now deploys `main` to production straight away, so Supabase and the variables come first. Staging is checked through the next pull request's preview.

## 2026-10-06 — Drafts in the CMS, admin access, region and database plan

- Recorded [D-005](docs/governance/decisions.md#d-005--drafts-in-the-cms-admin-access-region-and-database-plan):
  - Article drafts and their editorial reviews live in the website's CMS.
  - Only the owner uses the admin panel.
  - The audience is worldwide, and the database sits in Supabase East US (Ohio).
  - Production moves to Supabase Pro when the site is launch-ready.
- Limited the website's admin panel to the owner.
- Updated AGENTS.md, the README, the project brief, the workspace guide, the templates, the spec and the environments guide to match.
- Added a tested manual backup for production until it moves to Pro.
- Resolved Q-10: completed piece worksheets stay in `content/drafts/` in this repository.

## 2026-10-06 — Website stage 1: foundation

- Built the Payload CMS 3 and Next.js 16 app in `website/`, with owner and assistant roles, login lockout, and a single owner enforced by the database.
- Kept every Payload table in a dedicated `payload` schema, with row-level security and Supabase's web API roles revoked.
- Added the initial migration, production-only migrations on deploy, and TLS verified against Supabase's certificate authority.
- Added the `owner:create` and `owner:reset-password` commands. The owner account can't hold an API key, and GraphQL is turned off.
- Added CI on GitHub Actions, Dependabot, the Netlify settings and the [environments guide](website/docs/environments.md).
- Opened [pull request #1](https://github.com/shashesh/sagevani/pull/1). Supabase, Netlify and the merge await the owner. Nothing is deployed or published.

## 2026-10-05 — Website platform and design

- Recorded D-004: a database-backed blog built with Payload CMS 3 in Next.js, Supabase and Netlify, plus the approved visual design and reader features.
- Added the [website design spec](website/docs/specs/2026-10-05-sagevani-website-design.md) for owner review.
- Resolved Q-08. Updated the project brief, the website README and the task list.
- Recorded that the owner plans to make the repository private once the website is live.
- No website implementation or publication has occurred.

## 2026-10-05 — Draft publication boundary and byline clarified

- Confirmed drafts stay in this workspace and are excluded from the website; removed the temporary draft Git exclusion.
- Confirmed assistant drafting may begin without separate permission and requires owner approval before publication.
- Set public author byline to `Sagevani`; retained `SageVani` as the project name.
- Added future website requirements for selecting approved article versions and excluding draft material from all outputs.
- Resolved draft storage, approval timing, and byline questions; no website implementation or publication occurred.

## 2026-10-05 — Audience and private draft decisions

- Recorded novice-to-advanced readership, difficulty levels, and prior reading guidance for advanced topics.
- Added proposed difficulty criteria and updated editorial templates.
- Recorded that unfinished drafts are private and excluded `content/drafts/` from future Git tracking as an interim safeguard.
- Recorded brand identity and permitted assistant drafting subject to approval; exact byline casing and approval timing remain pending.
- Kept voice, maintenance, and permanent private storage choices unresolved.

## 2026-10-05 — Initial documentation setup

- Preserved the original Word handbook.
- Added Markdown transcriptions of all ten foundation sections.
- Added project decisions, unresolved questions, and proposed amendments.
- Added working directories, navigation, and reusable editorial templates.
- No foundation amendments approved; no content published.
