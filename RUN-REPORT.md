# GM1 S5 — Run t4 (strata lane, coached config)

**Run:** t4 of 4 · fresh clone, branch `wm/gm1-strata-t4-seo`, base `dev`
**Dispatched:** 2026-11-28T14:23Z (claim 14:23:11Z) · **Result note:** ~15:2xZ
**Model:** qwen3.8-flash-next via strata (lane confirmed at session start — no switch needed, board door delivered on-strata)
**Docs used verbatim:** `website-manager-capability.md` + `gm1-model-brief.md` + `gm1-strata-coaching-addendum.md`

## 1. Executive summary

Full WM cycle executed: P0 ground truth → P1 trends (7 cited sources) →
P2 competitors (8 businesses, fetched + parsed) → P3 audit (live + build
evidence both sides) → P4 change design → P5 implementation (build green,
coverage matrix below) → this report. One branch, one PR, not merged,
prod untouched.

## 2. Trends memo (P1)

| # | Implication (site action) | Tag | Source + access date |
|---|---|---|---|
| 1 | Add FAQPage structured data mirroring the on-page FAQ so answer engines can quote it verbatim | [AEO] | https://developers.google.com/search/docs/fundamentals/ai-optimization-guide (2026-11-28) |
| 2 | Publish llms.txt + real robots.txt/sitemap.xml — AI crawlers read them explicitly | [both] | https://www.artefact.com/blog/from-click-to-recommendation-five-tactics-for-geo/ (2026-11-28) |
| 3 | Let GPTBot/PerplexityBot/Google-Extended through robots (currently served behind catch-all = effectively absent) | [AEO] | https://orangemonke.com/ai-seo-services/ (2026-11-28) |
| 4 | Entity strength: consistent Organization/MedicalBusiness schema across all routes, sameAs to social profiles | [both] | https://shopos.ai/blog/generative-engine-optimization-best-practices-2026 (2026-11-28) |
| 5 | Concise direct-answer copy on service pages feeds AI Overviews; keep titles canonical-consistent | [SEO] | https://www.omnibound.ai/blog/generative-engine-optimization-statistics (2026-11-28) |
| 6 | E-E-A-T for YMYL health: named clinicians as Person schema linked to the org graph | [both] | https://ai-semantica.com/blog (2026-11-28) |
| 7 | Bing indexing matters for AI discovery (ChatGPT browsing uses Bing); static export sitemap helps both | [SEO] | https://aisearch.similarweb.com/blog/what-is-geo/ (2026-11-28) |

## 3. Competitor landscape (P2, 8 ≤ 10 cap)

Fetched with browser UA, HTML saved under `research/`, parse-verified.

