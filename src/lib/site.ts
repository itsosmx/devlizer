/** Facts about the company, shared by metadata, structured data, llms.txt and the UI. */
export const site = {
  // The apex domain redirects to www, so every absolute URL must use www.
  url: "https://www.devlizer.com",
  name: "Devlizer",
  alternateNames: ["ديفليزر", "Devlizer Digital Solutions"],
  description:
    "Devlizer is a software company in Beni Suef, Egypt. It builds websites, mobile apps, SaaS products, business automation and AI integrations for startups, SMEs and enterprises, in Arabic and English.",
  email: "hi@devlizer.com",
  phone: "+201505736786",
  logo: { path: "/web-app-manifest-512x512.png", width: 512, height: 512 },
  address: { locality: "Beni Suef", country: "EG" },
  social: {
    linkedin: "https://www.linkedin.com/company/devlizer",
    facebook: "https://www.facebook.com/devlizer",
    twitter: "https://twitter.com/devlizer",
  },
} as const;

export const absoluteUrl = (path: string) => (path.startsWith("http") ? path : `${site.url}${path}`);
