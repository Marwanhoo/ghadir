/** Facts about the firm that do not change with language. */
export const site = {
  name: "Lex Resolvo",
  legalName: "Lex Resolvo Consultancy",
  url: (process.env.NEXT_PUBLIC_SITE_URL ?? "https://lex-resolvo.com").replace(/\/+$/, ""),
  email: "info@lex-resolvo.com",
  phone: "+971523910184",
  phoneDisplay: "+971 52 391 0184",
  whatsapp: "971523910184",
  // The corporate profile PDF as currently published by the firm. A copy sits at the same path under
  // public/, so this address keeps working once the domain points at this site. Replace when the new PDF is ready.
  profilePdf: "https://lex-resolvo.com/wp-content/uploads/2026/11/Corporate-Profile.pdf",
  social: {
    linkedin: "https://www.linkedin.com/company/lexresolvo/",
    instagram: "https://www.instagram.com/lex__resolvo",
    facebook: "https://www.facebook.com/share/1Dca1Jx8aS/",
  },
} as const;

export const whatsappLink = (text?: string) =>
  `https://wa.me/${site.whatsapp}${text ? `?text=${encodeURIComponent(text)}` : ""}`;

/** App routes (without locale prefix). */
export const routes = {
  home: "/",
  about: "/about",
  profile: "/profile",
  expertise: "/expertise",
  team: "/team",
  clients: "/clients",
  insights: "/insights",
  careers: "/careers",
  contact: "/contact",
  offices: "/offices",
  setup: "/business-setup",
  privacy: "/privacy-policy",
  terms: "/terms",
  notice: "/legal-notice",
} as const;

export const practiceHref = (slug: string) => `${routes.expertise}/${slug}`;
export const networkHref = (slug: string) => `/network/${slug}`;
export const insightHref = (slug: string) => `${routes.insights}/${slug}`;
