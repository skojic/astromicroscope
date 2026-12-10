// Digital products (M15, D64): guides and e-books sold through Gumroad. Our site only describes them and links to the
// Gumroad product ("Buy"); Gumroad takes the payment, stamps the PDF with the buyer's email and delivers it. No price on
// the site (D50): the buyer sees the current price on Gumroad. Serbian text is Gorica's own; English is our translation.
import type { Lang } from '../i18n/core';

export interface LocaleText { sr: string; en: string }
export interface Product {
  /** URL slug, the same in both languages. */
  id: string;
  name: LocaleText;
  /** Subtitle under the name. */
  tagline: LocaleText;
  /** Meta description (at most 155 characters). */
  description: LocaleText;
  /** Opening paragraphs. */
  intro: { sr: string[]; en: string[] };
  /** "What's in the guide" list. */
  includes: { sr: string[]; en: string[] };
  /** "Who it is for" paragraphs. */
  forWhom: { sr: string[]; en: string[] };
  /** Closing lines before the author line. */
  closing: { sr: string[]; en: string[] };
  /** Format and language of the file. */
  format: LocaleText;
  /** The Gumroad product page the "Buy" button opens. */
  gumroadUrl: string;
}

/** The hub of the digital products in each language (not in `i18n/routes.ts`, which is M00/M03's: the pages pass `paths`). */
export const PRODUCTS_PATHS = { sr: '/proizvodi/', en: '/en/products/' } as const;

export function productPath(lang: Lang, id: string): string {
  return `${PRODUCTS_PATHS[lang]}${id}/`;
}

export const products: Product[] = [
  {
    id: 'u-ritmu-vremena-2027',
    name: { sr: 'Astrološki vodič 2027: U ritmu vremena', en: 'Astrological guide 2027: In the rhythm of time' },
    tagline: {
      sr: 'Upoznaj ritam godine. Prepoznaj prilike. Razumi promene.',
      en: 'Get to know the rhythm of the year. Recognise opportunities. Understand change.',
    },
    description: {
      sr: 'Goričin astrološki vodič za 2027: najvažniji događaji, retrogradni ciklusi, eklipse i mesečne smernice, sa prostorom za lične beleške. PDF, 150 strana.',
      en: "Gorica's astrological guide to 2027: key events, retrograde cycles, eclipses and monthly guidance, with room for notes. A 150-page PDF in Serbian.",
    },
    intro: {
      sr: [
        'Šta nam donosi 2027. godina? Kada je vreme za pokretanje, kada za promene, a kada je potrebno zastati i preispitati svoje odluke?',
        'Astrološki vodič 2027. nastao je sa željom da ti približim astrologiju kao alat za bolje razumevanje sebe, životnih ciklusa i vremena u kojem živimo.',
        'Ovo nije samo godišnji horoskop, već priručnik kojem se možeš vraćati tokom cele godine.',
      ],
      en: [
        'What will 2027 bring? When is the time to start, when to change, and when to pause and rethink your decisions?',
        'I wrote the Astrological guide 2027 to bring astrology closer to you as a tool for understanding yourself, the cycles of life and the times we live in.',
        'It is not just a yearly horoscope but a handbook you can come back to all year.',
      ],
    },
    includes: {
      sr: [
        'Pregled najvažnijih astroloških događaja u 2027. godini.',
        'Retrogradni ciklusi i njihova simbolika.',
        'Mladi i puni Meseci, solarne i lunarne eklipse.',
        'Najznačajniji periodi godine i njihove teme.',
        'Mesečne astrološke smernice i praktični saveti.',
        'Edukativni sadržaj za bolje razumevanje astrologije.',
        'Prostor za lične uvide, beleške i praćenje sopstvenog razvoja.',
      ],
      en: [
        'An overview of the key astrological events of 2027.',
        'Retrograde cycles and their symbolism.',
        'New and full Moons, solar and lunar eclipses.',
        'The most significant periods of the year and their themes.',
        'Monthly astrological guidance and practical advice.',
        'Educational content for a better understanding of astrology.',
        'Room for personal insights, notes and tracking your own growth.',
      ],
    },
    forWhom: {
      sr: [
        'Vodič je namenjen svima koji žele da bolje razumeju astrološke cikluse, bez obzira na prethodno poznavanje astrologije.',
        'Možeš ga koristiti kao lični planer, edukativni priručnik ili saputnika kroz godinu.',
        'Na kraju 2027. godine moći ćeš da se vratiš svojim beleškama i sagledaš koliko se toga promenilo, šta si naučio i koliko si napredovao.',
      ],
      en: [
        'The guide is for anyone who wants to understand astrological cycles better, whatever they already know about astrology.',
        'You can use it as a personal planner, a learning handbook or a companion through the year.',
        'At the end of 2027 you can go back to your notes and see how much has changed, what you have learned and how far you have come.',
      ],
    },
    closing: {
      sr: [
        'Astrologija nije tu da odlučuje umesto tebe, već da ti pomogne da svoje odluke donosiš svesnije.',
        'Tvoja godina. Tvoj ritam. Tvoj put.',
      ],
      en: [
        'Astrology is not here to decide for you, but to help you make your decisions more consciously.',
        'Your year. Your rhythm. Your path.',
      ],
    },
    format: {
      sr: 'Elektronski PDF, 150 strana, na srpskom jeziku. Nakon kupovine dostupan je za preuzimanje.',
      en: 'An electronic PDF of 150 pages, written in Serbian. Available to download after purchase.',
    },
    gumroadUrl: 'https://astromicroscope.gumroad.com/l/typzmt',
  },
];
