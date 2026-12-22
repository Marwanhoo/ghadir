import type { Locale, Localized } from "@/lib/i18n";

/**
 * Everything the booking flow offers: session lengths, meeting formats, advisors and opening hours.
 * SAMPLE DATA for the presentation — prices, people and availability are placeholders. In the
 * finished platform this file is replaced by the admin panel (see the plan in the studio).
 */

type L = Localized;
const t = (en: string, ar: string, fr: string): L => ({ en, ar, fr });

export const CURRENCY = "AED";
const currencyLabel: L = { en: "AED", ar: "درهم", fr: "AED" };

/** "AED 350" · "350 درهم" · "350 AED" */
export function formatMoney(locale: Locale, amount: number): string {
  const number = new Intl.NumberFormat(locale === "ar" ? "ar-AE-u-nu-latn" : locale === "fr" ? "fr-FR" : "en-GB", { maximumFractionDigits: 2 }).format(amount);
  return locale === "en" ? `${currencyLabel.en} ${number}` : `${number} ${currencyLabel[locale]}`;
}
/** UAE value-added tax. */
export const VAT_RATE = 0.05;
/** Bookings are shown in Gulf Standard Time, whatever the visitor's own clock says. */
export const TIME_ZONE = "Asia/Dubai";
export const BOOKINGS_KEY = "lr-bookings";

export type SessionId = "intro" | "standard" | "deep";
export const sessions: { id: SessionId; minutes: number; price: number; title: L; note: L }[] = [
  {
    id: "intro",
    minutes: 15,
    price: 0,
    title: t("Discovery call", "مكالمة تعارف", "Appel découverte"),
    note: t("A first look at your question", "نظرة أولى على مسألتك", "Un premier regard sur votre question"),
  },
  {
    id: "standard",
    minutes: 30,
    price: 350,
    title: t("Consultation", "استشارة", "Consultation"),
    note: t("A focused answer and next steps", "إجابة مركّزة وخطوات تالية", "Une réponse ciblée et la suite à donner"),
  },
  {
    id: "deep",
    minutes: 60,
    price: 600,
    title: t("In-depth session", "جلسة موسّعة", "Séance approfondie"),
    note: t("Documents reviewed, options compared", "مراجعة المستندات ومقارنة الخيارات", "Documents étudiés, options comparées"),
  },
];

export type ModeId = "video" | "phone" | "office";
export const modes: { id: ModeId; title: L; note: L }[] = [
  { id: "video", title: t("Video call", "مكالمة فيديو", "Visioconférence"), note: t("A secure link by email", "رابط آمن يصلك بالبريد", "Un lien sécurisé par e-mail") },
  { id: "phone", title: t("Phone call", "مكالمة هاتفية", "Appel téléphonique"), note: t("We call the number you give", "نتصل بك على رقمك", "Nous vous appelons") },
  { id: "office", title: t("At our office", "في المكتب", "À nos bureaux"), note: t("Dubai, Abu Dhabi or Fujairah", "دبي أو أبوظبي أو الفجيرة", "Dubaï, Abou Dabi ou Fujaïrah") },
];

export type Advisor = {
  id: string;
  name: L;
  role: L;
  /** department slugs the advisor covers */
  departments: string[];
  languages: Locale[];
  initials: string;
  tone: 1 | 2 | 3 | 4;
};

