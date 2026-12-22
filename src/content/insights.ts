import type { Locale, Localized } from "@/lib/i18n";
import type { PhotoId } from "./photos";

/**
 * The knowledge hub. SAMPLE ARTICLES for the presentation: short, general explanations written to show
 * the format. They are not legal advice and must be reviewed (or replaced) by the firm before launch.
 */

type L = Localized;
const t = (en: string, ar: string, fr: string): L => ({ en, ar, fr });

type RawArticle = {
  slug: string;
  date: string;
  minutes: number;
  /** department slug the article belongs to */
  dept: string;
  photo: PhotoId;
  title: L;
  excerpt: L;
  body: L[];
  points: L[];
};

const base: RawArticle[] = [
  {
    slug: "mainland-or-free-zone",
    date: "2026-12-08",
    minutes: 3,
    dept: "company-formation",
    photo: "dubai-towers",
    title: t("Mainland or free zone: how to choose", "برّ رئيسي أم منطقة حرة: كيف تختار؟", "Mainland ou zone franche : comment choisir"),
    excerpt: t(
      "The choice decides who you may sell to, how you are regulated and what your licence costs.",
      "هذا الاختيار يحدد لمن تبيع، ومن ينظّم نشاطك، وكم تكلّفك الرخصة.",
      "Ce choix détermine à qui vous vendez, qui vous régule et ce que coûte votre licence.",
    ),
    body: [
      t(
        "A mainland company is licensed by the economic department of its emirate. It can trade anywhere in the UAE and take on government work, and most activities are now open to full foreign ownership.",
        "الشركة في البر الرئيسي تُرخَّص من دائرة الاقتصاد في إمارتها. تستطيع مزاولة نشاطها في أي مكان داخل الدولة والتعاقد مع الجهات الحكومية، ومعظم الأنشطة باتت متاحة للتملّك الأجنبي الكامل.",
        "Une société mainland est licenciée par le département économique de son émirat. Elle peut commercer partout aux Émirats et répondre aux marchés publics ; la plupart des activités sont désormais ouvertes à une détention étrangère à 100 %.",
      ),
      t(
        "A free zone company answers to the zone's own authority. Setup is quick and ownership is fully foreign, but doing business with mainland customers usually needs a distributor, a branch or a permit.",
        "أما شركة المنطقة الحرة فتتبع سلطة المنطقة نفسها. التأسيس سريع والملكية أجنبية بالكامل، لكن التعامل مع عملاء البر الرئيسي يحتاج غالباً إلى موزّع أو فرع أو تصريح.",
        "Une société de zone franche relève de l'autorité de sa zone. La création est rapide et la détention entièrement étrangère, mais vendre à des clients mainland exige en général un distributeur, une succursale ou un permis.",
      ),
      t(
        "Start from your customers, not from the price list: where they are, what your activity is called on a licence, and how many visas you will need in the first two years.",
        "ابدأ من عملائك لا من قائمة الأسعار: أين هم، وما المسمّى الدقيق لنشاطك في الرخصة، وكم تأشيرة ستحتاج في أول سنتين.",
        "Partez de vos clients, pas de la grille tarifaire : où ils se trouvent, comment votre activité est libellée sur une licence, et combien de visas il vous faudra les deux premières années.",
      ),
    ],
    points: [
      t("Mainland: the whole UAE market, government contracts", "البر الرئيسي: سوق الدولة كاملاً والعقود الحكومية", "Mainland : tout le marché émirien, marchés publics"),
      t("Free zone: speed, its own regulator, limits onshore", "المنطقة الحرة: سرعة وجهة تنظيمية خاصة وقيود داخل الدولة", "Zone franche : rapidité, régulateur propre, limites onshore"),
      t("Decide by customers, activity and visas", "القرار حسب العملاء والنشاط والتأشيرات", "Décidez selon vos clients, votre activité et vos visas"),
    ],
  },
  {
    slug: "corporate-tax-first-year",
    date: "2026-11-24",
    minutes: 3,
    dept: "banking-finance-tax",
    photo: "burj-sunset",
    title: t("Corporate tax: what a new company should prepare", "ضريبة الشركات: ما الذي تجهّزه الشركة الجديدة؟", "Impôt sur les sociétés : ce qu'une jeune société doit préparer"),
    excerpt: t(
      "Registration comes first — even for a company that expects to owe nothing.",
      "التسجيل أولاً — حتى للشركة التي لا تتوقع أن يستحق عليها شيء.",
      "L'immatriculation d'abord — même pour une société qui ne prévoit aucun impôt à payer.",
    ),
    body: [
      t(
        "The UAE taxes business profits at 9% on taxable income above AED 375,000. Below that threshold the rate is 0%, but the company still has to register and file a return.",
        "تفرض الدولة ضريبة بنسبة 9% على الدخل الخاضع للضريبة الذي يتجاوز 375,000 درهم. دون هذا الحد النسبة 0%، لكن على الشركة أن تسجّل وتقدّم إقرارها في كل الأحوال.",
        "Les Émirats imposent les bénéfices à 9 % au-delà de 375 000 AED de revenu imposable. En dessous, le taux est de 0 %, mais la société doit tout de même s'immatriculer et déposer une déclaration.",
      ),
      t(
        "Free zone companies are inside the system too. A 0% rate on qualifying income is available, on conditions: real substance in the zone, the right kind of income, and audited accounts.",
        "شركات المناطق الحرة داخل النظام أيضاً. نسبة 0% على الدخل المؤهَّل متاحة بشروط: وجود فعلي في المنطقة، ونوع الدخل المناسب، وحسابات مدقّقة.",
        "Les sociétés de zone franche sont elles aussi dans le système. Un taux de 0 % sur le revenu éligible est possible, sous conditions : substance réelle dans la zone, nature du revenu et comptes audités.",
      ),
      t(
        "In the first year, keep clean books from day one, write down how you deal with related companies, and put the filing dates in the calendar before the first invoice goes out.",
        "في السنة الأولى: أمسك دفاتر منظّمة من اليوم الأول، ووثّق تعاملاتك مع الشركات المرتبطة، وسجّل مواعيد الإقرارات في التقويم قبل إصدار أول فاتورة.",
        "La première année : une comptabilité propre dès le premier jour, des transactions entre sociétés liées documentées, et les échéances de déclaration notées avant la première facture.",
      ),
    ],
    points: [
      t("9% above AED 375,000 of taxable income", "9% على ما يزيد على 375,000 درهم من الدخل الخاضع", "9 % au-delà de 375 000 AED de revenu imposable"),
      t("Everyone registers, including free zone companies", "الجميع يسجّل، بما في ذلك شركات المناطق الحرة", "Tout le monde s'immatricule, zones franches comprises"),
      t("The 0% free zone rate has conditions", "نسبة 0% في المناطق الحرة مشروطة", "Le taux de 0 % en zone franche est conditionnel"),
    ],
  },
  {
    slug: "fixed-term-employment-contracts",
    date: "2026-11-10",
    minutes: 2,
    dept: "employment-immigration",
    photo: "dubai-metro",
    title: t("Employment contracts are fixed-term: what that means", "عقود العمل محددة المدة: ماذا يعني ذلك؟", "Les contrats de travail sont à durée déterminée : ce que cela implique"),
    excerpt: t(
      "The open-ended contract has gone from the private sector. Renewal and notice now do the work.",
      "العقد غير محدد المدة لم يعد موجوداً في القطاع الخاص. التجديد والإشعار هما الأساس الآن.",
      "Le contrat à durée indéterminée a disparu du secteur privé. Renouvellement et préavis font désormais le travail.",
    ),
    body: [
      t(
        "Under the UAE labour law, private-sector employment contracts run for a defined term and can be renewed by agreement. If both sides simply carry on after the end date, the contract is treated as renewed on the same terms.",
        "وفق قانون العمل الإماراتي، عقود العمل في القطاع الخاص تُبرم لمدة محددة وتُجدَّد بالاتفاق. وإذا استمر الطرفان بعد انتهاء المدة دون تجديد صريح، يُعدّ العقد مجدَّداً بالشروط نفسها.",
        "Selon le droit du travail émirien, les contrats du secteur privé sont conclus pour une durée définie et renouvelables d'un commun accord. Si les parties poursuivent après le terme, le contrat est réputé renouvelé aux mêmes conditions.",
      ),
      t(
        "Either side can still end the contract early for a legitimate reason, with written notice of between 30 and 90 days as the contract provides.",
        "ويظل لكل طرف أن ينهي العقد قبل مدته لسبب مشروع، بإشعار كتابي تتراوح مدته بين 30 و90 يوماً بحسب ما ينص عليه العقد.",
        "Chaque partie peut toujours rompre avant le terme pour un motif légitime, avec un préavis écrit de 30 à 90 jours selon le contrat.",
      ),
      t(
        "For an employer, the practical work is in the paperwork: the right term, a clear notice clause, and a diary entry well before each contract runs out.",
        "عملياً، مهمة صاحب العمل في الأوراق: مدة مناسبة، وبند إشعار واضح، وتذكير في التقويم قبل انتهاء كل عقد بوقت كافٍ.",
        "Pour l'employeur, l'essentiel se joue dans les documents : une durée adaptée, une clause de préavis claire, et un rappel bien avant chaque échéance.",
      ),
    ],
    points: [
      t("Every private-sector contract has an end date", "لكل عقد في القطاع الخاص تاريخ انتهاء", "Tout contrat du secteur privé a un terme"),
      t("Notice: 30 to 90 days, in writing", "الإشعار: من 30 إلى 90 يوماً، كتابةً", "Préavis : 30 à 90 jours, par écrit"),
      t("Track renewals before they arrive", "تابِع مواعيد التجديد قبل حلولها", "Anticipez les renouvellements"),
    ],
  },
  {
    slug: "which-court-hears-your-dispute",
    date: "2026-10-27",
    minutes: 3,
    dept: "disputes-arbitration",
    photo: "louvre-light",
    title: t("DIFC, ADGM or onshore: who hears your dispute?", "مركز دبي المالي أم سوق أبوظبي أم محاكم الدولة: من ينظر نزاعك؟", "DIFC, ADGM ou onshore : qui tranche votre litige ?"),
    excerpt: t(
      "Three court systems sit side by side in the UAE. The contract usually decides which one you meet.",
      "ثلاثة أنظمة قضائية تتجاور في الدولة، والعقد هو ما يحدد غالباً أيّها ستقف أمامه.",
      "Trois systèmes judiciaires coexistent aux Émirats. Le contrat décide le plus souvent lequel vous rencontrerez.",
    ),
    body: [
      t(
        "The onshore courts work in Arabic and apply the UAE's civil-law codes. Documents are filed in Arabic or with certified translations.",
        "محاكم الدولة تعمل باللغة العربية وتطبّق القوانين المدنية الإماراتية. المستندات تُقدَّم بالعربية أو مع ترجمة قانونية معتمدة.",
        "Les juridictions onshore travaillent en arabe et appliquent les codes civils émiriens. Les pièces sont déposées en arabe ou avec traduction certifiée.",
      ),
      t(
        "The DIFC Courts in Dubai and the ADGM Courts in Abu Dhabi are English-language, common-law courts. Parties with no other link to those centres can still choose them in writing.",
        "أما محاكم مركز دبي المالي العالمي في دبي ومحاكم سوق أبوظبي العالمي في أبوظبي فتعمل بالإنجليزية وفق القانون العام. ويمكن لأطراف لا صلة أخرى لهم بالمركزين أن يختاروها كتابةً.",
        "Les cours du DIFC à Dubaï et de l'ADGM à Abou Dabi sont anglophones et de common law. Des parties sans autre lien avec ces centres peuvent les choisir par écrit.",
      ),
      t(
        "Arbitration is the third road. Whichever you prefer, the time to decide is when the contract is drafted — not when the first invoice goes unpaid.",
        "والتحكيم طريق ثالث. وأياً كان اختيارك، فوقت القرار هو لحظة صياغة العقد — لا لحظة تعثّر أول فاتورة.",
        "L'arbitrage est la troisième voie. Quel que soit votre choix, il se fait à la rédaction du contrat — pas au premier impayé.",
      ),
    ],
    points: [
      t("Onshore: Arabic, civil law", "محاكم الدولة: عربية وقانون مدني", "Onshore : arabe, droit civil"),
      t("DIFC and ADGM: English, common law, opt-in", "المركزان الماليان: إنجليزية وقانون عام وباختيار الأطراف", "DIFC et ADGM : anglais, common law, sur option"),
      t("Choose the forum in the contract", "اختر الاختصاص في العقد", "Choisissez le forum dans le contrat"),
    ],
  },
  {
    slug: "personal-data-law-in-plain-words",
    date: "2026-10-13",
    minutes: 2,
    dept: "technology-ip-data",
    photo: "louvre-dome",
    title: t("The UAE's personal data law, in plain words", "قانون حماية البيانات الشخصية بكلمات بسيطة", "La loi émirienne sur les données personnelles, simplement"),
    excerpt: t(
      "If your product stores names, numbers or locations of people in the UAE, this law is about you.",
      "إذا كان منتجك يخزّن أسماء أو أرقاماً أو مواقع لأشخاص داخل الدولة، فهذا القانون يعنيك.",
      "Si votre produit conserve des noms, numéros ou positions de personnes aux Émirats, cette loi vous concerne.",
    ),
    body: [
      t(
        "The federal data protection law sets the ground rules for handling personal data: collect what you need, say why, keep it safe and delete it when the purpose ends.",
        "يضع القانون الاتحادي لحماية البيانات القواعد الأساسية للتعامل مع البيانات الشخصية: اجمع ما تحتاجه فقط، وبيّن الغرض، واحفظه بأمان، واحذفه عند انتهاء الغرض.",
        "La loi fédérale pose les règles de base : collecter le nécessaire, dire pourquoi, protéger, puis supprimer quand la finalité s'éteint.",
      ),
      t(
        "Consent is the default basis for processing, with listed exceptions such as performing a contract. People can ask to see, correct or erase their data.",
        "الموافقة هي الأساس الافتراضي للمعالجة، مع استثناءات محددة مثل تنفيذ عقد. ولصاحب البيانات أن يطلب الاطلاع عليها أو تصحيحها أو محوها.",
        "Le consentement est la base par défaut, avec des exceptions listées comme l'exécution d'un contrat. Chacun peut demander à consulter, corriger ou effacer ses données.",
      ),
      t(
        "The DIFC and ADGM have their own data regimes, so a group with entities in several places may follow more than one rulebook.",
        "ولمركز دبي المالي العالمي وسوق أبوظبي العالمي نظامان خاصان للبيانات، لذا قد تخضع مجموعة لها كيانات في أكثر من مكان لأكثر من نظام.",
        "Le DIFC et l'ADGM ont leurs propres régimes : un groupe présent à plusieurs endroits peut relever de plusieurs textes.",
      ),
    ],
    points: [
      t("Consent first, exceptions listed", "الموافقة أولاً، والاستثناءات محددة", "Le consentement d'abord, exceptions listées"),
      t("Rights to access, correct and erase", "حق الاطلاع والتصحيح والمحو", "Droits d'accès, de rectification et d'effacement"),
      t("DIFC and ADGM run separate regimes", "للمركزين الماليين نظامان مستقلان", "DIFC et ADGM : régimes distincts"),
    ],
  },
  {
    slug: "registering-a-trademark",
    date: "2026-09-29",
    minutes: 2,
    dept: "technology-ip-data",
    photo: "mosque-floor",
    title: t("Registering a trademark in the UAE, step by step", "تسجيل علامة تجارية في الإمارات خطوة بخطوة", "Déposer une marque aux Émirats, étape par étape"),
    excerpt: t(
      "A trade licence does not protect a brand name. Registration does.",
      "الرخصة التجارية لا تحمي اسم العلامة. التسجيل هو ما يحميه.",
      "Une licence commerciale ne protège pas un nom de marque. L'enregistrement, oui.",
    ),
    body: [
      t(
        "Trademarks are registered with the Ministry of Economy, class by class. The first step is a search, so you learn about a conflicting mark before you have paid for the signage.",
        "تُسجَّل العلامات التجارية لدى وزارة الاقتصاد، فئةً فئة. والخطوة الأولى هي البحث، حتى تعرف بوجود علامة متعارضة قبل أن تدفع ثمن اللافتات.",
        "Les marques s'enregistrent auprès du ministère de l'Économie, classe par classe. On commence par une recherche, pour découvrir une marque concurrente avant d'avoir payé l'enseigne.",
      ),
      t(
        "After filing, the application is examined and then published. Others have a short window to oppose it; if nobody does, the mark proceeds to registration.",
        "بعد الإيداع يُفحص الطلب ثم يُنشر. وللغير مهلة قصيرة للاعتراض؛ فإن لم يعترض أحد مضت العلامة إلى التسجيل.",
        "Après le dépôt, la demande est examinée puis publiée. Les tiers disposent d'un court délai d'opposition ; à défaut, la marque est enregistrée.",
      ),
      t(
        "Protection lasts ten years and can be renewed. A business that sells abroad can extend the same mark through the international system from its UAE filing.",
        "تستمر الحماية عشر سنوات قابلة للتجديد. والنشاط الذي يبيع في الخارج يستطيع مدّ العلامة نفسها عبر النظام الدولي انطلاقاً من إيداعه في الإمارات.",
        "La protection dure dix ans, renouvelable. Une entreprise qui vend à l'étranger peut étendre la même marque par le système international depuis son dépôt émirien.",
      ),
    ],
    points: [
      t("Search before you file", "ابحث قبل أن تودِع", "Cherchez avant de déposer"),
      t("Examination, publication, opposition window", "فحص ثم نشر ثم مهلة اعتراض", "Examen, publication, délai d'opposition"),
      t("Ten years, renewable", "عشر سنوات قابلة للتجديد", "Dix ans, renouvelable"),
    ],
  },
];

export type Article = {
  slug: string;
  date: string;
  minutes: number;
  dept: string;
  photo: PhotoId;
  title: string;
  excerpt: string;
  body: string[];
  points: string[];
};

export const articleSlugs = base.map((a) => a.slug);

export function getArticles(locale: Locale): Article[] {
  return base.map((a) => ({
    slug: a.slug,
    date: a.date,
    minutes: a.minutes,
    dept: a.dept,
    photo: a.photo,
    title: a.title[locale],
    excerpt: a.excerpt[locale],
    body: a.body.map((p) => p[locale]),
    points: a.points.map((p) => p[locale]),
  }));
}

export const getArticle = (locale: Locale, slug: string) => getArticles(locale).find((a) => a.slug === slug);
