# P08 Selling e-books and guides: questions for Srdjan

Opened 2026-12-08 by Filip. Status: **waiting for Srdjan's advice**. Nothing is built yet. This file collects what Gorica asked for, what we found, the options, and the questions only Srdjan can answer. His answers become a decision (D-number) and, if we go ahead, a module plan.

## What Gorica asked for (2026-12-08)

Sell e-books and future guides on the site. The first product is her astrological guide for 2027.

1. Automatic purchase and payment: she does not check payments by hand.
2. Automatic delivery: after a confirmed payment the buyer gets an email with a download link for the PDF.
3. A personal watermark: every copy shows a unique order number on its pages.
4. PDF protection: limit copying and editing as far as technically possible.
5. The original PDF is never reachable through a public link.
6. Controlled download: a link that expires, and a way to send the buyer a new one.
7. Records of buyers and sales: orders, payments, revenue.
8. Terms of purchase: personal use only, no forwarding or resale.
9. Buyer data protection and payment security.

## The constraint

Gorica is **not registered** as a business (questionnaire 25: "not yet"; `plan/challenge.md` A9). She plans to register next year and wants the best way to earn from the guide until then.

What we found (not legal or tax advice, sources at the end):

- In Serbia, selling online is done by companies, entrepreneurs who keep books, and flat-rate entrepreneurs (paušalci). Regular selling as a private person is treated as illegal trade, with a fine of RSD 50,000–150,000 for the person. This applies even to selling one's own books.
- Every sale to a private person needs a fiscal receipt, online sales included. A shop that sells only online sends the receipt electronically.
- A domestic bank contract for cards or IPS payments needs a registered business.

So a shop where Gorica herself is the seller (our own checkout, a bank, Payhip with PayPal) needs registration first.

## Options

| Option | Seller to the buyer | Works before registration? | Cost per sale | Notes |
|---|---|---|---|---|
| **A. Gumroad** (merchant of record) | Gumroad | Possibly: Gorica licenses the guide to Gumroad and receives payouts. **The accountant must confirm** how she reports that income without registration | 10% + USD 0.50, plus card processing (2.9% + USD 0.30); 30% on sales through Gumroad's own marketplace | Bank payouts to Serbia in RSD (minimum 3,000), weekly, after a 7-day hold. Astrology products are sold there. Sale webhooks (signed). Checkout and delivery happen on Gumroad. Its PDF stamp shows the buyer's email, not our order number (to check) |
| **B. Our own shop** with a domestic bank (cards + IPS scan) and a cloud fiscal service | Gorica | No | bank fee, agreed (average was 1.06% at the end of 2021, NBS) | Meets all nine points exactly: our order number on every page, our expiring links, our admin page. Needs registration, a bank contract, a fiscal service with an API, legal texts and Workers Paid (USD 5/month, for email to buyers) |
| C. Payhip with PayPal | Gorica | No | 5% (free plan) + PayPal | Ready-made store with PDF stamping, but Gorica stays the seller, so registration and receipts still apply |
| Paddle | — | — | — | Excluded: its acceptable use policy forbids horoscopes and fortune-telling |
| Lemon Squeezy | — | — | — | Excluded: closed to new sellers on 2026-11-16, stops on 2027-03-31 |
| Stripe | — | — | — | Excluded: no accounts for businesses in Serbia |

Filip's suggestion: **A now, B after registration.** The site keeps a product page with a "Buy" button that opens Gumroad. When Gorica registers, we decide whether the volume justifies building B.

## Questions for Srdjan

1. **Path:** A now and B later, only B after registration, or something else you would trust more?
2. **Gumroad on the site:** a plain link to the Gumroad product page (no site change), or Gumroad's overlay checkout (its script and frame need CSP changes in `site/src/integrations/headers.mjs`)?
3. **Records:** is Gumroad's own dashboard and CSV export enough for now, or should the Worker take Gumroad's sale webhook into a D1 table (one endpoint, a secret, no card data)?
4. **Legal texts:** D33 says no legal texts on the site for now. Selling needs at least terms of purchase (personal use, no resale) and a privacy note. Do we reopen D33 for the product page, and who writes them (Gorica's lawyer)?
5. **Ownership:** a new module for digital products, or part of M08 (education)? Who owns the Worker part if we build B?
6. **Workers Paid:** if we build B, are you fine with the USD 5/month plan for Email Service on the Cloudflare account?
7. **Anything we missed** that you would check before taking money on the site.

## Questions for Gorica's accountant (Gorica asks)

1. Can Gorica, unregistered, receive regular payouts from Gumroad (a US company that sells the guide as merchant of record) as income from copyright, and how is it reported and taxed (self-assessment)?
2. Does any limit (number of sales, amount) turn this into an activity that needs registration?
3. After registration: which activity code fits selling her own e-books and guides, and can it be flat-rate (paušal)?

## Sources (read 2026-12-08)

- Who may sell online, and the fine for unregistered trade: [Kurir Biznis](https://biznis.kurir.rs/novcanik/9682250/da-li-se-placa-porez-kada-se-prodaje-polovna-roba-preko-interneta), [Biznis.rs](https://biznis.rs/preduzetnik/porez-mora-da-se-plati-i-na-prodaju-sopstvenih-knjiga/)
- Fiscal receipts for online sales: [Biznis.rs](https://biznis.rs/vesti/srbija/izdavanje-elektronskih-racuna-obavezno-za-prodaju-putem-interneta/)
- IPS payments at online shops: [NBS IPS](https://ips.nbs.rs/en/trgovci/prihvatanje-instant-placanja-na-internet-prodajnim-mestima)
- Card fees in Serbia: [Biznis.rs](https://biznis.rs/novac/malim-trgovcima-u-srbiji-preveliki-troskovi-za-prihvatanje-platnih-kartica/)
- Gumroad: [pricing and merchant of record](https://gumroad.com/pricing), [getting paid (Serbia, RSD)](https://gumroad.com/help/article/13-getting-paid), [terms (reseller)](https://gumroad.com/terms?locale=de)
- Paddle acceptable use: [what you cannot sell](https://www.paddle.com/help/start/account-verification/what-am-i-not-allowed-to-sell-on-paddle)
- Lemon Squeezy shutdown: [TechStartups](https://techstartups.com/2026/11/16/stripe-shuts-down-lemon-squeezy-just-two-years-after-acquisition-giving-businesses-until-march-2027-to-migrate)
- Payhip fees and gateways: [Payhip FAQ](https://payhip.com/faq)
- Cloudflare Email Service needs Workers Paid: [docs](https://developers.cloudflare.com/email-service/)
