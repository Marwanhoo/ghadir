import type { Locale } from "@/lib/i18n";

export type Block =
  | { type: "p"; text: string }
  | { type: "h2"; text: string }
  | { type: "h3"; text: string }
  | { type: "ol"; items: string[] }
  | { type: "zones"; items: { name: string; abbr?: string; body: string }[] }
  | { type: "pairs"; items: { name: string; body: string }[] };

type ArticleText = { title: string; excerpt: string; category: string; blocks: Block[] };

export type Article = ArticleText & { slug: string; date: string; minutes: number; image: string };

const base = [
  {
    slug: "setting-up-a-company-in-dubai",
    date: "2024-05-20",
    minutes: 7,
    image: "/images/practice/real-estate.webp",
  },
];

const en: Record<string, ArticleText> = {
  "setting-up-a-company-in-dubai": {
    title: "Setting up a company in Dubai",
    excerpt: "A practical guide to Dubai's free zones — what makes them attractive, how they differ, and what you need to get started.",
    category: "Company formation",
    blocks: [
      { type: "p", text: "Dubai is home to more than 27 free zones in which a company can be established, with more under development. Choosing between them means weighing set-up costs, business activities, facilities, available capital and target customers." },
      { type: "p", text: "You can also establish a company on the Dubai mainland — that is, anywhere outside the designated free zones." },
      { type: "h2", text: "What makes free zones attractive?" },
      { type: "p", text: "Both options have distinct strengths. The main reason businesses choose a free zone is its lighter conditions and greater regulatory flexibility, which vary from one zone to another." },
      { type: "p", text: "Free zone entities can be wholly foreign-owned. On the mainland, most commercial and industrial activities can now also be 100% foreign-owned, although certain activities with strategic impact still require Emirati participation." },
      { type: "p", text: "Other advantages include the absence of currency restrictions, a wide range of licensable activities, competitively priced energy and the logistical efficiencies that come from clustering similar businesses together." },
      { type: "h2", text: "How do the free zones differ?" },
      { type: "p", text: "The UAE regulates the activities permitted in each free zone. To obtain a licence in a given zone, your business must carry on activities which that zone allows — and the name of a zone usually signals its focus." },
      { type: "h3", text: "Popular free zones in Dubai" },
      {
        type: "zones",
        items: [
          { abbr: "DMCC", name: "Dubai Multi Commodities Centre", body: "Located in Jumeirah Lakes Towers and focused on four main sectors: precious commodities, energy, steel and metals, and agricultural commodities." },
          { abbr: "JAFZA", name: "Jebel Ali Free Zone", body: "Home to Jebel Ali Port and central to the UAE's standing as a trading hub. One of the most flexible zones for permitted activities, catering to trading, services, logistics and industry." },
          { abbr: "DIFC", name: "Dubai International Financial Centre", body: "Established in 2004 across 110 hectares as the region's leading financial hub. Banking, financial and legal services are permitted." },
          { abbr: "DWC", name: "Dubai South (Dubai World Central)", body: "Built around Al Maktoum International Airport. Aviation, logistics, light industry and ancillary services are permitted." },
          { abbr: "DKP", name: "Dubai Knowledge Park", body: "Dedicated to human resource management and learning — including professional training, HR consultancy, research and development, assessment and executive search." },
          { abbr: "DIC", name: "Dubai Internet City", body: "A hub for innovation and technology, licensing internet, communications and technology services." },
          { abbr: "DMC", name: "Dubai Media City", body: "Home to leading global and local media brands, and reserved for media-related activities." },
          { abbr: "DSO", name: "Dubai Silicon Oasis", body: "Caters to IT, telecommunications, electronics and engineering activities." },
          { abbr: "DHCC", name: "Dubai Healthcare City", body: "Focused on healthcare, medical education, research, pharmaceuticals and medical equipment." },
        ],
      },
      { type: "h3", text: "Other free zones" },
      {
        type: "pairs",
        items: [
          { name: "Dubai CommerCity", body: "E-commerce" },
          { name: "Dubai World Trade Centre", body: "Events and entertainment" },
          { name: "Dubai Design District (d3)", body: "Design, fashion and art" },
          { name: "Dubai Science Park", body: "Pharma, health, wellness and life sciences" },
          { name: "International Humanitarian City", body: "Humanitarian and non-profit organisations" },
          { name: "Dubai Outsource City", body: "Outsourcing and shared services" },
          { name: "Meydan Free Zone", body: "A flexible zone offering more than 2,500 activities" },
          { name: "Dubai International Academic City", body: "Education, higher education and research" },
          { name: "Dubai Production City", body: "Marketing, import and export, printing, publishing and electronic content" },
          { name: "Dubai Studio City", body: "Broadcasting, streaming, animation, production, music and entertainment" },
          { name: "Dubai Airport Freezone (DAFZ)", body: "Trading, import and export, re-export and storage" },
          { name: "Gold & Diamond Park", body: "Trading in precious metals and stones, jewellery manufacturing, wholesale and retail" },
          { name: "Expo City Dubai", body: "Services, logistics, holding companies, general and commercial trading" },
        ],
      },
      { type: "h2", text: "Documents required to form a free zone company" },
      { type: "p", text: "There are two common types of free zone company: a free zone establishment (FZE), which has a single shareholder, and a free zone company (FZC), which has two or more. Both are limited liability entities by default and are governed by the regulations of the relevant free zone authority rather than by the UAE Commercial Companies Law." },
      { type: "p", text: "To proceed smoothly with incorporation, we will typically need:" },
      {
        type: "ol",
        items: [
          "A certified passport copy and a UAE visa or entry stamp (for non-residents).",
          "Two copies of proof of address, dated within the last three months.",
          "A bank or professional reference letter.",
          "A curriculum vitae summarising your professional history.",
          "A business plan, with the level of detail depending on the activity and the chosen free zone.",
          "A completed company application form, which we will provide.",
        ],
      },
      { type: "h2", text: "How Lex Resolvo can help" },
      { type: "p", text: "We are registered channel partners with free zones across the United Arab Emirates, which gives our clients access to preferential rates and bundled packages offered by the zones. More importantly, we look at the whole picture — your budget, business needs and space requirements, and even visas for your dependants." },
      { type: "p", text: "Our team will guide you through the full process and keep you informed of progress throughout. To get started, use our business setup planner or contact us through any channel." },
    ],
  },
};