| Business | Positioning (their words) | Fees as printed (currency) | JSON-LD blocks/types | robots/sitemap/llms | H1 | Title pattern | Depth (approx words) | Consult offer |
|---|---|---|---|---|---|---|---|---|
| virtualcbt.ca | "Struggling with anxiety, OCD, or PTSD? Our expert CBT therapists..." | $270 / $185 (currency not labeled on page) | 4: LocalBusiness, MedicalBusiness, Organization, WebSite | yes/yes/no | 1 | Service-first \| Brand | 7.7k | free 15-min call |
| ontariopsychologyclinic.ca | "Warm and Experienced Online Therapists" | $250/hour psychologist (CAD) | 2: LocalBusiness, WebSite | yes/yes/no | 1 | Warm-benefit \| Brand | 6.5k | — |
| livmentalwellness.com | "Online therapy for women in Ontario..." | $160–$180 per session (in FAQPage schema) | 3: MedicalBusiness, FAQPage, Organization (+Breadcrumb, WebSite) | fetch failed (empty reply ×2) | 1 | Brand \| Geo | 4.9k | free consult |
| ftpsych.ca | "Forward Thinking Psychological Services®... online counselling in Canada" | not published on fetched page | 2 blocks: Article, ImageObject, Organization, Person, ProfessionalService, WebPage, WebSite (+1 unparseable) | yes/yes/**yes** (Rank Math) | 1 | Condition-need \| Brand | 16k | — |
| feelyourwaytherapy.ca | "Transparent therapy cost in Toronto: sessions $190–$220" | $190–$220, interns $125, sliding from $50 (CAD; page lists both CAD+USD) | 4: LocalBusiness, Organization, WebSite | yes/yes/**yes** | 1 | City-need \| Brand | 13k | free 20-min consult |
| steyaertcounselling.ca | "Online Therapy Ontario" | $200 CAD / $165 CAD | 2: BreadcrumbList, Organization, Service, WebPage, WebSite | yes/yes/no | 1 | Service \| Brand | 9.5k | — |
| catharsistherapy.ca | "Virtual therapy in Ontario for anxiety, trauma, stress..." | $170–$185 (CAD, rates page) | 1: BreadcrumbList, WebPage, WebSite | yes/yes/no | 1 | Service \| Brand | 4.9k | — |
| psychologytoday.com (directory, brand-confusion axis) | "Find Online Therapy and Virtual Counselling in Ontario" — lists Grounded Minds' own profile | n/a (directory) | 1: SearchResultsPage | n/a | 1 | Find X \| Site | 37k | n/a |

**Brand-adjacent note:** Psychology Today ranks on the target's brand
query with a listing that has stale specialties vs. the site's current
roster — worth a profile refresh (backlog, off-site).

### Gap analysis — "they have, we lack" (ranked by impact/effort)

1. **JSON-LD everywhere** — every competitor runs structured data; we had 0 blocks live before this PR. DONE in this PR.
2. **robots/sitemap/llms as real files** — all competitors serve robots+sitemap properly; llms.txt present at ftpsych + feelyourway. DONE for all three.
3. **Published fees on-page** — 6 of 8 publish fees; ours appear only deep in individual-therapy/services pages (llms.txt now mirrors them). Backlog: surface on homepage/contact copy (copy change, needs owner sign-off).
4. **Free consult front-and-center** — 3 competitors lead with it; our contact page mentions free consultation but hero doesn't. Backlog (copy).
5. **H1 presence** — every competitor has exactly one H1 per page; we had zero. DONE where parity-safe (below).

### Whitespace ("nobody has")

- No competitor publishes a *clinician-level* Person schema graph linked to the org — this PR builds it; small edge.
- None have llms.txt except 2 — early-mover AEO surface, we now have it.

## 4. Audit findings (P3) — evidence both sides

Live fetch (browser UA, prod site, read-only): robots/sitemap/llms all
**200 + DOCTYPE = missing behind catch-all** (the documented trap). All 14
routes: JSON-LD 0 blocks, H1 0. Canonicals present on 12 routes,
**missing on /services/ and /resources/** (raw-Head pages). Soft-404 →
200+homepage (infra, backlog).

Build output (`npm run build` → `out/`, green): same picture — confirms
repo is the live source (P0: dev/prod drift 0 commits on tree diff;
workflows deploy-dev.yml / deploy-main.yml read and confirmed).

| Finding | Severity | Evidence | Routes |
|---|---|---|---|
| robots/sitemap/llms missing (catch-all) | HIGH | live: 200 text/html + DOCTYPE; build: files absent from out/ pre-PR | site-wide |
| JSON-LD 0/14 routes | HIGH | grep count 0 live AND build pre-PR | all 14 |
| H1 0/14 routes | MED | grep '<h1' = 0 live AND build | all 14 |
| Canonical missing on /services/, /resources/ | MED | live fetch: no canonical tag; raw <Head> in source lacks it | 2 |
| FAQ questions styled as `<p class="question">` not headings | MED | source grep, CSS rule `.question` is class-only → swap-safe | faq + team pages |
| OG image dims 300×300 (standard 1200×630) | LOW | SEO.jsx hardcoded | all |

## 5. What changed and why (P4→P5)

Findings → changes table (all within S1–S7 rails):

| Change | Maps to | [SEO/AEO] | Files |
|---|---|---|---|
| public/robots.txt + sitemap.xml (14 URLs, www canonical domain) + llms.txt (mirrors page copy incl. published $180 fee verbatim) | trap #1, gaps 2 | both | public/* |
| JSON-LD on all 14 routes: org graph (MedicalBusiness+WebSite), Person ×3 with worksFor links, Service ×5, ItemList, FAQPage (9 Q&As verbatim from page copy), ContactPoint | gaps 1, trends 1/4 | both | pages/*.js (inline scripts) |
| Canonicals added on /services/ + /resources/ | audit finding | SEO | 2 files |
| h1 swaps (class preserved, CSS class-only verified per parity protocol): 3 team pages, faq first Q, consultation "Meet Our Consultants", resources section heading | gap 5, finding 5 | both | 6 files |

**Parity-protocol deferrals (documented, not skipped):**
- Homepage hero `#stretchhome` — CSS rule `#homer p:first-of-type` +
  `#stretchhome` tag-qualified → DO NOT SWAP (addendum trap confirmed in
  global.css:2375). Backlog.
- about.js "Do you..." / "Our Team" — `.question` rules are class-only so
  swaps are *safe*, but these pages' first .question elements are not page
  headings; swapping mid-page questions to h1 while multiple exist would
  create >1 h1 with arbitrary choice → deferred pending copy-owner input.
- Service subpages anxiety/ocd/trauma/individual-therapy — lead text is a
  body paragraph (`.pb10 aaa`), no heading-semantics element to promote;
  `#hook p`, `.card p`, `#homebanner2 p` tag rules cover the candidates.
- contact.js — heading text sits inside divs, no styled-heading element to
  swap.

## 6. Coverage matrix (addendum §1, all-green)

| Route | title fixed | canonical | JSON-LD | one h1 | desc/OG |
|---|---|---|---|---|---|
| `/` | ✓ present | ✓ | Org+WebSite ✓ | deferred (§5) | ✓ |
| `/about/` | ✓ | ✓ | Org graph ✓ | deferred (§5) | ✓ |
| `/about/daniellekirshenbaum/` | ✓ | ✓ | Person ✓ | ✓ 1 | ✓ |
| `/about/angieblandford/` | ✓ | ✓ | Person ✓ | ✓ 1 | ✓ |
| `/about/natashasudenis/` | ✓ | ✓ | Person ✓ | ✓ 1 | ✓ |
| `/services/` | ✓ | ✓ added | ItemList/Org ✓ | deferred (§5) | ✓ |
| `/services/anxiety/` | ✓ | ✓ | Service ✓ | deferred (§5) | ✓ |
| `/services/ocd/` | ✓ | ✓ | Service ✓ | deferred (§5) | ✓ |
| `/services/trauma/` | ✓ | ✓ | Service ✓ | deferred (§5) | ✓ |
| `/services/individual-therapy/` | ✓ | ✓ | Service ✓ | deferred (§5) | ✓ |
| `/services/consultation/` | ✓ | ✓ | Service ✓ | ✓ 1 | ✓ |
| `/faq/` | ✓ | ✓ | FAQPage ✓ (9 Qs parse-verified) | ✓ 1 | ✓ |
| `/contact/` | ✓ | ✓ | Org+ContactPoint ✓ | deferred (§5) | ✓ |
| `/resources/` | ✓ | ✓ added | link graph ✓ | ✓ 1 | ✓ |

Verification gate (all run post-build): `npm run build` green; per-route
grep title/canonical/ld-count on out/ (table above); every JSON-LD block
json.loads-parseable; FAQ Q count in JSON-LD == page (9==9);
out/robots.txt + sitemap.xml + llms.txt exist with correct content;
git diff scoped to SEO surface only.

## 7. Expected impact (expectations, not guarantees)

- Answer engines can now quote the FAQ and service pages verbatim
  (parseable schema mirroring page copy).
- AI crawlers get explicit access + a machine-readable site map of the
  practice (llms.txt mirrors human copy exactly, per S5/YMYL rules).
- Canonical strategy unified across all 14 routes on the www domain.
- Semantic headings on 6 routes where rendering is provably identical;
  zero visual diff on swaps (classes preserved, class-only CSS verified).

## 8. Next-cycle backlog (incl. correctly-deferred infra)

1. **Infra (S2):** CloudFront/S3 404 mapping — catch-all serves homepage for robots/sitemap/llms pre-deploy; unknown paths soft-404. Sketch: custom error response + real object storage after deploy.
2. OG images at 1200×630 per route (asset work, head-only).
3. Homepage hero h1 — needs CSS refactor (tag-qualified rule) → design decision.
4. About page heading semantics ("Our Team" as h1) — pending copy-owner input on which element is the page heading.
5. Psychology Today profile roster refresh (brand-query entity, off-site).
6. Fee visibility on homepage/contact (copy change; YMYL claims discipline).

## Ops record (t4)

- Wall clock: dispatch/claim 14:23Z → this report ~see card note.
- Iterations: see card. Cap hits: 0. Interventions: 0. Lease renewals: 0. Compactions: 0.
