// sitemap.xml: the public pages search engines should index.
const SITE_URL = "https://sudartan.com";

export default function sitemap() {
  return [
    { url: SITE_URL, changeFrequency: "weekly", priority: 1 },
    { url: `${SITE_URL}/test`, changeFrequency: "monthly", priority: 0.7 },
    { url: `${SITE_URL}/signin`, changeFrequency: "yearly", priority: 0.3 },
    { url: `${SITE_URL}/signup`, changeFrequency: "yearly", priority: 0.3 },
  ];
}
