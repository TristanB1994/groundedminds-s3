# Agent operating guide

This site is managed by sitekit. The contracts in this directory are the source
of truth. Rendered files are disposable: never edit them.

## The loop

| Stage | Command | What you produce |
|---|---|---|
| Discover | `sitekit capabilities`, `list <site> pages\|records\|requirements`, `components` | Understanding |
| Inspect | `sitekit inspect <site> <id>` | Only the records you need |
| Evaluate | `sitekit evaluate <site>` | Baseline report |
| Research | your own tools | Findings with sources. Findings are evidence, not facts |
| Plan and propose | write a change set (`sitekit schema change`), then `sitekit propose <site> change.json --out <candidate>` | A candidate |
| Verify | `sitekit plan --baseline <site> --candidate <candidate>` | Diff, risk, report |
| Hand off | give the reviewer the plan output and a preview | Stop here |

## Rules

1. Use the narrowest operation. Content work is `upsert_record`; do not touch code.
2. One fact, one record. Contact details live only in the business record.
3. Cite a source for every change. Say what is uncertain in `rationale`.
4. Never run `review`, `keygen`, `approve`, `publish` or `rollback`. Those belong
   to people who did not write the change.
5. Never edit `brief.json`, `design.json` or `runtime.json` to make a check pass.
   Propose requirement or component changes separately, in words.
6. `unverified` is not a pass. Report it as unverified.
7. If a component you need does not exist, say so. Do not work around the library.
