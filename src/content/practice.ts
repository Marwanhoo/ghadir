import type { Locale } from "@/lib/i18n";

export type PracticeIconName =
  | "Landmark" | "Handshake" | "Building2" | "ShieldCheck" | "Scale" | "Users" | "HardHat" | "Fingerprint"
  | "ChartCandlestick" | "Cpu" | "Umbrella" | "Lightbulb" | "Globe" | "Ship" | "Zap" | "Building"
  | "ScrollText" | "ReceiptText" | "RadioTower";

type PracticeText = {
  title: string;
  short: string;
  intro: string[];
  services: string[];
  clients?: string;
  sections?: { title: string; body: string }[];
};

export type PracticeArea = PracticeText & {
  slug: string;
  icon: PracticeIconName;
  image: string;
  related: string[];
  index: number;
};

const base: { slug: string; icon: PracticeIconName; related: string[] }[] = [
  { slug: "banking-finance", icon: "Landmark", related: ["financial-services", "corporate", "projects-infrastructure-energy"] },
  { slug: "commercial", icon: "Handshake", related: ["corporate", "intellectual-property", "employment"] },
  { slug: "corporate", icon: "Building2", related: ["commercial", "tax", "banking-finance"] },
  { slug: "data-protection", icon: "ShieldCheck", related: ["ict", "tmt", "employment"] },
  { slug: "dispute-resolution", icon: "Scale", related: ["international-arbitration", "financial-crime-investigations", "employment"] },
  { slug: "employment", icon: "Users", related: ["dispute-resolution", "corporate", "data-protection"] },
  { slug: "engineering-construction", icon: "HardHat", related: ["projects-infrastructure-energy", "real-estate", "international-arbitration"] },
  { slug: "financial-crime-investigations", icon: "Fingerprint", related: ["dispute-resolution", "financial-services", "employment"] },
  { slug: "financial-services", icon: "ChartCandlestick", related: ["banking-finance", "regulatory-governance", "insurance"] },
  { slug: "ict", icon: "Cpu", related: ["tmt", "data-protection", "commercial"] },
  { slug: "insurance", icon: "Umbrella", related: ["maritime-transport-trade", "financial-services", "banking-finance"] },
  { slug: "intellectual-property", icon: "Lightbulb", related: ["commercial", "tmt", "dispute-resolution"] },
  { slug: "international-arbitration", icon: "Globe", related: ["dispute-resolution", "engineering-construction", "maritime-transport-trade"] },
  { slug: "maritime-transport-trade", icon: "Ship", related: ["insurance", "international-arbitration", "commercial"] },
  { slug: "projects-infrastructure-energy", icon: "Zap", related: ["engineering-construction", "banking-finance", "regulatory-governance"] },
  { slug: "real-estate", icon: "Building", related: ["engineering-construction", "banking-finance", "dispute-resolution"] },
  { slug: "regulatory-governance", icon: "ScrollText", related: ["financial-services", "tax", "projects-infrastructure-energy"] },
  { slug: "tax", icon: "ReceiptText", related: ["corporate", "regulatory-governance", "commercial"] },
  { slug: "tmt", icon: "RadioTower", related: ["ict", "data-protection", "intellectual-property"] },
];

