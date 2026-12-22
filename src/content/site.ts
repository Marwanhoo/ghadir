import type { Localized } from "@/lib/i18n";
import type { PhotoId } from "./photos";

/** Facts about the firm that do not change with language. */
export const site = {
  name: "Lex Resolvo",
  legalName: "Lex Resolvo Consultancy",
  url: (process.env.NEXT_PUBLIC_SITE_URL ?? "https://lex-resolvo.com").replace(/\/+$/, ""),
  email: "info@lex-resolvo.com",
  phone: "+971523910184",
  phoneDisplay: "+971 52 391 0184",
  whatsapp: "971523910184",
  social: {
    linkedin: "https://www.linkedin.com/company/lexresolvo/",
    instagram: "https://www.instagram.com/lex__resolvo",
    facebook: "https://www.facebook.com/people/Lex-Resolvo/61593084215914/",
  },
  /**
   * The presentation studio (logo concepts, identity directions, platform plan) and its floating button.
   * It is there to present the work to the firm; set NEXT_PUBLIC_STUDIO=off before the site goes public.
   */
  studio: process.env.NEXT_PUBLIC_STUDIO !== "off",
} as const;

export const whatsappLink = (text?: string) =>
  `https://wa.me/${site.whatsapp}${text ? `?text=${encodeURIComponent(text)}` : ""}`;

/** App routes (without locale prefix). */
export const routes = {
  home: "/",
  services: "/services",
  book: "/book",
  about: "/about",
  insights: "/insights",
  contact: "/contact",
  studio: "/studio",
  studioLogo: "/studio/logo",
  studioIdentity: "/studio/identity",
  studioPlan: "/studio/plan",
  studioIdeas: "/studio/ideas",
} as const;

export const serviceHref = (slug: string) => `${routes.services}/${slug}`;
export const insightHref = (slug: string) => `${routes.insights}/${slug}`;
/** Booking link with the department (and optionally the service) already chosen. */
export const bookHref = (dept?: string, service?: string) =>
  `${routes.book}${dept ? `?dept=${dept}${service ? `&service=${service}` : ""}` : ""}`;

export type Office = {
  id: "dubai" | "abu-dhabi" | "fujairah";
  city: Localized;
  /** Published address, or null while the firm has not confirmed one. */
  address: Localized | null;
  photo: PhotoId;
  mapUrl: string;
};

export const offices: Office[] = [
  {
    id: "dubai",
    city: { en: "Dubai", ar: "دبي", fr: "Dubaï" },
    address: {
      en: "Dubai World Trade Centre, Offices 4, 9th Floor",
      ar: "مركز دبي التجاري العالمي، المكاتب 4، الطابق التاسع",
      fr: "Dubai World Trade Centre, Offices 4, 9ᵉ étage",
    },
    photo: "creek-abra",
    mapUrl: "https://www.google.com/maps/search/?api=1&query=Dubai+World+Trade+Centre",
  },
  {
    id: "abu-dhabi",
    city: { en: "Abu Dhabi", ar: "أبوظبي", fr: "Abou Dabi" },
    address: null,
    photo: "mosque-arches",
    mapUrl: "https://www.google.com/maps/search/?api=1&query=Abu+Dhabi",
  },
  {
    id: "fujairah",
    city: { en: "Fujairah", ar: "الفجيرة", fr: "Fujaïrah" },
    address: {
      en: "Creative Tower, P.O. Box 4422",
      ar: "برج كرييتف، ص.ب 4422",
      fr: "Creative Tower, B.P. 4422",
    },
    photo: "fujairah-fort",
    mapUrl: "https://www.google.com/maps/search/?api=1&query=Creative+Tower+Fujairah",
  },
];
