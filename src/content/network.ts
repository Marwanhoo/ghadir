import type { Locale } from "@/lib/i18n";
import type { MapKey } from "./map-data";

type JurisdictionText = { name: string; short: string; lead: string; paragraphs: string[] };

export type Jurisdiction = JurisdictionText & { slug: MapKey; hq: boolean; image: string };

const order: MapKey[] = ["uae", "ksa", "qatar", "kuwait", "bahrain", "oman", "egypt", "india", "uk"];

const en: Record<MapKey, JurisdictionText> = {
  uae: {
    name: "United Arab Emirates",
    short: "UAE",
    lead: "Our headquarters, and the focal point of our practice.",
    paragraphs: [
      "As the headquarters of Lex Resolvo Consultancy, the United Arab Emirates is the focal point of our operations and expertise. With its strategic location, business-friendly environment and progressive legal framework, the UAE offers exceptional opportunities to businesses and investors from around the world.",
      "Our established presence here enables us to provide comprehensive legal services tailored to the diverse needs of our clients. From corporate and commercial matters to dispute resolution and regulatory compliance, our team offers strategic guidance and practical solutions in a dynamic market.",
      "We support individuals and businesses with legal guidance and business advisory services — taking the time to understand each client's needs, explain the available options and help them make informed decisions.",
    ],
  },
  ksa: {
    name: "Saudi Arabia",
    short: "KSA",
    lead: "Guidance for one of the region's most dynamic markets.",
    paragraphs: [
      "The Kingdom of Saudi Arabia is one of the region's most dynamic markets, and navigating its legal landscape calls for precise local insight.",
      "Through our affiliates in the Kingdom, we provide strategic guidance and practical solutions to clients operating across a range of sectors.",
      "From corporate governance to dispute resolution, we are dedicated to safeguarding our clients' interests and supporting their success in the Saudi market.",
    ],
  },
  qatar: {
    name: "Qatar",
    short: "Qatar",
    lead: "Clear counsel in a rapidly evolving business environment.",
    paragraphs: [
      "Qatar's rapidly evolving business environment presents both opportunities and challenges for enterprises seeking to establish or expand their presence in the region.",
      "We bring experience and a clear understanding of Qatar's legal framework to help clients achieve their objectives with confidence.",
      "Working with our affiliates, we provide strategic counsel and pragmatic solutions tailored to each client — supporting compliance with local regulations and opening the way to growth in Qatar.",
    ],
  },
  kuwait: {
    name: "Kuwait",
    short: "Kuwait",
    lead: "Support for businesses and investors in the heart of the Gulf.",
    paragraphs: [
      "With its strategic location in the heart of the Middle East and an economy driven by energy and a growing range of sectors, Kuwait offers significant opportunities for businesses and investors.",
      "Through our affiliates, we provide legal services tailored to the needs of clients operating in Kuwait, with a thorough understanding of Kuwaiti laws and regulations.",
      "Whether you are entering the Kuwaiti market, expanding your operations or navigating regulatory requirements, we work to safeguard your interests and help you achieve your objectives with confidence.",
    ],
  },
  bahrain: {
    name: "Bahrain",
    short: "Bahrain",
    lead: "A prime destination for international investment and expansion.",
    paragraphs: [
      "Bahrain's strategic location, business-friendly environment and robust regulatory framework make it a prime destination for international investment and expansion.",
      "Our presence in Bahrain is supported by skilled legal professionals with in-depth knowledge of local laws and regulations.",
      "Whether you are navigating complex commercial transactions, resolving disputes or seeking regulatory advice, our solutions are designed to help you achieve your business goals in Bahrain with confidence.",
    ],
  },
  oman: {
    name: "Oman",
    short: "Oman",
    lead: "Practical advice for a diversifying economy.",
    paragraphs: [
      "Oman's commitment to economic diversification and its investment-friendly policies make it an attractive destination for businesses looking to establish a presence in the Middle East.",
      "Our knowledge of Omani law and regulation, together with our affiliates on the ground, enables us to support clients across a range of industries.",
      "From corporate structuring to regulatory compliance, we offer strategic advice and practical solutions to advance your business objectives in Oman.",
    ],
  },
  egypt: {
    name: "Egypt",
    short: "Egypt",
    lead: "Seasoned professionals with deep experience of the Egyptian legal system.",
    paragraphs: [
      "With its strategic location and growing economy, Egypt offers abundant opportunities for businesses seeking to thrive in the region.",
      "Our presence in Egypt is supported by seasoned legal professionals with extensive experience of the Egyptian legal system.",
      "Whether you are entering the market, expanding your operations or resolving disputes, our services are designed to support your success and manage risk in a dynamic business landscape.",
    ],
  },
  india: {
    name: "India",
    short: "India",
    lead: "Legal support for one of the world's fastest-growing markets.",
    paragraphs: [
      "India's vibrant economy and fast-growing market present significant opportunities for businesses seeking growth and expansion.",
      "Through our affiliates, we offer legal support to clients looking to navigate the complexities of the Indian legal landscape, with strategic advice and practical solutions across sectors.",
      "Whether you are entering the Indian market, expanding your operations or resolving legal challenges, we are committed to delivering excellent service and supporting your success in India.",
    ],
  },
  uk: {
    name: "United Kingdom",
    short: "UK",
    lead: "Counsel grounded in a rich legal tradition.",
    paragraphs: [
      "With a rich legal tradition and a robust regulatory framework, the United Kingdom offers a diverse and dynamic environment for businesses and individuals alike.",
      "Through our affiliates in the UK, we provide counsel grounded in a thorough understanding of local laws and regulations and tailored to your specific needs.",
      "Whether you are navigating commercial transactions, resolving disputes or seeking strategic advice, we are committed to delivering excellent service and sound outcomes for clients in the UK market.",
    ],
  },
};