const en: Record<string, PracticeText> = {
  "banking-finance": {
    title: "Banking & Finance",
    short: "Financing, structured transactions and Islamic finance for lenders, borrowers and sponsors.",
    intro: [
      "We advise financial institutions, corporations, issuers, arrangers, underwriters, project sponsors and private equity participants across the full spectrum of banking and finance work — from acquisition and project finance to restructuring and debt capital markets.",
      "Our understanding of the UAE market — its practices, procedures and regulators, including the Central Bank, federal ministries, the DFSA and the Securities and Commodities Authority — allows us to give advice that is technically sound and commercially workable. We also work closely with specialist boards and scholars on Islamic finance structures.",
    ],
    services: [
      "Acquisition, project and structured finance",
      "Asset finance, real estate and hospitality financing",
      "Islamic finance structures",
      "Debt capital markets transactions",
      "Rescheduling, privatisation and corporate restructuring",
      "Public–private partnerships and fund structures",
      "Legal opinions for foreign lenders",
    ],
    clients: "National and international banks, financial institutions, corporates, developers and project sponsors.",
  },
  commercial: {
    title: "Commercial",
    short: "Commercial contracts, agency, distribution, franchising and joint ventures across key sectors.",
    intro: [
      "Our commercial practice covers the contracts and structures that businesses rely on every day — with a particular focus on agency, distribution, franchising, the sale of goods and services, and government procurement.",
      "We combine a strong commercial focus with detailed local knowledge. Our advice meets international standards while reflecting the specific laws, regulations, practices and customs of the UAE, and draws on colleagues in employment, dispute resolution, banking, financial services and real estate whenever a matter calls for it.",
    ],
    services: [
      "Agency, distribution and franchise agreements",
      "Contracts for the sale of goods and services",
      "Joint ventures and commercial alliances",
      "Government procurement",
      "Terms of business and standard-form contracts",
      "Sector-specific commercial advice",
    ],
    clients: "Businesses in energy, utilities, financial services, real estate, retail, education, healthcare, construction, transport, hospitality, technology, sport and media.",
  },
  corporate: {
    title: "Corporate",
    short: "Company formation, M&A, private equity, capital markets, restructuring and family business.",
    intro: [
      "We align our work with our clients' commercial objectives when structuring and negotiating transactions, and we hold ourselves to high standards of quality and responsiveness.",
      "A significant part of our corporate practice is advising on company formation, branches and representative offices, and the related agency and sponsorship arrangements — on the mainland and in the UAE's free zones and special economic areas. Through our affiliates in Oman, Kuwait, Saudi Arabia, Qatar, Bahrain and Egypt, we bring the same judgement to regional and cross-border transactions.",
    ],
    services: [
      "Company formation, branches and representative offices",
      "Mergers, acquisitions and joint ventures",
      "Private equity and fund formation",
      "Corporate structuring and reorganisations",
      "Capital markets and initial public offerings",
      "Restructuring and insolvency",
      "Family business governance and succession",
      "Preparing a business for sale",
    ],
    sections: [
      { title: "Mergers & acquisitions", body: "Domestic and cross-border transactions, inward investment, joint ventures and reorganisations. We keep the deal atmosphere constructive, help clients understand their risks at every stage, and plan the structure — including exit routes — from the outset." },
      { title: "Private equity", body: "Advice on establishing, structuring and operating domestic and international funds, and on investments across the GCC and MENA — from fund formation to management strategies and exits." },
      { title: "Corporate structuring", body: "Robust, adaptable structures that protect the interests of local and foreign investors, grounded in a practical understanding of how licensing rules are applied by the authorities." },
      { title: "Capital markets & IPOs", body: "Guidance on the laws, regulations and practices of the UAE and the DIFC, and on working with regulators and exchanges including the SCA, DFM and ADX." },
      { title: "Restructuring & insolvency", body: "Directors' duties, standstill and support arrangements, creditor mediation, debt rescheduling, security workouts, disposals and debt-to-equity conversions — with early identification of the issues that affect solvency." },
      { title: "Family business", body: "Structuring, expansion and succession planning for family enterprises in the UAE and the GCC, so that transitions between generations do not disrupt the operating business." },
      { title: "Structuring for exit", body: "Helping business owners in the GCC prepare for a sale and realise the full value of what they have built — for many, the transaction of a lifetime." },
      { title: "Buyer-side support", body: "Guiding buyers through due diligence, valuation, conditions precedent, restructuring and warranties — whether acquiring a third-party target, buying out a partner, purchasing from an investor or supporting a management buyout." },
    ],
  },
  "data-protection": {
    title: "Data Protection",
    short: "Privacy compliance, risk management and data transfers — onshore and in the DIFC.",
    intro: [
      "We advise on the scope and application of data protection and privacy law across sectors, both in the “onshore” UAE and in the Dubai International Financial Centre.",
      "Our advice covers the use, processing and transfer of personal and sensitive personal data at every stage of the data life cycle — from day-to-day operations and workplace procedures to commercial transactions, marketing and dispute resolution.",
    ],
    services: [
      "Compliance programmes, policies and procedures",
      "Risk assessment and practical protective measures",
      "Processing and cross-border transfers of personal data",
      "Workplace, marketing and customer data practices",
      "Data aspects of corporate and commercial transactions",
      "Data-related disputes",
    ],
    clients: "International corporations, SMEs, public sector organisations and individuals.",
  },
  "dispute-resolution": {
    title: "Dispute Resolution",
    short: "Litigation support, DIFC Courts and arbitration — with a practical, commercially aware approach.",
    intro: [
      "Our dispute resolution practice covers UAE, regional and multi-jurisdictional litigation and arbitration, alongside other forms of alternative dispute resolution and related work such as investigations and the collection of evidence.",
      "We take a practical, commercially aware approach. Where a negotiated outcome cannot be reached, we guide clients through the appropriate forum and support them at every step.",
    ],
    services: [
      "Pre-action strategy, negotiation and settlement",
      "Drafting memoranda and court filings",
      "Guidance on appearances before UAE courts and tribunals",
      "Proceedings before the DIFC Courts",
      "Domestic and international arbitration",
      "Investigations and evidence collection",
    ],
    sections: [
      { title: "UAE litigation", body: "Assistance with drafting memoranda, filing through the court systems and preparing for appearances before the courts and tribunals of the UAE." },
      { title: "DIFC Courts", body: "Practitioners who are well versed in the rules and procedures of the DIFC Courts." },
      { title: "Arbitration", body: "Experience of domestic and international arbitration in a range of settings — including court-appointed, DIAC, Dubai Municipality, ADCCI, DIFC-LCIA, ICC and ADGM arbitrations, as well as LMAA, UNCITRAL, GAFTA and FOSFA proceedings." },
    ],
  },
  employment: {
    title: "Employment",
    short: "Practical advice across the whole employment relationship, for employers and employees.",
    intro: [
      "We provide practical, up-to-date advice and well-structured documentation to international and regional employers in every sector, covering the entire life cycle of the employment relationship.",
      "We see that relationship as a cycle and support clients at each stage — from formalities and statutory compliance to contentious matters, where we work alongside our dispute resolution colleagues.",
    ],
    services: [
      "Employment contracts and service agreements",
      "Immigration and residency rules",
      "Ministry and labour-law compliance",
      "Benefits and incentive schemes",
      "Redundancy and termination management",
      "End-of-service gratuity settlements",
      "Employment aspects of business transfers and restructuring",
      "Workplace disputes",
    ],
    clients: "Local and international employers in banking and finance, insurance, contracting, manufacturing, technology, real estate, leisure and tourism, and transport — as well as individual employees.",
  },
  "engineering-construction": {
    title: "Engineering & Construction",
    short: "Procurement, contract advice and dispute support across the full development cycle.",
    intro: [
      "Engineering and construction sit at the heart of the UAE's economy. We give industry clients a comprehensive advisory service covering both procurement and dispute resolution, tailored to the expectations of this market and delivered by Arabic- and English-speaking counsel.",
      "From the pre-tender stage to completion, we advise on infrastructure and commercial developments — including water, power, pipeline and transmission projects, as well as retail, leisure, residential and office schemes.",
    ],
    services: [
      "Tender and procurement strategy",
      "Drafting and negotiating construction contracts",
      "Contract interpretation and project procedures",
      "Support at critical interfaces between project participants",
      "Dispute avoidance and resolution",
    ],
    clients: "Developers, financiers, contractors, major sub-contractors and project consultants.",
  },
  "financial-crime-investigations": {
    title: "Financial Crime & Regulatory Investigations",
    short: "Fraud, anti-money laundering, asset recovery and corporate and workplace investigations.",
    intro: [
      "We advise on a wide range of financial crime and corporate investigation matters, working closely with our employment, construction and intellectual property colleagues.",
      "Our work includes anti-fraud, anti-money laundering and asset recovery disputes, as well as workplace investigations into financial fraud, misconduct and embezzlement — conducted with close attention to detail and respect for the rights of both employers and employees.",
    ],
    services: [
      "Anti-fraud and anti-money laundering matters",
      "Asset tracing and recovery",
      "Corporate investigations",
      "Workplace investigations into fraud and misconduct",
      "Support with enforcement matters",
      "Bilingual Arabic–English case teams",
    ],
  },
  "financial-services": {
    title: "Financial Services",
    short: "Regulatory advice for institutions operating onshore, in the free zones and in the DIFC.",
    intro: [
      "We advise on the scope and application of financial services regulation, maintaining working relationships with market operators, financial authorities and regulators at federal, local and free zone level.",
      "Our counsel combine legal and commercial experience of international and regional markets, including the DIFC, and apply corporate, banking and commercial law principles alongside a clear understanding of compliance.",
    ],
    services: [
      "Licensing and authorisation",
      "Regulatory compliance and governance",
      "Advice on regulated products and activities",
      "Dealing with regulators and authorities",
      "Corporate and commercial support for regulated firms",
    ],
    clients: "Financial institutions, investment companies, insurers, asset managers, intermediaries, commodities traders, exchanges, rating agencies and market service providers.",
  },
  ict: {
    title: "Information & Communications Technology",
    short: "Technology contracts, e-commerce and online compliance — onshore and in the DIFC.",
    intro: [
      "As businesses across the UAE move online and adopt new technology, we advise on the legal, regulatory and commercial aspects of ICT — onshore and in the DIFC.",
      "We help clients manage compliance and risk in their online presence, and advise on the contracts that underpin technology, from software licensing and consultancy to equipment supply and maintenance.",
    ],
    services: [
      "E-commerce legislation and regulation",
      "Software licensing and development agreements",
      "IT consultancy and outsourcing contracts",
      "Hardware supply and maintenance contracts",
      "Website terms and conditions",
      "Policies and procedures for online activity",
    ],
    clients: "International corporations, SMEs, public sector organisations and individuals.",
  },
  insurance: {
    title: "Insurance",
    short: "Insurance and reinsurance advice, including Sharia-compliant structures and marine and aviation risks.",
    intro: [
      "The importance of insurance law and regulation continues to grow, internationally and within the UAE. We regularly advise on insurance issues arising in maritime, transport and aviation, banking and finance, construction, financial services, energy and real estate matters.",
      "Working with our Islamic finance practitioners, we help clients achieve the allocation of risk they want and structure Sharia-compliant products.",
    ],
    services: [
      "Marine insurance — hull and machinery, protection and indemnity",
      "Aviation underwriting",
      "Broking and reinsurance",
      "Compliance and regulatory matters",
      "Anti-money laundering requirements",
      "Insurance portfolio transfers",
    ],
  },
  "intellectual-property": {
    title: "Intellectual Property",
    short: "Protecting, commercialising and enforcing brands and IP rights in the UAE.",
    intro: [
      "Our intellectual property practice handles contentious and non-contentious matters, advising on the legal, regulatory and commercial aspects of IP across sectors.",
      "From the outset we take proactive steps to safeguard our clients' rights — and to make those rights work commercially, whether through franchising, distribution, licensing or brand development, including online and in e-commerce.",
    ],
    services: [
      "Trademark registration and brand protection",
      "IP strategy for market entry and expansion",
      "Licensing, franchising and distribution arrangements",
      "E-commerce and online brand protection",
      "Enforcement against counterfeiting and infringement",
      "Proceedings before the relevant ministries and authorities",
    ],
  },
  "international-arbitration": {
    title: "International Arbitration",
    short: "Domestic and international arbitration under the leading institutional rules.",
    intro: [
      "Our arbitration practitioners listen carefully, deploy resources intelligently and take a rigorous, forensic approach — while remaining flexible and pragmatic, because a cooperative spirit often serves a client best.",
      "We act in domestic and international arbitrations under the rules of the ICC, DIAC, ADCCAC, Tahkeem and DIFC-LCIA, and we support arbitrations through court applications in the UAE, both onshore and in the ADGM and DIFC.",
    ],
    services: [
      "Arbitration under ICC, DIAC, ADCCAC, Tahkeem and DIFC-LCIA rules",
      "Preliminary attachments and freezing orders",
      "Enforcement of arbitral awards",
      "Annulment applications — bringing and defending",
      "Multi-jurisdictional disputes",
      "Co-counsel support for international firms",
    ],
  },
  "maritime-transport-trade": {
    title: "Maritime, Transport & Trade",
    short: "Shipping, aviation, logistics and trade — from contracts and finance to claims.",
    intro: [
      "We act for regional and international clients across the maritime, transport and trade sectors, handling contract negotiations and transactions and, where disputes arise, supporting arbitrations and proceedings before the courts and tribunals of the UAE.",
      "A specialist approach means our clients work with counsel who understand the commercial realities of the industry, supported by an established network of technical experts.",
    ],
    services: [
      "Charterparties and bills of lading",
      "International sale and commodity contracts",
      "Trade finance and documentary credits",
      "Asset finance, mortgages, registrations and transfers",
      "Marine insurance, collisions and cargo claims",
      "Shipbuilding, repair and conversion contracts",
      "Salvage, general average, pollution and environmental matters",
    ],
    clients: "P&I clubs, underwriters, vessel and aircraft owners, operators, charterers, commodity traders, ship repair yards, financial institutions, port operators and regulators.",
  },
  "projects-infrastructure-energy": {
    title: "Projects, Infrastructure & Energy",
    short: "Structuring and negotiating major projects in power, water, oil and gas and infrastructure.",
    intro: [
      "Our counsel have considerable experience of structuring and negotiating large, complex projects across utilities and infrastructure — including oil and gas, water, power, industrial and petrochemical projects — and of public–private partnerships and project funding structures.",
      "We advise on projects and investments in the upstream, midstream and downstream sectors, including those with a cross-border element. Many of our counsel have worked in-house at international oil and gas companies, so we offer a start-to-finish service that keeps every stakeholder in view.",
    ],
    services: [
      "Concession, licensing and production sharing agreements",
      "Joint operating and joint venture agreements",
      "Farm-ins, farm-outs and unitisation",
      "Transportation and processing contracts",
      "Product sale, marketing and distribution arrangements",
      "PPPs and project funding structures",
      "Energy storage transactions",
    ],
  },
  "real-estate": {
    title: "Real Estate",
    short: "Advice across the property life cycle — acquisition, development, leasing and disputes.",
    intro: [
      "Real estate is a major component of the UAE economy. Our property team advises throughout the real estate life cycle: project and corporate structuring, land and property acquisition, asset management, disposals and leasing.",
      "We advise on mixed-use developments, industrial projects and strata structures, and on retail, leisure, residential and office schemes — with practical insight into federal and local laws across all the Emirates. Where disputes arise, we work with our dispute resolution colleagues, including on rent committee matters.",
    ],
    services: [
      "Project and corporate structuring",
      "Land and property acquisition and disposal",
      "Leasing and asset management",
      "Mixed-use, strata and industrial developments",
      "Advice on real estate laws, regulation and practice",
      "Real estate disputes and rent committee matters",
    ],
    clients: "Developers, investors, contractors, financial institutions, funds, operators, retailers, landlords, tenants and government entities.",
  },
  "regulatory-governance": {
    title: "Regulatory & Governance Advisory",
    short: "Trusted advice to government and regulated entities on laws, policies and institutions.",
    intro: [
      "We act as a trusted adviser to federal and local government authorities on a wide range of issues, and are appointed to help establish governmental and quasi-governmental institutions and corporations.",
      "Our work includes reviewing and preparing laws, by-laws, internal policies, procedures and regulations in support of government initiatives — experience that also strengthens the advice we give to commercial clients.",
    ],
    services: [
      "Drafting and review of laws, by-laws and regulations",
      "Internal policies, procedures and governance frameworks",
      "Establishing governmental and quasi-governmental entities",
      "Financial regulation and structuring",
      "Special economic zones — establishment and management",
      "Privatisation and environmental initiatives",
    ],
  },
  tax: {
    title: "Tax",
    short: "UAE-focused tax advice on structuring, transactions and compliance.",
    intro: [
      "With the introduction of corporate tax, tax has quickly become a vital part of the corporate and commercial landscape in the UAE. Our tax practice sits within our corporate team, which already understands the business and legal dynamics of the region.",
      "We take a best-practice approach grounded in international, regional and local tax law, guiding clients through local requirements and presenting practical options for managing tax risk in an evolving area of the law.",
    ],
    services: [
      "Corporate structuring and operating models",
      "Use of free zones",
      "Tax aspects of M&A, asset and share sales",
      "Review of commercial agreements",
      "Business transfers",
      "Tax administration and transfer pricing compliance",
      "Engagement with the Federal Tax Authority",
      "International tax matters",
    ],
  },
  tmt: {
    title: "Technology, Media & Telecommunications",
    short: "Agreements, regulation and transactions for a fast-moving TMT sector.",
    intro: [
      "The UAE has become a regional hub for technology, media and telecommunications businesses, supported by dedicated free zones and special economic zones across the Emirates.",
      "We advise suppliers, operators and customers on the full range of TMT agreements, and on the TMT aspects of mergers, acquisitions, disposals, regulation, e-commerce and data privacy. When disputes arise, we work closely with our dispute resolution team.",
    ],
    services: [
      "Supplier, technology and service agreements",
      "Outsourcing and licensing",
      "IT and media agreements across the UAE and its free zones",
      "TMT aspects of M&A and commercial transactions",
      "Regulatory advice",
      "E-commerce and data privacy",
    ],
  },
};

