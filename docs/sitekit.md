# The development site is built with sitekit

The development deployment renders [`site/`](../site) with
[sitekit](https://github.com/rootstack-ai/sitekit) (private), a Rust and Dioxus
library. The output is static HTML and CSS with no JavaScript.

## Two sources, for now

| Environment | Branch | Source |
|---|---|---|
| Development | `dev` | `site/` (sitekit) |
| Production | `main` | `pages/`, `src/`, `public/` (Next.js, unchanged) |

Until production moves, **a content change has to be made in both places**.
`deploy-main.yml` still builds Next.js, so merging `dev` into `main` does not
change what production serves.

## One-time setup

The workflows need to read the private library. Add a repository secret named
`SITEKIT_TOKEN`: a fine-grained GitHub token limited to the
`rootstack-ai/sitekit` repository with read-only access to contents. Without it
the build stops before Terraform or S3 are touched. The token expires; renew it
when the fetch step starts failing.

## Pipeline

`.github/actions/build-site` installs the pinned sitekit commit, renders the
site, opens every page in Chromium at phone and desktop width, and runs
`sitekit evaluate --preview`.

- Pull requests into `dev`: build and check only.
- Pushes to `dev`: build and check, then the same `terraform apply` as before,
  then `aws s3 sync --delete` of the rendered files to `groundedminds-dev`.

## Editing

| File in `site/` | Holds |
|---|---|
| `content/*.json` | Copy, people, FAQ, buttons, images, page titles and descriptions |
| `composition.json` | Pages, sections, menu, header and footer |
| `design.json` | Colours, fonts and style |
| `assets/` | Images, icons and the heading font ([licence](../licenses/petit-formal-script-OFL.txt)) |

Rules for people and agents are in [`site/AGENTS.md`](../site/AGENTS.md). Email,
phone and address live only in `content/business.json`.

```bash
sitekit build site --out /tmp/preview
python3 -m http.server -d /tmp/preview 8000
```

## Approval

Every record is `in_review`: it was copied from the existing site and nobody has
approved it in sitekit. The pages therefore carry `noindex`, which suits a
development host. A production release needs `sitekit review`, a signed
approval and `sitekit publish`.

## Differences from the Next.js site

Wording was copied as it was, including typos. These differ on purpose or because
of the library:

- Banner headings are black, and green text is darker, for contrast.
- The booking calendar embedded on the contact page is now a link to Jane.
- The footer also shows the business name and email. The back-to-top arrow is a
  text link.
- Images that were CSS backgrounds have new short alt text. Large photos were
  resized to at most 2000 px or recompressed.
- The small-screen menu leaves out Clinical Consultation, matching the desktop
  menu.
- Two resource links changed from `http` to `https`
  (`dcontario.org`, `costi.org`). Neither was opened to confirm it.
- Structured data gives the country as `Canada`, not `CA`.
