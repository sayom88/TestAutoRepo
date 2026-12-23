# TestAutoRepo

Playwright + TypeScript page object framework for the [Aerolumen Air demo site](https://tourmaline-pixie-b5c3f3.netlify.app/), run on every pull request to `main`.

## Run it

Needs Node.js 22 or later and Google Chrome.

```bash
npm ci
npm test                 # run in the background
npm run test:headed      # watch it in Chrome
npm run report           # open the last HTML report
```

## What it tests

A guest searches one-way fares for 1 adult in Economy, for today's date, and lands on matching fare results. Routes: DEL to BOM, and BOM to DEL. Add more in `test-data/routes.ts`.

## Layout

| Path | Purpose |
| --- | --- |
| `pages/` | Page objects: locators and actions |
| `fixtures/` | Gives each test its page objects |
| `test-data/` | Airports and routes |
| `utils/` | Today's date in the chosen time zone |
| `tests/` | Test specs |
| `.github/` | CI workflow and PR template |

## The site's changing layouts

The site rewords its search form on every load. The HTML report records the layout used by each test. To replay one:

```bash
LAYOUT=chaos-880594 npm test
```

`LAYOUT=bug npm test` turns on the site's built-in defect, which searches the wrong destination. DEL to BOM should fail there.

## Settings

| Variable | Default |
| --- | --- |
| `BASE_URL` | the demo site |
| `TIMEZONE` | `Asia/Kolkata` |
| `LAYOUT` | random on each load |

See [CONTRIBUTING.md](CONTRIBUTING.md) for the branch, PR and merge process.
