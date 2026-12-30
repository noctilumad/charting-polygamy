# e2e

Playwright tests for the UI's critical flows, run against the static export in `apps/ui/out`
(served under `/charting-polygamy` by `serve-export.mjs`). Projects: desktop Chrome and a Pixel 7.

```sh
pnpm --filter ui build                     # the tests serve this build; rebuild after UI changes
pnpm --filter e2e exec playwright install chromium
pnpm --filter e2e test:e2e                 # add --ui to watch them run
```

Set `BASE_URL` (with the trailing slash, e.g. `https://thelinguist.github.io/charting-polygamy/`) to test a deployed site
instead. CI runs these in `.github/workflows/e2e.yml` and uploads the HTML report as the `playwright-report` artifact.
