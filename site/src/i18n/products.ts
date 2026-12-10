// Interface strings of M15 (digital products), both languages, checked like every module's strings (contracts §2).
// Kept next to the module rather than in `strings.ts` (M00), as horoscope.ts does for M07.
import { defineStrings, type Strings } from './core';
import products from './products.json';

export const productStrings = defineStrings('products', products as Strings);
