import { Manrope, Oswald } from "next/font/google";

// One clean sans-serif for the whole homepage: heavy weights for headings, lighter for text.
export const manrope = Manrope({
  subsets: ["cyrillic", "cyrillic-ext", "latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-display",
});

// Tall condensed font for the giant hero title
export const oswald = Oswald({
  subsets: ["cyrillic", "cyrillic-ext", "latin"],
  weight: ["400", "500", "700"],
  variable: "--font-condensed",
});

// All font CSS variables, to put on the page's outer element.
export const fontVariables = `${manrope.variable} ${oswald.variable}`;
