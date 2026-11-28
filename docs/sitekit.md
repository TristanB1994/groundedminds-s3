# Grounded Minds on sitekit

`site/` is groundedminds.ca rebuilt as a [sitekit](https://github.com/rootstack-ai/sitekit)
site: typed content records, a page composition and brand tokens, rendered to
static HTML by sitekit's Dioxus components. It is the first real site ported to
sitekit.

**Nothing here deploys yet.** The Next.js app (`pages/`, `src/`) and the deploy
workflows are unchanged: pushes to `dev` and `main` still build and ship the
Next.js site. Switching the workflows to sitekit is a later, separate change.

## Layout

| Path | What it is |
|---|---|
| `site/brief.json` | Requirements: audience, required routes, page budget, healthcare rule pack, forbidden phrases |
| `site/design.json` | Brand tokens (sage green `#bed6b3`, Open Sans) |
| `site/runtime.json` | Base URL `https://www.groundedminds.ca`, `en-CA`, static rendering |
| `site/composition.json` | The 15 pages, their sections, navigation and the footer crisis notice |
| `site/content/*.json` | Records: business, services, people, FAQ, copy, actions, media, page metadata |
| `site/assets/` | Resized images (originals are still in `public/`) |
| `site-changes/` | Change sets applied to the site, in order. `0001` is the port itself |

The routes are the same as the Next.js site (`/about/angieblandford/`,
`/services/ocd/` and so on), so existing links and search results keep working.

## Build and check

sitekit is pinned at `64bcd5237cb2d565cfe427959b0022a4da1ced1c`. The repository
is private, so Cargo needs your Git credentials:

```bash
CARGO_NET_GIT_FETCH_WITH_CLI=true cargo install --locked \
    --git https://github.com/rootstack-ai/sitekit \
    --rev 64bcd5237cb2d565cfe427959b0022a4da1ced1c sitekit-cli

sitekit build site --out /tmp/gm-preview          # render a preview
python3 -m http.server -d /tmp/gm-preview 8000    # look at it
sitekit evaluate site                             # every check
```

## Why it is not releasable yet

`sitekit evaluate site` fails four checks. All four are review gates, and none
of them is a rendering bug:

| Check | Why it fails | What clears it |
|---|---|---|
| `contract.approval` | Every record is `draft`. An agent wrote them | A reviewer reads them: `sitekit review` |
| `pack.healthcare.credentials` | The 9 credentials (RSW, RP(Q), degrees) are marked unverified. The healthcare pack hides unverified credentials | Check each one against the public register (OCSWSSW, CRPO), then set `verified: true` |
| `tech.content_parity` (`parity.leak`) | Natasha's unverified MACP credential matches the general MACP sentence in the FAQ and on `/services/` | Clears when that credential is verified |
| `tech.metadata` (`meta.noindex`) | Pages with unapproved records are marked `noindex` | Clears with approval |

Releasing then follows sitekit's flow (`approve` with a signing key, then
`publish`). The person who approves must not be the one who wrote the change.

## Decisions to review

The port keeps the copy word for word, except:

- **Credentials are no longer in the copy.** Roles say "Therapist" or "Founder and
  Clinical Director". The RSW and RP(Q) titles, degrees and colleges are credential
  records, so they appear once they are verified. Danielle's "Psychotherapist"
  title is regulated in Ontario, so it waits for verification too.
- **Natasha's meta description was wrong.** It called her a Registered Social Worker.
  Her own page says Registered Psychotherapist (Qualifying) with CRPO. The new
  description states neither.
- **The business e-mail and phone appear only in the business record.** sitekit
  rejects contact facts repeated in other records, so the payment FAQ now points to
  the contact page instead of repeating the address.
- **Typos fixed:** "panic atacks", "Scrupolosity", "wwww.cmha.ca".
- **Open question:** the home page says the practice serves adults, the FAQ says
  teens and adults. The brief says "people in Ontario" until that is settled.

## Dropped, because sitekit has no component for it yet

These are gaps in sitekit, reported back to the library rather than worked around:

- Links inside prose. Non-crisis resources on `/resources/` show their web
  addresses as plain text. Crisis help keeps a working "Call or text 988" link.
- Images inside a service page: the OCD-cycle diagram, the anxiety-vs-disorder
  diagram and the decorative photos on service pages.
- Photos on team cards (headshots appear only on each therapist's own page).
- Links from team cards to profile pages. `/about/` uses one call to action per
  therapist instead.
- A person page component. Each profile page repeats the therapist's name in a
  copy heading.
- Pronouns on person records. They are in the profile hero text.
- Quotes. The Kahlil Gibran quote on the home page is gone.
- Social profile links (Instagram, Facebook, TikTok) and the PsychologyToday and
  register links.
- Navigation submenus. The menu is flat: Home, About, Services, FAQ, Resources,
  Contact.
- Open Graph tags and the `MedicalBusiness` and `Person` JSON-LD from
  `src/data/seoSchema.js`. sitekit emits `Organization` and `FAQPage` JSON-LD only.
- Web fonts. The script heading font (Petit Formal Script) is not loaded. sitekit
  allows no remote resources and has no self-hosted font support.
