# Report: M15 Digital products

| | |
|---|---|
| Stage | building |
| Last gate passed | none |
| Owner | Filip |
| Branch | `feature/m15-prirucnici` |
| Last commit | `88f73a8` (PR #85, promotion) |
| Last updated | 2026-12-27 |

## Next step
Filip publishes the twelve handbooks on Gumroad (they are drafts) and checks that each link `astromicroscope.gumroad.com/l/<znak>-2027` opens, above all `skorpija-2027`; then Srdjan reviews `feature/m15-prirucnici` (it touches his header, home pages and horoscope sign page, D45). Gorica sets the refund policy on Gumroad and starts Google Alerts (M15-07).

## Done
- 2026-12-09: plan written from D64 (Srdjan's answers to P08).
- 2026-12-10, M15-01: Gorica's Gumroad account (individual, bank payout in RSD to her account), product "Astrološki vodič za 2027" at `https://astromicroscope.gumroad.com/l/typzmt`; "Stamp this PDF with buyer information" on; Gorica's description with the terms of purchase at the end; receipt email with her own Serbian message and the button "Preuzmi vodič". Not on Discover (Gumroad lists a product there only after eligibility; we do not apply).
- 2026-12-10, M15-02: footer "© Gorica Vićentijević · astromicroscope.com · Licencirano za ličnu upotrebu, deljenje zabranjeno" added to all 150 pages of the PDF (Crimson Text 5.6 pt under the page number; lighter gold on the 14 dark pages), no password, 4,451,348 bytes (original 4,354,371). Checked: the text is on every page (`pdftotext`), and Gumroad's stamping tool (`pdftk multistamp`) keeps it. The PDF is not in the repository.
- 2026-12-10, M15-03: no buyer bonus (Gorica's choice; D64 named it only as an example).
- 2026-12-10, M15-04: terms of purchase in Serbian and English (personal use, no forwarding or resale, copyright, refunds only if the file cannot be downloaded or opened, Gumroad as the seller) on the product page and in the Gumroad description.
- 2026-12-10, M15-05: `/proizvodi/`, `/proizvodi/u-ritmu-vremena-2027/`, `/en/products/`, `/en/products/u-ritmu-vremena-2027/` (`data/products.ts`, `i18n/products.{json,ts}`, `components/sections/products/`); plain "Buy" link to Gumroad, no price (D50), no script, no CSP or Worker change; the English page says the guide is in Serbian; the education hub has a "Za preuzimanje / To download" block linking to the hub. Routes and strings stay in M15 files (`PRODUCTS_PATHS`, `productStrings`), not in `i18n/routes.ts` or `strings.ts`.
- 2026-12-10, M15-06: test purchase on Gumroad: receipt email arrived, the PDF downloaded, "Sold to <buyer email>" with the Gumroad logo on page 1, the footer on the inner pages (after the original was replaced by the footer file), refund done.
- 2026-12-10: PR #84 (product pages) merged as `c748bc5` and live on `astromicroscope.com`.
- 2026-12-10, promotion (Srdjan asked for the guide to be impossible to miss): a gold "Vodič 2027 / Guide 2027" button next to "Počni da učiš" in the header (from 1280 px) and in the home hero ("Astrološki vodič 2027"), a gold strip "Novo: …" above the header below 1280 px, a Midnight band with the cover under the home hero ("Kupi vodič" to Gumroad and "Pogledaj vodič"), a box with the cover on all 12 horoscope 2027 sign pages in both languages, and "Digitalni proizvodi / Digital products" in gold in the footer. Components `GuideButton.astro` and `GuidePromo.astro` in `components/sections/products/`, strings `promo*` in `i18n/products.json`; English says the guide is in Serbian; no price (D50); the glow stops with reduced motion; the strip and header button are hidden on the product pages.
- 2026-12-10, offer pop-up (Srdjan's idea, gentle version agreed with Filip): a native `<dialog>` on the home page only (sr and en), with the cover, "Tvoja 2027, mesec po mesec", "Kupi vodič", "Pogledaj vodič" and "Ne sada". It opens once per browser (localStorage, wrapped in try/catch), after 8 seconds or once the visitor scrolls past 60% of the first screen, not in a hidden tab or on a screen lower than 420 px, never on the horoscope, article or product pages (Google's guidance on intrusive interstitials: a dialog that covers the content on arrival from search can cost rankings). Closes with ×, Escape, a click beside it or "Ne sada"; focus goes to × and returns afterwards; the entrance animation stops with reduced motion; `?no-offer` in the address suppresses it. `GuideModal.astro`, strings `modal*`; its inline script is hashed into the CSP by the build like the menu script.
- 2026-12-11: PR #85 (promotion of the guide) merged as `88f73a8`.
- 2026-12-20 (outside this repository): Gorica's twelve sign handbooks for 2027, "<Znak> 2027: priručnik za tvoju godinu", A5 PDF, 55 pages (Ovan) or 56, made and approved by Gorica; set up on Gumroad as drafts at `astromicroscope.gumroad.com/l/<znak>-2027` with the "Znak i podznak" discount for two or more. The PDFs stay out of the repository.
- 2026-12-27, the handbooks on the site: a page per sign at `/proizvodi/<znak>-2027/` and `/en/products/<znak>-2027/` (24 pages): a hero in the colour of the sign with the cover, the motto and "Kupi priručnik", "Tvoja 2027. u dvanaest reči" (the word for each month from page 5), Gorica's letter from page 3 and the task for the year (Serbian page; the English page has a short summary and says the handbook is in Serbian), three real pages (5, 7, 21) that open full size, what is inside, a second "Buy" with the discount note, the other eleven signs and the big guide. The hub `/proizvodi/` is now a shelf of all twelve covers ("Koji si znak?") above the guide band. Promotion: on each horoscope sign page a box with that sign's handbook instead of the guide box; a home band with all twelve covers under the guide band; the pop-up asks "Koji si znak?" with the twelve covers and a link to the guide (new localStorage key, so it shows once more); the gold header button and strip ("Priručnici 2027") lead to the hub. Data `data/products.handbooks.ts`, images `components/sections/products/prirucnici/` (cover, pages 5, 7, 21 and a 1200x630 share image per sign, 2.7 MB in all), colours in `prirucnici/colors.css` through `data-hb` (the CSP blocks inline style attributes). No price (D50).
- 2026-12-10, M15-08: the sales record is Gumroad's dashboard and the CSV of each payout (Gorica keeps them).

## Not done
- M15-07: Google Alerts on the guide's title (Gorica, after the page is live).
- The refund policy field on Gumroad (Gorica) and the Gumroad profile picture (Gorica's logo instead of the default avatar).
- Publish the twelve handbooks on Gumroad before the handbook pull request is merged (Filip); the bundle of all twelve is not on the site until it exists on Gumroad; at 7.99 € a handbook (Gorica, 2026-12-27; the price lives on Gumroad only, D50) the 99 € bundle planned on 2026-12-20 would cost more than twelve single handbooks (95.88 €), so it needs a new price.

## Problems and blockers
- None. A crossed-out "was 129" price was dropped: the guide was never sold at that price, so it would mislead buyers, and D50 keeps prices off the site; an introductory price can be said on Gumroad only.

## Decisions taken in this module
- D64 (2026-12-09): Gumroad now, our own shop only after registration; terms of purchase on product pages as an exception to D33.

## Requests to other modules
- M03 and M05 (Srdjan): the promotion adds the guide button and strip to `shell/Header.astro`, the button to `home/Hero.astro`, the band to `pages/index.astro` and `pages/en/index.astro`, the products link to `shell/Footer.astro`, the offer pop-up to both home pages, and the box to `sections/horoscope/SignPage.astro`; needs his review (D45).
- M03, M05 and M07 (Srdjan), 2026-12-27: the handbook pull request changes the header button and strip (to the hub), adds the handbook band to both home pages, and puts `HandbookPromo` in place of the guide box on `sections/horoscope/SignPage.astro`; needs his review (D45).
- M08: the "Digitalni proizvodi" card on the education hub links to `/proizvodi/` once it exists (Filip makes the change in M15-05).

## Test evidence
| Check | Result | Date |
|---|---|---|
| `npm run build` (includes `check-content`) | 80 page(s) built (+4: the products hub and the guide, sr and en) | 2026-12-10 |
| `npm test` | pass 50, fail 0 | 2026-12-10 |
| `npm run test:html` | 0 errors | 2026-12-10 |
| `npm run test:seo` | 80 pages, 0 failures | 2026-12-10 |
| `npm run test:axe` | 80 pages, 160 views (360 px, 1440 px), 0 failures | 2026-12-10 |
| Promotion: `npm run build` | 80 page(s) built | 2026-12-10 |
| Promotion: `npm test` / `test:html` | pass 50, fail 0 / 0 errors | 2026-12-10 |
| Promotion: `test:seo` / `test:axe` | 80 pages, 0 failures / 160 views, 0 failures | 2026-12-10 |
| Offer pop-up: Playwright at 375 and 1440 px (sr, en) | closed on load; opens on scroll and after 8 s; focus on ×; Escape and a click beside it close it; not shown again after reload | 2026-12-10 |
| Offer pop-up: axe-core on the open dialog (WCAG 2.2 AA, best practice) | 0 violations at 375 and 1440 px | 2026-12-10 |
| Promotion: screenshots | home at 375, 1024, 1280, 1440 px (sr, en); sign page at 375 and 1440 px | 2026-12-10 |
| Handbooks: `npm run build` | 104 page(s) built (+24 handbook pages) | 2026-12-27 |
| Handbooks: `npm test` / `test:html` / `check-docs` | pass 50, fail 0 / 0 errors / 0 problems | 2026-12-27 |
| Handbooks: `test:seo` / `test:axe` | 104 pages, 0 failures / 208 views (360 and 1440 px), 0 failures | 2026-12-27 |
| Handbooks: pop-up (Playwright 375 and 1440 px, axe on the open dialog) | opens on scroll and after 8 s, closes with Escape and a click beside it, once per browser; 0 violations | 2026-12-27 |
| Handbooks: screenshots | hub 390 and 1440 px, handbook pages (Ovan 1440, Rak 390, Lav en 1440), sign boxes, home band, pop-up | 2026-12-27 |
| Gumroad test purchase (M15-06) | email, download, stamp on page 1, footer, refund | 2026-12-10 |
| `check-docs` | 0 problems | 2026-12-10 |
| `check-docs` | 0 problems | 2026-12-09 |
