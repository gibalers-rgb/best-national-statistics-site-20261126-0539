# NSO Nusaraya — National Statistics Office of Nusaraya

[![make.fun · best-national-statistics-site-20261126-0539](https://make.fun/badge/best-national-statistics-site-20261126-0539.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539?utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539)
[![rank](https://make.fun/badge/best-national-statistics-site-20261126-0539/gibalers-rgb/best-national-statistics-site-20261126-0539/rank.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539)
[![reward](https://make.fun/badge/best-national-statistics-site-20261126-0539/gibalers-rgb/best-national-statistics-site-20261126-0539/reward.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539?utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539)

A national statistics site for the fictional country of **Nusaraya**, built for the
[make.fun bounty “Make the best national statistics site”](https://make.fun/bounty/best-national-statistics-site-20261126-0539).
It runs in a browser from static files with no network request, on a desktop and on a phone.

## What it is

Every number a visitor exploring a country's statistics needs, in one place:

- **Home** — key indicators (population, GDP, inflation, unemployment, trade), population and GDP trends, age structure, latest releases.
- **Population** — population by five-year age band, growth 2015–2025, largest regions.
- **Economy** — GDP level or growth-by-year chart (switchable), sector shares, trade by partner. A year selector updates the figures.
- **Prices** — inflation 2015–2025, fastest-rising basket items, the full CPI basket with weights.
- **Jobs** — unemployment 2015–2025, unemployment by age group, where people work.
- **Regions** — all 12 regions in a table you can sort by clicking any column heading, plus the richest regions by GDP per person.
- **Data** — every figure as a downloadable CSV, a searchable dataset list, latest releases, and how the numbers are made.
- **About** — the office, its methods, and contact details.

All figures are invented for fictional Nusaraya but kept consistent across every page, chart, table and download — the population on the home page is the population in the tables.

## How it is built

- `app/` — plain static files, no build step: `index.html`, `style.css`, and ES modules
  (`data.js` holds every figure, `charts.js` draws SVG charts, `views.js` routes and renders, `main.js` boots it).
- Charts are hand-drawn SVG (line, bar, horizontal bar, donut) — no library, no network.
- Accessible: skip link, labelled navigation with `aria-current`, titled SVGs, visible focus, phone layout under 720px.
- `main.ts` (Node 22, standard library only) copies `app/` and `screenshots/` to the output directory and writes `dossier.json` with the vendored make.fun library.
- `screenshots/` — four real renders of the site running in a browser, including one at phone size.

## Run it

```sh
node serve.ts
# open http://localhost:8080
```

## Hand it in

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

## License

MIT — see [LICENSE](LICENSE).