const ar: Record<string, PracticeText> = {
  "banking-finance": {
    title: "الخدمات المصرفية والتمويل",
    short: "التمويل والمعاملات المهيكلة والتمويل الإسلامي للمقرضين والمقترضين ورعاة المشاريع.",
    intro: [
      "نقدّم المشورة للمؤسسات المالية والشركات والجهات المُصدِرة ومرتّبي التمويل ومتعهدي التغطية ورعاة المشاريع والمشاركين في الملكية الخاصة، في مختلف أعمال المصارف والتمويل؛ من تمويل الاستحواذ وتمويل المشاريع إلى إعادة الهيكلة وأسواق أدوات الدين.",
      "فهمنا للسوق الإماراتية، بممارساتها وإجراءاتها وجهاتها التنظيمية ومنها المصرف المركزي والوزارات الاتحادية وسلطة دبي للخدمات المالية وهيئة الأوراق المالية والسلع، يمكّننا من تقديم مشورة سليمة فنياً وقابلة للتطبيق تجارياً. ونعمل كذلك عن قرب مع الهيئات الشرعية المتخصصة في هياكل التمويل الإسلامي.",
    ],
    services: [
      "تمويل الاستحواذ وتمويل المشاريع والتمويل المهيكل",
      "تمويل الأصول والتمويل العقاري والفندقي",
      "هياكل التمويل الإسلامي",
      "معاملات أسواق أدوات الدين",
      "إعادة الجدولة والخصخصة وإعادة هيكلة الشركات",
      "الشراكات بين القطاعين العام والخاص وهياكل الصناديق",
      "الآراء القانونية للمقرضين الأجانب",
    ],
    clients: "مصارف وطنية ودولية، ومؤسسات مالية، وشركات، ومطوّرون، ورعاة مشاريع.",
  },
  commercial: {
    title: "المعاملات التجارية",
    short: "العقود التجارية والوكالات والتوزيع والامتياز التجاري والمشاريع المشتركة في أهم القطاعات.",
    intro: [
      "تغطي ممارستنا التجارية العقود والهياكل التي تعتمد عليها الأعمال يومياً، مع تركيز خاص على الوكالات التجارية والتوزيع والامتياز التجاري وبيع السلع والخدمات والمشتريات الحكومية.",
      "نجمع بين التركيز التجاري والمعرفة المحلية الدقيقة. تستوفي مشورتنا المعايير الدولية وتراعي في الوقت نفسه القوانين واللوائح والممارسات والأعراف الخاصة بدولة الإمارات، ونستعين بزملائنا في مجالات العمل وتسوية المنازعات والمصارف والخدمات المالية والعقارات كلما اقتضت المسألة ذلك.",
    ],
    services: [
      "اتفاقيات الوكالة والتوزيع والامتياز التجاري",
      "عقود بيع السلع والخدمات",
      "المشاريع المشتركة والتحالفات التجارية",
      "المشتريات الحكومية",
      "شروط التعامل والعقود النموذجية",
      "مشورة تجارية متخصصة بحسب القطاع",
    ],
    clients: "شركات في قطاعات الطاقة والمرافق والخدمات المالية والعقارات والتجزئة والتعليم والرعاية الصحية والإنشاءات والنقل والضيافة والتقنية والرياضة والإعلام.",
  },
  corporate: {
    title: "الشركات",
    short: "تأسيس الشركات والاندماج والاستحواذ والملكية الخاصة وأسواق رأس المال وإعادة الهيكلة والشركات العائلية.",
    intro: [
      "نربط عملنا بالأهداف التجارية لعملائنا عند هيكلة الصفقات والتفاوض عليها، ونلتزم بمعايير عالية في الجودة وسرعة الاستجابة.",
      "يتمثل جانب مهم من ممارستنا في المشورة بشأن تأسيس الشركات والفروع والمكاتب التمثيلية وما يتصل بها من ترتيبات الوكالة والكفالة، في البر الرئيسي وفي المناطق الحرة والمناطق الاقتصادية الخاصة بالدولة. ومن خلال مكاتبنا المنتسبة في عُمان والكويت والسعودية وقطر والبحرين ومصر، نقدّم الرؤية نفسها في الصفقات الإقليمية والعابرة للحدود.",
    ],
    services: [
      "تأسيس الشركات والفروع والمكاتب التمثيلية",
      "الاندماج والاستحواذ والمشاريع المشتركة",
      "الملكية الخاصة وتأسيس الصناديق",
      "هيكلة الشركات وإعادة تنظيمها",
      "أسواق رأس المال والطروحات العامة الأولية",
      "إعادة الهيكلة والإعسار",
      "حوكمة الشركات العائلية وتعاقب الأجيال",
      "تهيئة الأعمال للبيع",
    ],
    sections: [
      { title: "الاندماج والاستحواذ", body: "صفقات محلية وعابرة للحدود، واستثمارات واردة، ومشاريع مشتركة وعمليات إعادة تنظيم. نحافظ على أجواء تفاوض بنّاءة، ونساعد عملاءنا على فهم المخاطر في كل مرحلة، ونخطط للهيكل، بما فيه مسارات التخارج، منذ البداية." },
      { title: "الملكية الخاصة", body: "مشورة في تأسيس الصناديق المحلية والدولية وهيكلتها وإدارتها، وفي الاستثمارات في دول الخليج والشرق الأوسط وشمال أفريقيا؛ من تأسيس الصندوق إلى استراتيجيات الإدارة والتخارج." },
      { title: "هيكلة الشركات", body: "هياكل متينة ومرنة تحمي مصالح المستثمرين المحليين والأجانب، وتستند إلى فهم عملي لطريقة تطبيق الجهات المختصة لقواعد الترخيص." },
      { title: "أسواق رأس المال والطروحات الأولية", body: "إرشاد بشأن القوانين واللوائح والممارسات في دولة الإمارات ومركز دبي المالي العالمي، وفي التعامل مع الجهات التنظيمية والأسواق ومنها هيئة الأوراق المالية والسلع وسوق دبي المالي وسوق أبوظبي للأوراق المالية." },
      { title: "إعادة الهيكلة والإعسار", body: "واجبات أعضاء مجلس الإدارة، وترتيبات تجميد المطالبات والدعم، والوساطة مع الدائنين، وإعادة جدولة الديون، ومعالجة الضمانات، والتصرف في الأصول، وتحويل الدين إلى حقوق ملكية؛ مع رصد مبكر للمسائل المؤثرة في الملاءة." },
      { title: "الشركات العائلية", body: "هيكلة وتوسّع وتخطيط لتعاقب الأجيال في الشركات العائلية في الإمارات ودول الخليج، بما يضمن انتقالاً بين الأجيال لا يعطّل أعمال الشركة." },
      { title: "الهيكلة تمهيداً للتخارج", body: "نساعد أصحاب الأعمال في دول الخليج على التهيؤ للبيع وتحقيق القيمة الكاملة لما بنوه، وهي لكثيرين منهم صفقة العمر." },
      { title: "دعم المشترين", body: "نرافق المشترين في الفحص النافي للجهالة والتقييم والشروط المسبقة وإعادة الهيكلة والضمانات؛ سواء كان الاستحواذ على شركة مستهدفة من الغير، أو شراء حصة شريك، أو الشراء من مستثمر، أو دعم استحواذ الإدارة." },
    ],
  },
  "data-protection": {
    title: "حماية البيانات",
    short: "الامتثال لأحكام الخصوصية وإدارة المخاطر ونقل البيانات، داخل الدولة وفي مركز دبي المالي العالمي.",
    intro: [
      "نقدّم المشورة بشأن نطاق قوانين حماية البيانات والخصوصية وتطبيقها في مختلف القطاعات، سواء داخل الدولة أو في مركز دبي المالي العالمي.",
      "تشمل مشورتنا استخدام البيانات الشخصية والبيانات الشخصية الحساسة ومعالجتها ونقلها في كل مرحلة من دورة حياة البيانات؛ من العمليات اليومية وإجراءات بيئة العمل إلى الصفقات التجارية والتسويق وتسوية المنازعات.",
    ],
    services: [
      "برامج الامتثال والسياسات والإجراءات",
      "تقييم المخاطر والتدابير الوقائية العملية",
      "معالجة البيانات الشخصية ونقلها عبر الحدود",
      "ممارسات بيانات الموظفين والتسويق والعملاء",
      "جوانب البيانات في صفقات الشركات والمعاملات التجارية",
      "المنازعات المتعلقة بالبيانات",
    ],
    clients: "شركات دولية، ومنشآت صغيرة ومتوسطة، وجهات من القطاع العام، وأفراد.",
  },
  "dispute-resolution": {
    title: "تسوية المنازعات",
    short: "دعم التقاضي، ومحاكم مركز دبي المالي العالمي، والتحكيم؛ بمنهج عملي يراعي الاعتبارات التجارية.",
    intro: [
      "تغطي ممارستنا التقاضي والتحكيم داخل الإمارات وفي المنطقة وعبر أكثر من دولة، إلى جانب الوسائل البديلة الأخرى لتسوية المنازعات وما يتصل بها من أعمال كالتحقيقات وجمع الأدلة.",
      "نتبع منهجاً عملياً يراعي الاعتبارات التجارية. وحين يتعذر الوصول إلى تسوية بالتفاوض، نرشد عملاءنا إلى الجهة المناسبة لنظر النزاع ونساندهم في كل خطوة.",
    ],
    services: [
      "استراتيجية ما قبل النزاع والتفاوض والتسوية",
      "صياغة المذكرات وإيداع المستندات لدى المحاكم",
      "الإرشاد بشأن المثول أمام محاكم الدولة وهيئاتها القضائية",
      "الإجراءات أمام محاكم مركز دبي المالي العالمي",
      "التحكيم المحلي والدولي",
      "التحقيقات وجمع الأدلة",
    ],
    sections: [
      { title: "التقاضي في الإمارات", body: "المساعدة في صياغة المذكرات، وإيداع المستندات عبر أنظمة المحاكم، والإعداد للمثول أمام محاكم دولة الإمارات وهيئاتها القضائية." },
      { title: "محاكم مركز دبي المالي العالمي", body: "مختصون ملمّون بقواعد محاكم مركز دبي المالي العالمي وإجراءاتها." },
      { title: "التحكيم", body: "خبرة في التحكيم المحلي والدولي بمختلف صوره، ومنها التحكيم بتعيين من المحكمة، وتحكيم مركز دبي للتحكيم الدولي، وبلدية دبي، وغرفة أبوظبي، ومركز دبي المالي العالمي – محكمة لندن للتحكيم الدولي، وغرفة التجارة الدولية، وسوق أبوظبي العالمي، إضافة إلى إجراءات LMAA والأونسيترال وGAFTA وFOSFA." },
    ],
  },
  employment: {
    title: "قانون العمل",
    short: "مشورة عملية في جميع مراحل علاقة العمل، لأصحاب العمل والعاملين.",
    intro: [
      "نقدّم مشورة عملية محدَّثة ومستندات محكمة الصياغة لأصحاب العمل الدوليين والإقليميين في جميع القطاعات، تغطي دورة علاقة العمل بكاملها.",
      "ننظر إلى علاقة العمل بوصفها دورة متكاملة، ونساند عملاءنا في كل مرحلة منها؛ من الإجراءات والامتثال القانوني إلى المسائل الخلافية التي نعمل فيها مع زملائنا في تسوية المنازعات.",
    ],
    services: [
      "عقود العمل واتفاقيات الخدمة",
      "قواعد الهجرة والإقامة",
      "الامتثال لمتطلبات الوزارة وقانون العمل",
      "المزايا وبرامج الحوافز",
      "إدارة الاستغناء عن الوظائف وإنهاء الخدمة",
      "تسويات مكافأة نهاية الخدمة",
      "جوانب العمل في نقل الأعمال وإعادة الهيكلة",
      "المنازعات العمالية",
    ],
    clients: "أصحاب عمل محليون ودوليون في المصارف والتمويل والتأمين والمقاولات والتصنيع والتقنية والعقارات والسياحة والترفيه والنقل، إضافة إلى الأفراد العاملين.",
  },
  "engineering-construction": {
    title: "الهندسة والإنشاءات",
    short: "التعاقد والمشتريات والمشورة العقدية ودعم المنازعات في جميع مراحل التطوير.",
    intro: [
      "يحتل قطاع الهندسة والإنشاءات موقعاً محورياً في اقتصاد دولة الإمارات. نقدّم لعملائنا في القطاع خدمة استشارية شاملة تغطي التعاقد وتسوية المنازعات، مصمَّمة وفق متطلبات هذه السوق، ويقدّمها مستشارون يتحدثون العربية والإنجليزية.",
      "من مرحلة ما قبل المناقصة حتى الإنجاز، نقدّم المشورة في مشاريع البنية التحتية والتطوير التجاري، ومنها مشاريع المياه والكهرباء وخطوط الأنابيب وخطوط النقل الكهربائي، ومشاريع التجزئة والترفيه والمشاريع السكنية والمكتبية.",
    ],
    services: [
      "استراتيجية المناقصات والتعاقد",
      "صياغة عقود الإنشاءات والتفاوض عليها",
      "تفسير العقود وإجراءات المشاريع",
      "الدعم في نقاط التداخل الحرجة بين أطراف المشروع",
      "تجنّب المنازعات وتسويتها",
    ],
    clients: "مطوّرون، وممولون، ومقاولون، ومقاولون رئيسيون من الباطن، واستشاريو مشاريع.",
  },
  "financial-crime-investigations": {
    title: "الجرائم المالية والتحقيقات التنظيمية",
    short: "الاحتيال ومكافحة غسل الأموال واسترداد الأصول والتحقيقات داخل الشركات وبيئة العمل.",
    intro: [
      "نقدّم المشورة في طيف واسع من مسائل الجرائم المالية والتحقيقات داخل الشركات، بالتعاون الوثيق مع زملائنا في مجالات العمل والإنشاءات والملكية الفكرية.",
      "يشمل عملنا منازعات مكافحة الاحتيال وغسل الأموال واسترداد الأصول، والتحقيقات في بيئة العمل بشأن الاحتيال المالي وسوء السلوك والاختلاس؛ ونجريها بعناية بالتفاصيل واحترام لحقوق أصحاب العمل والعاملين معاً.",
    ],
    services: [
      "مسائل مكافحة الاحتيال وغسل الأموال",
      "تتبّع الأصول واستردادها",
      "التحقيقات داخل الشركات",
      "تحقيقات بيئة العمل في الاحتيال وسوء السلوك",
      "الدعم في مسائل التنفيذ",
      "فرق عمل ثنائية اللغة: العربية والإنجليزية",
    ],
  },
  "financial-services": {
    title: "الخدمات المالية",
    short: "مشورة تنظيمية للمؤسسات العاملة داخل الدولة وفي المناطق الحرة ومركز دبي المالي العالمي.",
    intro: [
      "نقدّم المشورة بشأن نطاق أنظمة الخدمات المالية وتطبيقها، ونحافظ على علاقات عمل مع مشغّلي الأسواق والسلطات المالية والجهات التنظيمية على المستويات الاتحادية والمحلية وفي المناطق الحرة.",
      "يجمع مستشارونا بين الخبرة القانونية والتجارية في الأسواق الدولية والإقليمية، ومنها مركز دبي المالي العالمي، ويطبّقون مبادئ قانون الشركات والمصارف والقانون التجاري مع فهم واضح لمتطلبات الامتثال.",
    ],
    services: [
      "التراخيص والتصاريح",
      "الامتثال التنظيمي والحوكمة",
      "المشورة بشأن المنتجات والأنشطة الخاضعة للتنظيم",
      "التعامل مع الجهات التنظيمية والسلطات",
      "الدعم القانوني والتجاري للمنشآت الخاضعة للتنظيم",
    ],
    clients: "مؤسسات مالية، وشركات استثمار، وشركات تأمين، ومديرو أصول، ووسطاء، ومتداولو سلع، وأسواق مالية، ووكالات تصنيف، ومزوّدو خدمات للأسواق.",
  },
  ict: {
    title: "تقنية المعلومات والاتصالات",
    short: "عقود التقنية والتجارة الإلكترونية والامتثال الرقمي، داخل الدولة وفي مركز دبي المالي العالمي.",
    intro: [
      "مع انتقال الأعمال في دولة الإمارات إلى الفضاء الرقمي واعتمادها تقنيات جديدة، نقدّم المشورة في الجوانب القانونية والتنظيمية والتجارية لتقنية المعلومات والاتصالات، داخل الدولة وفي مركز دبي المالي العالمي.",
      "نساعد عملاءنا على إدارة الامتثال والمخاطر في حضورهم الرقمي، ونقدّم المشورة في العقود التي تقوم عليها التقنية؛ من تراخيص البرمجيات والاستشارات إلى توريد المعدات وصيانتها.",
    ],
    services: [
      "تشريعات التجارة الإلكترونية وأنظمتها",
      "اتفاقيات ترخيص البرمجيات وتطويرها",
      "عقود استشارات تقنية المعلومات والتعهيد",
      "عقود توريد الأجهزة وصيانتها",
      "شروط وأحكام المواقع الإلكترونية",
      "سياسات وإجراءات النشاط الرقمي",
    ],
    clients: "شركات دولية، ومنشآت صغيرة ومتوسطة، وجهات من القطاع العام، وأفراد.",
  },
  insurance: {
    title: "التأمين",
    short: "مشورة في التأمين وإعادة التأمين، ومنها الهياكل المتوافقة مع الشريعة ومخاطر الملاحة البحرية والطيران.",
    intro: [
      "تتزايد أهمية قانون التأمين وأنظمته دولياً وداخل دولة الإمارات. ونقدّم المشورة بانتظام في مسائل التأمين التي تنشأ في قطاعات الملاحة البحرية والنقل والطيران، والمصارف والتمويل، والإنشاءات، والخدمات المالية، والطاقة، والعقارات.",
      "وبالتعاون مع مختصينا في التمويل الإسلامي، نساعد عملاءنا على توزيع المخاطر بالصورة التي يريدونها، وعلى هيكلة منتجات متوافقة مع أحكام الشريعة.",
    ],
    services: [
      "التأمين البحري: هيكل السفينة وآلاتها، والحماية والتعويض",
      "الاكتتاب في تأمين الطيران",
      "الوساطة وإعادة التأمين",
      "الامتثال والمسائل التنظيمية",
      "متطلبات مكافحة غسل الأموال",
      "نقل المحافظ التأمينية",
    ],
  },
  "intellectual-property": {
    title: "الملكية الفكرية",
    short: "حماية العلامات التجارية وحقوق الملكية الفكرية واستثمارها وإنفاذها في دولة الإمارات.",
    intro: [
      "تتولى ممارستنا في الملكية الفكرية المسائل الخلافية وغير الخلافية، وتقدّم المشورة في جوانبها القانونية والتنظيمية والتجارية في مختلف القطاعات.",
      "نتخذ منذ البداية خطوات استباقية لصون حقوق عملائنا، ولجعل هذه الحقوق تعمل تجارياً؛ عبر الامتياز التجاري أو التوزيع أو الترخيص أو تطوير العلامة، بما يشمل الحضور الرقمي والتجارة الإلكترونية.",
    ],
    services: [
      "تسجيل العلامات التجارية وحمايتها",
      "استراتيجية الملكية الفكرية عند دخول السوق والتوسع",
      "ترتيبات الترخيص والامتياز التجاري والتوزيع",
      "حماية العلامات في التجارة الإلكترونية والفضاء الرقمي",
      "إنفاذ الحقوق في مواجهة التقليد والتعدّي",
      "الإجراءات أمام الوزارات والجهات المختصة",
    ],
  },
  "international-arbitration": {
    title: "التحكيم الدولي",
    short: "التحكيم المحلي والدولي وفق قواعد أبرز مؤسسات التحكيم.",
    intro: [
      "يُحسن مختصونا في التحكيم الإصغاء، ويوظّفون الموارد بذكاء، ويتبعون منهجاً دقيقاً ومتقصّياً؛ مع المرونة والواقعية، لأن روح التعاون كثيراً ما تخدم مصلحة العميل على أفضل وجه.",
      "نعمل في قضايا التحكيم المحلي والدولي وفق قواعد غرفة التجارة الدولية، ومركز دبي للتحكيم الدولي، ومركز أبوظبي للتوفيق والتحكيم التجاري، ومركز «تحكيم»، ومركز دبي المالي العالمي – محكمة لندن للتحكيم الدولي. وندعم إجراءات التحكيم بطلبات أمام المحاكم في الإمارات، داخل الدولة وفي سوق أبوظبي العالمي ومركز دبي المالي العالمي.",
    ],
    services: [
      "التحكيم وفق قواعد ICC وDIAC وADCCAC و«تحكيم» وDIFC-LCIA",
      "الحجز التحفظي وأوامر التجميد",
      "تنفيذ أحكام التحكيم",
      "دعاوى بطلان أحكام التحكيم: رفعها والدفاع فيها",
      "المنازعات الممتدة عبر أكثر من دولة",
      "الدعم بصفة مستشار مشارك للمكاتب الدولية",
    ],
  },
  "maritime-transport-trade": {
    title: "الشؤون البحرية والنقل والتجارة",
    short: "الملاحة البحرية والطيران والخدمات اللوجستية والتجارة؛ من العقود والتمويل إلى المطالبات.",
    intro: [
      "نعمل مع عملاء إقليميين ودوليين في قطاعات الملاحة البحرية والنقل والتجارة، فنتولى التفاوض على العقود وإتمام الصفقات، وعند نشوء المنازعات ندعم إجراءات التحكيم والدعاوى أمام محاكم دولة الإمارات وهيئاتها القضائية.",
      "منهجنا المتخصص يعني أن عملاءنا يتعاملون مع مستشارين يدركون الواقع التجاري للقطاع، وتساندهم شبكة راسخة من الخبراء الفنيين.",
    ],
    services: [
      "مشارطات الإيجار وسندات الشحن",
      "عقود البيع الدولي وعقود السلع",
      "تمويل التجارة والاعتمادات المستندية",
      "تمويل الأصول والرهون والتسجيل ونقل الملكية",
      "التأمين البحري والتصادم ومطالبات البضائع",
      "عقود بناء السفن وإصلاحها وتحويلها",
      "الإنقاذ والخسارة العمومية والتلوث والمسائل البيئية",
    ],
    clients: "نوادي الحماية والتعويض، وشركات التأمين، ومُلّاك السفن والطائرات، والمشغّلون، والمستأجرون، ومتداولو السلع، وأحواض إصلاح السفن، والمؤسسات المالية، ومشغّلو الموانئ، والجهات التنظيمية.",
  },
  "projects-infrastructure-energy": {
    title: "المشاريع والبنية التحتية والطاقة",
    short: "هيكلة المشاريع الكبرى والتفاوض عليها في قطاعات الكهرباء والمياه والنفط والغاز والبنية التحتية.",
    intro: [
      "يملك مستشارونا خبرة واسعة في هيكلة المشاريع الكبيرة والمعقّدة والتفاوض عليها في قطاعات المرافق والبنية التحتية، ومنها مشاريع النفط والغاز والمياه والكهرباء والمشاريع الصناعية والبتروكيماوية، وفي الشراكات بين القطاعين العام والخاص وهياكل تمويل المشاريع.",
      "نقدّم المشورة في المشاريع والاستثمارات في قطاعات التنقيب والإنتاج، والنقل والتخزين، والتكرير والتوزيع، ومنها ما له بُعد عابر للحدود. وقد عمل كثير من مستشارينا في الإدارات القانونية لشركات نفط وغاز عالمية، ما يتيح لنا تقديم خدمة متكاملة من البداية إلى النهاية تراعي جميع أصحاب المصلحة.",
    ],
    services: [
      "اتفاقيات الامتياز والترخيص وتقاسم الإنتاج",
      "اتفاقيات التشغيل المشترك والمشاريع المشتركة",
      "اتفاقيات الدخول في الحقوق والتنازل عنها وتوحيد الحقول",
      "عقود النقل والمعالجة",
      "ترتيبات بيع المنتجات وتسويقها وتوزيعها",
      "الشراكات بين القطاعين العام والخاص وهياكل تمويل المشاريع",
      "معاملات تخزين الطاقة",
    ],
  },
  "real-estate": {
    title: "العقارات",
    short: "مشورة في جميع مراحل دورة العقار: التملّك والتطوير والتأجير والمنازعات.",
    intro: [
      "العقارات مكوّن رئيسي في اقتصاد دولة الإمارات. يقدّم فريقنا العقاري المشورة في جميع مراحل دورة العقار: هيكلة المشاريع والشركات، وتملّك الأراضي والعقارات، وإدارة الأصول، والتصرف فيها، والتأجير.",
      "نقدّم المشورة في مشاريع التطوير متعددة الاستخدامات والمشاريع الصناعية وهياكل الملكية المشتركة، وفي مشاريع التجزئة والترفيه والمشاريع السكنية والمكتبية؛ بمعرفة عملية بالقوانين الاتحادية والمحلية في جميع إمارات الدولة. وعند نشوء المنازعات نعمل مع زملائنا في تسوية المنازعات، بما يشمل مسائل لجان الإيجارات.",
    ],
    services: [
      "هيكلة المشاريع والشركات",
      "تملّك الأراضي والعقارات والتصرف فيها",
      "التأجير وإدارة الأصول",
      "مشاريع التطوير متعددة الاستخدامات والملكية المشتركة والمشاريع الصناعية",
      "المشورة في القوانين والأنظمة والممارسات العقارية",
      "المنازعات العقارية ومسائل لجان الإيجارات",
    ],
    clients: "مطوّرون، ومستثمرون، ومقاولون، ومؤسسات مالية، وصناديق، ومشغّلون، وتجار تجزئة، وملّاك، ومستأجرون، وجهات حكومية.",
  },
  "regulatory-governance": {
    title: "الاستشارات التنظيمية والحوكمة",
    short: "مشورة موثوقة للجهات الحكومية والمنشآت الخاضعة للتنظيم في القوانين والسياسات وبناء المؤسسات.",
    intro: [
      "نعمل مستشاراً موثوقاً للجهات الحكومية الاتحادية والمحلية في طيف واسع من المسائل، ونُكلَّف بالمساعدة في تأسيس مؤسسات وشركات حكومية وشبه حكومية.",
      "يشمل عملنا مراجعة القوانين واللوائح والسياسات الداخلية والإجراءات والأنظمة وإعدادها دعماً للمبادرات الحكومية؛ وهي خبرة تعزّز كذلك المشورة التي نقدّمها لعملائنا من القطاع التجاري.",
    ],
    services: [
      "صياغة القوانين واللوائح والأنظمة ومراجعتها",
      "السياسات والإجراءات الداخلية وأطر الحوكمة",
      "تأسيس الجهات الحكومية وشبه الحكومية",
      "التنظيم المالي والهيكلة",
      "المناطق الاقتصادية الخاصة: تأسيسها وإدارتها",
      "مبادرات الخصخصة وحماية البيئة",
    ],
  },
  tax: {
    title: "الضرائب",
    short: "مشورة ضريبية تركّز على دولة الإمارات في الهيكلة والصفقات والامتثال.",
    intro: [
      "مع تطبيق ضريبة الشركات، أصبحت الضرائب سريعاً جزءاً أساسياً من مشهد الشركات والأعمال في دولة الإمارات. تعمل ممارستنا الضريبية ضمن فريق الشركات لدينا، وهو فريق ملمّ أصلاً بديناميكيات الأعمال والقانون في المنطقة.",
      "نتبع أفضل الممارسات استناداً إلى قوانين الضرائب الدولية والإقليمية والمحلية، فنرشد عملاءنا إلى المتطلبات المحلية ونعرض عليهم خيارات عملية لإدارة المخاطر الضريبية في مجال قانوني متطور.",
    ],
    services: [
      "هيكلة الشركات ونماذج التشغيل",
      "الاستفادة من المناطق الحرة",
      "الجوانب الضريبية للاندماج والاستحواذ وبيع الأصول والحصص",
      "مراجعة الاتفاقيات التجارية",
      "نقل الأعمال",
      "الإدارة الضريبية والامتثال لقواعد التسعير التحويلي",
      "التعامل مع الهيئة الاتحادية للضرائب",
      "مسائل الضرائب الدولية",
    ],
  },
  tmt: {
    title: "التقنية والإعلام والاتصالات",
    short: "اتفاقيات وأنظمة وصفقات لقطاع سريع التطور.",
    intro: [
      "أصبحت دولة الإمارات مركزاً إقليمياً لأعمال التقنية والإعلام والاتصالات، تدعمه مناطق حرة متخصصة ومناطق اقتصادية خاصة في مختلف الإمارات.",
      "نقدّم المشورة للمورّدين والمشغّلين والعملاء في جميع اتفاقيات القطاع، وفي جوانبه المتصلة بالاندماج والاستحواذ والتصرف في الأصول والتنظيم والتجارة الإلكترونية وخصوصية البيانات. وعند نشوء المنازعات نعمل عن قرب مع فريق تسوية المنازعات.",
    ],
    services: [
      "اتفاقيات المورّدين والتقنية والخدمات",
      "التعهيد والترخيص",
      "اتفاقيات تقنية المعلومات والإعلام في الدولة ومناطقها الحرة",
      "جوانب القطاع في صفقات الاندماج والاستحواذ والمعاملات التجارية",
      "المشورة التنظيمية",
      "التجارة الإلكترونية وخصوصية البيانات",
    ],
  },
};

const text: Record<Locale, Record<string, PracticeText>> = { en, ar };

export const practiceSlugs = base.map((b) => b.slug);

export function getPracticeAreas(locale: Locale): PracticeArea[] {
  return base.map((b, i) => ({
    ...b,
    ...text[locale][b.slug],
    image: `/images/practice/${b.slug}.webp`,
    index: i + 1,
  }));
}

export function getPracticeArea(locale: Locale, slug: string): PracticeArea | undefined {
  return getPracticeAreas(locale).find((a) => a.slug === slug);
}
