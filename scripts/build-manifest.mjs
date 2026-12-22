import { L, px, text, area, plain, color, image, url, collection, buyHint, statsFields, brandsFields, partnersFields, contactFields, reelsFields, offerFields, writeBundle } from "./kit.mjs";

const IMG = {
  hero: px(32096486, 1100),
  dark: px(1467188, 800),
  box: px(15019859, 800),
  desk: px(1906607, 700),
  pair: px(13597653, 700),
  wrist: px(32167442, 700),
  gears: px(28390781, 800),
  gears2: px(34182730, 800),
  skel: px(31123762, 800),
  maker: px(15881359, 700),
  maker2: px(8327592, 700),
  strap: px(35136298, 700),
  pocket: px(17539483, 700),
  pocket2: px(12936607, 700),
  gold: px(16591489, 700),
  white: px(10997648, 700),
  gift: px(5469710, 700),
  thumb: px(1467188, 200),
};

const components = [
  {
    title: "واجهة الساعة",
    icon: "sicon-image",
    name: "dial-hero",
    props: { "min-height": "700px" },
    fields: [
      text("kicker", "السطر العلوي", L("الإصدار ٠٧", "Edition 07")),
      text("title", "العنوان", L("الوقت يستحق ساعة أجمل", "Time deserves a better watch")),
      area("text", "النص", L("حركة أوتوماتيكية، زجاج سافير، وهيكل ٤٠ ملم يناسب المعصم في العمل والمناسبة.", "Automatic movement, sapphire glass and a 40 mm case for work and occasions.")),
      image("image", "صورة الساعة", "المقاس المقترح 1100×1100 بكسل (مربعة). تُقص دائرية. الساعة الصغيرة بجانبها تعرض الوقت الحقيقي.", IMG.hero),
      plain("price", "السعر (رقم)", "1490"),
      text("button", "نص الزر", L("اطلب الساعة", "Order the watch")),
      url("url", "رابط الزر", "", buyHint),
      color("bg_color", "لون الخلفية", "", "اتركه فارغاً لتبقى الخلفية داكنة."),
    ],
  },
  {
    title: "مقاس المعصم",
    icon: "sicon-calculator",
    name: "wrist-fit",
    props: { "min-height": "520px" },
    fields: [
      text("kicker", "السطر العلوي", L("المقاس", "Fit")),
      text("title", "العنوان", L("أي قطر يناسب معصمك؟", "Which case size fits your wrist?")),
      area("text", "النص", L("قس معصمك بشريط قياس وحرّك المؤشر.", "Measure your wrist with a tape and move the slider.")),
      plain("start", "المحيط عند الفتح (سم)", "17"),
      collection("models", "موديل", [text("name", "الاسم", L("", ""), { max: 30 }), plain("mm", "القطر بالملم", "40")], [
        { name: L("كلاسيك ٣٦", "Classic 36"), mm: "36" }, { name: L("وقت ٤٠", "Waqt 40"), mm: "40" }, { name: L("رياضي ٤٢", "Sport 42"), mm: "42" }, { name: L("غواص ٤٤", "Diver 44"), mm: "44" },
      ], 1, 8),
      text("note", "ملاحظة صغيرة", L("الحساب تقريبي ويعتمد على الذوق أيضاً.", "A guide only. Taste matters too.")),
      color("bg_color", "لون الخلفية"),
    ],
  },
  {
    title: "بدّل السوار",
    icon: "sicon-format-fill",
    name: "strap-swap",
    props: { "min-height": "520px" },
    fields: [
      text("kicker", "السطر العلوي", L("السوار", "The strap")),
      text("title", "العنوان", L("ساعة واحدة بأكثر من شخصية", "One watch, several moods")),
      area("text", "النص", L("", "")),
      image("image", "صورة الساعة", "المقاس المقترح 700×700 بكسل (مربعة). تُقص دائرية.", IMG.white),
      plain("base_price", "سعر الساعة (رقم)", "1490"),
      collection("items", "سوار", [text("name", "الاسم", L("", ""), { max: 30 }), text("material", "الخامة", L("", ""), { max: 40 }), color("color", "اللون", "#333333"), plain("price", "السعر الإضافي", "0")], [
        { name: L("جلد بني", "Brown leather"), material: L("جلد إيطالي", "Italian leather"), color: "#6b4226", price: "0" },
        { name: L("شبك فضي", "Silver mesh"), material: L("ستانلس ستيل", "Stainless steel"), color: "#b9bcc2", price: "190" },
        { name: L("مطاط أسود", "Black rubber"), material: L("مقاوم للماء", "Waterproof"), color: "#1c1c1f", price: "120" },
        { name: L("نسيج كحلي", "Navy fabric"), material: L("ناتو", "NATO"), color: "#1f2a44", price: "90" },
      ], 1, 8),
      text("button", "نص الزر", L("اطلب بهذا السوار", "Order with this strap")),
      url("url", "رابط الزر", "", buyHint),
      color("bg_color", "لون الخلفية"),
    ],
  },
  {
    title: "ورقة المواصفات",
    icon: "sicon-list",
    name: "spec-sheet",
    props: { "min-height": "460px" },
    fields: [
      text("kicker", "السطر العلوي", L("المواصفات", "Specifications")),
      text("title", "العنوان", L("كل رقم في الساعة", "Every number in the watch")),
      area("text", "النص", L("", "")),
      collection("items", "مواصفة", [text("label", "العنوان", L("", ""), { max: 30 }), text("value", "القيمة", L("", ""), { max: 30 })], [
        { label: L("القطر", "Case"), value: L("٤٠ ملم", "40 mm") }, { label: L("السماكة", "Thickness"), value: L("١١ ملم", "11 mm") },
        { label: L("الزجاج", "Crystal"), value: L("سافير", "Sapphire") }, { label: L("الحركة", "Movement"), value: L("أوتوماتيك", "Automatic") },
        { label: L("الهيكل", "Case metal"), value: L("ستانلس ٣١٦", "316L steel") }, { label: L("الوزن", "Weight"), value: L("٨٥ غ", "85 g") },
      ], 1, 12),
      plain("depth", "مقاومة الماء بالمتر (٠ لإخفاء المقياس)", "100"),
      text("depth_note", "ملاحظة المقياس", L("مناسبة للسباحة، وليست للغوص العميق.", "Good for swimming, not deep diving.")),
      color("bg_color", "لون الخلفية"),
    ],
  },
  {
    title: "أنواع الحركة",
    icon: "sicon-settings",
    name: "movement-tabs",
    props: { "min-height": "520px" },
    fields: [
      text("kicker", "السطر العلوي", L("من الداخل", "Inside")),
      text("title", "العنوان", L("ما الفرق بين الحركات؟", "What sets the movements apart?")),
      area("text", "النص", L("", "")),
      collection("items", "حركة", [text("name", "الاسم", L("", ""), { max: 20 }), area("text", "الوصف", L("", "")), text("accuracy", "الدقة", L("", ""), { max: 20 }), text("reserve", "مخزون الطاقة", L("", ""), { max: 20 }), text("service", "الصيانة", L("", ""), { max: 20 }), image("image", "الصورة", "المقاس المقترح 1000×750 بكسل.")], [
        { name: L("أوتوماتيك", "Automatic"), text: L("تشحن نفسها من حركة يدك، ولا تحتاج بطارية.", "Winds itself from your wrist and needs no battery."), accuracy: L("±١٥ ث/يوم", "±15 s/day"), reserve: L("٤٢ ساعة", "42 h"), service: L("كل ٥ سنوات", "Every 5 yrs"), image: IMG.skel },
        { name: L("كوارتز", "Quartz"), text: L("بطارية ودقة عالية وصيانة قليلة.", "Battery powered, very accurate and low upkeep."), accuracy: L("±١٥ ث/شهر", "±15 s/month"), reserve: L("٣ سنوات", "3 yrs"), service: L("بطارية فقط", "Battery only"), image: IMG.gears2 },
        { name: L("يدوي", "Hand-wound"), text: L("تُملأ بالتاج كل يوم، لمحبي الطقوس.", "Wound by the crown each day, for those who like the ritual."), accuracy: L("±١٠ ث/يوم", "±10 s/day"), reserve: L("٥٠ ساعة", "50 h"), service: L("كل ٥ سنوات", "Every 5 yrs"), image: IMG.gears },
      ], 1, 5),
      color("bg_color", "لون الخلفية"),
    ],
  },
  {
    title: "نقش الغطاء الخلفي",
    icon: "sicon-star",
    name: "caseback-note",
    props: { "min-height": "520px" },
    fields: [
      text("kicker", "السطر العلوي", L("هدية", "A gift")),
      text("title", "العنوان", L("انقش جملة تبقى معه", "Engrave words that stay")),
      area("text", "النص", L("اكتب النقش وشاهد مكانه على الغطاء الخلفي.", "Type the words and see them on the caseback.")),
      text("sample", "نص تجريبي", L("لأبي، في كل ثانية", "For Dad, every second")),
      plain("max_chars", "أقصى عدد حروف", "26"),
      text("center_text", "النص في الوسط", L("WAQT · 07", "WAQT · 07")),
      collection("boxes", "تغليف", [text("name", "الاسم", L("", ""), { max: 30 }), plain("price", "السعر", "0")], [
        { name: L("علبة خشب", "Wooden box"), price: "0" }, { name: L("علبة جلد مع بطاقة", "Leather box with card"), price: "60" }, { name: L("صندوق هدية مع ورد", "Gift box with flowers"), price: "120" },
      ], 0, 5),
      text("button", "نص الزر", L("أضف النقش", "Add engraving")),
      url("url", "رابط الزر", "", buyHint),
      color("bg_color", "لون الخلفية"),
    ],
  },
  {
    title: "سنوات في المعصم",
    icon: "sicon-chat",
    name: "owner-years",
    props: { "min-height": "460px" },
    fields: [
      text("kicker", "السطر العلوي", L("بعد سنوات", "Years later")),
      text("title", "العنوان", L("ساعات عملائنا ما زالت تعمل", "Our customers' watches still run")),
      area("text", "النص", L("", "")),
      collection("items", "رأي", [text("years", "المدة", L("", ""), { max: 12 }), area("text", "الرأي", L("", "")), text("name", "الاسم", L("", ""), { max: 30 }), text("model", "الموديل", L("", ""), { max: 30 })], [
        { years: L("٤ سنوات", "4 yrs"), text: L("ألبسها كل يوم في العمل، والدقة ما زالت كما هي.", "I wear it daily at work and it keeps time as on day one."), name: L("عبدالرحمن", "Abdulrahman"), model: L("وقت ٤٠", "Waqt 40") },
        { years: L("سنتان", "2 yrs"), text: L("بدّلت السوار ثلاث مرات حسب المناسبة.", "I have swapped the strap three times for different occasions."), name: L("سلمان", "Salman"), model: L("كلاسيك ٣٦", "Classic 36") },
        { years: L("٦ أشهر", "6 mo"), text: L("هدية تخرج مع نقش، وكانت أجمل ما وصلني.", "A graduation gift with engraving. The best thing I received."), name: L("لين", "Leen"), model: L("رياضي ٤٢", "Sport 42") },
      ], 1, 10),
      color("bg_color", "لون الخلفية"),
    ],
  },
  {
    title: "عرض الساعات (ريلز)",
    icon: "sicon-image",
    name: "dial-reels",
    props: { "min-height": "560px" },
    fields: reelsFields({ kicker: ["على المعصم", "On the wrist"], title: ["شاهدها قبل أن تطلبها", "See it before you order"], text: ["", ""],
      items: [
        ["https://videos.pexels.com/video-files/8134891/8134891-sd_506_960_25fps.mp4", "https://images.pexels.com/photos/32096486/pexels-photo-32096486.jpeg?auto=compress&cs=tinysrgb&w=1100", ["وقت ٤٠ على المعصم", "Waqt 40 on the wrist"], ["سوار جلد بني", "Brown leather strap"], ["اطلب الساعة", "Order the watch"], "#fit"],
        ["https://videos.pexels.com/video-files/11267671/11267671-sd_360_640_30fps.mp4", "https://images.pexels.com/videos/11267671/pexels-photo-11267671.jpeg?auto=compress&cs=tinysrgb&w=600", ["الميناء عن قرب", "The dial up close"], ["زجاج سافير", "Sapphire crystal"], ["المواصفات", "Specs"], "#specs"],
        ["https://videos.pexels.com/video-files/12095619/12095619-sd_360_640_25fps.mp4", "https://images.pexels.com/photos/10997648/pexels-photo-10997648.jpeg?auto=compress&cs=tinysrgb&w=700", ["في يوم عمل", "A working day"], ["خفيفة ٨٥ غ", "Light at 85 g"], ["", ""], ""],
        ["https://videos.pexels.com/video-files/10251165/10251165-sd_506_960_25fps.mp4", "https://images.pexels.com/photos/31123762/pexels-photo-31123762.jpeg?auto=compress&cs=tinysrgb&w=800", ["نزهة المساء", "An evening walk"], ["سوار مطاط", "Rubber strap"], ["بدّل السوار", "Swap the strap"], "#straps"],
      ] }),
  },
  {
    title: "أسئلة الوقت",
    icon: "sicon-help",
    name: "watch-faq",
    props: { "min-height": "420px" },
    fields: [
      text("kicker", "السطر العلوي", L("أسئلة", "Questions")),
      text("title", "العنوان", L("قبل أن تختار", "Before you choose")),
      area("text", "النص", L("", "")),
      collection("items", "سؤال", [text("q", "السؤال", L("", ""), { max: 160 }), area("a", "الجواب", L("", ""))], [
        { q: L("ماذا يشمل الضمان؟", "What does the warranty cover?"), a: L("عيوب الحركة والتصنيع لسنتين، ولا يشمل الكسر أو دخول الماء بسبب الاستخدام.", "Movement and build faults for two years. Not breakage or water from misuse.") },
        { q: L("هل يمكن تصغير السوار المعدني؟", "Can you shorten the metal bracelet?"), a: L("نعم مجاناً، أرسل مقاس معصمك مع الطلب.", "Yes, free. Send your wrist size with the order.") },
        { q: L("الساعة الأوتوماتيك توقفت؟", "My automatic stopped?"), a: L("إذا لم تُلبس يومين تتوقف. لفّ التاج ٢٠ مرة وتعود للعمل.", "It stops after two days off the wrist. Wind the crown 20 times and it runs again.") },
      ], 1, 12),
      color("bg_color", "لون الخلفية"),
    ],
  },
  {
    title: "أرقام الوقت (إحصائيات)",
    icon: "sicon-chart",
    name: "watch-stats",
    props: { "min-height": "300px" },
    fields: statsFields({
      kicker: ["بالأرقام", "In numbers"], title: ["ثوانٍ تُحسب بدقة", "Seconds counted with care"],
      items: [[["٩٨٠٠", "9,800"], ["ساعة في المعاصم", "watches on wrists"]], [["٢", "2"], ["سنتا ضمان", "years warranty"]], [["٤٨", "48"], ["ساعة للتوصيل", "hour delivery"]], [["١٢", "12"], ["سواراً للتبديل", "straps to swap"]]],
    }),
  },
  {
    title: "صنّاع الساعات (ماركات)",
    icon: "sicon-award",
    name: "watch-makers",
    props: { "min-height": "320px" },
    fields: brandsFields({
      kicker: ["التشكيلة", "The range"], title: ["لكل وقت ساعته", "A watch for every moment"],
      items: [
        [["كلاسيك", "Classic"], ["للعمل والمناسبات", "Work and occasions"], IMG.dark],
        [["رياضي", "Sport"], ["مقاوم للماء", "Water resistant"], IMG.pair],
        [["جيب", "Pocket"], ["قطع للهواة", "Collector pieces"], IMG.pocket],
        [["ذهبي", "Gold"], ["للهدايا", "For gifts"], IMG.gold],
      ],
    }),
  },
  {
    title: "شركاء الوقت (شركاء النجاح)",
    icon: "sicon-users",
    name: "watch-partners",
    props: { "min-height": "280px" },
    fields: partnersFields({
      kicker: ["شركاء النجاح", "Our partners"], title: ["من يضبط معنا كل ساعة", "Who sets every watch with us"],
      text: ["ورش صيانة معتمدة ومصنعو أساور وشركات شحن مؤمّن.", "Certified repair workshops, strap makers and insured couriers."],
      items: [[["ورشة الدقة", "Precision workshop"], ["الصيانة", "Service"]], [["دار الجلود", "Leather house"], ["الأساور", "Straps"]], [["النقش بالليزر", "Laser engraving"], ["النقش", "Engraving"]], [["الشحن المؤمّن", "Insured courier"], ["التوصيل", "Delivery"]]],
    }),
  },
  {
    title: "مستشار الساعات (تواصل سريع)",
    icon: "sicon-phone",
    name: "watch-concierge",
    props: { "min-height": "300px" },
    fields: contactFields({
      kicker: ["تواصل سريع", "Quick contact"], title: ["تحدّث مع مستشار الساعات", "Talk to a watch advisor"],
      text: ["أرسل صورة معصمك أو ساعتك الحالية ونقترح لك المقاس والسوار.", "Send a photo of your wrist or current watch and we suggest a size and strap."],
      phoneText: ["اتصل بالمستشار", "Call the advisor"], waText: ["أرسل صورتك", "Send a photo"],
      waMessage: ["مرحباً، أريد مساعدة في اختيار ساعة", "Hello, I need help choosing a watch"],
      hours: ["١٠:٠٠ — ٢٣:٠٠ يومياً", "10:00 — 23:00 daily"],
    }),
  },
  {
    title: "بطاقة الخصم الذهبية (نافذة الخصم)",
    icon: "sicon-star",
    name: "dial-offer",
    props: { "min-height": "320px" },
    fields: offerFields({ kicker: ["دعوة خاصة", "A private invitation"], title: ["هدية مع ساعتك الأولى", "A gift with your first watch"], text: ["خصم على الساعة وسوار إضافي مجاناً عند استخدام الكود.", "Money off the watch and a free extra strap with the code."], percent: ["٢٠٠ ر.س", "SAR 200"], code: "WAQT200", note: ["على الطلبات فوق ١٠٠٠ ر.س.", "On orders over SAR 1,000."], button: ["استخدم الدعوة", "Use the invitation"], image: IMG.gift }),
  },
];

const tail = ["watch-stats", "watch-makers", "watch-partners", "watch-concierge", "dial-offer"];
const templates = [
  { name: "waqt", is_default: true, primary_color: "#b08d57", order: ["dial-hero", "wrist-fit", "strap-swap", "spec-sheet", "movement-tabs", "caseback-note", "owner-years", "dial-reels", "watch-faq", ...tail] },
  { name: "aqrab", is_default: false, primary_color: "#1f2a44", order: ["dial-hero", "strap-swap", "caseback-note", "owner-years", "dial-reels", "watch-faq", ...tail] },
];

writeBundle({
  slug: "tw-watches-landing",
  name: { ar: "مجموعة الساعات", en: "Saji Watches" },
  description: {
    ar: "صفحتا هبوط لمتاجر الساعات. وقت تعرض الساعة بوقت حقيقي ومقاس المعصم والأساور والمواصفات والحركات والنقش، وعقرب تختصر الطريق إلى السوار والنقش والآراء.",
    en: "Two landing pages for watch stores. Waqt shows the watch with a live dial, wrist fit, straps, specs, movements and engraving. Aqrab goes straight to straps, engraving and reviews.",
  },
}, components, templates);