/** Sample profiles: invented names, there to show how advisors will be presented. */
export const advisors: Advisor[] = [
  {
    id: "layla",
    name: t("Layla Haddad", "ليلى حداد", "Layla Haddad"),
    role: t("Senior consultant", "مستشارة أولى", "Consultante senior"),
    departments: ["corporate-commercial", "company-formation"],
    languages: ["ar", "en", "fr"],
    initials: "LH",
    tone: 1,
  },
  {
    id: "omar",
    name: t("Omar Khalil", "عمر خليل", "Omar Khalil"),
    role: t("Business setup lead", "مسؤول تأسيس الشركات", "Responsable création de sociétés"),
    departments: ["company-formation", "employment-immigration"],
    languages: ["ar", "en"],
    initials: "OK",
    tone: 2,
  },
  {
    id: "claire",
    name: t("Claire Dubois", "كلير دوبوا", "Claire Dubois"),
    role: t("Disputes consultant", "مستشارة منازعات", "Consultante contentieux"),
    departments: ["disputes-arbitration", "corporate-commercial"],
    languages: ["en", "fr"],
    initials: "CD",
    tone: 3,
  },
  {
    id: "rashid",
    name: t("Rashid Karim", "راشد كريم", "Rashid Karim"),
    role: t("Tax & finance consultant", "مستشار ضرائب وتمويل", "Consultant fiscalité & finance"),
    departments: ["banking-finance-tax", "compliance-investigations"],
    languages: ["ar", "en"],
    initials: "RK",
    tone: 4,
  },
  {
    id: "nadia",
    name: t("Nadia Benali", "نادية بن علي", "Nadia Benali"),
    role: t("Employment consultant", "مستشارة عمل وإقامة", "Consultante droit du travail"),
    departments: ["employment-immigration", "disputes-arbitration"],
    languages: ["ar", "fr", "en"],
    initials: "NB",
    tone: 2,
  },
  {
    id: "sami",
    name: t("Sami Farouk", "سامي فاروق", "Sami Farouk"),
    role: t("Technology & data consultant", "مستشار تقنية وبيانات", "Consultant technologies & données"),
    departments: ["technology-ip-data", "compliance-investigations"],
    languages: ["ar", "en"],
    initials: "SF",
    tone: 3,
  },
  {
    id: "hana",
    name: t("Hana Idris", "هنا إدريس", "Hana Idris"),
    role: t("Real estate consultant", "مستشارة عقارات وإنشاءات", "Consultante immobilier"),
    departments: ["real-estate-construction", "banking-finance-tax"],
    languages: ["ar", "en"],
    initials: "HI",
    tone: 1,
  },
  {
    id: "youssef",
    name: t("Youssef Nader", "يوسف نادر", "Youssef Nader"),
    role: t("Compliance consultant", "مستشار امتثال", "Consultant conformité"),
    departments: ["compliance-investigations", "technology-ip-data", "real-estate-construction"],
    languages: ["ar", "en", "fr"],
    initials: "YN",
    tone: 4,
  },
];

export const advisorsFor = (dept: string) => advisors.filter((a) => a.departments.includes(dept));

/* ------------------------------ availability ------------------------------ */

export type Day = { iso: string; date: Date; weekday: number; open: boolean };

const pad = (n: number) => String(n).padStart(2, "0");
export const isoOf = (d: Date) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;

/** The next `count` calendar days from `from`. The office works Monday to Friday. */
export function upcomingDays(from: Date, count = 21): Day[] {
  const days: Day[] = [];
  for (let i = 0; i < count; i++) {
    const date = new Date(from.getFullYear(), from.getMonth(), from.getDate() + i);
    const weekday = date.getDay();
    days.push({ iso: isoOf(date), date, weekday, open: weekday !== 0 && weekday !== 6 });
  }
  return days;
}

/** Small stable hash, so the "taken" slots of a day stay the same between visits. */
function hash(text: string): number {
  let h = 2166136261;
  for (let i = 0; i < text.length; i++) {
    h ^= text.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return (h >>> 0) / 4294967295;
}

export type Slot = { time: string; taken: boolean };

/**
 * Half-hour slots of a working day, 09:00–17:30 (Friday closes at 12:00). About a third are shown as
 * taken, picked by a hash of the day and time; past times of today are left out.
 */
export function slotsFor(day: Day, now: Date, seed = ""): Slot[] {
  if (!day.open) return [];
  const last = day.weekday === 5 ? 11.5 : 17.5;
  const today = isoOf(now) === day.iso;
  const slots: Slot[] = [];
  for (let h = 9; h <= last; h += 0.5) {
    const hour = Math.floor(h);
    const minute = h % 1 ? 30 : 0;
    if (today && (hour < now.getHours() + 1 || (hour === now.getHours() + 1 && minute <= now.getMinutes()))) continue;
    const time = `${pad(hour)}:${pad(minute)}`;
    slots.push({ time, taken: hash(`${seed}|${day.iso}|${time}`) < 0.34 });
  }
  return slots;
}

/** "LR-261223-7K2M" */
export function bookingReference(now: Date): string {
  const stamp = `${String(now.getFullYear()).slice(2)}${pad(now.getMonth() + 1)}${pad(now.getDate())}`;
  const code = Array.from({ length: 4 }, () => "ABCDEFGHJKLMNPQRSTUVWXYZ23456789"[Math.floor(Math.random() * 32)]).join("");
  return `LR-${stamp}-${code}`;
}

/** A booking as the demo keeps it in the browser (localStorage). */
export type StoredBooking = {
  ref: string;
  dept: string;
  service: string;
  session: SessionId;
  mode: ModeId;
  office?: string;
  advisor: string;
  day: string;
  time: string;
  name: string;
  company: string;
  email: string;
  phone: string;
  total: number;
  createdAt: string;
};
