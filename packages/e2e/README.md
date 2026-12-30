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

## Chart image snapshots

`tests/chart-snapshots.spec.ts` compares the chart with the PNGs in `tests/chart-snapshots.spec.ts-snapshots/`.
Font rendering differs between machines, so the baselines are Linux renders from the Playwright Docker image CI uses.
Run directly on a Mac, these tests write `-darwin` PNGs and fail (git ignores those). After an intended chart change,
regenerate the baselines from the repo root:

```sh
pnpm --filter ui build
docker run --rm --platform linux/amd64 --ipc=host -v "$PWD":/work -w /work/packages/e2e \
  mcr.microsoft.com/playwright:v1.65.1-noble npx playwright test chart-snapshots --update-snapshots
```

Look at the new PNGs before committing them. A failing CI run attaches the expected, actual and diff images to the
`playwright-report` artifact. Keep the image tag in sync with `@playwright/test`.
