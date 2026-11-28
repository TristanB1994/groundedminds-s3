# Grounded Minds on sitekit

`site/` is groundedminds.ca rebuilt as a [sitekit](https://github.com/rootstack-ai/sitekit)
site: typed content records, a page composition and brand tokens, rendered to
static HTML by sitekit's Dioxus components. It is the first real site ported to
sitekit, and it follows the layout and styling of the live site at
dev.groundedminds.ca.

**Nothing here deploys yet.** The Next.js app (`pages/`, `src/`) and the deploy
workflows are unchanged: pushes to `dev` and `main` still build and ship the
Next.js site. Switching the workflows to sitekit is a later, separate change.

## Layout

| Path | What it is |
|---|---|
| `site/brief.json` | Requirements: audience, required routes, 300 KB page budget, healthcare rule pack, forbidden phrases |
| `site/design.json` | Brand: sage `#bed6b3`, Open Sans with uppercase letter-spaced headings, Petit Formal Script page titles, centred text, round portraits |
| `site/runtime.json` | Base URL `https://www.groundedminds.ca`, `en-CA`, static rendering |
| `site/composition.json` | The 15 pages, their sections, navigation with submenus, the Book now header button and the footer crisis notice |
| `site/content/*.json` | Records: business, services, people, FAQ, copy, quotes, actions, media, page metadata |
| `site/assets/` | Resized images (WebP and JPEG; originals stay in `public/`) and self-hosted fonts |
| `site-changes/` | Change sets applied to the site, in order |
| `docs/font-licenses/` | SIL Open Font License texts for the bundled fonts |

Change sets so far:

1. `0001-port-from-nextjs.json`: the content of all 14 routes, same URLs.
2. `0002-layout-parity.json`: the live site's layout. Photo banners, accent
   title bands, the four-prompt grid on the home page, the Kahlil Gibran quote,
   portraits linking to profile pages, the OCD-cycle and anxiety diagrams,
   clickable resource links and phone numbers, submenus, and the mailing
   address and social profiles in the footer.

## Build and check

This needs sitekit with brand and layout support: branch
`feat/brand-and-layout-components`, commit
`4fa636842b3af6dccb7251b122e1bcd86b518d86`, until that is merged. The repository
is private, so Cargo needs your Git credentials:

```bash
CARGO_NET_GIT_FETCH_WITH_CLI=true cargo install --locked \
    --git https://github.com/rootstack-ai/sitekit \
    --rev 4fa636842b3af6dccb7251b122e1bcd86b518d86 sitekit-cli

sitekit build site --out /tmp/gm-preview          # render a preview
python3 -m http.server -d /tmp/gm-preview 8000    # look at it
sitekit evaluate site                             # every check
```

## Why it is not releasable yet

`sitekit evaluate site` fails four checks. All four are review gates, and none
of them is a rendering bug:

| Check | Why it fails | What clears it |
|---|---|---|
| `contract.approval` | Every record is `in_review`. An agent proposed them | A reviewer reads them: `sitekit review` |
| `pack.healthcare.credentials` | The 9 credentials (RSW, RP(Q), degrees) are marked unverified. The healthcare pack hides unverified credentials | Check each one against the public register (OCSWSSW, CRPO), then set `verified: true` |
| `tech.content_parity` (`parity.leak`) | Natasha's unverified MACP credential matches the general MACP sentence in the FAQ and on `/services/` | Clears when that credential is verified |
| `tech.metadata` (`meta.noindex`) | Pages with unapproved records are marked `noindex` | Clears with approval |

Everything else passes, including the browser check: 15 pages at 390 and 1280
px, light and dark, no overflow, no broken images and no small targets.

Releasing then follows sitekit's flow (`approve` with a signing key, then
`publish`). The person who approves must not be the one who wrote the change.

## Decisions to review

The copy is word for word from the Next.js pages, except:

- **Credentials are no longer in the copy.** Roles say "Therapist" or "Founder and
  Clinical Director". The RSW and RP(Q) titles, degrees and colleges are credential
  records, so they appear once they are verified. Danielle's "Psychotherapist"
  title is regulated in Ontario, so it waits for verification too.
- **Natasha's meta description was wrong.** It called her a Registered Social Worker.
  Her own page says Registered Psychotherapist (Qualifying) with CRPO. The new
  description states neither.
- **The business e-mail and phone appear only in the business record.** sitekit
  rejects contact facts repeated in other records, so the payment FAQ points to
  the contact page instead of repeating the address.
- **Typos fixed:** "panic atacks", "Scrupolosity", "wwww.cmha.ca".
- **The page budget is 300 KB**, up from sitekit's 150 KB default, to fit the
  photo banners and the four font files (84 KB). The heaviest page is about 225 KB.
- **Open question:** the home page says the practice serves adults, the FAQ says
  teens and adults. The brief says "people in Ontario" until that is settled.

## Where it still differs from dev.groundedminds.ca

- Page titles on the sage band are dark, not white. White on this sage is about
  1.6:1 contrast; sitekit requires 4.5:1.
- Profile pages are titled with the full name ("Angie Blandford") rather than
  "Meet Angie".
- The About page shows the team as portraits linking to each profile, instead of
  repeating every full bio on one page.
- There is no hamburger menu. sitekit ships no scripts, so on phones the menu
  wraps and the submenus are hidden. The About and Services pages link to every
  page under them.
- No back-to-top button and no favicon.
- Three unused records from change set 0001 (`copy.angie`, `copy.danielle`,
  `copy.natasha`) are left in place rather than retired: their pronoun line now
  comes from the person records, and sitekit has no delete operation yet.
