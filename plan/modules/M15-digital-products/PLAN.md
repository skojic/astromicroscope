# M15 Digital products

| | |
|---|---|
| Owner | Filip (product page and content); Srdjan (anything in the Worker, none in this plan) |
| Needs first | D64; Gorica's final PDF of the 2027 guide; Gorica's Gumroad account with the identity check done |
| Size | S |
| Specs | `specs/01-sitemap.md` (`/proizvodi/`, `/en/products/`), `plan/contracts.md` §1 and §4, `plan/p08-digital-products.md`, D64 |
| Branch | `feature/m15-digital-products` |

## Goal
A visitor finds Gorica's guides on the site in Serbian and English, reads what they get and the terms, and buys through a "Buy" link to Gumroad. Gumroad takes the payment, sends the PDF stamped with the buyer's email, and pays Gorica. Gorica checks nothing by hand.

## Scope
- In: the Gumroad product (set up with Gorica), the PDF footer, the product hub and product pages in both languages, the terms of purchase block, a test purchase, the piracy routine.
- Out (D64): our own checkout, bank, fiscal receipts, webhook, D1, R2 and Cloudflare Workers Paid. They come only with option B, after Gorica registers and if sales justify it, in a new plan. Gumroad Discover (30% fee). DRM and PDF passwords. Any form or data collection on our site for the purchase.

## Inputs
- D64 (Srdjan's answers), `plan/p08-digital-products.md` (the options and sources).
- From Gorica: the PDF, the price, the description and cover, the buyer bonus she chooses, her Gumroad account.
- `docs/sadrzaj/02-edukacija.md` row 3 (the "Digitalni proizvodi" card on the education hub, M08, links to the hub).

## Deliverables
| Path | What |
|---|---|
| `site/src/data/products.ts` | product list: slug, `translationKey`, title, description, price and currency as on Gumroad, the Gumroad URL, cover image, both languages |
| `site/src/i18n/products.json`, `products.ts` | interface strings and the terms of purchase, both languages |
| `site/src/components/sections/products/` | hub and product page bodies (one body for both languages, D63) |
| `site/src/pages/proizvodi/`, `site/src/pages/en/products/` | route files that pass `lang` |
| the Gumroad product | set up as in M15-01, outside the repository |
| `plan/modules/M15-digital-products/REPORT.md` | evidence |

## Tasks
| ID | Task | Notes |
|---|---|---|
| M15-01 | **Gumroad account and product** with Gorica | Identity check (ID card and proof of address in Serbia, no company); bank payout to her personal account; check the real payout minimum and pick the schedule (weekly, monthly or quarterly; at least a 7-day hold); product not on Discover; "Stamp PDFs with the buyer information" on; refund policy set; the description carries the same terms as the site |
| M15-02 | **Footer in the PDF** on every page: "© Gorica Vićentijević · astromicroscope.com · Licencirano za ličnu upotrebu, deljenje zabranjeno" | Added in Gorica's source document, or by Filip to the exported PDF; the PDF has no password; check every page |
| M15-03 | **Buyer bonus**, chosen by Gorica | For example updates to the guide during 2027 (Gumroad lets buyers download the new file), or a discount on an analysis with the order number; written on the product page and in the Gumroad description |
| M15-04 | **Terms of purchase text**, Serbian and English | We write it (D64): personal use only, no forwarding or resale, copyright reserved, the refund policy, Gumroad is the seller and handles payment and buyer data. Shown only on product pages (exception to D33) |
| M15-05 | **Product data and pages** | `/proizvodi/` hub and `/proizvodi/<slug>/` page, `/en/products/` mirror; plain "Buy" link to the Gumroad product (no script, no CSP or Worker change); `Page.astro` props for SEO; the education hub card links to the hub |
| M15-06 | **Test purchase before publishing** | Buy the guide, get the email, download, see the stamp on page 1 and the footer on every page, then refund; record the result in the report |
| M15-07 | **Piracy routine** with Gorica | Google Alerts on the guide's title; takedown requests for copies; Gumroad's "Reporting piracy of your products" |
| M15-08 | **Sales records** | Gorica keeps the payout CSVs from Gumroad (fees and buyers); nothing on our side |

## Acceptance criteria
- [ ] M15-01 done: the product is live on Gumroad, not on Discover, stamping on, refund policy set, Gorica's identity check passed.
- [ ] Every page of the sold PDF carries the footer; the PDF opens without a password.
- [ ] `/proizvodi/`, `/proizvodi/<slug>/`, `/en/products/` and `/en/products/<slug>/` build, link to each other and to the right Gumroad product; the terms block is on each product page in its language.
- [ ] Our site sets no new cookie and collects no data for the purchase; no change to headers or the Worker.
- [ ] The test purchase (M15-06) passed end to end, including the refund.
- [ ] The pull request is green (`site-ci`: tests, build, HTML, browser check, SEO; G1 in `testing/gates.md`), both languages render, no placeholder text.

## Risks
- Gumroad can hold or suspend an account; the guide's file stays with Gorica, so it can move to another platform.
- The stamp shows the buyer's email on the first page only; the footer on every page and the bonus carry the rest of the protection. A PDF can always be shared; the goal is to make buying worth more than a copy.
- Prices on Gumroad are in a foreign currency (USD or EUR); Serbian buyers see the conversion on their card.
- Payouts are Gorica's personal income from abroad; reporting and paying the tax on it is hers, outside this module.
- The payout minimum may be higher than the help page's RSD 3,000; checked in M15-01.
