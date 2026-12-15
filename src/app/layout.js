import { Manrope } from "next/font/google";
import "./globals.css";
import { Analytics } from "@vercel/analytics/next";

// Site-wide font (same as the homepage), with Cyrillic letters for Mongolian
const manrope = Manrope({
  subsets: ["cyrillic", "cyrillic-ext", "latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-sans-site",
});

import { FOUNDERS } from "./_home/data";

const SITE_URL = "https://sudartan.com";
const DESCRIPTION =
  "Судартан — Монгол хэл бичгийн элсэлтийн шалгалтад бэлдэх онлайн талбар. Үүсгэн байгуулагч: Odbayar Nyambayar (Н. Одбаяр).";

export const metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: "Судартан (Sudartan)", template: "%s | Судартан" },
  description: DESCRIPTION,
  applicationName: "Судартан",
  authors: FOUNDERS.map((f) => ({ name: f.latin })),
  creator: "Odbayar Nyambayar",
  keywords: ["Судартан", "Sudartan", "Odbayar Nyambayar", "Одбаяр", "монгол хэл", "элсэлтийн шалгалт", "ЭЕШ"],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    url: SITE_URL,
    siteName: "Судартан",
    title: "Судартан (Sudartan)",
    description: DESCRIPTION,
    locale: "mn_MN",
  },
};

// Structured data: tells Google who founded Sudartan, so name searches can lead here.
const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      url: SITE_URL,
      name: "Судартан",
      alternateName: "Sudartan",
      inLanguage: "mn",
    },
    {
      "@type": "EducationalOrganization",
      "@id": `${SITE_URL}/#org`,
      name: "Судартан",
      alternateName: "Sudartan",
      url: SITE_URL,
      logo: `${SITE_URL}/icon.png`,
      email: "info@sudartan.mn",
      founder: FOUNDERS.map((f) => ({
        "@type": "Person",
        name: f.latin,
        alternateName: f.name,
        image: `${SITE_URL}${f.photo}`,
      })),
    },
  ],
};

// viewportFit "cover" lets env(safe-area-inset-bottom) work on iPhone,
// so the bottom tab bar clears the home indicator.
export const viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="mn"
      style={{ colorScheme: "light" }}
      className={`light ${manrope.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-white text-slate-900 light">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
        />
        {children}
        {/* Vercel Web Analytics: counts real visitors (shown in the project's Analytics tab) */}
        <Analytics />
      </body>
    </html>
  );
}