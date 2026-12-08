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

### Before registration: a platform is the seller, Gorica gets payouts

| Option | Cost per sale | Payout to Gorica | Pros | Cons |
|---|---|---|---|---|
| **A1. Gumroad** (merchant of record) | 10% + USD 0.50, plus card processing (2.9% + USD 0.30); 30% on sales through Gumroad's own marketplace | Bank transfer to Serbia in RSD (minimum 3,000), weekly, after a 7-day hold | Astrology products are sold there; sale webhooks (signed); PDF, EPUB | Checkout and delivery on Gumroad; its PDF stamp shows the buyer's email, not our order number (to check); account can be suspended |
| **A2. Leanpub** (publisher platform, sells as the store) | Leanpub keeps 20%, the author gets 80% (minus a small fixed amount) | Wise or PayPal, monthly (minimum USD 100 via Wise, USD 20 via PayPal) | Made for e-books (PDF + EPUB); no payment setup at all | Buyers get a 60-day full refund in two clicks; the book lives in Leanpub's store; reselling is forbidden by its terms, watermark not checked |

For both, **the accountant must confirm** how Gorica reports the payouts without registration (copyright income or something else). Not checked: e-book stores such as Amazon KDP or Google Play Books (they want EPUB, use their own readers, and Serbia as a seller country was not confirmed).

### After registration: Gorica is the seller

| Option | Cost per sale | Pros | Cons |
|---|---|---|---|
| **B. Our own shop**: domestic bank (cards + IPS scan) + a cloud fiscal service | bank fee, agreed (average 1.06% at the end of 2021, NBS) | Meets all nine points exactly: our order number on every page, our expiring links, our admin page, price in RSD | Registration, a bank contract, a fiscal service with an API, legal texts, Workers Paid (USD 5/month for email to buyers); we build and maintain it |
| **C. Payhip with PayPal** | 5% (free plan) + PayPal fees | Ready-made store with PDF stamping | Gorica stays the seller, so registration and receipts still apply; payment in a foreign currency |

### Excluded

- **Paddle:** its acceptable use policy forbids horoscopes and fortune-telling.
- **Lemon Squeezy:** closed to new sellers on 2026-11-16, stops on 2027-03-31.
- **Stripe:** no accounts for businesses in Serbia.

## Questions for Srdjan

Each question lists the options; **(suggested)** marks Filip's suggestion. A letter and a line of reasoning is enough.

1. **Which path?**
   - a) A1 Gumroad now, B (our own shop) after registration if sales justify it **(suggested)**
   - b) A2 Leanpub now, B after registration
   - c) Nothing before registration, then B
   - d) Nothing before registration, then C (Payhip)
   - e) Something else
2. **How does a buyer reach the checkout?**
   - a) A product page on our site with a plain "Buy" link to the platform; no change to headers or the Worker **(suggested)**
   - b) The platform's overlay checkout on our page; needs its script and frame in the CSP (`site/src/integrations/headers.mjs`)
3. **Sales records until B exists?**
   - a) The platform's dashboard and CSV export; Gorica gives the CSV to her accountant **(suggested)**
   - b) The Worker takes the platform's sale webhook into a D1 table (one endpoint, one secret, no card data)
4. **Terms of purchase** (personal use, no forwarding or resale). D33 says no legal texts on the site for now.
   - a) A short "terms of purchase" block on the product page only, written or checked by Gorica's lawyer; D33 stays for the rest of the site **(suggested)**
   - b) Only the platform's own buyer terms, nothing on our site
   - c) Full terms and a privacy page now (reopens D33)
5. **Where does the work live?**
   - a) A new module (M15, digital products): Filip owns the product page and content, Srdjan owns anything in the Worker **(suggested)**
   - b) Part of M08 (education)
6. **Cloudflare Workers Paid (USD 5/month)**, needed only for B (email to buyers):
   - a) Yes, when we start B **(suggested)**
   - b) No; B sends email another way (for example MailerLite's transactional service)
7. **Anything else** you would check before the site takes money?

## Questions for Gorica's accountant (Gorica asks)

1. Can Gorica, unregistered, receive regular payouts from Gumroad or Leanpub (foreign companies that sell the guide to buyers) as income from copyright, and how is it reported and taxed (self-assessment)?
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
- Leanpub: [royalty payments via Wise or PayPal](https://help.leanpub.com/en/articles/6029922-supported-countries-for-leanpub-royalty-payments-to-self-published-authors), [minimum payouts](https://help.leanpub.com/en/articles/10270924-the-minimum-royalty-payout-amount-for-paypal-is-20-but-the-minimum-royalty-payout-amount-for-wise-is-100-why-is-there-a-difference), [the 20% share](https://help.leanpub.com/en/articles/4588690-i-m-in-the-uk-or-eu-and-i-m-concerned-that-i-won-t-get-very-much-in-royalties-after-paypal-fees-and-exchange-rates-on-currency-conversion-how-does-this-work), [60-day refund](https://leanpub.com/sell-without-stripe), [terms](https://leanpub.com/tos)
- PayPal in Serbia (send, receive, withdraw): [PayPal developer docs](https://developer.paypal.com/docs/payouts/standard/reference/country-feature/)
- Cloudflare Email Service needs Workers Paid: [docs](https://developers.cloudflare.com/email-service/)
