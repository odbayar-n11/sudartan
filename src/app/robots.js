// robots.txt: lets search engines read the public pages, skips the logged-in area and API.
export default function robots() {
  return {
    rules: { userAgent: "*", allow: "/", disallow: ["/myclass/", "/api/"] },
    sitemap: "https://sudartan.com/sitemap.xml",
  };
}
