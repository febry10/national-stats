# Statistik Nusantara — Indonesia in Numbers

An original, static national statistics portal for Indonesia: population, economy,
all 38 provinces and social indicators, with hand-rolled SVG charts and a fully
working province explorer (search, island-group filter, sortable columns and a
detail panel). Every figure carries its source and year; data are the published
BPS – Statistics Indonesia figures, rounded for readability. This is an independent
educational site, not affiliated with BPS or any government body.

## Layout

- `app/` — the site itself: plain static files, no build step, no network requests.
  `index.html` plus one file per job: `data.js` (the figures), `charts.js` (SVG chart
  helpers), `views.js` (the five sections), `main.js` (hash router), `style.css`.
- `main.ts` — the hand-in program (Node 22, standard library only): copies `app/` and
  `screenshots/` to the output directory and writes `dossier.json` with the vendored
  make.fun library.
- `screenshots/` — four renders of the site (overview, provinces, economy, phone).
- `serve.ts` — a tiny local static server for development.

## Run it locally

```sh
node serve.ts            # serves app/ at http://localhost:8080
```

## License

MIT — see `LICENSE`.
