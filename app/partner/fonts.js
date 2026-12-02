import { Barlow, Barlow_Condensed } from "next/font/google";

/* I caratteri della bozza: Barlow per il testo, Barlow Condensed per i titoli. */

const barlow = Barlow({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--pt-font-body",
  display: "swap",
});

const barlowCondensed = Barlow_Condensed({
  subsets: ["latin"],
  weight: ["700", "800"],
  variable: "--pt-font-display",
  display: "swap",
});

export const partnerFontClass = `${barlow.variable} ${barlowCondensed.variable}`;
