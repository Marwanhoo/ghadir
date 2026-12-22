import type { Localized } from "@/lib/i18n";

/**
 * The identity directions and logo concepts proposed to the firm. The studio panel switches between
 * them live: the choice is written to <html data-identity data-logo> and kept in localStorage.
 * Colours and typefaces of each direction live in globals.css (`[data-identity="…"]`); the swatches
 * below repeat the four headline colours so the panel can show them before a direction is applied.
 */

export const identityIds = ["tide", "dune", "oasis", "signal"] as const;
export type IdentityId = (typeof identityIds)[number];

export const logoIds = ["resolve", "gate", "thread", "equilibrium", "lastword", "meezan"] as const;
export type LogoId = (typeof logoIds)[number];

export const DEFAULT_IDENTITY: IdentityId = "tide";
export const DEFAULT_LOGO: LogoId = "resolve";

export const STORAGE_IDENTITY = "lr-identity";
export const STORAGE_LOGO = "lr-logo";

export type Identity = {
  id: IdentityId;
  name: Localized;
  /** two or three words on the mood */
  mood: Localized;
  /** [deep, primary, bright, pale] — the four colours shown as swatches */
  swatches: [string, string, string, string];
  /** every named colour of the direction, for the identity sheet */
  palette: { name: string; hex: string; role: Localized }[];
  type: { display: string; text: string; arabicDisplay: string; arabicText: string };
};

const role = (en: string, ar: string, fr: string): Localized => ({ en, ar, fr });

export const identities: Identity[] = [
  {
    id: "tide",
    name: { en: "Tide", ar: "المدّ", fr: "Marée" },
    mood: { en: "The firm's own colours, refreshed", ar: "ألوان المكتب نفسها بروح جديدة", fr: "Les couleurs du cabinet, rafraîchies" },
    swatches: ["#1F3D49", "#3E7496", "#9DBBD0", "#EEF2F4"],
    palette: [
      { name: "Lex Navy", hex: "#1F3D49", role: role("Primary", "اللون الأساسي", "Couleur principale") },
      { name: "Deep Teal", hex: "#2D5A68", role: role("Secondary", "اللون الثانوي", "Couleur secondaire") },
      { name: "Steel Blue", hex: "#3E7496", role: role("Accent", "لون الإبراز", "Accent") },
      { name: "Ice Blue", hex: "#9DBBD0", role: role("Highlight", "لون الإضاءة", "Lumière") },
      { name: "Scale Grey", hex: "#6D6E71", role: role("Neutral", "المحايد", "Neutre") },
      { name: "Soft Mist", hex: "#EEF2F4", role: role("Background", "الخلفية", "Fond") },
    ],
    type: { display: "Montserrat", text: "Montserrat · Gelasio", arabicDisplay: "Alexandria", arabicText: "IBM Plex Sans Arabic" },
  },
  {
    id: "dune",
    name: { en: "Dune", ar: "الكثيب", fr: "Dune" },
    mood: { en: "Sand, oud and copper", ar: "رمل وعود ونحاس", fr: "Sable, oud et cuivre" },
    swatches: ["#3B2A1E", "#A9562A", "#D9A441", "#F1E7D7"],
    palette: [
      { name: "Oud", hex: "#3B2A1E", role: role("Primary", "اللون الأساسي", "Couleur principale") },
      { name: "Saddle", hex: "#6B4A2E", role: role("Secondary", "اللون الثانوي", "Couleur secondaire") },
      { name: "Copper", hex: "#A9562A", role: role("Accent", "لون الإبراز", "Accent") },
      { name: "Saffron", hex: "#D9A441", role: role("Highlight", "لون الإضاءة", "Lumière") },
      { name: "Camel", hex: "#C9B49A", role: role("Neutral", "المحايد", "Neutre") },
      { name: "Parchment", hex: "#F8F3EA", role: role("Background", "الخلفية", "Fond") },
    ],
    type: { display: "Fraunces", text: "DM Sans", arabicDisplay: "El Messiri", arabicText: "Tajawal" },
  },
  {
    id: "oasis",
    name: { en: "Oasis", ar: "الواحة", fr: "Oasis" },
    mood: { en: "Emerald with a line of gold", ar: "زمرّدي بلمسة ذهبية", fr: "Émeraude et filet d'or" },
    swatches: ["#0E4D3C", "#12805F", "#C8A24A", "#E7F1EB"],
    palette: [
      { name: "Deep Emerald", hex: "#0E4D3C", role: role("Primary", "اللون الأساسي", "Couleur principale") },
      { name: "Palm", hex: "#176B54", role: role("Secondary", "اللون الثانوي", "Couleur secondaire") },
      { name: "Emerald", hex: "#12805F", role: role("Accent", "لون الإبراز", "Accent") },
      { name: "Gold Leaf", hex: "#C8A24A", role: role("Highlight", "لون الإضاءة", "Lumière") },
      { name: "Mint", hex: "#A9D4C0", role: role("Neutral", "المحايد", "Neutre") },
      { name: "Shade", hex: "#F3F6F1", role: role("Background", "الخلفية", "Fond") },
    ],
    type: { display: "Instrument Serif", text: "Instrument Sans", arabicDisplay: "Reem Kufi", arabicText: "Noto Kufi Arabic" },
  },
  {
    id: "signal",
    name: { en: "Signal", ar: "الإشارة", fr: "Signal" },
    mood: { en: "Graphite, cobalt and a spark", ar: "غرافيت وأزرق كوبالت وشرارة", fr: "Graphite, cobalt et étincelle" },
    swatches: ["#0D1017", "#2447F9", "#FF5A36", "#ECEFFB"],
    palette: [
      { name: "Graphite", hex: "#0D1017", role: role("Primary", "اللون الأساسي", "Couleur principale") },
      { name: "Midnight", hex: "#1B2233", role: role("Secondary", "اللون الثانوي", "Couleur secondaire") },
      { name: "Cobalt", hex: "#2447F9", role: role("Accent", "لون الإبراز", "Accent") },
      { name: "Spark", hex: "#FF5A36", role: role("Highlight", "لون الإضاءة", "Lumière") },
      { name: "Periwinkle", hex: "#B8C4FF", role: role("Neutral", "المحايد", "Neutre") },
      { name: "Paper", hex: "#F5F6F8", role: role("Background", "الخلفية", "Fond") },
    ],
    type: { display: "Space Grotesk", text: "Inter", arabicDisplay: "Readex Pro", arabicText: "Readex Pro" },
  },
];

