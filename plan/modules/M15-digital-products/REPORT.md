# Report: M15 Digital products

| | |
|---|---|
| Stage | building |
| Last gate passed | none |
| Owner | Filip |
| Branch | `feature/m15-digital-products` |
| Last commit | — |
| Last updated | 2026-12-10 |

## Next step
Merge the M15 pull request (Filip's paths only, D45) when `site-ci` is green, then check `/proizvodi/u-ritmu-vremena-2027/` and `/en/products/u-ritmu-vremena-2027/` live. Gorica sets the final price and the refund policy on Gumroad and starts Google Alerts on the guide's title (M15-07).

## Done
- 2026-12-09: plan written from D64 (Srdjan's answers to P08).
- 2026-12-10, M15-01: Gorica's Gumroad account (individual, bank payout in RSD to her account), product "Astrološki vodič za 2027" at `https://astromicroscope.gumroad.com/l/typzmt`; "Stamp this PDF with buyer information" on; Gorica's description with the terms of purchase at the end; receipt email with her own Serbian message and the button "Preuzmi vodič". Not on Discover (Gumroad lists a product there only after eligibility; we do not apply).
- 2026-12-10, M15-02: footer "© Gorica Vićentijević · astromicroscope.com · Licencirano za ličnu upotrebu, deljenje zabranjeno" added to all 150 pages of the PDF (Crimson Text 5.6 pt under the page number; lighter gold on the 14 dark pages), no password, 4,451,348 bytes (original 4,354,371). Checked: the text is on every page (`pdftotext`), and Gumroad's stamping tool (`pdftk multistamp`) keeps it. The PDF is not in the repository.
- 2026-12-10, M15-03: no buyer bonus (Gorica's choice; D64 named it only as an example).
- 2026-12-10, M15-04: terms of purchase in Serbian and English (personal use, no forwarding or resale, copyright, refunds only if the file cannot be downloaded or opened, Gumroad as the seller) on the product page and in the Gumroad description.
- 2026-12-10, M15-05: `/proizvodi/`, `/proizvodi/u-ritmu-vremena-2027/`, `/en/products/`, `/en/products/u-ritmu-vremena-2027/` (`data/products.ts`, `i18n/products.{json,ts}`, `components/sections/products/`); plain "Buy" link to Gumroad, no price (D50), no script, no CSP or Worker change; the English page says the guide is in Serbian; the education hub has a "Za preuzimanje / To download" block linking to the hub. Routes and strings stay in M15 files (`PRODUCTS_PATHS`, `productStrings`), not in `i18n/routes.ts` or `strings.ts`.
- 2026-12-10, M15-06: test purchase on Gumroad: receipt email arrived, the PDF downloaded, "Sold to <buyer email>" with the Gumroad logo on page 1, the footer on the inner pages (after the original was replaced by the footer file), refund done.
- 2026-12-10, M15-08: the sales record is Gumroad's dashboard and the CSV of each payout (Gorica keeps them).

## Not done
- Final price on Gumroad (Gorica) and the refund policy field set to match the terms.
- M15-07: Google Alerts on the guide's title (Gorica, after the page is live).
- A link to `/proizvodi/` in the main navigation would need M03 (Srdjan); for now the hub is reached from the education page.

## Problems and blockers
- None. A crossed-out "was 129" price was dropped: the guide was never sold at that price, so it would mislead buyers, and D50 keeps prices off the site; an introductory price can be said on Gumroad only.

## Decisions taken in this module
- D64 (2026-12-09): Gumroad now, our own shop only after registration; terms of purchase on product pages as an exception to D33.

## Requests to other modules
- M08: the "Digitalni proizvodi" card on the education hub links to `/proizvodi/` once it exists (Filip makes the change in M15-05).

## Test evidence
| Check | Result | Date |
|---|---|---|
| `npm run build` (includes `check-content`) | 80 page(s) built (+4: the products hub and the guide, sr and en) | 2026-12-10 |
| `npm test` | pass 50, fail 0 | 2026-12-10 |
| `npm run test:html` | 0 errors | 2026-12-10 |
| `npm run test:seo` | 80 pages, 0 failures | 2026-12-10 |
| `npm run test:axe` | 80 pages, 160 views (360 px, 1440 px), 0 failures | 2026-12-10 |
| Gumroad test purchase (M15-06) | email, download, stamp on page 1, footer, refund | 2026-12-10 |
| `check-docs` | 0 problems | 2026-12-10 |
| `check-docs` | 0 problems | 2026-12-09 |
