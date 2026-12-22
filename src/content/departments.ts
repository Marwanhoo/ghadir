import type { Locale, Localized } from "@/lib/i18n";
import type { PhotoId } from "./photos";

/**
 * The departments a visitor chooses from, and the services booked inside each.
 * They regroup the firm's nineteen practice areas (plus business setup) into eight doors.
 * SAMPLE DATA for the presentation: the grouping, wording and service lists are a proposal
 * and need the firm's review before launch.
 */

export type DeptGlyph = "gate" | "venn" | "balance" | "people" | "skyline" | "coins" | "nodes" | "shield";

type L = Localized;
const t = (en: string, ar: string, fr: string): L => ({ en, ar, fr });

type RawService = { id: string; title: L; note: L };
type RawDepartment = {
  slug: string;
  glyph: DeptGlyph;
  photo: PhotoId;
  /** which of the identity's four colour blocks the department wears */
  tone: 1 | 2 | 3 | 4;
  title: L;
  tagline: L;
  summary: L;
  services: RawService[];
  /** questions clients typically arrive with */
  questions: L[];
};

const s = (id: string, title: L, note: L): RawService => ({ id, title, note });

const base: RawDepartment[] = [
  {
    slug: "company-formation",
    glyph: "gate",
    photo: "dubai-towers",
    tone: 1,
    title: t("Company Formation & Licensing", "تأسيس الشركات والتراخيص", "Création de sociétés & licences"),
    tagline: t("Open in the UAE, the right way.", "ابدأ نشاطك في الإمارات من الباب الصحيح.", "S'implanter aux Émirats, sans détour."),
    summary: t(
      "Mainland, free zone or offshore — we choose the structure with you and carry the file through to the licence.",
      "برّ رئيسي أو منطقة حرة أو أوفشور — نختار الهيكل معك ونتابع الملف حتى صدور الرخصة.",
      "Mainland, zone franche ou offshore : nous choisissons la structure avec vous et portons le dossier jusqu'à la licence.",
    ),
    services: [
      s("mainland", t("Mainland company setup", "تأسيس شركة في البر الرئيسي", "Société mainland"), t("LLC, branch or sole establishment", "ذ.م.م أو فرع أو مؤسسة فردية", "LLC, succursale ou établissement individuel")),
      s("free-zone", t("Free zone company", "شركة في منطقة حرة", "Société en zone franche"), t("Matching the zone to your activity", "اختيار المنطقة الأنسب لنشاطك", "La zone adaptée à votre activité")),
      s("licence", t("Licence renewal & amendments", "تجديد الرخصة وتعديلها", "Renouvellement & modification de licence"), t("Activities, partners, name, address", "الأنشطة والشركاء والاسم والعنوان", "Activités, associés, nom, adresse")),
      s("bank-account", t("Corporate bank account", "فتح حساب بنكي للشركة", "Compte bancaire professionnel"), t("File preparation and bank introductions", "تجهيز الملف والتعريف بالبنوك", "Préparation du dossier et mise en relation")),
      s("visas", t("Visas & Emirates ID", "التأشيرات والهوية الإماراتية", "Visas & Emirates ID"), t("Investor, partner and employee visas", "تأشيرات المستثمر والشريك والموظفين", "Visas investisseur, associé et salariés")),
      s("golden-visa", t("Golden visa", "الإقامة الذهبية", "Golden visa"), t("Eligibility check and application", "فحص الأهلية وتقديم الطلب", "Éligibilité et dépôt de la demande")),
    ],
    questions: [
      t("Mainland or free zone — which suits my activity?", "برّ رئيسي أم منطقة حرة — أيهما يناسب نشاطي؟", "Mainland ou zone franche : que choisir pour mon activité ?"),
      t("Can a foreigner own 100% of the company?", "هل يمكن للأجنبي تملّك الشركة بالكامل؟", "Un étranger peut-il détenir 100 % de la société ?"),
      t("How soon can I open a bank account?", "متى أستطيع فتح الحساب البنكي؟", "Quand pourrai-je ouvrir un compte bancaire ?"),
    ],
  },
  {
    slug: "corporate-commercial",
    glyph: "venn",
    photo: "dubai-marina",
    tone: 2,
    title: t("Corporate & Commercial", "الشركات والعقود التجارية", "Sociétés & contrats commerciaux"),
    tagline: t("Agreements that hold when tested.", "عقود تصمد عند الاختبار.", "Des accords qui tiennent à l'épreuve."),
    summary: t(
      "Contracts, shareholders, acquisitions and day-to-day counsel for companies that operate in the UAE.",
      "عقود وشراكات واستحواذات واستشارات يومية للشركات العاملة في الإمارات.",
      "Contrats, associés, acquisitions et conseil au quotidien pour les sociétés actives aux Émirats.",
    ),
    services: [
      s("contracts", t("Contract drafting & review", "صياغة العقود ومراجعتها", "Rédaction & revue de contrats"), t("Supply, distribution, services, NDAs", "توريد وتوزيع وخدمات واتفاقيات سرّية", "Fourniture, distribution, services, NDA")),
      s("shareholders", t("Shareholder agreements", "اتفاقيات الشركاء", "Pactes d'associés"), t("Rights, exits and deadlock", "الحقوق والتخارج وحالات التعادل", "Droits, sorties et situations de blocage")),
      s("m-and-a", t("Mergers & acquisitions", "الاندماج والاستحواذ", "Fusions & acquisitions"), t("From due diligence to closing", "من الفحص النافي للجهالة إلى الإتمام", "De l'audit à la signature")),
      s("governance", t("Corporate governance", "حوكمة الشركات", "Gouvernance d'entreprise"), t("Boards, resolutions, registers", "مجالس الإدارة والقرارات والسجلات", "Conseils, résolutions, registres")),
      s("agency", t("Agency, franchise & distribution", "الوكالات والامتياز والتوزيع", "Agence, franchise & distribution"), t("Commercial agency rules, explained", "قواعد الوكالات التجارية بوضوح", "Les règles de l'agence commerciale, clairement")),
      s("trade", t("Trade, shipping & customs", "التجارة والشحن والجمارك", "Commerce, transport & douane"), t("Cargo, carriage and trade terms", "البضائع والنقل وشروط التجارة", "Marchandises, transport et incoterms")),
    ],
    questions: [
      t("Is my distribution agreement enforceable here?", "هل اتفاقية التوزيع الخاصة بي نافذة هنا؟", "Mon contrat de distribution est-il opposable ici ?"),
      t("How do I bring in a new partner safely?", "كيف أُدخل شريكاً جديداً بأمان؟", "Comment faire entrer un nouvel associé en sécurité ?"),
      t("What should I check before buying a company?", "ما الذي أتحقق منه قبل شراء شركة؟", "Que vérifier avant de racheter une société ?"),
    ],
  },
  {
    slug: "disputes-arbitration",
    glyph: "balance",
    photo: "louvre-light",
    tone: 4,
    title: t("Disputes & Arbitration", "المنازعات والتحكيم", "Contentieux & arbitrage"),
    tagline: t("The right forum, then the right case.", "الاختصاص الصحيح أولاً، ثم الدعوى الصحيحة.", "Le bon forum, puis le bon dossier."),
    summary: t(
      "Strategy, case preparation and counsel across UAE courts, the DIFC and ADGM courts and arbitration.",
      "استراتيجية وإعداد للملف ومشورة أمام محاكم الدولة ومحاكم مركز دبي المالي العالمي وسوق أبوظبي العالمي وهيئات التحكيم.",
      "Stratégie, préparation du dossier et conseil devant les juridictions émiriennes, les cours du DIFC et de l'ADGM et en arbitrage.",
    ),
    services: [
      s("assessment", t("Case assessment", "تقييم موقف النزاع", "Évaluation du dossier"), t("Merits, forum, cost and time", "فرص النجاح والاختصاص والتكلفة والمدة", "Chances, forum, coût et délais")),
      s("commercial", t("Commercial disputes", "المنازعات التجارية", "Litiges commerciaux"), t("Contracts, partners, payments", "عقود وشركاء ومدفوعات", "Contrats, associés, paiements")),
      s("arbitration", t("Arbitration", "التحكيم", "Arbitrage"), t("DIAC, ICC and ad hoc", "مركز دبي للتحكيم الدولي وغرفة التجارة الدولية والتحكيم الحر", "DIAC, CCI et ad hoc")),
      s("difc-adgm", t("DIFC & ADGM courts", "محاكم مركز دبي المالي وسوق أبوظبي العالمي", "Cours du DIFC & de l'ADGM"), t("Common-law courts inside the UAE", "محاكم تطبّق القانون العام داخل الدولة", "Des cours de common law aux Émirats")),
      s("debt-recovery", t("Debt recovery", "تحصيل الديون", "Recouvrement de créances"), t("From notice to enforcement", "من الإنذار إلى التنفيذ", "De la mise en demeure à l'exécution")),
      s("settlement", t("Mediation & settlement", "الوساطة والتسوية", "Médiation & règlement amiable"), t("Ending it on agreed terms", "إنهاء النزاع بشروط متفق عليها", "Clore le différend d'un commun accord")),
    ],
    questions: [
      t("A client hasn't paid — what are my options?", "عميل لم يسدّد — ما خياراتي؟", "Un client ne paie pas : quelles options ?"),
      t("Court or arbitration — where do we stand?", "محكمة أم تحكيم — أين نقف؟", "Tribunal ou arbitrage : où en sommes-nous ?"),
      t("Can a foreign judgment be enforced in the UAE?", "هل يمكن تنفيذ حكم أجنبي داخل الدولة؟", "Un jugement étranger est-il exécutoire aux Émirats ?"),
    ],
  },
  {
    slug: "employment-immigration",
    glyph: "people",
    photo: "dubai-metro",
    tone: 3,
    title: t("Employment & Immigration", "العمل والإقامة", "Travail & immigration"),
    tagline: t("Clear terms for every hire.", "شروط واضحة لكل تعيين.", "Des règles claires pour chaque embauche."),
    summary: t(
      "Contracts, policies, terminations and work permits under UAE labour law and free-zone rules.",
      "عقود ولوائح وإنهاء خدمات وتصاريح عمل وفق قانون العمل الإماراتي وأنظمة المناطق الحرة.",
      "Contrats, règlements, ruptures et permis de travail selon le droit du travail émirien et les règles des zones franches.",
    ),
    services: [
      s("contracts", t("Employment contracts", "عقود العمل", "Contrats de travail"), t("Fixed-term contracts, done properly", "العقود محددة المدة بصياغة سليمة", "Des contrats à durée déterminée, dans les règles")),
      s("policies", t("Policies & handbooks", "اللوائح الداخلية وأدلة الموظفين", "Règlements & manuels internes"), t("Leave, conduct, remote work", "الإجازات والسلوك والعمل عن بُعد", "Congés, conduite, télétravail")),
      s("termination", t("Termination & end of service", "إنهاء الخدمة ومستحقات نهايتها", "Rupture & fin de service"), t("Notice, gratuity, settlement", "الإشعار والمكافأة والتسوية", "Préavis, gratification, solde")),
      s("complaints", t("Labour complaints", "الشكاوى العمالية", "Plaintes en droit du travail"), t("MOHRE and the labour courts", "وزارة الموارد البشرية والتوطين والمحاكم العمالية", "MOHRE et juridictions du travail")),
      s("emiratisation", t("Emiratisation compliance", "الامتثال لمتطلبات التوطين", "Conformité à l'émiratisation"), t("Targets, reporting, penalties", "النِّسب والتقارير والغرامات", "Quotas, déclarations, pénalités")),
      s("work-permits", t("Work permits & visas", "تصاريح العمل والتأشيرات", "Permis de travail & visas"), t("Hiring from abroad", "التوظيف من خارج الدولة", "Recruter depuis l'étranger")),
    ],
    questions: [
      t("How do I end a contract correctly?", "كيف أنهي عقد عمل بطريقة صحيحة؟", "Comment rompre un contrat correctement ?"),
      t("What is owed at the end of service?", "ما المستحقات عند نهاية الخدمة؟", "Que doit-on en fin de service ?"),
      t("Do the Emiratisation targets apply to us?", "هل تنطبق علينا نِسب التوطين؟", "Les quotas d'émiratisation nous concernent-ils ?"),
    ],
  },
  {
    slug: "real-estate-construction",
    glyph: "skyline",
    photo: "downtown-aerial",
    tone: 1,
    title: t("Real Estate & Construction", "العقارات والإنشاءات", "Immobilier & construction"),
    tagline: t("Ground you can build on.", "أرض صلبة تبني عليها.", "Un terrain sur lequel bâtir."),
    summary: t(
      "Purchases, leases, developments and construction contracts, from the first offer to handover.",
      "شراء وإيجار وتطوير وعقود مقاولات، من العرض الأول حتى التسليم.",
      "Acquisitions, baux, promotions et marchés de construction, de la première offre à la livraison.",
    ),
    services: [
      s("purchase", t("Buying & selling property", "بيع وشراء العقارات", "Achat & vente immobilière"), t("Due diligence, contract, transfer", "الفحص القانوني وعقد البيع ونقل الملكية", "Audit, contrat de vente, transfert")),
      s("leases", t("Leases & tenancy", "عقود الإيجار", "Baux & locations"), t("Commercial and residential", "تجاري وسكني", "Commerciaux et résidentiels")),
      s("off-plan", t("Off-plan & developers", "البيع على الخارطة والمطوّرون", "Vente sur plan & promoteurs"), t("Escrow, delays, cancellations", "حساب الضمان والتأخير والإلغاء", "Séquestre, retards, annulations")),
      s("construction", t("Construction contracts", "عقود المقاولات", "Marchés de construction"), t("FIDIC forms and claims", "نماذج فيديك والمطالبات", "Modèles FIDIC et réclamations")),
      s("rental-disputes", t("Rental disputes", "منازعات الإيجار", "Litiges locatifs"), t("Before the rental dispute centres", "أمام مراكز فض المنازعات الإيجارية", "Devant les centres de litiges locatifs")),
      s("projects", t("Projects, infrastructure & energy", "المشاريع والبنية التحتية والطاقة", "Projets, infrastructures & énergie"), t("Concessions, EPC, operation", "الامتيازات وعقود الهندسة والتوريد والتشغيل", "Concessions, EPC, exploitation")),
    ],
    questions: [
      t("Is this off-plan contract safe to sign?", "هل عقد البيع على الخارطة آمن للتوقيع؟", "Ce contrat sur plan est-il sûr à signer ?"),
      t("Can the landlord raise the rent?", "هل يحق للمؤجر زيادة الإيجار؟", "Le bailleur peut-il augmenter le loyer ?"),
      t("The contractor is late — what can I claim?", "المقاول متأخر — بماذا أطالب؟", "L'entrepreneur est en retard : que réclamer ?"),
    ],
  },
  {
    slug: "banking-finance-tax",
    glyph: "coins",
    photo: "burj-sunset",
    tone: 2,
    title: t("Banking, Finance & Tax", "المصارف والتمويل والضرائب", "Banque, finance & fiscalité"),
    tagline: t("Numbers that stand up to scrutiny.", "أرقام تصمد أمام التدقيق.", "Des chiffres qui résistent à l'examen."),
    summary: t(
      "Financing, regulatory licences, insurance and UAE tax — corporate tax and VAT included.",
      "تمويل وتراخيص تنظيمية وتأمين وضرائب الدولة — بما فيها ضريبة الشركات وضريبة القيمة المضافة.",
      "Financements, agréments, assurance et fiscalité émirienne — impôt sur les sociétés et TVA compris.",
    ),
    services: [
      s("corporate-tax", t("Corporate tax", "ضريبة الشركات", "Impôt sur les sociétés"), t("Registration, free-zone status, filings", "التسجيل ووضع المناطق الحرة والإقرارات", "Immatriculation, statut zone franche, déclarations")),
      s("vat", t("VAT", "ضريبة القيمة المضافة", "TVA"), t("Registration, returns, objections", "التسجيل والإقرارات والاعتراضات", "Immatriculation, déclarations, réclamations")),
      s("lending", t("Lending & security", "التمويل والضمانات", "Financements & sûretés"), t("Facilities, guarantees, pledges", "تسهيلات وكفالات ورهون", "Facilités, garanties, nantissements")),
      s("financial-licences", t("Financial services licences", "تراخيص الخدمات المالية", "Agréments de services financiers"), t("Central Bank, SCA, DFSA, FSRA", "المصرف المركزي وهيئة الأوراق المالية وسلطتا دبي وأبوظبي الماليتان", "Banque centrale, SCA, DFSA, FSRA")),
      s("insurance", t("Insurance", "التأمين", "Assurance"), t("Cover, claims and coverage disputes", "التغطية والمطالبات ومنازعات التأمين", "Couvertures, sinistres et litiges")),
      s("restructuring", t("Restructuring & insolvency", "إعادة الهيكلة والإعسار", "Restructuration & insolvabilité"), t("Options before and after default", "الخيارات قبل التعثّر وبعده", "Les options avant et après le défaut")),
    ],
    questions: [
      t("Do I need to register for corporate tax?", "هل يجب أن أسجّل في ضريبة الشركات؟", "Dois-je m'immatriculer à l'impôt sur les sociétés ?"),
      t("Does my free-zone company pay 0%?", "هل تدفع شركتي في المنطقة الحرة 0%؟", "Ma société en zone franche est-elle à 0 % ?"),
      t("Which licence does my fintech need?", "أي ترخيص تحتاجه شركتي للتقنية المالية؟", "Quel agrément pour ma fintech ?"),
    ],
  },
  {
    slug: "technology-ip-data",
    glyph: "nodes",
    photo: "louvre-dome",
    tone: 3,
    title: t("Technology, IP & Data", "التقنية والملكية الفكرية والبيانات", "Technologies, PI & données"),
    tagline: t("Protect what you built.", "احمِ ما بنيته.", "Protégez ce que vous avez créé."),
    summary: t(
      "Trademarks, software and platform contracts, and personal-data compliance under the UAE's data protection law.",
      "علامات تجارية وعقود برمجيات ومنصات وامتثال لقانون حماية البيانات الشخصية في الدولة.",
      "Marques, contrats logiciels et plateformes, et conformité à la loi émirienne sur les données personnelles.",
    ),
    services: [
      s("trademarks", t("Trademark registration", "تسجيل العلامات التجارية", "Dépôt de marques"), t("Search, filing, opposition", "البحث والإيداع والاعتراض", "Recherche, dépôt, opposition")),
      s("copyright", t("Copyright & licensing", "حقوق المؤلف والتراخيص", "Droit d'auteur & licences"), t("Content, software, designs", "المحتوى والبرمجيات والتصاميم", "Contenus, logiciels, créations")),
      s("data-protection", t("Data protection", "حماية البيانات", "Protection des données"), t("Federal law, DIFC and ADGM rules", "القانون الاتحادي وأنظمة المركزين الماليين", "Loi fédérale, règles DIFC et ADGM")),
      s("tech-contracts", t("Technology contracts", "عقود التقنية", "Contrats technologiques"), t("SaaS, development, outsourcing", "البرمجيات كخدمة والتطوير والتعهيد", "SaaS, développement, externalisation")),
      s("e-commerce", t("E-commerce & platforms", "التجارة الإلكترونية والمنصات", "E-commerce & plateformes"), t("Terms, consumer rules, payments", "الشروط وحماية المستهلك والمدفوعات", "Conditions, consommation, paiements")),
      s("media-telecoms", t("Media & telecoms", "الإعلام والاتصالات", "Médias & télécoms"), t("Licensing and content rules", "التراخيص وضوابط المحتوى", "Licences et règles de contenu")),
    ],
    questions: [
      t("How do I protect my brand in the UAE?", "كيف أحمي علامتي التجارية في الإمارات؟", "Comment protéger ma marque aux Émirats ?"),
      t("Does the data law apply to my app?", "هل ينطبق قانون البيانات على تطبيقي؟", "La loi sur les données s'applique-t-elle à mon appli ?"),
      t("Who owns the code my developers wrote?", "من يملك الكود الذي كتبه المطوّرون؟", "À qui appartient le code de mes développeurs ?"),
    ],
  },
  {
    slug: "compliance-investigations",
    glyph: "shield",
    photo: "louvre-water",
    tone: 4,
    title: t("Compliance & Investigations", "الامتثال والتحقيقات", "Conformité & enquêtes"),
    tagline: t("Find the gap before a regulator does.", "اكتشف الثغرة قبل أن تكتشفها الجهة الرقابية.", "Repérer la faille avant le régulateur."),
    summary: t(
      "Governance frameworks, anti-money-laundering programmes, regulatory filings and internal investigations.",
      "أطر حوكمة وبرامج لمكافحة غسل الأموال وإفصاحات تنظيمية وتحقيقات داخلية.",
      "Cadres de gouvernance, programmes anti-blanchiment, déclarations réglementaires et enquêtes internes.",
    ),
    services: [
      s("aml", t("AML programme", "برنامج مكافحة غسل الأموال", "Programme anti-blanchiment"), t("Policies, goAML, training", "السياسات ونظام goAML والتدريب", "Politiques, goAML, formation")),
      s("ubo", t("Beneficial-owner register", "سجل المستفيد الحقيقي", "Registre des bénéficiaires effectifs"), t("Records and filings kept current", "سجلات وإفصاحات محدَّثة", "Registres et déclarations à jour")),
      s("regulatory", t("Regulatory advisory", "الاستشارات التنظيمية", "Conseil réglementaire"), t("Licences, approvals, inspections", "تراخيص وموافقات وزيارات تفتيش", "Licences, autorisations, inspections")),
      s("investigations", t("Internal investigations", "التحقيقات الداخلية", "Enquêtes internes"), t("Fraud, misconduct, whistleblowing", "احتيال ومخالفات وبلاغات", "Fraude, manquements, alertes")),
      s("financial-crime", t("Financial crime matters", "قضايا الجرائم المالية", "Dossiers de criminalité financière"), t("Counsel when authorities ask questions", "مشورة عند استفسار الجهات المختصة", "Conseil quand les autorités interrogent")),
      s("health-check", t("Compliance health check", "فحص الامتثال الشامل", "Bilan de conformité"), t("A scored review of your company", "مراجعة مُقيَّمة لوضع شركتك", "Une revue notée de votre société")),
    ],
    questions: [
      t("What does an AML inspection look for?", "ما الذي يبحث عنه تفتيش مكافحة غسل الأموال؟", "Que vérifie un contrôle anti-blanchiment ?"),
      t("Are our beneficial-owner records up to date?", "هل سجلات المستفيد الحقيقي لدينا محدَّثة؟", "Nos registres de bénéficiaires sont-ils à jour ?"),
      t("An employee reported fraud — what now?", "موظف أبلغ عن احتيال — ما الخطوة التالية؟", "Un salarié signale une fraude : que faire ?"),
    ],
  },
];

export type Service = { id: string; title: string; note: string };
export type Department = {
  slug: string;
  index: number;
  glyph: DeptGlyph;
  photo: PhotoId;
  tone: 1 | 2 | 3 | 4;
  title: string;
  tagline: string;
  summary: string;
  services: Service[];
  questions: string[];
};

export const departmentSlugs = base.map((d) => d.slug);
export const serviceCount = base.reduce((sum, d) => sum + d.services.length, 0);

/** Departments in one language. */
export function getDepartments(locale: Locale): Department[] {
  return base.map((d, i) => ({
    slug: d.slug,
    index: i + 1,
    glyph: d.glyph,
    photo: d.photo,
    tone: d.tone,
    title: d.title[locale],
    tagline: d.tagline[locale],
    summary: d.summary[locale],
    services: d.services.map((x) => ({ id: x.id, title: x.title[locale], note: x.note[locale] })),
    questions: d.questions.map((q) => q[locale]),
  }));
}

export const getDepartment = (locale: Locale, slug: string) => getDepartments(locale).find((d) => d.slug === slug);