export type LogoConcept = {
  id: LogoId;
  name: Localized;
  /** the idea in one line — where in the name it comes from */
  idea: Localized;
};

export const logoConcepts: LogoConcept[] = [
  {
    id: "resolve",
    name: { en: "Resolve", ar: "الحلّ", fr: "Résolu" },
    idea: {
      en: "The L of Lex turns into the tick of Resolvo.",
      ar: "حرف L من Lex يتحول إلى علامة ✓ في Resolvo.",
      fr: "Le L de Lex devient la coche de Resolvo.",
    },
  },
  {
    id: "gate",
    name: { en: "Gate", ar: "البوابة", fr: "La porte" },
    idea: {
      en: "L and R are the two leaves of a door that opens.",
      ar: "الحرفان L و R مصراعا باب يُفتح.",
      fr: "L et R sont les deux battants d'une porte qui s'ouvre.",
    },
  },
  {
    id: "thread",
    name: { en: "Thread", ar: "الخيط", fr: "Le fil" },
    idea: {
      en: "One unbroken line writes L and R, then runs straight.",
      ar: "خط واحد متصل يرسم L و R ثم يمضي مستقيماً.",
      fr: "Un seul trait écrit L et R, puis file droit.",
    },
  },
  {
    id: "equilibrium",
    name: { en: "Equilibrium", ar: "التوازن", fr: "Équilibre" },
    idea: {
      en: "The two O's of Resolvo are the pans of a balance.",
      ar: "حرفا O في Resolvo هما كفّتا الميزان.",
      fr: "Les deux O de Resolvo sont les plateaux d'une balance.",
    },
  },
  {
    id: "lastword",
    name: { en: "Last word", ar: "الكلمة الأخيرة", fr: "Le dernier mot" },
    idea: {
      en: "The final o is a full stop: the matter is closed.",
      ar: "حرف o الأخير نقطة ختام: انتهت المسألة.",
      fr: "Le o final est un point : l'affaire est close.",
    },
  },
  {
    id: "meezan",
    name: { en: "Meezan", ar: "الميزان", fr: "Meezan" },
    idea: {
      en: "Today's mark, kept and set in motion.",
      ar: "الشعار الحالي كما هو، لكن بالحركة.",
      fr: "Le logo actuel, conservé et mis en mouvement.",
    },
  },
];
