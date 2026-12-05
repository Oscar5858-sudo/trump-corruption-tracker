# American Political Corruption Tracker

A single-page React app that presents a public, source-cited dataset of financial and ethics controversies. Built for [POIDH Bounty #1577](https://poidh.xyz/base/bounty/1577).

**Sources are cited for reference only. No source has endorsed or sponsored this project.**

## Stack

React 18, Vite, Tailwind CSS v3, lucide-react, framer-motion, react-parallax-tilt.

## Local development

```bash
npm install
npm run dev
```

Other scripts:

```bash
npm run build          # production build into dist/
npm run validate-data  # schema check on public/data.json (fails on any violation)
npm run make-og        # convert public/og.svg -> public/og.png (1200x630)
```

## Data schema

Each record in `public/data.json`:

| Field | Type | Notes |
|---|---|---|
| id | number | Unique. |
| event_date | string\|null | `YYYY-MM-DD`. Null shows "Date unknown" and sorts last. |
| date_precision | string | `day`, `month` or `year`. |
| report_date | string\|null | `YYYY-MM-DD`. Null hides the "Reported" line. |
| category | string | Crypto, Pardons, Emoluments, Stock Trading, Pay-to-Play, Institutional Abuse, and others. |
| status | string | Allegation, Documented Fact, Investigation, Official Finding, Lawsuit. |
| title | string | Shown verbatim. |
| description | string | Shown verbatim. |
| amount_usd | number\|null | Null hides the amount badge and sorts last in amount sorts. |
| amount_note | string\|null | Small print under the amount. |
| entities | string[] | Tag row; empty array hides it. |
| publisher | string\|null | Null shows "Source not named". |
| source_url | string\|null | http/https only; null shows "Source link pending". |
| source_type | string | primary-document, news, advocacy-research. |
| confidence | number | 1-5, shown as dots. |
| duplicate_of | number\|null | Non-null hides the record and excludes it from counts. |
| verified | boolean | false adds an "Unverified" badge. |

## How to add a record

1. Append a new object to `public/data.json` with a unique `id`.
2. Fill every field; use `null` where a value is genuinely unknown.
3. Run `npm run validate-data` and fix any reported problem.
4. Commit and push; the GitHub Actions workflow rebuilds and redeploys.

## How to update

Edit the relevant record in `public/data.json`, keep the text faithful to the cited source, run `npm run validate-data`, then commit and push.

## Deployment

Pushing to `main` triggers `.github/workflows/deploy.yml`, which validates the data, generates `og.png`, builds, and deploys to GitHub Pages. Pages must be set to **Source: GitHub Actions** once in repository Settings.

## Methodology and disclaimer

Records summarize publicly reported events with a link to the cited source and a confidence rating. Entries are not claims of proven wrongdoing; status labels distinguish allegations, documented facts, investigations, official findings and lawsuits. Citing a publisher does not imply its endorsement.

## License

MIT.
