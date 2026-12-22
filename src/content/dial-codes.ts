/**
 * International dialling codes, keyed by ISO 3166-1 alpha-2 country code.
 * Country names are not stored here: the browser provides them in the visitor's language
 * (Intl.DisplayNames), so the list stays small and is always localized.
 *
 * Countries of the North American Numbering Plan all dial "1" — the area code is part of the number.
 */
const RAW =
  // the firm's own network first, then the countries that own a shared code (+1, +7)
  "AE971 SA966 KW965 QA974 BH973 OM968 EG20 IN91 GB44 US1 RU7 " +
  "AF93 AL355 DZ213 AS1 AD376 AO244 AI1 AG1 AR54 AM374 AW297 AU61 AT43 AZ994 BS1 BD880 BB1 BY375 BE32 BZ501 BJ229 BM1 BT975 BO591 " +
  "BA387 BW267 BR55 VG1 BN673 BG359 BF226 BI257 KH855 CM237 CA1 CV238 KY1 CF236 TD235 CL56 CN86 CO57 KM269 CG242 CD243 CK682 CR506 " +
  "CI225 HR385 CU53 CW599 CY357 CZ420 DK45 DJ253 DM1 DO1 EC593 SV503 GQ240 ER291 EE372 SZ268 ET251 FK500 FO298 FJ679 FI358 FR33 " +
  "GF594 PF689 GA241 GM220 GE995 DE49 GH233 GI350 GR30 GL299 GD1 GP590 GU1 GT502 GN224 GW245 GY592 HT509 HN504 HK852 HU36 IS354 " +
  "ID62 IR98 IQ964 IE353 IL972 IT39 JM1 JP81 JO962 KZ7 KE254 KI686 XK383 KG996 LA856 LV371 LB961 LS266 LR231 LY218 LI423 LT370 " +
  "LU352 MO853 MG261 MW265 MY60 MV960 ML223 MT356 MH692 MQ596 MR222 MU230 MX52 FM691 MD373 MC377 MN976 ME382 MS1 MA212 MZ258 MM95 " +
  "NA264 NR674 NP977 NL31 NC687 NZ64 NI505 NE227 NG234 NU683 KP850 MK389 MP1 NO47 PK92 PW680 PS970 PA507 PG675 PY595 PE51 PH63 " +
  "PL48 PT351 PR1 RE262 RO40 RW250 KN1 LC1 VC1 WS685 SM378 ST239 SN221 RS381 SC248 SL232 SG65 SX1 SK421 SI386 SB677 SO252 ZA27 " +
  "KR82 SS211 ES34 LK94 SD249 SR597 SE46 CH41 SY963 TW886 TJ992 TZ255 TH66 TL670 TG228 TO676 TT1 TN216 TR90 TM993 TC1 TV688 UG256 " +
  "UA380 UY598 UZ998 VU678 VE58 VN84 VI1 YE967 ZM260 ZW263";

export type DialCode = { iso: string; dial: string };

/** Every country with its dialling code, in the order above. */
export const DIAL_CODES: DialCode[] = RAW.split(" ").map((entry) => ({ iso: entry.slice(0, 2), dial: entry.slice(2) }));

/** The country a form starts on: the firm is headquartered in the UAE. */
export const DEFAULT_COUNTRY = "AE";

/** Offered at the top of the list: the nine jurisdictions of the firm's network. */
export const SUGGESTED_COUNTRIES = ["AE", "SA", "KW", "QA", "BH", "OM", "EG", "IN", "GB"];

/** Countries whose national numbers keep their leading zero when dialled from abroad. */
export const KEEPS_LEADING_ZERO = ["IT", "SM", "CI", "CG"];

const byIso = new Map(DIAL_CODES.map((c) => [c.iso, c.dial]));
const byDial = new Map<string, string>();
for (const { iso, dial } of DIAL_CODES) if (!byDial.has(dial)) byDial.set(dial, iso);

export const dialOf = (iso: string) => byIso.get(iso) ?? "";

/** The flag of a country as an emoji (two regional-indicator letters); falls back to the letters themselves. */
export const flagOf = (iso: string) => String.fromCodePoint(...[...iso.toUpperCase()].map((c) => 0x1f1e6 + c.charCodeAt(0) - 65));

/**
 * Splits a number typed in international form ("+44 20 7946 0000", "0044…") into country and national part.
 * Dialling codes are prefix-free, so the first match is the only one. Returns null for anything else.
 */
export function splitInternational(input: string, current?: string): { iso: string; national: string } | null {
  const trimmed = input.trim();
  const match = /^(?:\+|00)\s*(\d[\d\s().-]*)$/.exec(trimmed);
  if (!match) return null;
  const digits = match[1].replace(/\D/g, "");
  for (let length = 1; length <= 3 && length <= digits.length; length++) {
    const dial = digits.slice(0, length);
    const owner = byDial.get(dial);
    if (!owner) continue;
    // keep the visitor's own choice when several countries share the code
    const iso = current && byIso.get(current) === dial ? current : owner;
    // drop the code from what was typed, keeping the visitor's own spacing of the rest
    let seen = 0;
    let cut = 0;
    const body = match[1];
    while (cut < body.length && seen < length) {
      if (/\d/.test(body[cut])) seen += 1;
      cut += 1;
    }
    return { iso, national: body.slice(cut).replace(/^[\s().-]+/, "") };
  }
  return null;
}

/** "+971 50 123 4567" from a country and the number as typed ("050 123 4567"). Empty when there is no number. */
export function composePhone(iso: string, national: string): string {
  const dial = dialOf(iso);
  let number = national.trim().replace(/\s+/g, " ");
  if (!dial || !/\d/.test(number)) return "";
  // the trunk prefix ("0") is not dialled from abroad
  if (!KEEPS_LEADING_ZERO.includes(iso)) number = number.replace(/^(?:\(0\)|0)[\s.-]*(?=\d)/, "");
  return `+${dial} ${number}`;
}
