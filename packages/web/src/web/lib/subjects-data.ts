export type Price = "free" | "paid" | "freemium";

export interface Tool {
  name: string;
  url: string;
  price: Price;
  desc: string;
  prompt: string;
}

export interface Subject {
  key: string;
  name: string;
  nameEn: string;
  icon: string;
  color: string;
  aiTools: Tool[];
  platforms: Tool[];
}

export const subjectsData: Subject[] = [
  {
    key: "social",
    name: "الدراسات الاجتماعية",
    nameEn: "Social Studies",
    icon: "📜",
    color: "#f59e0b",
    aiTools: [
      { name: "ChatGPT", url: "https://chat.openai.com", price: "freemium", desc: "حوارات تاريخية، خطط دروس، ومحتوى تفاعلي", prompt: "اكتب حواراً درامياً بين [شخصية تاريخية أ] و[شخصية تاريخية ب] حول [حدث] للصف [X]" },
      { name: "Google Earth", url: "https://earth.google.com", price: "free", desc: "جولات افتراضية ثلاثية الأبعاد للمواقع التاريخية والجغرافية", prompt: "صمم جولة افتراضية في [مدينة قديمة] للطلاب" },
      { name: "NotebookLM", url: "https://notebooklm.google.com", price: "free", desc: "ارفع مستندات واستخرج ملخصات وأسئلة نقاش", prompt: "ارفع 3 مصادر أولية عن [الموضوع] وولّد دليل نقاش للصف" },
      { name: "Gamma", url: "https://gamma.app", price: "freemium", desc: "عروض تقديمية AI مع خرائط وصور تلقائية", prompt: "أنشئ عرضاً عن [الحضارة] مع خرائط وصور" },
    ],
    platforms: [
      { name: "Kahoot", url: "https://kahoot.com", price: "freemium", desc: "مسابقات تفاعلية مع موسيقى ولوحة المتصدرين", prompt: "أنشئ مسابقة عن [الموضوع] مع صور ومؤقت زمني" },
      { name: "Nearpod", url: "https://nearpod.com", price: "freemium", desc: "دروس تفاعلية مع جولات VR ولوحات تعاون", prompt: "ابنِ درساً مع جولة VR في [موقع تاريخي] + اختبار" },
      { name: "ArcGIS StoryMaps", url: "https://storymaps.arcgis.com", price: "free", desc: "دمج الخرائط والنصوص والصور في قصص تفاعلية", prompt: "أنشئ خريطة قصصية عن [رحلة تاريخية] مع خريطة المسار" },
      { name: "TimeMaps", url: "https://www.timemaps.com", price: "free", desc: "أطلس تاريخي تفاعلي مع خرائط متحركة", prompt: "اعرض صعود وسقوط [إمبراطورية] على خريطة متحركة" },
    ],
  },
  {
    key: "arabic",
    name: "اللغة العربية",
    nameEn: "Arabic Language",
    icon: "🕌",
    color: "#3b82f6",
    aiTools: [
      { name: "ChatGPT", url: "https://chat.openai.com", price: "freemium", desc: "تمارين نحوية، تحليل بلاغي، وقصص تفاعلية", prompt: "ولّد 10 تمارين نحوية عن [الإعراب] للصف [X]" },
      { name: "ElevenLabs", url: "https://elevenlabs.io", price: "freemium", desc: "أصوات عربية طبيعية للاستماع والنطق", prompt: "أنشئ قصة صوتية عربية لتدريب الاستماع" },
      { name: "LanguageTool", url: "https://languagetool.org", price: "free", desc: "تصحيح نحوي وإملائي للنصوص العربية", prompt: "راجع هذا المقال العربي من الأخطاء النحوية" },
      { name: "Kimi", url: "https://kimi.moonshot.cn", price: "free", desc: "تحليل نصوص عربية طويلة (2 مليون توكن)", prompt: "لخّص هذا البحث العربي الـ100 صفحة للطلاب" },
    ],
    platforms: [
      { name: "Wordwall", url: "https://wordwall.net", price: "freemium", desc: "ألعاب مفردات عربية تفاعلية", prompt: "اصنع لعبة بحث عن كلمات لمفردات [الموضوع]" },
      { name: "Kahoot", url: "https://kahoot.com", price: "freemium", desc: "مسابقات نحوية وتفاعلية", prompt: "أنشئ مسابقة Kahoot في قواعد النحو العربي" },
      { name: "Book Creator", url: "https://bookcreator.com", price: "freemium", desc: "كتب رقمية عربية مع صوت وصور", prompt: "ليطلع الطلاب على كتب قصصية عربية مصوّرة" },
      { name: "Padlet", url: "https://padlet.com", price: "freemium", desc: "لوحات تعاونية لمشاركة الشعر والكتابة", prompt: "أنشئ لوحة Padlet ليشارك الطلاب قصائدهم" },
    ],
  },
  {
    key: "math",
    name: "الرياضيات",
    nameEn: "Mathematics",
    icon: "🔢",
    color: "#10b981",
    aiTools: [
      { name: "GeoGebra", url: "https://www.geogebra.org", price: "free", desc: "رسوم بيانية وهندسة تفاعلية ديناميكية", prompt: "أنشئ تطبيقاً تفاعلياً يوضح [المفهوم الهندسي]" },
      { name: "Wolfram Alpha", url: "https://www.wolframalpha.com", price: "freemium", desc: "حل مسائل رياضية مع شرح خطوة بخطوة", prompt: "احلِ هذه المعادلة خطوة بخطوة مع الشرح" },
      { name: "Desmos", url: "https://www.desmos.com", price: "free", desc: "آلة حاسبة رسومية متقدمة مع أنشطة تفاعلية", prompt: "ابنِ نشاطاً يكتشف فيه الطلاب تحويلات [الدالة]" },
      { name: "ChatGPT", url: "https://chat.openai.com", price: "freemium", desc: "مسائل واقعية، شرح مفاهيم، وتوليد تمارين", prompt: "ولّد 5 مسائل واقعية عن [الموضوع] للصف [X]" },
    ],
    platforms: [
      { name: "Khan Academy", url: "https://www.khanacademy.org", price: "free", desc: "دورات رياضية شاملة مع تمارين وفيديوهات", prompt: "اسنِ تمارين [الموضوع] وتتبع تقدم الطلاب" },
      { name: "DeltaMath", url: "https://www.deltamath.com", price: "free", desc: "تمارين غير محدودة مع بيانات تفصيلية", prompt: "اسنِ تمارين [الموضوع] مع تغذية راجعة فورية" },
      { name: "Quizizz", url: "https://quizizz.com", price: "freemium", desc: "اختبارات رياضية مع توليد AI وتصحيح ذاتي", prompt: "ولّد اختباراً في [الموضوع] بمستويات صعوبة متنوعة" },
      { name: "Brilliant", url: "https://brilliant.org", price: "paid", desc: "دورات تفاعلية لحل المسائل للموهوبين", prompt: "استخدم دورة Brilliant لإثراء الطلاب الموهوبين" },
    ],
  },
  {
    key: "science",
    name: "العلوم",
    nameEn: "Science",
    icon: "🧪",
    color: "#ef4444",
    aiTools: [
      { name: "ChatGPT", url: "https://chat.openai.com", price: "freemium", desc: "تصميم تجارب، شرح مفاهيم، وفرضيات", prompt: "صمم تجربة أمنة في المنزل لتوضيح [المبدأ العلمي]" },
      { name: "Gemini", url: "https://gemini.google.com", price: "free", desc: "تحليل صور المختبر واقتراح فرضيات", prompt: "حلل صورة نتيجة المختبر واقترح ما تُظهره البيانات" },
      { name: "BioRender", url: "https://www.biorender.com", price: "paid", desc: "رسوم علمية احترافية للخلايا والأعضاء", prompt: "صمم رسم خلية يوضح وظائف [العُضية]" },
      { name: "Napkin AI", url: "https://napkin.ai", price: "free", desc: "تحويل العمليات العلمية لرسوم بيانية", prompt: "أنشئ رسم توضيحي لدورة [العملية البيولوجية]" },
    ],
    platforms: [
      { name: "PhET", url: "https://phet.colorado.edu", price: "free", desc: "محاكاة تفاعلية للفيزياء والكيمياء والأحياء", prompt: "شغّل محاكاة [الاسم] لتجربة مختبر افتراضية" },
      { name: "LabXchange", url: "https://www.labxchange.org", price: "free", desc: "منصة هارفارد المجانية مع فيديوهات ومختبرات", prompt: "استخدم مصدر LabXchange لدرس [الموضوع]" },
      { name: "HHMI BioInteractive", url: "https://www.biointeractive.org", price: "free", desc: "موارد أحياء مجانية مع بيانات حقيقية", prompt: "استخدم وحدة Click & Learn عن [الموضوع]" },
      { name: "Gizmos", url: "https://www.explorelearning.com", price: "paid", desc: "مختبرات افتراضية ومحاكاة STEM", prompt: "اسنِ Gizmo [الاسم] الافتراضي في [الموضوع]" },
    ],
  },
  {
    key: "english",
    name: "اللغة الإنجليزية",
    nameEn: "English",
    icon: "🌍",
    color: "#8b5cf6",
    aiTools: [
      { name: "ChatGPT", url: "https://chat.openai.com", price: "freemium", desc: "نصوص قراءة، شرح قواعد، وحوارات", prompt: "أنشئ نص قراءة مصنف عن [الموضوع] لمستوى B1" },
      { name: "Twee", url: "https://twee.com", price: "freemium", desc: "AI مخصص لمعلمي الإنجليزية — خطط وأسئلة", prompt: "ولّد أسئلة نقاش لـ [عنوان الكتاب] الفصل 3" },
      { name: "Diffit", url: "https://diffit.me", price: "free", desc: "تكييف أي نص لمستويات قراءة مختلفة", prompt: "كيّف هذا المقال لـ 3 مستويات قراءة مختلفة" },
      { name: "ELSA Speak", url: "https://elsaspeak.com", price: "freemium", desc: "مدرب نطق AI مع تغذية راجعة فورية", prompt: "اسنِ تدريب نطق لـ [الصوت/الكلمة]" },
    ],
    platforms: [
      { name: "Quizlet", url: "https://quizlet.com", price: "freemium", desc: "بطاقات مفردات وألعاب واختبارات", prompt: "أنشئ بطاقات مفردات لـ [الكتاب/الوحدة] مع صور" },
      { name: "British Council", url: "https://learnenglish.britishcouncil.org", price: "free", desc: "موارد مجانية من المجلس الثقافي البريطاني", prompt: "حمّل أوراق عمل مجانية في [قواعد النحو]" },
      { name: "Duolingo", url: "https://www.duolingo.com", price: "free", desc: "تعلم لغة gamified للمفردات والقواعد", prompt: "اسنِ وحدات Duolingo في [الموضوع] كواجب" },
      { name: "Nearpod", url: "https://nearpod.com", price: "freemium", desc: "دروس قراءة تفاعلية مع تعليق تعاوني", prompt: "ابنِ درساً يعلق فيه الطلاب على قصيدة معاً" },
    ],
  },
  {
    key: "french",
    name: "اللغة الفرنسية",
    nameEn: "French",
    icon: "🇫🇷",
    color: "#ec4899",
    aiTools: [
      { name: "ChatGPT", url: "https://chat.openai.com", price: "freemium", desc: "حوارات فرنسية، شرح قواعد، وتمارين", prompt: "أنشئ حواراً فرنسياً عن [الموضوع] باستخدام passé composé" },
      { name: "DeepL", url: "https://www.deepl.com", price: "freemium", desc: "ترجمة فرنسية دقيقة مع فهم السياق", prompt: "ترجم هذا النص لفرنسية طبيعية" },
      { name: "ElevenLabs", url: "https://elevenlabs.io", price: "freemium", desc: "أصوات فرنسية أصلية للاستماع والنطق", prompt: "أنشئ تمرين استماع فرنسي عن [الموضوع]" },
      { name: "LanguageTool", url: "https://languagetool.org", price: "free", desc: "مدقق نحوي وإملائي للنصوص الفرنسية", prompt: "راجع هذا المقال الفرنسي من الأخطاء النحوية" },
    ],
    platforms: [
      { name: "TV5MONDE Apprendre", url: "https://apprendre.tv5monde.com", price: "free", desc: "وسائط فرنسية أصيلة مع تمارين تعليمية", prompt: "استخدم قسم Apprendre لمستوى [المستوى]" },
      { name: "Duolingo", url: "https://www.duolingo.com", price: "free", desc: "تعلم فرنسي gamified للمفردات والتصريف", prompt: "اسنِ وحدات Duolingo الفرنسية في [الموضوع]" },
      { name: "Quizlet", url: "https://quizlet.com", price: "freemium", desc: "بطاقات مفردات فرنسية وألعاب", prompt: "أنشئ بطاقات لمفردات [الموضوع] بالفرنسية" },
      { name: "Kahoot", url: "https://kahoot.com", price: "freemium", desc: "مسابقات تصريف الأفعال والقواعد الفرنسية", prompt: "أنشئ مسابقة تصريف أفعال فرنسية" },
    ],
  },
  {
    key: "german",
    name: "اللغة الألمانية",
    nameEn: "German",
    icon: "🇩🇪",
    color: "#f59e0b",
    aiTools: [
      { name: "ChatGPT", url: "https://chat.openai.com", price: "freemium", desc: "نصوص ألمانية، شرح قواعد، وحوارات", prompt: "أنشئ حواراً ألمانياً باستخدام [نقطة القواعد] لمستوى A2" },
      { name: "DeepL", url: "https://www.deepl.com", price: "freemium", desc: "ترجمة ألمانية عالية الجودة مع سياق", prompt: "ترجم هذا النص لألمانية طبيعية" },
      { name: "ElevenLabs", url: "https://elevenlabs.io", price: "freemium", desc: "أصوات ألمانية أصلية للاستماع", prompt: "أنشئ تمرين استماع ألماني عن [الموضوع]" },
      { name: "Gemini", url: "https://gemini.google.com", price: "free", desc: "شرح مفصل لحالات الأسماء الألمانية", prompt: "اشرح حالات الأسماء الألمانية (Nominativ, Akkusativ, Dativ) بأمثلة" },
    ],
    platforms: [
      { name: "Goethe-Institut", url: "https://www.goethe.de", price: "free", desc: "موارد رسمية لتعلم اللغة الألمانية", prompt: "استخدم مواد Goethe المجانية لمستوى [المستوى]" },
      { name: "Duolingo", url: "https://www.duolingo.com", price: "free", desc: "تعلم ألماني gamified للمفردات والقواعد", prompt: "اسنِ وحدات Duolingo الألمانية في [الموضوع]" },
      { name: "Quizlet", url: "https://quizlet.com", price: "freemium", desc: "بطاقات مفردات ألمانية وألعاب", prompt: "أنشئ بطاقات لمفردات [الموضوع] بالألمانية" },
      { name: "Kahoot", url: "https://kahoot.com", price: "freemium", desc: "مسابقات أدوات وحالات الأسماء الألمانية", prompt: "أنشئ مسابقة في أدوات/حالات الأسماء الألمانية" },
    ],
  },
  {
    key: "philosophy",
    name: "الفلسفة",
    nameEn: "Philosophy",
    icon: "🤔",
    color: "#06b6d4",
    aiTools: [
      { name: "ChatGPT", url: "https://chat.openai.com", price: "freemium", desc: "شريك حوار سقراطي ومحلل حجج", prompt: "ادخل في حوار سقراطي حول [السؤال الفلسفي]" },
      { name: "Claude", url: "https://claude.ai", price: "freemium", desc: "تحليل فلسفي عميق وتغذية راجعة على المقالات", prompt: "حلل حجج كهف أفلاطون" },
      { name: "Perplexity", url: "https://www.perplexity.ai", price: "freemium", desc: "بحث فلسفي مع اقتباسات أكاديمية", prompt: "ما هي الانتقادات الرئيسية لـ [النظرية الفلسفية]؟" },
      { name: "Napkin AI", url: "https://napkin.ai", price: "free", desc: "تصور الحجج الفلسفية والهياكل المنطقية", prompt: "أنشئ خريطة بصرية لحجج موافقة/معارضة [الموضوع]" },
    ],
    platforms: [
      { name: "Padlet", url: "https://padlet.com", price: "freemium", desc: "لوحات تعاونية للنقاشات الفلسفية", prompt: "أنشئ Padlet ليشارك الطلاب تأملاتهم الفلسفية" },
      { name: "MindMeister", url: "https://www.mindmeister.com", price: "freemium", desc: "خرائط ذهنية للمفاهيم الفلسفية والروابط", prompt: "ارسم روابط بين [المدارس الفلسفية]" },
      { name: "Miro", url: "https://miro.com", price: "freemium", desc: "سبورة بيضاء تعاونية للمناظرات الفلسفية", prompt: "جهز لوحة Miro لمناظرة فلسفية منظمة" },
      { name: "Nearpod", url: "https://nearpod.com", price: "freemium", desc: "دروس فلسفية تفاعلية مع استطلاعات ونقاشات", prompt: "ابنِ درساً مع أسئلة استطلاع عن المعضلات الأخلاقية" },
    ],
  },
  {
    key: "art",
    name: "التربية الفنية",
    nameEn: "Art Education",
    icon: "🎨",
    color: "#f97316",
    aiTools: [
      { name: "Canva AI", url: "https://www.canva.com", price: "freemium", desc: "تصميم AI مع توليد صور وMagic Write", prompt: "ولّد أفكار مشاريع فنية مع أمثلة بصرية" },
      { name: "Leonardo AI", url: "https://leonardo.ai", price: "freemium", desc: "توليد فني AI عالي الجودة للصور التعليمية", prompt: "ولّد أمثلة لأسلوب [الأسلوب الفني] لإلهام الطلاب" },
      { name: "Ideogram", url: "https://ideogram.ai", price: "free", desc: "توليد صور AI مع عرض نص ممتاز", prompt: "أنشئ ملصقات مفردات فنية مع أمثلة مسماة" },
      { name: "Adobe Firefly", url: "https://www.adobe.com/sensei/generative-ai/firefly.html", price: "freemium", desc: "توليد صور AI أخلاقي مع أدوات Adobe", prompt: "أنشئ أمثلة فنية AI آمنة للنقاش في الصف" },
    ],
    platforms: [
      { name: "Sketchpad", url: "https://sketch.io", price: "free", desc: "أداة رسم وتلوين مجانية على الإنترنت", prompt: "استخدم Sketchpad لتمارين الرسم الرقمي" },
      { name: "Pixlr", url: "https://pixlr.com", price: "free", desc: "محرر صور مجاني مع ميزات AI", prompt: "علّم تقنيات تحرير الصور والفن الرقمي" },
      { name: "Krita", url: "https://krita.org", price: "free", desc: "برنامج رقمي احترافي مجاني للرسم", prompt: "استخدم Krita لمشاريع فن رقمي متقدمة" },
      { name: "Figma", url: "https://www.figma.com", price: "free", desc: "أداة تصميم تعاونية لمشاريع الجرافيك", prompt: "استخدم Figma لمشاريع تصميم جرافيك تعاونية" },
    ],
  },
  {
    key: "pe",
    name: "التربية البدنية",
    nameEn: "Physical Education",
    icon: "⚽",
    color: "#84cc16",
    aiTools: [
      { name: "ChatGPT", url: "https://chat.openai.com", price: "freemium", desc: "خطط تمارين، شرح تشريح، وبرامج لياقة", prompt: "أنشئ برنامج لياقة 6 أسابيع لـ [الفئة العمرية] يركز على [المهارة]" },
      { name: "Gemini", url: "https://gemini.google.com", price: "free", desc: "تحليل فيديوهات الحركة واقتراح تحسينات", prompt: "حلل فيديو شكل الجري هذا واقترح تصحيحات" },
      { name: "ElevenLabs", url: "https://elevenlabs.io", price: "freemium", desc: "تعليقات تمارين بأصوات متعددة اللغات", prompt: "أنشئ روتين إحماء صوتي موجه بالعربية" },
      { name: "Canva AI", url: "https://www.canva.com", price: "freemium", desc: "تصميم ملصقات لياقة وبطاقات تمارين", prompt: "صمم بطاقات محطات تمارين مع تمارين مصوّرة" },
    ],
    platforms: [
      { name: "Sworkit", url: "https://sworkit.com", price: "freemium", desc: "خطط تمارين قابلة للتخصيص لكل مستويات اللياقة", prompt: "اسنِ روتينات تمارين مناسبة للعمر كواجب" },
      { name: "Nike Training Club", url: "https://www.nike.com/ntc-app", price: "free", desc: "مكتبة تمارين مجانية من مدربي Nike", prompt: "استخدم تمارين NTC لأنشطة وحدة اللياقة" },
      { name: "Hudl Technique", url: "https://www.hudl.com", price: "freemium", desc: "تحليل فيديو لتحسين تقنية الرياضة", prompt: "سجّل وحلل تقنية الطالب في [الرياضة]" },
      { name: "Coach's Eye", url: "https://www.coachseye.com", price: "paid", desc: "تحليل فيديو متقدم مع بطء وتوضيح", prompt: "قدم تغذية راجعة فيديو مفصلة على شكل الطالب" },
    ],
  },
  {
    key: "theater",
    name: "المسرح",
    nameEn: "Theater & Drama",
    icon: "🎭",
    color: "#6366f1",
    aiTools: [
      { name: "ChatGPT", url: "https://chat.openai.com", price: "freemium", desc: "كتابة نصوص، تحليل شخصيات، وإخراج مسرحي", prompt: "اكتب مسرحية 5 دقائق عن [الموضوع] لـ [الفئة العمرية]" },
      { name: "Claude", url: "https://claude.ai", price: "freemium", desc: "تحليل نصوص عميق ودعم دراماتورجي", prompt: "حلل المواضيع وقوس الشخصيات في [المسرحية]" },
      { name: "ElevenLabs", url: "https://elevenlabs.io", price: "freemium", desc: "أصوات شخصيات وتعليق للمسرحيات", prompt: "أنشئ أصوات مميزة لكل شخصية في [النص]" },
      { name: "Suno", url: "https://suno.ai", price: "freemium", desc: "توليد موسيقى AI لموسيقى المسرحية", prompt: "ولّد موسيقى خلفية لـ [المشهد] بأسلوب [الأسلوب]" },
    ],
    platforms: [
      { name: "Canva", url: "https://www.canva.com", price: "freemium", desc: "تصميم ملصقات وبرامج ولوحات مزاج", prompt: "أنشئ ملصقات مسرحية ومواد ترويجية" },
      { name: "Genially", url: "https://genial.ly", price: "freemium", desc: "برامج مسرحية تفاعلية وكتيبات رقمية", prompt: "أنشئ برنامجاً رقمياً تفاعلياً مع سير الممثلين" },
      { name: "StoryboardThat", url: "https://www.storyboardthat.com", price: "freemium", desc: "تخطيط بصري لتخطيط المشاهد", prompt: "ليطلع الطلاب على رسم قصصي لمشاهد رئيسية من [المسرحية]" },
      { name: "HeyGen", url: "https://www.heygen.com", price: "paid", desc: "أفاتار فيديو AI للعروض الافتراضية", prompt: "أنشئ راوياً افتراضياً للمسرحية المدرسية" },
    ],
  },
  {
    key: "music",
    name: "الموسيقى",
    nameEn: "Music",
    icon: "🎼",
    color: "#a855f7",
    aiTools: [
      { name: "Suno", url: "https://suno.ai", price: "freemium", desc: "توليد موسيقى AI من أوصاف نصية", prompt: "ولّد أغنية عن [الموضوع] بأسلوب [الأسلوب] للصف" },
      { name: "Udio", url: "https://www.udio.com", price: "freemium", desc: "توليد موسيقى AI مع أصوات عالية الجودة", prompt: "أنشئ مساراً موسيقياً لتركيبات الطلاب" },
      { name: "ElevenLabs", url: "https://elevenlabs.io", price: "freemium", desc: "توليد غناء وكلام منقوش لفصل الموسيقى", prompt: "أنشئ تمارين صوتية وأمثلة للقراءة الموسيقية" },
      { name: "AIVA", url: "https://www.aiva.ai", price: "paid", desc: "ملحن AI للموسيقى الكلاسيكية والحديثة", prompt: "ولّد قطعة كلاسيكية بأسلوب [المؤلف]" },
    ],
    platforms: [
      { name: "Chrome Music Lab", url: "https://musiclab.chromeexperiments.com", price: "free", desc: "تجارب موسيقية تفاعلية وأدوات تعليمية", prompt: "استخدم Song Maker لتمارين التركيب" },
      { name: "Flat.io", url: "https://flat.io", price: "freemium", desc: "تدوين موسيقي على الإنترنت وتركيب تعاوني", prompt: "ليطلع الطلاب على التركيب ومشاركة النوتة الموسيقية" },
      { name: "BandLab", url: "https://www.bandlab.com", price: "free", desc: "محطة عمل صوتية رقمية مجانية لإنشاء الموسيقى", prompt: "استخدم BandLab لتسجيل ومزج مشاريع الطلاب" },
      { name: "Soundraw", url: "https://soundraw.io", price: "paid", desc: "توليد موسيقى AI للفيديوهات والمشاريع", prompt: "أنشئ موسيقى خلفية خالية من حقوق النشر لفيديوهات الطلاب" },
    ],
  },
  {
    key: "library",
    name: "المكتبة",
    nameEn: "Library",
    icon: "📚",
    color: "#78716c",
    aiTools: [
      { name: "NotebookLM", url: "https://notebooklm.google.com", price: "free", desc: "ارفع الكتب واستخرج ملخصات وأدلة دراسية", prompt: "ارفع رواية وولّد أسئلة فهم ونقاش" },
      { name: "ChatGPT", url: "https://chat.openai.com", price: "freemium", desc: "توصيات كتب وقوائم قراءة", prompt: "اقترح 10 كتب لـ [الفئة العمرية] المهتمين بـ [الموضوع]" },
      { name: "Perplexity", url: "https://www.perplexity.ai", price: "freemium", desc: "بحث مع مصادر موثقة لتنظيم المكتبة", prompt: "ابحث عن أحدث البحوث في [الموضوع] مع اقتباسات" },
      { name: "Kimi", url: "https://kimi.moonshot.cn", price: "free", desc: "تحليل كتب كاملة وأبحاث (2 مليون توكن)", prompt: "حلل هذا الكتاب الـ300 صفحة واستخرج المواضيع الرئيسية" },
    ],
    platforms: [
      { name: "Google Books", url: "https://books.google.com", price: "free", desc: "بحث ومعاينة ملايين الكتب", prompt: "اعثر على مقتطفات معاينة من [الكتاب] للاستخدام الصفي" },
      { name: "Internet Archive", url: "https://archive.org", price: "free", desc: "مكتبة رقمية من كتب وأفلام وموسيقى مجانية", prompt: "اطلع على نسخ رقمية مجانية من الأدب الكلاسيكي" },
      { name: "Project Gutenberg", url: "https://www.gutenberg.org", price: "free", desc: "أكثر من 70,000 كتاب إلكتروني مجاني", prompt: "حمّل كتب إلكترونية مجانية لوحدات الأدب" },
      { name: "Wakelet", url: "https://wakelet.com", price: "free", desc: "تنظيم ومشاركة مجموعات الموارد", prompt: "أنشئ قوائم قراءة منظمة لأنواع أدبية مختلفة" },
    ],
  },
  {
    key: "kg",
    name: "رياض الأطفال",
    nameEn: "Kindergarten",
    icon: "🧸",
    color: "#14b8a6",
    aiTools: [
      { name: "ChatGPT", url: "https://chat.openai.com", price: "freemium", desc: "قصص، أغاني، وأنشطة مناسبة للعمر", prompt: "اكتب قصة 5 دقائق عن [الحيوان] تعلّم [القيمة]" },
      { name: "Canva AI", url: "https://www.canva.com", price: "freemium", desc: "أوراق عمل ملونة ووسائل بصرية", prompt: "صمم ورقة عمل مطابقة ألوان مع حيوانات لطيفة" },
      { name: "Suno", url: "https://suno.ai", price: "freemium", desc: "أغاني تعليمية وأناشيد للأطفال", prompt: "ولّد أغنية عدّ عن [الموضوع] لطلاب الروضة" },
      { name: "MagicSchool AI", url: "https://www.magicschool.ai", price: "free", desc: "أدوات AI مصممة خصيصاً للمعلمين", prompt: "ولّد خطة درس روضة في [الموضوع] مع أنشطة" },
    ],
    platforms: [
      { name: "Khan Academy Kids", url: "https://learn.khanacademy.org/khan-academy-kids", price: "free", desc: "تطبيق تعلم شامل للأطفال (رياضيات، قراءة، اجتماعية-عاطفية)", prompt: "اسنِ أنشطة رياضيات وقراءة في [المهارة]" },
      { name: "ABCya", url: "https://www.abcya.com", price: "free", desc: "ألعاب تعليمية للصفوف K-6", prompt: "استخدم ألعاب ABCya لممارسة [المهارة]" },
      { name: "Starfall", url: "https://www.starfall.com", price: "free", desc: "تدريبات تفاعلية للصوتيات والمحو الأولي", prompt: "استخدم Starfall للتعرف على أصوات الحروف" },
      { name: "TinyTap", url: "https://www.tinytap.it", price: "freemium", desc: "إنشاء ولعب ألعاب تعليمية للصغار", prompt: "أنشئ لعبة TinyTap عن [الموضوع] مع صوت" },
    ],
  },
];