const ar: Record<string, ArticleText> = {
  "setting-up-a-company-in-dubai": {
    title: "تأسيس شركة في دبي",
    excerpt: "دليل عملي للمناطق الحرة في دبي: ما الذي يميّزها، وكيف تختلف فيما بينها، وما الذي تحتاجون إليه للبدء.",
    category: "تأسيس الشركات",
    blocks: [
      { type: "p", text: "تضم دبي أكثر من 27 منطقة حرة يمكن تأسيس الشركات فيها، وأخرى قيد التطوير. والاختيار بينها يستلزم الموازنة بين تكاليف التأسيس، والأنشطة التجارية، والمرافق، ورأس المال المتاح، والعملاء المستهدفين." },
      { type: "p", text: "ويمكنكم كذلك تأسيس شركة في البر الرئيسي في دبي، أي في أي مكان خارج المناطق الحرة المحدَّدة." },
      { type: "h2", text: "ما الذي يميّز المناطق الحرة؟" },
      { type: "p", text: "لكل من الخيارين نقاط قوة. والسبب الرئيسي لاختيار المنطقة الحرة هو اشتراطاتها الأخف ومرونتها التنظيمية الأكبر، وهما يختلفان من منطقة إلى أخرى." },
      { type: "p", text: "يجوز أن تكون كيانات المناطق الحرة مملوكة بالكامل لأجانب. وفي البر الرئيسي أصبح معظم الأنشطة التجارية والصناعية متاحاً اليوم للتملك الأجنبي بنسبة 100% أيضاً، وإن كانت بعض الأنشطة ذات الأثر الاستراتيجي ما زالت تتطلب مشاركة إماراتية." },
      { type: "p", text: "ومن المزايا الأخرى عدم وجود قيود على العملات، واتساع قائمة الأنشطة القابلة للترخيص، وأسعار الطاقة التنافسية، والكفاءة اللوجستية الناتجة عن تجمّع الأعمال المتشابهة في مكان واحد." },
      { type: "h2", text: "كيف تختلف المناطق الحرة؟" },
      { type: "p", text: "تنظّم دولة الإمارات الأنشطة المسموح بها في كل منطقة حرة. وللحصول على رخصة في منطقة ما، يجب أن يمارس نشاطكم ما تسمح به تلك المنطقة؛ وغالباً ما يدل اسم المنطقة على مجال تخصصها." },
      { type: "h3", text: "أشهر المناطق الحرة في دبي" },
      {
        type: "zones",
        items: [
          { abbr: "DMCC", name: "مركز دبي للسلع المتعددة", body: "يقع في أبراج بحيرات جميرا ويركّز على أربعة قطاعات رئيسية: السلع الثمينة، والطاقة، والحديد والمعادن، والسلع الزراعية." },
          { abbr: "JAFZA", name: "المنطقة الحرة لجبل علي", body: "تحتضن ميناء جبل علي وتمثل ركيزة لمكانة الإمارات مركزاً تجارياً. وهي من أكثر المناطق مرونة في الأنشطة المسموح بها، وتخدم التجارة والخدمات واللوجستيات والصناعة." },
          { abbr: "DIFC", name: "مركز دبي المالي العالمي", body: "تأسس عام 2004 على مساحة 110 هكتارات ليكون المركز المالي الرائد في المنطقة. ويُسمح فيه بالخدمات المصرفية والمالية والقانونية." },
          { abbr: "DWC", name: "دبي الجنوب (دبي ورلد سنترال)", body: "تقوم حول مطار آل مكتوم الدولي. ويُسمح فيها بأنشطة الطيران واللوجستيات والصناعات الخفيفة والخدمات المساندة." },
          { abbr: "DKP", name: "مجمع دبي للمعرفة", body: "مخصّص لإدارة الموارد البشرية والتعلّم، ومن أنشطته التدريب المهني، واستشارات الموارد البشرية، والبحث والتطوير، والتقييم، والبحث عن الكفاءات التنفيذية." },
          { abbr: "DIC", name: "مدينة دبي للإنترنت", body: "مركز للابتكار والتقنية يرخّص خدمات الإنترنت والاتصالات والتقنية." },
          { abbr: "DMC", name: "مدينة دبي للإعلام", body: "تحتضن أبرز العلامات الإعلامية العالمية والمحلية، وتقتصر على الأنشطة الإعلامية." },
          { abbr: "DSO", name: "واحة دبي للسيليكون", body: "تخدم أنشطة تقنية المعلومات والاتصالات والإلكترونيات والهندسة." },
          { abbr: "DHCC", name: "مدينة دبي الطبية", body: "تركّز على الرعاية الصحية، والتعليم الطبي، والبحوث، والصناعات الدوائية، والمعدات الطبية." },
        ],
      },
      { type: "h3", text: "مناطق حرة أخرى" },
      {
        type: "pairs",
        items: [
          { name: "دبي كوميرسيتي", body: "التجارة الإلكترونية" },
          { name: "مركز دبي التجاري العالمي", body: "الفعاليات والترفيه" },
          { name: "حي دبي للتصميم (d3)", body: "التصميم والأزياء والفنون" },
          { name: "مجمع دبي للعلوم", body: "الصناعات الدوائية والصحة والعافية وعلوم الحياة" },
          { name: "المدينة العالمية للخدمات الإنسانية", body: "المنظمات الإنسانية وغير الربحية" },
          { name: "مدينة دبي للتعهيد", body: "التعهيد والخدمات المشتركة" },
          { name: "المنطقة الحرة بميدان", body: "منطقة مرنة تتيح أكثر من 2,500 نشاط" },
          { name: "مدينة دبي الأكاديمية العالمية", body: "التعليم والتعليم العالي والبحوث" },
          { name: "مدينة دبي للإنتاج", body: "التسويق، والاستيراد والتصدير، والطباعة، والنشر، والمحتوى الإلكتروني" },
          { name: "مدينة دبي للاستوديوهات", body: "البث الإذاعي والتلفزيوني والرقمي، والرسوم المتحركة، والإنتاج، والموسيقى والترفيه" },
          { name: "المنطقة الحرة بمطار دبي (دافزا)", body: "التجارة، والاستيراد والتصدير، وإعادة التصدير، والتخزين" },
          { name: "مجمع الذهب والألماس", body: "تجارة المعادن الثمينة والأحجار الكريمة، وتصنيع المجوهرات، والبيع بالجملة والتجزئة" },
          { name: "مدينة إكسبو دبي", body: "الخدمات، واللوجستيات، والشركات القابضة، والتجارة العامة والتجارية" },
        ],
      },
      { type: "h2", text: "المستندات المطلوبة لتأسيس شركة في منطقة حرة" },
      { type: "p", text: "هناك نوعان شائعان من شركات المناطق الحرة: مؤسسة المنطقة الحرة (FZE) ولها مساهم واحد، وشركة المنطقة الحرة (FZC) ولها مساهمان أو أكثر. وكلاهما ذو مسؤولية محدودة بحكم الأصل، ويخضع لأنظمة سلطة المنطقة الحرة المعنية لا لقانون الشركات التجارية في دولة الإمارات." },
      { type: "p", text: "لإتمام التأسيس بسلاسة، نحتاج في العادة إلى ما يلي:" },
      {
        type: "ol",
        items: [
          "صورة مصدّقة من جواز السفر، وتأشيرة الإمارات أو ختم الدخول (لغير المقيمين).",
          "نسختان من إثبات العنوان، لا يتجاوز تاريخهما ثلاثة أشهر.",
          "خطاب تعريف مصرفي أو مهني.",
          "سيرة ذاتية تلخّص المسيرة المهنية.",
          "خطة عمل، يختلف مستوى تفصيلها بحسب النشاط والمنطقة الحرة المختارة.",
          "نموذج طلب تأسيس الشركة بعد تعبئته، ونحن نوفّره لكم.",
        ],
      },
      { type: "h2", text: "كيف تساعدكم ليكس ريزولفو" },
      { type: "p", text: "نحن شركاء معتمدون لدى مناطق حرة في مختلف أنحاء دولة الإمارات، ما يتيح لعملائنا أسعاراً تفضيلية وباقات مجمَّعة تقدّمها تلك المناطق. والأهم أننا ننظر إلى الصورة كاملة: ميزانيتكم، واحتياجات أعمالكم، ومتطلبات المساحة، وحتى تأشيرات من تعولون." },
      { type: "p", text: "سيرافقكم فريقنا في جميع مراحل الإجراءات ويبقيكم على اطلاع بما يتحقق من تقدّم. وللبدء، استخدموا أداة تخطيط تأسيس الأعمال أو تواصلوا معنا عبر أي قناة." },
    ],
  },
};

const text: Record<Locale, Record<string, ArticleText>> = { en, ar };

export const articleSlugs = base.map((b) => b.slug);

export function getArticles(locale: Locale): Article[] {
  return base.map((b) => ({ ...b, ...text[locale][b.slug] }));
}

export function getArticle(locale: Locale, slug: string): Article | undefined {
  return getArticles(locale).find((a) => a.slug === slug);
}