const ar: Record<MapKey, JurisdictionText> = {
  uae: {
    name: "الإمارات العربية المتحدة",
    short: "الإمارات",
    lead: "مقرّنا الرئيسي ومحور ممارستنا.",
    paragraphs: [
      "دولة الإمارات العربية المتحدة هي مقرّ ليكس ريزولفو للاستشارات القانونية ومحور عملياتنا وخبراتنا. فبموقعها الاستراتيجي وبيئتها الداعمة للأعمال وإطارها القانوني المتطور، تتيح الإمارات فرصاً استثنائية للشركات والمستثمرين من أنحاء العالم.",
      "حضورنا الراسخ هنا يمكّننا من تقديم خدمات قانونية شاملة تلائم احتياجات عملائنا المتنوعة. من شؤون الشركات والمعاملات التجارية إلى تسوية المنازعات والامتثال التنظيمي، يقدّم فريقنا إرشاداً استراتيجياً وحلولاً عملية في سوق نابضة بالحركة.",
      "ندعم الأفراد والشركات بالمشورة القانونية واستشارات الأعمال؛ فنمنح كل عميل الوقت الكافي لفهم احتياجاته، ونشرح له الخيارات المتاحة، ونساعده على اتخاذ قرارات مدروسة.",
    ],
  },
  ksa: {
    name: "المملكة العربية السعودية",
    short: "السعودية",
    lead: "إرشاد في واحدة من أكثر أسواق المنطقة حيوية.",
    paragraphs: [
      "المملكة العربية السعودية من أكثر أسواق المنطقة حيوية، والتعامل مع بيئتها القانونية يتطلب معرفة محلية دقيقة.",
      "من خلال مكاتبنا المنتسبة في المملكة، نقدّم إرشاداً استراتيجياً وحلولاً عملية لعملاء يعملون في قطاعات متعددة.",
      "من حوكمة الشركات إلى تسوية المنازعات، نحرص على صون مصالح عملائنا ودعم نجاحهم في السوق السعودية.",
    ],
  },
  qatar: {
    name: "قطر",
    short: "قطر",
    lead: "مشورة واضحة في بيئة أعمال سريعة التطور.",
    paragraphs: [
      "بيئة الأعمال السريعة التطور في قطر تحمل فرصاً وتحديات للمنشآت الراغبة في تأسيس حضورها في المنطقة أو توسيعه.",
      "نضع خبرتنا وفهمنا الواضح للإطار القانوني في قطر في خدمة عملائنا، ليحققوا أهدافهم بثقة.",
      "وبالعمل مع مكاتبنا المنتسبة، نقدّم مشورة استراتيجية وحلولاً واقعية مصمَّمة لكل عميل، تدعم الامتثال للأنظمة المحلية وتفتح الطريق أمام النمو في قطر.",
    ],
  },
  kuwait: {
    name: "الكويت",
    short: "الكويت",
    lead: "دعم للشركات والمستثمرين في قلب الخليج.",
    paragraphs: [
      "بموقعها الاستراتيجي في قلب الشرق الأوسط واقتصادها الذي تقوده الطاقة وعدد متزايد من القطاعات، تتيح الكويت فرصاً مهمة للشركات والمستثمرين.",
      "من خلال مكاتبنا المنتسبة، نقدّم خدمات قانونية تلائم احتياجات العملاء العاملين في الكويت، مع فهم دقيق للقوانين والأنظمة الكويتية.",
      "سواء كنتم تدخلون السوق الكويتية أو توسّعون عملياتكم أو تتعاملون مع متطلبات تنظيمية، نعمل على صون مصالحكم ومساعدتكم على بلوغ أهدافكم بثقة.",
    ],
  },
  bahrain: {
    name: "البحرين",
    short: "البحرين",
    lead: "وجهة مفضّلة للاستثمار الدولي والتوسع.",
    paragraphs: [
      "موقع البحرين الاستراتيجي وبيئتها الداعمة للأعمال وإطارها التنظيمي المتين تجعلها وجهة مفضّلة للاستثمار الدولي والتوسع.",
      "يدعم حضورنا في البحرين قانونيون أكفاء لهم معرفة عميقة بالقوانين والأنظمة المحلية.",
      "سواء كنتم بصدد صفقات تجارية معقّدة أو تسوية منازعات أو طلب مشورة تنظيمية، فحلولنا مصمَّمة لتساعدكم على تحقيق أهدافكم في البحرين بثقة.",
    ],
  },
  oman: {
    name: "سلطنة عُمان",
    short: "عُمان",
    lead: "مشورة عملية في اقتصاد يتجه إلى التنويع.",
    paragraphs: [
      "التزام سلطنة عُمان بالتنويع الاقتصادي وسياساتها الجاذبة للاستثمار يجعلانها وجهة مغرية للشركات الراغبة في تأسيس حضور لها في الشرق الأوسط.",
      "معرفتنا بالقوانين والأنظمة العُمانية، إلى جانب مكاتبنا المنتسبة هناك، تمكّننا من دعم عملائنا في قطاعات متعددة.",
      "من هيكلة الشركات إلى الامتثال التنظيمي، نقدّم مشورة استراتيجية وحلولاً عملية تخدم أهدافكم في عُمان.",
    ],
  },
  egypt: {
    name: "مصر",
    short: "مصر",
    lead: "قانونيون متمرّسون لهم خبرة عميقة بالنظام القانوني المصري.",
    paragraphs: [
      "بموقعها الاستراتيجي واقتصادها المتنامي، تتيح مصر فرصاً وفيرة للشركات الساعية إلى الازدهار في المنطقة.",
      "يدعم حضورنا في مصر قانونيون متمرّسون لهم خبرة واسعة بالنظام القانوني المصري.",
      "سواء كنتم تدخلون السوق أو توسّعون عملياتكم أو تسوّون منازعات، فخدماتنا مصمَّمة لدعم نجاحكم وإدارة المخاطر في بيئة أعمال متحركة.",
    ],
  },
  india: {
    name: "الهند",
    short: "الهند",
    lead: "دعم قانوني في واحدة من أسرع أسواق العالم نمواً.",
    paragraphs: [
      "اقتصاد الهند النابض وسوقها السريعة النمو يتيحان فرصاً كبيرة للشركات الساعية إلى النمو والتوسع.",
      "من خلال مكاتبنا المنتسبة، نقدّم الدعم القانوني للعملاء الراغبين في التعامل مع تعقيدات البيئة القانونية الهندية، بمشورة استراتيجية وحلول عملية في مختلف القطاعات.",
      "سواء كنتم تدخلون السوق الهندية أو توسّعون عملياتكم أو تعالجون تحديات قانونية، نلتزم بتقديم خدمة متميزة ودعم نجاحكم في الهند.",
    ],
  },
  uk: {
    name: "المملكة المتحدة",
    short: "بريطانيا",
    lead: "مشورة تستند إلى تقاليد قانونية عريقة.",
    paragraphs: [
      "بتقاليدها القانونية العريقة وإطارها التنظيمي المتين، توفر المملكة المتحدة بيئة متنوعة وحيوية للشركات والأفراد على حد سواء.",
      "من خلال مكاتبنا المنتسبة في المملكة المتحدة، نقدّم مشورة تستند إلى فهم دقيق للقوانين والأنظمة المحلية وتلائم احتياجاتكم الخاصة.",
      "سواء كنتم بصدد صفقات تجارية أو تسوية منازعات أو طلب مشورة استراتيجية، نلتزم بتقديم خدمة متميزة ونتائج سليمة لعملائنا في السوق البريطانية.",
    ],
  },
};

const text: Record<Locale, Record<MapKey, JurisdictionText>> = { en, ar };

export const networkSlugs = order;

export function getJurisdictions(locale: Locale): Jurisdiction[] {
  return order.map((slug) => ({
    slug,
    hq: slug === "uae",
    image: `/images/network/${slug}.webp`,
    ...text[locale][slug],
  }));
}

export function getJurisdiction(locale: Locale, slug: string): Jurisdiction | undefined {
  return getJurisdictions(locale).find((j) => j.slug === slug);
}
