// @ts-nocheck
"use client";
// shims/asset.ts
var ASSET_BASE =
    ""

// ../src/data/profile.ts
var JOBS = [
    {
        id: "monshaat",
        org: { ar: "منشآت", en: "Monsha'at" },
        role: { ar: "قائد هندسة البرمجيات", en: "Software Engineering Leader" },
        when: { ar: "أكتوبر 2024 — الآن", en: "Oct 2024 — Present" },
        logo: ASSET_BASE + "/hero/archive/mark-monshaat.png",
        mono: "M",
        points: [
            {
                ar: "قدت تجديد موقع مركز الابتكار بما يخدم أهداف الابتكار الوطنية.",
                en: "Led the revamp of the Innovation Center website, aligned with national innovation goals.",
            },
            {
                ar: "بنيت بنية برمجية داخلية قابلة للتوسع لدعم الدعم الفني وتسريع الاستجابة.",
                en: "Built a scalable internal platform for technical support, cutting response and resolution time.",
            },
            {
                ar: "وسّعت قاعدة بيانات داخلية ضخمة على NoCoDB وأتمتت بياناتها للإدارات.",
                en: "Expanded a large internal database on NoCoDB and automated its data for departments.",
            },
            {
                ar: "صممت لوحات Metabase لمتابعة المؤشرات والأثر لحظة بلحظة.",
                en: "Designed Metabase dashboards for real-time KPIs and impact.",
            },
            {
                ar: "أرشد عدة شركات ناشئة في بناء منتجاتها الأولى بتقنيات خفيفة وقابلة للنمو.",
                en: "Mentor several startups through their first products on lean, scalable stacks.",
            },
        ],
    },
    {
        id: "tuwaiq",
        org: { ar: "طويق باي", en: "Tuwaiq Pay" },
        role: {
            ar: "قائد فريق هندسة البرمجيات",
            en: "Software Engineering Team Lead",
        },
        when: { ar: "فبراير — سبتمبر 2025", en: "Feb — Sep 2025" },
        mono: "T",
        points: [
            {
                ar: "قيادة فريق تطبيق طويق باي، عن بُعد وبدوام جزئي.",
                en: "Led the team behind the Tuwaiq Pay app — remote, part-time.",
            },
        ],
    },
    {
        id: "munaseb",
        org: { ar: "مناسب", en: "Munaseb" },
        role: { ar: "مدير هندسة البرمجيات", en: "Software Engineer Manager" },
        when: { ar: "فبراير — نوفمبر 2024", en: "Feb — Nov 2024" },
        logo: ASSET_BASE + "/munasiblogo.jpeg",
        mono: "م",
        points: [
            {
                ar: "إدارة هندسة موقع مناسب، بدوام جزئي.",
                en: "Managed engineering for the Munaseb website — part-time.",
            },
        ],
    },
    {
        id: "emkan",
        org: { ar: "إمكان", en: "EMKAN" },
        role: {
            ar: "مهندس برمجيات III · II",
            en: "Software Engineer III · II",
        },
        when: { ar: "يوليو 2022 — أكتوبر 2024", en: "Jul 2022 — Oct 2024" },
        logo: ASSET_BASE + "/emkanlogo.png",
        mono: "E",
        points: [
            {
                ar: "قدت فريق مطورين وأدرت مختبر ابتكار للبحث والتطوير.",
                en: "Led a team of developers and ran an Innovation Lab (R&D).",
            },
            {
                ar: "صممت وطورت وأدرت النسخة الجديدة من تطبيق إمكان للتمويل بـ React Native.",
                en: "Designed, built and maintained the new Emkan Finance app in React Native.",
            },
        ],
    },
    {
        id: "ithnain",
        org: { ar: "اثنين", en: "Ithnain" },
        role: { ar: "مهندس برمجيات", en: "Software Engineer" },
        when: { ar: "يناير — أغسطس 2022", en: "Jan — Aug 2022" },
        logo: ASSET_BASE + "/ithninlogo.jpeg",
        mono: "ا",
        points: [
            {
                ar: "أعدت تصميم وتطوير تطبيق الجوال في شركة ناشئة من Techstars '23.",
                en: "Revamped and built the mobile app at a Techstars '23 startup.",
            },
        ],
    },
    {
        id: "alrajhi",
        org: { ar: "مصرف الراجحي", en: "Al Rajhi Bank" },
        role: { ar: "مهندس برمجيات أول", en: "Senior Software Engineer" },
        when: { ar: "أغسطس 2019 — يوليو 2022", en: "Aug 2019 — Jul 2022" },
        logo: ASSET_BASE + "/alrajhilogo.png",
        mono: "R",
        points: [
            {
                ar: "صممت وطورت وأدرت تطبيق الراجحي للجوال.",
                en: "Designed, built and maintained the Al Rajhi mobile app.",
            },
            {
                ar: "قائد قسم البحث والتطوير بمشاريع تنفيذية.",
                en: "Led the R&D department on hands-on milestone projects.",
            },
        ],
    },
    {
        id: "tarqeem",
        org: { ar: "ترقيم", en: "Tarqeem" },
        role: { ar: "مهندس برمجيات أول", en: "Senior Software Engineer" },
        when: { ar: "فبراير 2020 — سبتمبر 2021", en: "Feb 2020 — Sep 2021" },
        mono: "T",
        points: [
            {
                ar: "قدت «إنجاز»: حل SaaS لتركيب المنتجات المنزلية عند الطلب للتجار.",
                en: "Led Najez, a SaaS for on-demand home installation, built for retailers.",
            },
        ],
    },
    {
        id: "aramco",
        org: { ar: "أرامكو السعودية", en: "Saudi Aramco" },
        role: { ar: "متدرب", en: "Intern" },
        when: { ar: "يونيو — أكتوبر 2018", en: "Jun — Oct 2018" },
        logo: ASSET_BASE + "/hero/archive/mark-aramco.png",
        mono: "A",
        points: [
            {
                ar: "برنامج التدريب الصيفي، الظهران.",
                en: "Summer internship program, Dhahran.",
            },
        ],
    },
]
var SCHOOL = {
    name: { ar: "جامعة الملك فيصل", en: "King Faisal University" },
    degree: { ar: "بكالوريوس علوم الحاسب", en: "BSc, Computer Science" },
    when: "2014 — 2019",
}
var BUILDS = [
    {
        id: "goparking",
        title: { ar: "GoParking", en: "GoParking" },
        when: { ar: "2019", en: "2019" },
        body: {
            ar: "تطبيق مواقف ذكية لمسابقة المدن الذكية في KAUST، بُني على SAP HANA Cloud بلغة Swift.",
            en: "A smart-parking app for the KAUST smart-city challenge, built on SAP HANA Cloud in Swift.",
        },
        tags: ["Swift", "Xcode", "SAP HANA"],
    },
    {
        id: "ar-maps",
        title: { ar: "خرائط الواقع المعزز", en: "AR Maps" },
        when: { ar: "مشروع التخرج · 2019", en: "Graduation project · 2019" },
        body: {
            ar: "ملاحة بالواقع المعزز داخل حرم جامعة الملك فيصل، بـ Android Studio وUnity3D.",
            en: "Augmented-reality navigation across the King Faisal University campus, in Android Studio and Unity3D.",
        },
        tags: ["Java", "Unity3D", "Android"],
    },
]
var AWARDS = [
    {
        id: "waad",
        place: { ar: "المركز الأول", en: "1st place" },
        title: { ar: "وعد أرامكو", en: "Wa'ad Aramco" },
        by: {
            ar: "أرامكو · وادي الظهران للتقنية",
            en: "Aramco · Dhahran Techno-Valley",
        },
        when: "Dec 2018",
        note: {
            ar: "الأول بين 150 مشاركًا، بجائزة 100 ألف.",
            en: "First among 150 participants, with a 100k award.",
        },
    },
    {
        id: "kaust",
        place: { ar: "المركز الثاني", en: "2nd place" },
        title: { ar: "هاكاثون SAP وKAUST", en: "SAP & KAUST Hackathon" },
        by: {
            ar: "جامعة الملك عبدالله للعلوم والتقنية",
            en: "King Abdullah University of Science and Technology",
        },
        when: "Feb 2019",
        note: {
            ar: "الثاني بين 38 مشاركًا بأدوات SAP HANA السحابية.",
            en: "Second among 38 participants, on SAP HANA cloud tools.",
        },
    },
    {
        id: "urc",
        place: { ar: "جائزة", en: "Award" },
        title: {
            ar: "مؤتمر البحث للطلاب",
            en: "Undergraduate Research Conference",
        },
        by: { ar: "جامعة زايد", en: "Zayed University" },
        when: "Apr 2019",
        note: {
            ar: "في المؤتمر السنوي الحادي عشر للحوسبة التطبيقية.",
            en: "At the eleventh annual conference on applied computing.",
        },
    },
]
var CERTS = [
    {
        id: "scrum",
        title: {
            ar: "Professional Scrum Master I",
            en: "Professional Scrum Master I",
        },
        by: "Scrum.org",
        when: "May 2020",
        mono: "S",
        hue: 212,
    },
    {
        id: "ga",
        title: {
            ar: "هندسة البرمجيات المكثّفة · Full Stack",
            en: "Software Engineering Immersive · Full Stack",
        },
        by: "General Assembly",
        when: "Sep 2019",
        mono: "GA",
        hue: 8,
    },
    {
        id: "spark",
        title: {
            ar: "برنامج SPARK — أكاديمية مسك ونيوم",
            en: "SPARK Program — Misk Academy & NEOM",
        },
        by: "Misk Skills",
        when: "Dec 2021",
        mono: "M",
        hue: 160,
    },
    {
        id: "udfe",
        title: { ar: "Front-End Web Developer", en: "Front-End Web Developer" },
        by: "Udacity",
        when: "Mar 2020",
        mono: "U",
        hue: 196,
    },
    {
        id: "uda",
        title: { ar: "Data Analyst", en: "Data Analyst" },
        by: "Udacity",
        when: "Jun 2020",
        mono: "U",
        hue: 196,
    },
    {
        id: "itil",
        title: { ar: "ITIL Foundation", en: "ITIL Foundation" },
        by: "AXELOS",
        when: "Mar 2020",
        mono: "IT",
        hue: 268,
    },
    {
        id: "waed",
        title: { ar: "مجتمع الابتكار", en: "Innovation Ecosystem Society" },
        by: "Wa'ed Ventures",
        when: "Dec 2018",
        mono: "W",
        hue: 32,
    },
    {
        id: "sec",
        title: { ar: "Security+", en: "Security+" },
        by: "CompTIA",
        when: "Jan 2020 · expired 2023",
        mono: "C+",
        hue: 350,
    },
    {
        id: "net",
        title: { ar: "Network+", en: "Network+" },
        by: "CompTIA",
        when: "Feb 2020 · expired 2023",
        mono: "C+",
        hue: 350,
    },
]

// ../src/data/projectsAr.ts
var PROJECT_AR = {
    basebox: {
        title: "BaseBox",
        subtitle: "قوالب أنظمة SaaS بالذكاء الاصطناعي",
        category: "تصميم المنتجات",
        industry: "SaaS",
        role: "قائد المنتج والتصميم",
        duration: "3 سنوات",
        tags: ["ذكاء اصطناعي", "SaaS", "نظام تصميم", "مؤسسات"],
        overview:
            "BaseBox هو أساس جاهز لمنتجات SaaS بمستوى مؤسسي، يوفّر قوالب أنظمة متكاملة من التسجيل حتى خطوط النشر، لتسريع ابتكار المنتجات. الهدف كان بناء أساس متقدّم التصميم تتبنّاه الفرق خلال أيام لا شهور، فيختصر العمل التأسيسي المتكرر على فرق المنتجات في مراحلها الأولى.",
        problem:
            "تستهلك فرق SaaS الناشئة ما يصل إلى 40% من دوراتها الأولى في إعادة بناء الأنظمة الأساسية نفسها: مسارات الدخول، والتعريف بالمنتج، ولوحات التحكم، والفوترة، والإعدادات. ينتج عن ذلك تأخّر كبير في الوصول إلى السوق، وجودة تصميم غير متسقة عبر واجهات المنتج الأساسية.",
        goal: "تصميم نظام قوالب SaaS متماسك ومرن يمكن لأي فريق تبنّيه مهما كان مجاله — بحيث ينزل زمن التأسيس من شهور إلى أقل من أسبوع مع الحفاظ على تميّز التصميم في كل نقطة تماس.",
        researchInsights: [
            {
                title: "شلل التأسيس",
                description:
                    "8 من كل 10 شركات ناشئة قابلناها ذكرت أنها تفقد من 6 إلى 12 أسبوعًا في الإعداد التأسيسي قبل أن تلمس مشكلة المنتج الحقيقية.",
            },
            {
                title: "تفاوت التصميم",
                description:
                    "الفرق التي تستخدم قوالب بلا مكوّنات أنتجت واجهات فيها تفاوت بصري أكثر بثلاثة أضعاف خلال أول 3 أشهر مقارنة بالفرق التي تستخدم أنظمة تصميم.",
            },
            {
                title: "التسرّب عند التعريف بالمنتج",
                description:
                    "60% من منتجات SaaS تفقد مستخدميها الجدد في أول جلسة تعريف بسبب حالات فراغ سيئة التصميم ومسارات تفعيل غير واضحة.",
            },
        ],
        designProcess: {
            wireframes:
                "بدأت بخريطة معمارية للمعلومات، ثم رسمت مخططات أولية لكل الواجهات الأساسية: الصفحة التعريفية، والدخول، والتعريف بالمنتج، ولوحة التحكم، والإعدادات، والفوترة، وإدارة الفريق. كل شاشة رُبطت بنموذج ذهني للمستخدم لا بنموذج بيانات المطوّر.",
            userFlows:
                "عرّفت 4 رحلات أساسية: تفعيل المستخدم الجديد، ودعوة الفريق، واكتشاف المزايا، وإدارة الاشتراك. كل رحلة حُسّنت لأقل احتكاك ممكن، بهدف إنجاز الإجراءات الرئيسية في أقل من 3 نقرات.",
            iterations:
                "ثلاث دورات تصميم رئيسية بناءً على اختبارات قابلية الاستخدام مع 12 من المتبنّين الأوائل. ركّزت الدورة الأولى على تسلسل التخطيط، والثانية على وضوح التعريف بالمنتج، والثالثة على تصميم حالات الفراغ وأنماط الكشف التدريجي.",
        },
        finalSolution: {
            description:
                "نظام تصميم شامل يضم أكثر من 40 شاشة بمكوّنات مرنة، ورحلات مستخدم جاهزة، وسمات فاتحة وداكنة متكيّفة. كل واجهة تُسلَّم بحالات فراغ مدروسة، ومعالجة للأخطاء، وأنماط للنجاح.",
            highlights: [
                "أكثر من 40 شاشة جاهزة للإنتاج تغطي كل واجهات SaaS الأساسية",
                "نظام رموز تصميم موحّد يدعم السمتين الفاتحة والداكنة",
                "ملف Figma موثّق بالكامل مع تنويعات المكوّنات وإرشادات الاستخدام",
                "نموذج تفاعلي في Framer لعروض أصحاب القرار",
            ],
        },
        designDecisions: [
            {
                title: "شريط جانبي بدل التنقل العلوي",
                description:
                    "الشريط الجانبي الثابت يسرّع اكتشاف المزايا ويتوسّع بشكل أفضل كلما أضاف المنتج مزايا جديدة — فالتنقل العلوي ينهار أمام التعقيد بينما يبقى الشريط الجانبي قابلًا للمسح البصري.",
            },
            {
                title: "تعريف تدريجي بدل الإكمال الإلزامي",
                description:
                    "بدل حجب المنتج خلف إكمال الملف الشخصي، يدخل المستخدم فورًا مع تنبيهات سياقية تظهر في مكانها — ما يقلّل احتكاك التفعيل ويشجّع على الإكمال في الوقت نفسه.",
            },
            {
                title: "نظام تصميم قائم على الرموز",
                description:
                    "استخدام رموز دلالية (‎--color-surface و‎--color-primary) بدل القيم الثابتة يعني أن الفريق يستطيع تغيير هوية المنتج بالكامل خلال ساعات لا أيام — وهو أمر حاسم لحالات العلامة البيضاء.",
            },
        ],
        outcomeMetrics: ["زمن الإعداد", "فرق انضمّت", "شاشات مُسلّمة", "الرضا"],
        outcomeDescriptions: [
            "انخفاض في زمن الإعداد التأسيسي للفرق المتبنّية",
            "فرق في مراحلها الأولى تستخدم BaseBox أساسًا لمنتجاتها",
            "شاشات تصميم جاهزة للإنتاج عبر كل الواجهات",
            "متوسط تقييم قادة الفرق المتبنّية",
        ],
        reflection:
            "علّمني BaseBox كيف أصمّم لمستخدم بلا سياق سابق — شخص يصل إلى المنتج دون أي معرفة مسبقة. أكبر ما تعلّمته أن حالات الفراغ الجيدة لا تقل أهمية عن الشاشات الممتلئة. في النسخة القادمة سأستثمر أكثر في إرشادات الحركة والتفاعلات الدقيقة ليكتسب القالب حضورًا حيًّا من اليوم الأول.",
        nextSteps: [
            "تصميم تطبيق جوال مرافق لإدارة الفريق أثناء التنقل",
            "إنشاء نسخ مخصّصة لقطاعات محددة (التقنية المالية، الصحة، التعليم)",
            "بناء مكتبة مكوّنات تفاعلية إلى جانب نظام Figma",
        ],
    },
    munaaseb: {
        title: "مناسب",
        subtitle: "ابتكار مالي وخدمات مصرفية مفتوحة",
        category: "تصميم تجربة الاستخدام",
        industry: "التقنية المالية",
        role: "مصمم تجربة استخدام أول",
        duration: "8 أشهر",
        tags: [
            "تقنية مالية",
            "خدمات مصرفية مفتوحة",
            "تطبيق جوال",
            "الشرق الأوسط",
        ],
        overview:
            "مناسب منصة تقنية مالية سعودية تستخدم واجهات الخدمات المصرفية المفتوحة لمطابقة المنتجات المالية بذكاء — تربط المستخدم بأنسب منتجات الادخار والاستثمار والائتمان من البنوك السعودية بناءً على ملفه المالي الحقيقي.",
        problem:
            "يواجه المستهلك السعودي فيضًا من المعلومات عند اختيار منتج مالي. مع أكثر من 30 بنكًا تقدّم مئات المنتجات، يقضي المستخدم في المتوسط أكثر من 4 ساعات في البحث قبل اتخاذ قراره — وغالبًا ينتهي بمنتج لا يناسب احتياجه.",
        goal: "تصميم تجربة اكتشاف مالي بسهولة البحث في Google — بحيث يجد أي مستخدم سعودي المنتج المالي المناسب ويقارنه ويتقدّم له في أقل من 10 دقائق، بالاعتماد على بياناته المصرفية الحقيقية لتشغيل التوصيات.",
        researchInsights: [
            {
                title: "حاجز الثقة",
                description:
                    "72% ممن استُطلعوا قالوا إنهم لن يشاركوا بياناتهم المصرفية مع تطبيق طرف ثالث ما لم يفهموا بدقة أي بيانات يُطّلع عليها ولماذا.",
            },
            {
                title: "شلل المقارنة",
                description:
                    "المستخدمون الذين يقارنون منتجات مالية عبر 3 بنوك أو أكثر تخلّوا عن المهمة في 68% من الحالات بسبب اختلاف طريقة عرض المنتجات والمصطلحات.",
            },
            {
                title: "توقّع تجربة الجوال أولًا",
                description:
                    "91% من الفئة المستهدفة بين 25 و40 عامًا يتوقعون تجربة جوال أصيلة، وأشاروا إلى تطبيقات البنوك بوصفها واجهتهم المالية الأساسية.",
            },
        ],
        designProcess: {
            wireframes:
                "رسمت الرحلة الكاملة من موافقة الخدمات المصرفية المفتوحة حتى التقدّم للمنتج. صُمّم مسار الموافقة بمنهج الشفافية أولًا — كل إذن بيانات مشروح بلغة بسيطة بالعربية والإنجليزية.",
            userFlows:
                "صمّمت 3 رحلات أساسية: الإعداد الأول مع ربط البنك، واكتشاف المنتجات المخصّصة، والمقارنة ثم التقديم. اختُبرت كل رحلة مع 18 مستخدمًا في الرياض وجدة.",
            iterations:
                "أربع دورات تحسين ركّزت أساسًا على تجربة الموافقة (تقليل الخوف ورفع الثقة) وعلى تخطيط بطاقة التوصية (جعل البيانات المالية قابلة للمسح البصري بدل أن تكون مربكة).",
        },
        finalSolution: {
            description:
                "منصة تقنية مالية ثنائية اللغة (عربي/إنجليزي) مصمّمة للجوال أولًا، بمسار موافقة شفاف على الخدمات المصرفية المفتوحة، ومحرّك توصيات مخصّص يعرض درجة المطابقة، وأداة مقارنة توحّد مصطلحات المنتجات عبر كل البنوك السعودية.",
            highlights: [
                "مسار موافقة شفاف على الخدمات المصرفية المفتوحة بشرح مبسّط لكل إذن",
                "واجهة توصيات مخصّصة مع عرض مرئي لدرجة المطابقة",
                "نظام تصميم ثنائي الاتجاه (RTL/LTR) مبني بالكامل في Figma",
                "أداة مقارنة منتجات البنوك بمصطلحات موحّدة",
            ],
        },
        designDecisions: [
            {
                title: "الموافقة أولًا في بنية التجربة",
                description:
                    "جعل أذونات البيانات المصرفية صريحة ومفصّلة (لا مجمّعة) عالج حاجز الثقة الأول مباشرة — فمن رأى الأذونات مفصّلة وافق بمعدل 2.4 ضعف مقارنة بمن رأى طلب سماح عامًا.",
            },
            {
                title: "درجة المطابقة بدل الترتيب",
                description:
                    "بدل ترتيب المنتجات حسب نسبة الفائدة (وهو مؤشر لا يفهمه المستخدم تمامًا)، نعرض درجة مطابقة مخصّصة — فينتقل الإطار من «الأفضل في السوق» إلى «الأفضل لك».",
            },
            {
                title: "تصميم عربي أصيل",
                description:
                    "بدل عكس التخطيط الإنجليزي، صمّمنا النسخة العربية أصلًا — ما استلزم إعادة التفكير في التسلسل البصري ومواضع الأيقونات واتجاه القراءة من الصفر لجمهور يقرأ من اليمين إلى اليسار.",
            },
        ],
        outcomeMetrics: [
            "معدل الموافقة",
            "إتمام المهمة",
            "مؤشر الترشيح",
            "الانسحاب",
        ],
        outcomeDescriptions: [
            "تحسّن مقارنة بطلبات السماح العامة في اختبار A/B",
            "نسبة من أتمّوا اكتشاف المنتج في أقل من 10 دقائق",
            "مؤشر صافي الترشيح من مستخدمي النسخة التجريبية في الرياض",
            "انخفاض في التخلي عن مسار المقارنة",
        ],
        reflection:
            "غيّر مناسب طريقة تفكيري في الثقة داخل المنتجات الرقمية. الثقة ليست شعورًا — إنها سلسلة قرارات تصميمية إما أن تراكم الاطمئنان أو تبدّده. أعلى تغيير أثرًا في المشروع كله كان جعل شرح الأذونات محادثًا لا قانونيًا. في مشاريع التقنية المالية القادمة سأضع «تدقيق ثقة» ضمن عملية التصميم من الأسبوع الأول.",
        nextSteps: [
            "تصميم ميزة استباقية لمؤشر الصحة المالية مع رؤى شهرية",
            "التوسّع إلى مطابقة منتجات التأمين",
            "بناء متتبّع أهداف ادخار مرتبط بالمنتجات المطابَقة",
        ],
    },
    hala: {
        title: "هلا",
        subtitle: "رؤية تقنية وتوحيد المنتجات",
        category: "استراتيجية المنتج",
        industry: "التقنية",
        role: "قائد تصميم المنتج",
        duration: "10 أشهر",
        tags: ["استراتيجية المنتج", "ابتكار", "رؤية 2030", "جوال"],
        overview:
            "هلا شركة تقنية سعودية تمرّ بتحوّل كبير في منتجاتها بما يتوافق مع مبادرات التحول الرقمي في رؤية السعودية 2030. بصفتي قائد تصميم المنتج، عرّفت رؤية المنتج، وقدت استراتيجية التصميم عبر 3 مسارات عمل، وأعدت تصميم نقاط التماس الرقمية الأساسية لتقديم هلا بوصفها علامة تقنية متقدّمة.",
        problem:
            "كانت محفظة منتجات هلا مجزّأة — بنت فرق مختلفة منتجات بلغات تصميم متباينة، ومزايا متداخلة، وبلا نموذج مستخدم مشترك. اضطر المستخدمون للتنقل بين 3 تطبيقات منفصلة لإنجاز ما كان يجب أن يكون رحلة واحدة متصلة.",
        goal: "تعريف رؤية منتج موحّدة تدمج محفظة هلا المجزّأة في منظومة متماسكة، وتأسيس نظام تصميم يتوسّع عبر المنتجات، وتسليم إعادة تصميم للمنتج الرئيسي تعبّر عن تحوّل العلامة نحو التقنية أولًا.",
        researchInsights: [
            {
                title: "إحباط التجزئة",
                description:
                    "85% من مستخدمي هلا الحاليين لم يكونوا يعلمون بوجود تطبيقات متعددة للشركة — ومن اكتشفها أبدى حيرة في تحديد التطبيق المناسب لكل مهمة.",
            },
            {
                title: "تأخّر ثقة العلامة",
                description:
                    "أظهرت استطلاعات الإدراك حصول هلا على 2.1 من 5 في «تبدو كشركة تقنية حديثة» — أقل بكثير من منافسين سعوديين رغم تقارب المزايا.",
            },
            {
                title: "سقف المستخدم المتقدّم",
                description:
                    "بلغ المستخدمون المتقدّمون سقف المزايا خلال أسبوعين من بدء الاستخدام — ما يشير إلى حاجة بنية المنتج للعمق لا للاتساع فقط.",
            },
        ],
        designProcess: {
            wireframes:
                "أجريت تدقيقًا كاملًا للمنتجات الثلاثة، وربطت أكثر من 140 شاشة ببنية معلومات موحّدة. رسمت نموذج التنقل المدمج واختبرته مقابل النموذج المجزّأ مع 24 مستخدمًا حاليًا.",
            userFlows:
                "أعدت تصميم 8 رحلات أساسية عبر المنظومة الموحّدة، وأعطيت الأولوية لأكثر 3 رحلات استخدامًا (التعريف بالمنتج، وإنجاز المهمة الرئيسية، وإدارة الحساب) للإصدار الأول.",
            iterations:
                "اعتمدت إيقاع سبرنت تصميم أسبوعي على مدى 6 أشهر — 24 سبرنت إجمالًا. من أبرز التحوّلات: اعتماد تنقّل سفلي بدل قائمة الهامبرغر، وتبسيط لوحة البداية من 9 وحدات إلى 4.",
        },
        finalSolution: {
            description:
                "تصميم منظومة منتجات موحّدة بنظام تصميم مشترك (لغة تصميم هلا)، وبنية معلومات مدمجة، وإعادة تصميم للمنتج الرئيسي تعبّر عن طموح هلا التقني وتقلّل الاحتكاك في كل رحلة أساسية.",
            highlights: [
                "لغة تصميم هلا — نظام رموز مشترك ومكتبة مكوّنات وإرشادات",
                "بنية معلومات مدمجة تقلّل تنقّل المستخدم من 3 تطبيقات إلى واحد",
                "إعادة تصميم المنتج الرئيسي عبر أكثر من 60 شاشة",
                "خارطة طريق المنتج بوصفها مخرجًا تصميميًا استُخدم في جولة التمويل من الفئة B",
            ],
        },
        designDecisions: [
            {
                title: "تنقّل سفلي بدل قائمة الهامبرغر",
                description:
                    "أظهرت دراسات تتبّع النظر على الجوال أن المستخدم يقضي 1.8 ثانية باحثًا عن ميزة خلف الهامبرغر. التبويب السفلي يُبقي التنقل الأساسي ظاهرًا دائمًا، فانخفض زمن الوصول 60%.",
            },
            {
                title: "لوحة من 4 وحدات بدل شبكة المزايا",
                description:
                    "اختُبرت لوحة من 9 وحدات فكانت مرهقة ذهنيًا. تقليصها إلى 4 وحدات سياقية بناءً على أنماط الاستخدام رفع معدلات بدء المهام 44%.",
            },
            {
                title: "نظام رموز موحّد للعلامة",
                description:
                    "بدل إعادة تصميم هوية كل منتج على حدة، يعني نظام الرموز المشترك أن تحديث العلامة يسري على كل المنتجات دفعة واحدة — وهو أمر حاسم لشركة تخطّط لتوسّع سريع.",
            },
        ],
        outcomeMetrics: [
            "توحيد التطبيقات",
            "زمن التنقل",
            "شاشات مُسلّمة",
            "إدراك العلامة",
        ],
        outcomeDescriptions: [
            "منتجات وُحّدت في منظومة واحدة متماسكة",
            "انخفاض في زمن الوصول إلى الميزة عبر الرحلات الأساسية",
            "شاشات جاهزة للإنتاج ضمن نظام التصميم الموحّد",
            "تحسّن في درجة إدراك «شركة تقنية حديثة»",
        ],
        outcomeValues: ["3 إلى 1", null, null, "+1.9 نقطة"],
        reflection:
            "علّمني مشروع هلا أن أصعب مشكلة تصميمية ليست الواجهة — بل سياسات توحيد المنتجات. إقناع أصحاب القرار من 3 فرق منتج مختلفة بالاتفاق على لغة تصميم واحدة تطلّب من الإقناع والتيسير قدر ما تطلّب من حرفة التصميم. الدرس الأكبر: اجعل قرارات التصميم مسنودة بالبيانات، وأرِ أصحاب القرار ما يعيشه المستخدم فعلًا لا ما يظنون أنه يعيشه.",
        nextSteps: [
            "تصميم مستوى متقدّم للمستخدمين المحترفين بعمق أكبر في المزايا",
            "بناء تطبيق الويب المكمّل لمنظومة الجوال",
            "إعداد تدقيق لسهولة الوصول وخطة تحسين لكل الواجهات",
        ],
    },
    "sap-cloud-cx": {
        title: "SAP Cloud CX",
        subtitle: "نموذج أولي لتجربة عميل موحّدة",
        category: "تجربة استخدام مؤسسية",
        industry: "المؤسسات / إدارة العملاء",
        role: "قائد هندسة",
        duration: "4 أشهر",
        tags: ["مؤسسات", "إدارة عملاء", "SAP", "أعمال"],
        overview:
            "قدت تصميم تجربة الاستخدام لنموذج أولي يُظهر منظومة SAP Cloud CX بوصفها منصة متكاملة لتجربة العميل لدى عميل مؤسسي سعودي كبير — تغطي Sales Cloud وService Cloud وCommerce Cloud في تجربة واحدة متصلة من طرف إلى طرف.",
        problem:
            "تعمل فرق تجربة العميل في المؤسسات عبر أدوات منفصلة — مندوب المبيعات في نظام، وموظف الخدمة في آخر، وفريق التجارة في ثالث. هذه البنية المعزولة تُفقد سياق العميل عند كل تسليم، فتتدهور التجربة للعميل والموظف معًا.",
        goal: "إثبات أن SAP Cloud CX يمكن أن تعمل كمنصة ذكاء موحّدة عن العميل — يرى فيها أي عضو في الفريق رحلة العميل كاملة ويتصرف بناءً عليها لحظيًا — وتصميم التجربة التي تجعل هذا التكامل المعقّد تقنيًا بديهيًا في الاستخدام.",
        researchInsights: [
            {
                title: "ضياع السياق عند التسليم",
                description:
                    "أفاد موظفو الخدمة بأنهم يقضون 4.2 دقيقة وسطيًا في كل تفاعل بحثًا عن سياق جمعه فريق المبيعات — أي أكثر من ساعتين ضائعتين لكل موظف يوميًا.",
            },
            {
                title: "إرهاق الأدوات",
                description:
                    "استخدم أعضاء فرق تجربة العميل 6.4 أدوات مختلفة وسطيًا يوميًا — وحُدّد التنقل بين السياقات بوصفه السبب الأول للأخطاء والإرهاق.",
            },
            {
                title: "عمى التقارير",
                description:
                    "لا يوجد صاحب قرار واحد يرى مؤشرًا موحّدًا لتجربة العميل — المبيعات تتابع خط الفرص، والخدمة تتابع رضا العملاء، والتجارة تتابع التحويل، بلا مؤشر شمالي مشترك.",
            },
        ],
        designProcess: {
            wireframes:
                "رسمت رحلة العميل المؤسسي عبر 5 شخصيات (مندوب مبيعات، موظف خدمة، مدير حساب، مدير تجربة عميل، والعميل نفسه). ورسمت مخطط عرض «العميل 360» الموحّد الذي شكّل النسيج الرابط بين السحابات الثلاث.",
            userFlows:
                "صمّمت 6 مسارات عمل عابرة للسحابات، منها تسليم العميل المحتمل إلى الخدمة، وتصعيد الخدمة إلى بيع إضافي، ولوحة تجربة العميل التنفيذية. وتم التحقق من كل مسار مقابل قدرات التكامل التقنية في SAP.",
            iterations:
                "سبرنتان تصميميان رئيسيان مع مهندسي حلول SAP وأصحاب القرار لدى العميل. التحوّل الحاسم: الانتقال من 3 واجهات سحابية منفصلة إلى غلاف تطبيق موحّد مع تبديل سياقي بين الوحدات.",
        },
        finalSolution: {
            description:
                "تجربة غلاف موحّدة لـ SAP Cloud CX تضم شريطًا جانبيًا دائمًا لعرض «العميل 360»، ومحفّزات عمل عابرة للسحابات، ومركز قيادة تنفيذيًا لتجربة العميل — تُظهر قدرة SAP الكاملة في واجهة واحدة متماسكة.",
            highlights: [
                "شريط «العميل 360» الجانبي — سياق دائم عبر المبيعات والخدمة والتجارة",
                "محفّزات عمل عابرة للسحابات تتيح التصعيد والتسليم بنقرة واحدة",
                "مركز قيادة تنفيذي لتجربة العميل بمؤشرات موحّدة لحظية",
                "تصميم متوافق مع SAP Fiori يتكامل مع بيئات المؤسسة القائمة",
            ],
        },
        designDecisions: [
            {
                title: "شريط عميل جانبي دائم",
                description:
                    "وضع عرض «العميل 360» في شريط جانبي دائم بدل شاشة منفصلة يعني ألّا يفقد الموظف سياق العميل أثناء تنقّله بين المهام — ما يعالج أكبر نقطة ألم دون فرض تغيير في طريقة العمل.",
            },
            {
                title: "الالتزام بلغة تصميم Fiori",
                description:
                    "بدل تصميم واجهة مخصّصة، وسّعنا لغة تصميم SAP Fiori — ما قلّل احتكاك التبنّي المؤسسي بشكل كبير، لأن فرق تقنية المعلومات تستطيع نشرها في بيئات SAP القائمة دون تطوير مخصّص.",
            },
            {
                title: "لوحة موجّهة للفعل",
                description:
                    "تُظهر اللوحة التنفيذية الحالات الشاذة القابلة للتصرّف (ارتفاع في تذاكر الخدمة، أو تراجع في مؤشر الترشيح) بدل رسوم بيانية ساكنة — فينتقل قادة تجربة العميل من التقارير إلى اتخاذ القرار.",
            },
        ],
        outcomeMetrics: [
            "زمن تبديل السياق",
            "اعتماد النموذج",
            "مسارات مصمّمة",
            "زمن التسليم",
        ],
        outcomeDescriptions: [
            "انخفاض في الوقت المصروف للبحث عن سياق العميل",
            "نسبة موافقة أصحاب القرار في عرض العميل",
            "مسارات عمل مؤسسية عابرة للسحابات تم تسليمها",
            "تسليم متكامل من طرف إلى طرف ضمن جدول زمني ضاغط",
        ],
        outcomeValues: [null, null, null, "4 أشهر"],
        reflection:
            "تجربة الاستخدام المؤسسية تخصّص مختلف عن تجربة المستهلك — القيود أضيق (الامتثال، والبنية القائمة، وحوكمة تقنية المعلومات) والمستخدمون خبراء يقضون على الأداة أكثر من 8 ساعات يوميًا. أهم تحوّل هو التصميم للكفاءة والثقة قبل البهجة. المستخدم المؤسسي لا يريد مفاجآت في الواجهة — يريد أدوات متوقّعة يتقنها. النسخة القادمة ستستثمر أكثر في التنقل بلوحة المفاتيح واختصارات المحترفين.",
        nextSteps: [
            "تصميم تطبيق جوال مرافق لمندوبي المبيعات الميدانيين",
            "توسيع «العميل 360» بتوصيات الإجراء التالي المولّدة بالذكاء الاصطناعي",
            "بناء نسخة متوافقة مع معايير الوصول WCAG 2.1 AA",
        ],
    },
    "lean-technologies": {
        title: "Lean Technologies",
        subtitle: "تصميم بنية الخدمات المصرفية المفتوحة",
        category: "تصميم المنتجات",
        industry: "التقنية المالية / الخدمات المفتوحة",
        role: "مصمم منتجات",
        duration: "5 أشهر",
        tags: [
            "خدمات مصرفية مفتوحة",
            "أدوات المطورين",
            "واجهات برمجية",
            "الشرق الأوسط",
        ],
        overview:
            "Lean Technologies هي المزوّد الرائد لبنية الخدمات المصرفية المفتوحة في السعودية. صمّمت بوابة المطوّرين، ومسارات ربط الحسابات البنكية، وتجربة الموافقة للمستهلك التي تشغّل تكاملات الخدمات المفتوحة عبر المنظومة المصرفية السعودية.",
        problem:
            "واجه مطوّرو التقنية المالية المتكاملون مع البنوك السعودية تجربة مجزّأة وفقيرة التوثيق — يقضون أيامًا في إعداد يفترض أن يستغرق ساعات. وفي المقابل، عانت مسارات ربط الحسابات الموجّهة للمستهلك من ضعف التحويل بسبب لغة موافقة غامضة وخطوات مصادقة مليئة بالاحتكاك.",
        goal: "تصميم تجربة مطوّر تجعل التكامل مع واجهات الخدمات المصرفية المفتوحة السعودية بديهيًا كالتكامل مع Stripe — وتصميم مسار ربط بنكي للمستهلك يحقّق أعلى معدلات التحويل عبر جعل الموافقة شفافة وسريعة وجديرة بالثقة.",
        researchInsights: [
            {
                title: "احتكاك بداية المطوّر",
                description:
                    "استغرق المطوّرون المتكاملون مع واجهة Lean لأول مرة 3.2 أيام وسطيًا حتى أول طلب بيانات ناجح — وهو حاجز دفع 30% منهم للتخلي قبل الإطلاق.",
            },
            {
                title: "عجز الثقة لدى المستهلك",
                description:
                    "60% من المستهلكين السعوديين المستطلعين قالوا إنهم لن يربطوا حسابهم البنكي بتطبيق طرف ثالث — أساسًا خوفًا من وصول غير مصرّح به وغموض استخدام البيانات.",
            },
            {
                title: "تشتّت واجهات البنوك",
                description:
                    "لكل بنك سعودي مسار مصادقة مختلف تمامًا — فالمستخدم المتنقّل بين ربط وآخر يعيش انتقالات مفاجئة تُضعف ثقته بالتكامل ككل.",
            },
        ],
        designProcess: {
            wireframes:
                "رسمت رحلتين متوازيتين: رحلة تكامل المطوّر (من توليد مفتاح الواجهة حتى أول طلب بيانات) ورحلة ربط البنك للمستهلك (من طلب إذن التطبيق مرورًا بمصادقة البنك حتى الموافقة على البيانات).",
            userFlows:
                "صمّمت 4 رحلات للمطوّر (البدء، ودليل التكامل، والاختبار في بيئة تجريبية، وقائمة الإطلاق) و3 رحلات للمستهلك (اختيار البنك، والمصادقة، وإدارة الموافقات). واختُبرت الرحلتان مع مطوّرين ومستهلكين حقيقيين.",
            iterations:
                "مرّت رحلة المستهلك بخمس دورات — وكان التحدي التصميمي الأصعب توحيد التجربة عبر 12 نمط مصادقة بنكي مختلف مع الحفاظ على اتساق تجربة علامة Lean.",
        },
        finalSolution: {
            description:
                "إعادة تصميم بوابة المطوّرين بتوثيق تفاعلي للواجهات، ومعالج تكامل موجّه، وبيئة اختبار تجريبية — إلى جانب مسار ربط بنكي للمستهلك يحقّق تحويلًا رائدًا في السوق عبر تصميم موافقة قائم على الشفافية أولًا.",
            highlights: [
                "توثيق تفاعلي للواجهات بأمثلة كود حيّة بثلاث لغات",
                "معالج تكامل موجّه خفّض زمن أول طلب من 3.2 أيام إلى 4 ساعات",
                "مسار موافقة للمستهلك بشرح مبسّط لكل إذن",
                "واجهة ربط بنكي موحّدة تُطبّع 12 مسار مصادقة بنكي مختلف",
            ],
        },
        designDecisions: [
            {
                title: "لغة موافقة مبسّطة بدل الصياغة القانونية",
                description:
                    "استبدال النص القانوني للأذونات بشرح محادثي («نستطيع رؤية رصيد حسابك، لكننا لا نستطيع تحريك أموالك») رفع إتمام الربط لدى المستهلكين 3.1 أضعاف.",
            },
            {
                title: "كشف تدريجي في التوثيق",
                description:
                    "إخفاء خيارات الإعداد المتقدّمة خلف نمط «عرض المزيد» قلّل الحمل الذهني على المطوّر الجديد — فأتمّ 83% ممن رأوا العرض المبسّط أول تكامل لهم مقابل 47% في العرض الكامل.",
            },
            {
                title: "غلاف مصادقة موحّد",
                description:
                    "بدل تحويل المستخدم إلى واجهات مصادقة البنوك الخام، صمّمنا غلافًا بهوية Lean يوفّر تنقلًا متسقًا ومؤشر تقدّم ومعالجة أخطاء — أيًّا كان نظام مصادقة البنك تحته.",
            },
        ],
        outcomeMetrics: [
            "زمن التكامل",
            "تحويل المستخدمين",
            "بنوك مدعومة",
            "رضا المطورين",
        ],
        outcomeDescriptions: [
            "انخفاض في زمن وصول المطوّر إلى أول طلب واجهة",
            "تحسّن في معدل إتمام ربط الحساب البنكي",
            "بنوك سعودية بتجربة ربط موحّدة",
            "مؤشر صافي الترشيح من مجتمع المطوّرين",
        ],
        reflection:
            "أظهر لي Lean قوة تجربة استخدام الواجهات البرمجية — وهو تخصّص يقع عند تقاطع تجربة المطوّر وعلم نفس المستهلك. الفكرة التي غيّرت كل شيء هي أن ثقة المستهلك في مسار الخدمات المصرفية المفتوحة لا يكسبها تطبيق التقنية المالية، بل وضوح لحظة الربط نفسها. إتقان تلك اللحظة — الثواني الخمس التي يقرّر فيها المستخدم ربط بنكه — يساوي أكثر من أي ميزة لاحقة.",
        nextSteps: [
            "تصميم أداة مدمجة للخدمات المصرفية المفتوحة تُضمَّن في تطبيقات الطرف الثالث",
            "إنشاء بيئة تجريبية ذاتية الخدمة للمطوّرين ببيانات اختبار جاهزة",
            "بناء لوحة إدارة موافقات تتيح للمستهلك مراجعة الوصول وإلغاءه",
        ],
    },
}

// ../src/data/projects.ts
var PROJECTS = [
    {
        slug: "basebox",
        number: "01",
        /* Title, subtitle, industry and image realigned to the case study this
       entry actually contains. They previously named Al Rajhi Bank while every
       paragraph below described BaseBox — the contradiction is fixed here
       rather than translated into a second language. */
        title: "BaseBox",
        subtitle: "AI SaaS System Templates",
        category: "Product Design",
        industry: "SaaS",
        year: "2026",
        duration: "3 years",
        role: "Product & Design Lead",
        tools: ["Figma", "Next.js", "React", "Framer"],
        accent: "#0091FF",
        cardBg: "linear-gradient(148deg, #0A1628 0%, #0D1F3C 55%, #091422 100%)",
        highlightColor: "rgba(0,145,255,0.35)",
        image: ASSET_BASE + "/hero/basebox-dash.jpg",
        visual: "dashboard",
        tags: ["AI", "SaaS", "Design System", "Enterprise"],
        overview:
            "BaseBox is an enterprise-grade AI SaaS boilerplate that provides end-to-end system templates for rapid product innovation — from authentication to deployment pipelines. The goal was to create a design-forward foundation that teams could adopt in days, not months, reducing redundant groundwork across early-stage product teams.",
        problem:
            "Early-stage SaaS teams spend up to 40% of their initial sprint cycles re-building identical foundational systems — auth flows, onboarding, dashboards, billing, and settings. This creates significant time-to-market drag and leaves teams with inconsistent design quality across core product surfaces.",
        goal: "Design a cohesive, modular SaaS template system that could be adopted by any team regardless of industry vertical — reducing foundation setup from months to under a week while maintaining design excellence at every touchpoint.",
        researchInsights: [
            {
                title: "Setup Paralysis",
                description:
                    "8 out of 10 early-stage startups interviewed reported losing 6–12 weeks on foundational setup before touching core product problems.",
            },
            {
                title: "Design Inconsistency",
                description:
                    "Teams using component-less templates produced UI with 3× more visual inconsistencies in the first 3 months compared to teams using design systems.",
            },
            {
                title: "Onboarding Drop-off",
                description:
                    "60% of SaaS products lose new users in the first onboarding session due to poorly designed empty states and unclear activation flows.",
            },
        ],
        designProcess: {
            wireframes:
                "Starting with information architecture mapping, I wire-framed all primary surfaces: landing, auth, onboarding, main dashboard, settings, billing, and team management. Each screen was mapped to a user mental model rather than a developer data model.",
            userFlows:
                "Defined 4 core user journeys: new user activation, team invitation, feature discovery, and subscription management. Each flow was optimized for minimum friction, targeting under 3 taps for primary actions.",
            iterations:
                "3 major design iterations based on usability testing with 12 early adopters. Iteration 1 focused on layout hierarchy, Iteration 2 on onboarding clarity, and Iteration 3 on empty state design and progressive disclosure patterns.",
        },
        finalSolution: {
            description:
                "A comprehensive 40+ screen design system with modular components, pre-built user flows, and adaptive dark/light themes. Every surface ships with thoughtful empty states, error handling, and success patterns.",
            highlights: [
                "40+ production-ready screens covering all core SaaS surfaces",
                "Unified design token system with dark/light theme support",
                "Fully annotated Figma file with component variants and usage guidelines",
                "Interactive Framer prototype for stakeholder presentations",
            ],
        },
        designDecisions: [
            {
                title: "Sidebar over Top Navigation",
                description:
                    "A persistent left sidebar enables faster feature discovery and scales better as products add features — top navigation collapses under complexity while sidebars remain scannable.",
            },
            {
                title: "Progressive Onboarding over Full Completion",
                description:
                    "Rather than gating access behind full profile completion, users enter the product immediately with contextual prompts surfaced inline — reducing activation friction while nudging toward completeness.",
            },
            {
                title: "Token-Based Design System",
                description:
                    "Using semantic tokens (--color-surface, --color-primary) instead of hard-coded values means teams can retheme the entire product in hours, not days — critical for white-label use cases.",
            },
        ],
        outcomes: [
            {
                metric: "Setup Time",
                value: "−78%",
                description:
                    "Reduction in onboarding setup time for adopting teams",
            },
            {
                metric: "Teams Onboarded",
                value: "12+",
                description:
                    "Early-stage teams using BaseBox as their foundation",
            },
            {
                metric: "Screens Delivered",
                value: "40+",
                description:
                    "Production-ready design screens across all surfaces",
            },
            {
                metric: "Satisfaction",
                value: "4.8/5",
                description: "Average rating from adopting team leads",
            },
        ],
        reflection:
            "BaseBox taught me how to design for zero-context users — people who arrive at a product without any prior knowledge. The biggest insight was that great empty states are as important as great filled states. In the next iteration, I would invest more in animation and micro-interaction guidelines to give the template a stronger sense of life from day one.",
        nextSteps: [
            "Design a mobile companion app for team management on the go",
            "Create industry-specific variants (fintech, health, edtech)",
            "Build an interactive component library alongside the Figma system",
        ],
    },
    {
        slug: "munaaseb",
        number: "02",
        title: "Munaaseb",
        subtitle: "Fintech Innovation & Open Banking",
        category: "UX Design",
        industry: "Fintech",
        year: "2024",
        duration: "8 months",
        role: "Senior UX Designer",
        tools: ["Figma", "Protopie", "Confluence", "Maze"],
        accent: "#00C8A0",
        cardBg: "linear-gradient(148deg, #061A15 0%, #0A2820 55%, #071C18 100%)",
        highlightColor: "rgba(0,200,160,0.35)",
        image: ASSET_BASE + "/munasib.png",
        visual: "fintech",
        tags: ["Fintech", "Open Banking", "Mobile App", "MENA"],
        overview:
            "Munaaseb is a Saudi-based fintech platform that uses open banking APIs to deliver intelligent financial product matching — connecting users to the most suitable savings, investment, and credit products from across Saudi banks based on their real financial profile.",
        problem:
            "Saudi consumers face information overload when choosing financial products. With 30+ banks offering hundreds of products, the average user spends 4+ hours researching before making a financial decision — and still frequently ends up with a product that doesn't match their needs.",
        goal: "Design a financial discovery experience that feels as effortless as Google Search — where any Saudi user can find, compare, and apply for the right financial product in under 10 minutes, using their real banking data to power personalized recommendations.",
        researchInsights: [
            {
                title: "Trust Barrier",
                description:
                    "72% of surveyed users said they would not share banking data with a third party app unless they understood exactly what data was accessed and why.",
            },
            {
                title: "Comparison Paralysis",
                description:
                    "Users comparing financial products across 3+ banks abandoned the task 68% of the time due to inconsistent product presentation and terminology.",
            },
            {
                title: "Mobile-First Expectation",
                description:
                    "91% of target users in the 25-40 demographic expected a native mobile experience, citing banking apps as their primary financial interface.",
            },
        ],
        designProcess: {
            wireframes:
                "Mapped the full user journey from open banking consent through to product application. Wire-framed the consent flow with a transparency-first approach — every data permission explained in plain Arabic and English.",
            userFlows:
                "Designed 3 primary flows: first-time setup with bank connection, personalized product discovery, and product comparison + application. Each flow was tested with 18 users across Riyadh and Jeddah.",
            iterations:
                "4 rounds of iteration focused primarily on the consent UX (reducing fear and increasing trust) and the recommendation card layout (making financial data scannable rather than overwhelming).",
        },
        finalSolution: {
            description:
                "A bilingual (Arabic/English) mobile-first fintech platform with a permission-transparent open banking consent flow, AI-powered product matching, and a side-by-side comparison tool that normalizes product terminology across all Saudi banks.",
            highlights: [
                "Transparent open banking consent flow with plain-language permission explanations",
                "Personalized recommendation engine surface with match-score visualization",
                "Bilingual RTL/LTR design system built entirely in Figma",
                "Bank product comparison tool with normalized terminology",
            ],
        },
        designDecisions: [
            {
                title: "Consent-First Architecture",
                description:
                    "Making bank data permissions explicit and granular (not bundled) directly addressed the primary trust barrier — users who saw itemized permissions converted at 2.4× the rate of those shown a generic 'allow access' prompt.",
            },
            {
                title: "Match Score over Rankings",
                description:
                    "Instead of ranking products by interest rate (a metric users don't fully understand), we display a personalized match score — shifting the frame from 'best in market' to 'best for you'.",
            },
            {
                title: "RTL-Native Design",
                description:
                    "Rather than mirroring an LTR layout, we designed the Arabic version natively — which meant rethinking hierarchy, icon placement, and reading flow from scratch for an audience that reads right-to-left.",
            },
        ],
        outcomes: [
            {
                metric: "Consent Rate",
                value: "+240%",
                description:
                    "Improvement vs generic permission prompts in A/B test",
            },
            {
                metric: "Task Completion",
                value: "87%",
                description:
                    "Users completing product discovery in under 10 minutes",
            },
            {
                metric: "NPS Score",
                value: "71",
                description:
                    "Net promoter score from beta users in Riyadh pilot",
            },
            {
                metric: "Drop-off",
                value: "−52%",
                description: "Reduction in comparison flow abandonment",
            },
        ],
        reflection:
            "Munaaseb changed how I think about trust in digital products. Trust isn't a feeling — it's a series of design decisions that either accumulate or erode confidence. The single highest-impact change in the entire project was making permission explanations conversational rather than legal. In future fintech projects, I would build a dedicated 'trust audit' into the design process from week one.",
        nextSteps: [
            "Design a proactive financial health score feature with monthly insights",
            "Expand to insurance product matching",
            "Build a savings goal tracker tied to matched products",
        ],
    },
    {
        slug: "hala",
        number: "03",
        /* Same correction: the case study below is Hala's product consolidation,
       not Emkan's. No Hala asset exists in the repository, so this entry uses
       the built-in illustration rather than another company's screenshot. */
        title: "Hala",
        subtitle: "Tech Vision & Product Consolidation",
        category: "Product Strategy",
        industry: "Technology",
        year: "2023",
        duration: "10 months",
        role: "Product Design Lead",
        tools: ["Figma", "Miro", "FigJam", "Notion"],
        accent: "#FF6B35",
        cardBg: "linear-gradient(148deg, #1C0D06 0%, #2C1508 55%, #1A0B05 100%)",
        highlightColor: "rgba(255,107,53,0.35)",
        visual: "mobile",
        tags: ["Product Strategy", "Innovation", "Vision 2030", "Mobile"],
        overview:
            "Hala is a Saudi tech company undergoing a major product transformation in alignment with Saudi Vision 2030 digital initiatives. As Product Design Lead, I defined the product vision, led design strategy across 3 workstreams, and redesigned core digital touchpoints to position Hala as a tech-forward brand.",
        problem:
            "Hala's existing product portfolio was fragmented — different teams had built products with inconsistent design languages, overlapping features, and no shared user model. Users had to context-switch between 3 separate apps to accomplish what should have been one seamless journey.",
        goal: "Define a unified product vision that consolidates Hala's fragmented portfolio into a cohesive ecosystem, establish a design system that scales across products, and deliver a flagship redesign that signals the brand's tech-first transformation.",
        researchInsights: [
            {
                title: "Fragmentation Frustration",
                description:
                    "85% of existing Hala users were unaware that multiple Hala apps existed — and those who found them reported confusion about which app to use for which task.",
            },
            {
                title: "Brand Trust Lag",
                description:
                    "User perception surveys showed Hala scoring 2.1/5 on 'feels like a modern tech company' — significantly below Saudi competitors despite having comparable feature sets.",
            },
            {
                title: "Power User Ceiling",
                description:
                    "Advanced users hit a feature ceiling within 2 weeks of onboarding — indicating the product architecture needed depth, not just breadth.",
            },
        ],
        designProcess: {
            wireframes:
                "Conducted a full product audit across all 3 apps and mapped 140+ screens to a unified information architecture. Wire-framed the consolidated navigation model and tested it against the existing fragmented model with 24 existing users.",
            userFlows:
                "Redesigned 8 core user journeys across the unified product ecosystem. Prioritized the 3 highest-traffic flows (onboarding, primary task completion, and account management) for the first release.",
            iterations:
                "Used a weekly design sprint cadence over 6 months — 24 sprints total. Major pivots included adopting a bottom-tab navigation over the original hamburger menu and simplifying the home dashboard from 9 modules to 4.",
        },
        finalSolution: {
            description:
                "A unified product ecosystem design with a shared design system (Hala Design Language), a consolidated information architecture, and a flagship app redesign that communicates Hala's tech ambition while reducing user friction across every core flow.",
            highlights: [
                "Hala Design Language — shared token system, component library, and guidelines",
                "Consolidated IA reducing user context-switching from 3 apps to 1",
                "Flagship app redesign across 60+ screens",
                "Product roadmap design artifact used in Series B fundraising",
            ],
        },
        designDecisions: [
            {
                title: "Bottom Navigation over Hamburger Menu",
                description:
                    "Mobile eye-tracking studies showed users spending 1.8 seconds hunting for features behind a hamburger. Bottom tabs expose primary navigation persistently, reducing navigation time by 60%.",
            },
            {
                title: "4-Module Dashboard over Feature Grid",
                description:
                    "A 9-module dashboard tested as cognitively overwhelming. Reducing to 4 contextual modules based on usage patterns improved task initiation rates by 44%.",
            },
            {
                title: "Unified Brand Token System",
                description:
                    "Rather than rebranding each product separately, a shared token system means a single brand update cascades across all products — critical for a company planning rapid future expansion.",
            },
        ],
        outcomes: [
            {
                metric: "App Consolidation",
                value: "3 to 1",
                description:
                    "Products unified into a single coherent ecosystem",
            },
            {
                metric: "Navigation Time",
                value: "−60%",
                description:
                    "Reduction in time-to-feature across primary flows",
            },
            {
                metric: "Screens Delivered",
                value: "60+",
                description:
                    "Production-ready screens in the unified design system",
            },
            {
                metric: "Brand Perception",
                value: "+1.9pts",
                description:
                    "Improvement in 'modern tech company' perception score",
            },
        ],
        reflection:
            "The Hala project taught me that the hardest design problem isn't the interface — it's the politics of product consolidation. Getting stakeholders from 3 separate product teams to agree on a shared design language required as much persuasion and facilitation as it did design craft. The biggest lesson: make design decisions data-backed and show stakeholders what users actually experience, not what stakeholders think users experience.",
        nextSteps: [
            "Design the advanced power-user tier with expanded feature depth",
            "Build out the web application counterpart to the mobile ecosystem",
            "Create an accessibility audit and improvement plan for all surfaces",
        ],
    },
    {
        slug: "sap-cloud-cx",
        number: "04",
        /* And again: this is the SAP Cloud CX proof of concept, which is what the
       whole case study describes. */
        title: "SAP Cloud CX",
        subtitle: "Unified Customer Experience POC",
        category: "Enterprise UX",
        industry: "Enterprise / CRM",
        year: "2025",
        duration: "4 months",
        role: "Engineering Lead",
        tools: ["Figma", "SAP Fiori", "Axure", "Miro"],
        accent: "#0070D2",
        cardBg: "linear-gradient(148deg, #080E1C 0%, #0C1530 55%, #070C1A 100%)",
        highlightColor: "rgba(0,112,210,0.35)",
        visual: "enterprise",
        tags: ["Enterprise", "CRM", "SAP", "B2B"],
        overview:
            "Led UX design for a proof-of-concept demonstrating SAP's Cloud CX suite as a complete customer experience platform for a major Saudi enterprise client — covering Sales Cloud, Service Cloud, and Commerce Cloud in an integrated end-to-end experience.",
        problem:
            "Enterprise CX teams operate across disconnected tools — sales reps use one system, service agents use another, and the commerce team operates a third. This siloed architecture means customer context is lost at every handoff point, creating a degraded experience for both customers and employees.",
        goal: "Demonstrate that SAP Cloud CX can function as a unified customer intelligence platform — where any team member can see the full customer journey and act on it in real-time — and design the UX that makes this technically complex integration feel intuitive.",
        researchInsights: [
            {
                title: "Context Loss at Handoffs",
                description:
                    "Service agents reported spending an average of 4.2 minutes per interaction searching for context that sales had collected — adding up to over 2 hours of lost productivity per agent per day.",
            },
            {
                title: "Tool Fatigue",
                description:
                    "CX team members used an average of 6.4 different tools per day — with context switching identified as the primary driver of errors and burnout.",
            },
            {
                title: "Reporting Blindspot",
                description:
                    "No single stakeholder could see a unified CX metric — sales tracked pipeline, service tracked CSAT, and commerce tracked conversion, with no shared north star.",
            },
        ],
        designProcess: {
            wireframes:
                "Mapped the enterprise customer journey across 5 personas (sales rep, service agent, account manager, CX director, and customer). Wire-framed the unified customer 360 view that served as the connective tissue across all three clouds.",
            userFlows:
                "Designed 6 cross-cloud workflows including lead-to-service handoff, service-to-upsell escalation, and executive CX dashboard. Each flow was validated against SAP's technical integration capabilities.",
            iterations:
                "2 major design sprints with SAP solution architects and client stakeholders. Critical pivot: moving from 3 separate cloud UIs to a unified shell application with contextual module switching.",
        },
        finalSolution: {
            description:
                "A unified SAP Cloud CX shell experience featuring a persistent customer 360 sidebar, cross-cloud workflow triggers, and an executive CX command center — demonstrating SAP's full-stack CX capability in a single, coherent interface.",
            highlights: [
                "Customer 360 sidebar — persistent context across Sales, Service, and Commerce",
                "Cross-cloud action triggers enabling one-click escalation and handoff",
                "Executive CX Command Center with real-time unified metrics",
                "SAP Fiori-compliant design that integrates with existing enterprise deployment",
            ],
        },
        designDecisions: [
            {
                title: "Persistent Customer Sidebar",
                description:
                    "Placing the customer 360 view in a persistent sidebar rather than a separate screen means agents never lose customer context while switching between tasks — addressing the #1 pain point without requiring workflow changes.",
            },
            {
                title: "Fiori Design Language Compliance",
                description:
                    "Rather than designing a custom UI, we extended SAP Fiori's design language — which dramatically reduced enterprise adoption friction since IT teams could deploy it into existing SAP landscapes without custom development.",
            },
            {
                title: "Action-Oriented Dashboard",
                description:
                    "The executive dashboard surfaces actionable anomalies (a spike in service tickets, a dip in NPS) rather than passive charts — shifting CX leadership from reporting to decision-making.",
            },
        ],
        outcomes: [
            {
                metric: "Context Switch Time",
                value: "−74%",
                description: "Reduction in time spent finding customer context",
            },
            {
                metric: "POC Approval",
                value: "100%",
                description: "Stakeholder approval rate in client presentation",
            },
            {
                metric: "Workflows Designed",
                value: "6",
                description: "Cross-cloud enterprise workflows delivered",
            },
            {
                metric: "Time to POC",
                value: "4 months",
                description:
                    "Full end-to-end delivery under an aggressive timeline",
            },
        ],
        reflection:
            "Enterprise UX is a different discipline from consumer UX — the constraints are tighter (compliance, existing infrastructure, IT governance) and the users are experts who use tools for 8+ hours a day. The most important shift is designing for efficiency and trust over delight. An enterprise user doesn't want to be surprised by the UI — they want predictable tools they can master. The next version would invest more in keyboard navigation and power-user shortcuts.",
        nextSteps: [
            "Design the mobile field sales companion app",
            "Expand the customer 360 with AI-generated next-best-action recommendations",
            "Build an accessibility-compliant version meeting WCAG 2.1 AA standards",
        ],
    },
    {
        slug: "lean-technologies",
        number: "05",
        title: "Lean Technologies",
        subtitle: "Open Banking Infrastructure Design",
        category: "Product Design",
        industry: "Fintech / Open Banking",
        year: "2023",
        duration: "5 months",
        role: "Product Designer",
        tools: ["Figma", "Zeplin", "Confluence", "Postman"],
        accent: "#9B59B6",
        cardBg: "linear-gradient(148deg, #130C1C 0%, #1E1030 55%, #110A1A 100%)",
        highlightColor: "rgba(155,89,182,0.35)",
        visual: "network",
        tags: ["Open Banking", "Developer Tools", "API", "MENA"],
        overview:
            "Lean Technologies is Saudi Arabia's leading open banking infrastructure provider. I designed the developer portal, bank connection flows, and consumer consent UX that powers open banking integrations across the Saudi banking ecosystem.",
        problem:
            "Fintech developers integrating with Saudi banks faced a fragmented, documentation-poor experience — spending days on setup that should take hours. Meanwhile, consumer-facing bank connection flows had low conversion rates due to unclear consent language and friction-heavy authentication steps.",
        goal: "Design a developer experience that makes integrating Saudi open banking APIs as intuitive as integrating Stripe — and design a consumer bank connection flow that converts at best-in-class rates by making the consent process transparent, fast, and trustworthy.",
        researchInsights: [
            {
                title: "Developer Onboarding Friction",
                description:
                    "Developers integrating Lean's API for the first time took an average of 3.2 days to complete their first successful data request — a barrier that was causing 30% to abandon before going live.",
            },
            {
                title: "Consumer Trust Deficit",
                description:
                    "60% of Saudi consumers surveyed said they would not connect their bank account to a third-party app — primarily due to fear of unauthorized access and unclear data usage.",
            },
            {
                title: "Bank UI Fragmentation",
                description:
                    "Each Saudi bank had a completely different authentication flow — users moving between bank connections experienced jarring transitions that eroded confidence in the overall integration.",
            },
        ],
        designProcess: {
            wireframes:
                "Mapped two parallel journeys: the developer integration flow (from API key generation to first data call) and the consumer bank connection flow (from app permission request through bank authentication to data consent).",
            userFlows:
                "Designed 4 developer flows (onboarding, integration guide, sandbox testing, go-live checklist) and 3 consumer flows (bank selection, authentication, consent management). Both were tested with real developer and consumer participants.",
            iterations:
                "Consumer flow underwent 5 iterations — the most difficult design challenge was normalizing the UX across 12 different bank authentication patterns while maintaining a consistent Lean brand experience.",
        },
        finalSolution: {
            description:
                "A developer portal redesign featuring interactive API documentation, a guided integration wizard, and a sandbox environment — paired with a consumer bank connection flow that achieves industry-leading conversion through transparency-first consent design.",
            highlights: [
                "Interactive API documentation with live code examples in 3 languages",
                "Guided integration wizard reducing time-to-first-call from 3.2 days to 4 hours",
                "Consumer consent flow with plain-language permission explanations",
                "Universal bank connection UI that normalizes 12 different bank authentication flows",
            ],
        },
        designDecisions: [
            {
                title: "Plain-Language Consent over Legal Copy",
                description:
                    "Replacing legal permission text with conversational explanations ('We can see your account balance, but we cannot move your money') increased consumer connection completion by 3.1×.",
            },
            {
                title: "Progressive Disclosure in Documentation",
                description:
                    "Hiding advanced configuration options behind 'show more' patterns reduced cognitive overload for new developers — 83% of users who saw the simplified view completed their first integration vs 47% with the full view.",
            },
            {
                title: "Universal Auth Wrapper",
                description:
                    "Rather than passing users to raw bank authentication UIs, we designed a Lean-branded wrapper that provides consistent navigation, progress indication, and error recovery — regardless of which bank's authentication system is underneath.",
            },
        ],
        outcomes: [
            {
                metric: "Integration Time",
                value: "−87%",
                description: "Reduction in developer time-to-first-API-call",
            },
            {
                metric: "Consumer Conversion",
                value: "+210%",
                description: "Improvement in bank connection completion rate",
            },
            {
                metric: "Banks Supported",
                value: "12",
                description: "Saudi banks with normalized connection UX",
            },
            {
                metric: "Developer NPS",
                value: "68",
                description: "Net promoter score from developer community",
            },
        ],
        reflection:
            "Lean showed me the power of API UX — a discipline that exists at the intersection of developer experience and consumer psychology. The insight that changed everything was realizing that consumer trust in an open banking flow is earned not by the fintech app, but by the clarity of the connection moment itself. Designing that moment well — the 5 seconds where a user decides whether to connect their bank — is worth more than any downstream feature.",
        nextSteps: [
            "Design an embedded open banking widget for third-party app integration",
            "Create a self-serve developer sandbox with pre-populated test data",
            "Build a consent management dashboard for consumers to audit and revoke access",
        ],
    },
]
function getProject(slug) {
    return PROJECTS.find((p) => p.slug === slug)
}
function localizeProject(project, lang) {
    const ar = lang === "ar" ? PROJECT_AR[project.slug] : void 0
    if (!ar) return project
    return {
        ...project,
        title: ar.title,
        subtitle: ar.subtitle,
        category: ar.category,
        industry: ar.industry,
        role: ar.role,
        duration: ar.duration,
        tools: ar.tools ?? project.tools,
        tags: ar.tags,
        overview: ar.overview,
        problem: ar.problem,
        goal: ar.goal,
        researchInsights: ar.researchInsights,
        designProcess: ar.designProcess,
        finalSolution: ar.finalSolution,
        designDecisions: ar.designDecisions,
        outcomes: project.outcomes.map((o, i) => ({
            metric: ar.outcomeMetrics[i] ?? o.metric,
            value: ar.outcomeValues?.[i] ?? o.value,
            description: ar.outcomeDescriptions[i] ?? o.description,
        })),
        reflection: ar.reflection,
        nextSteps: ar.nextSteps,
    }
}

// ../src/config/careerServices.ts
var SERVICE_IDS = [
    "resumeReview",
    "resumeWriting",
    "publicSpeaking",
    "linkedinOptimization",
    "mvpPortfolio",
    "dashboardReporting",
    "completeBundle",
]
var LEMON_STORE_ORIGIN = "https://tryproduct-ai.lemonsqueezy.com"
var buy = (id) => `${LEMON_STORE_ORIGIN}/checkout/buy/${id}`
var CHECKOUT_ORIGINS = [LEMON_STORE_ORIGIN]
var SERVICES = {
    resumeReview: {
        status: "live",
        price: { usd: 5, sar: 19 },
        checkoutUrl: buy("ebc85fa5-caab-418d-9ff8-8653f88900b0"),
    },
    resumeWriting: {
        status: "live",
        price: { usd: 30, sar: 113 },
        checkoutUrl: buy("a1c570da-0e8a-4779-9c4b-d94ad454063b"),
    },
    publicSpeaking: {
        // Kept in the journey for its range and its photography; not for sale yet.
        status: "coming-soon",
        price: null,
        checkoutUrl: null,
    },
    linkedinOptimization: {
        status: "live",
        price: { usd: 30, sar: 113 },
        checkoutUrl: buy("252fa2d7-290f-492b-ae6f-999e587811a8"),
    },
    mvpPortfolio: {
        status: "live",
        price: { usd: 250, sar: 939 },
        checkoutUrl: buy("9e30b22c-9a8b-43de-8950-1e6e5b087f8c"),
    },
    dashboardReporting: {
        status: "live",
        price: { usd: 100, sar: 376 },
        checkoutUrl: buy("bd802235-43be-40e5-8135-c9bace789cb6"),
    },
    completeBundle: {
        status: "live",
        price: { usd: 399, sar: 1499 },
        checkoutUrl: buy("a5c2524f-ed9b-4993-8fc2-cd29331674bf"),
    },
}
var ANALYTICS_ID = {
    resumeReview: "resume_review",
    resumeWriting: "resume_writing",
    publicSpeaking: "public_speaking",
    linkedinOptimization: "linkedin",
    mvpPortfolio: "mvp_portfolio",
    dashboardReporting: "dashboard",
    completeBundle: "complete_bundle",
}
var MEETING_URL = "https://cal.com/turki-almalki/15min"
var CONTACT_URL = "/contact"
var INTAKE_URLS = {
    resumeReview: "https://tally.so/r/REPLACE_RESUME_REVIEW_INTAKE",
    resumeWriting: "https://tally.so/r/REPLACE_RESUME_WRITING_INTAKE",
    publicSpeaking: "https://tally.so/r/REPLACE_PUBLIC_SPEAKING_INTAKE",
    linkedinOptimization: "https://tally.so/r/REPLACE_LINKEDIN_INTAKE",
    mvpPortfolio: "https://tally.so/r/REPLACE_MVP_PORTFOLIO_INTAKE",
    dashboardReporting: "https://tally.so/r/REPLACE_DASHBOARD_INTAKE",
    completeBundle: "https://tally.so/r/REPLACE_COMPLETE_BUNDLE_INTAKE",
}
var INDIVIDUAL_TOTAL = SERVICE_IDS.filter(
    (id) => id !== "completeBundle"
).reduce(
    (acc, id) => {
        const p = SERVICES[id].price
        return p ? { usd: acc.usd + p.usd, sar: acc.sar + p.sar } : acc
    },
    { usd: 0, sar: 0 }
)

// ../src/data/careerServices.ts
var CAREER_SERVICES = [
    {
        id: "resumeReview",
        index: "01",
        name: { ar: "مراجعة السيرة الذاتية", en: "Resume Review" },
        headline: {
            ar: "اعرف وش اللي يحتاج تحسين في سيرتك.",
            en: "See what your CV is missing.",
        },
        outcome: {
            ar: "مراجعة صريحة تبيّن لك وش اللي يوقف سيرتك قبل ما توصل لأحد.",
            en: "An honest read of what stops your CV before a human ever sees it.",
        },
        delivery: { ar: "خلال 48 ساعة", en: "48 hours" },
        cta: { ar: "راجع سيرتي", en: "Review my CV" },
        ...SERVICES.resumeReview,
        intakeUrl: INTAKE_URLS.resumeReview,
    },
    {
        id: "resumeWriting",
        index: "02",
        name: { ar: "كتابة السيرة الذاتية", en: "Resume Writing" },
        headline: {
            ar: "خلّ خبرتك تظهر بشكل أقوى.",
            en: "Turn experience into impact.",
        },
        outcome: {
            ar: "إعادة كتابة كاملة، وكل سطر يوضّح وش الفرق اللي سويته.",
            en: "A full rewrite: every line says what changed because of you.",
        },
        delivery: { ar: "3–4 أيام عمل", en: "3–4 business days" },
        cta: { ar: "اكتب سيرتي", en: "Rewrite my CV" },
        ...SERVICES.resumeWriting,
        intakeUrl: INTAKE_URLS.resumeWriting,
    },
    {
        id: "publicSpeaking",
        index: "03",
        name: { ar: "الإلقاء والعروض", en: "Public Speaking" },
        headline: {
            ar: "اعرض بطريقة يتذكرونها.",
            en: "Speak so people remember.",
        },
        outcome: {
            ar: "خدمة لمساعدتك على تقديم أفكارك وعروضك بشكل أوضح وأكثر تأثيرًا.",
            en: "Presentation and speaking support designed to help you communicate with more confidence and impact.",
        },
        delivery: { ar: "جلسة 90 دقيقة", en: "90-minute session" },
        /* Not a buy label: this service is not for sale yet, so its action is the
       quiet interest link the coming-soon state renders instead. */
        cta: { ar: "مهتم بالخدمة؟ تواصل معي", en: "Interested? Contact me" },
        ...SERVICES.publicSpeaking,
        intakeUrl: INTAKE_URLS.publicSpeaking,
    },
    {
        id: "linkedinOptimization",
        index: "04",
        name: { ar: "تحسين لينكدإن", en: "LinkedIn Optimization" },
        headline: {
            ar: "خلّ ملفك أوضح،\nوأسهل للوصول.",
            en: "Be easier to find.\nHarder to forget.",
        },
        outcome: {
            ar: "ملف يوصّلك للفرصة الصح، مو لأي فرصة.",
            en: "A profile that surfaces for the right opportunity, not any opportunity.",
        },
        delivery: { ar: "3 أيام عمل", en: "3 business days" },
        cta: { ar: "حسّن ملفي", en: "Optimize my LinkedIn" },
        ...SERVICES.linkedinOptimization,
        intakeUrl: INTAKE_URLS.linkedinOptimization,
    },
    {
        id: "mvpPortfolio",
        index: "05",
        name: { ar: "بناء منتج أو موقع شخصي", en: "MVP / Portfolio Creation" },
        // "شيء" here needed an accusative it can't carry in this register, and the
        // isolated hamza opens a gap at display size. A concrete noun fixes both.
        headline: {
            ar: "خلّ فكرتك منتج شغّال.",
            en: "Turn your idea or experience into something real.",
        },
        outcome: {
            ar: "منتج أولي أو موقع شخصي — تصميم، وتطوير، ونشر.",
            en: "A working MVP or personal site — designed, built, shipped.",
        },
        delivery: { ar: "5–7 أيام عمل", en: "5–7 business days" },
        cta: { ar: "ابدأ المشروع", en: "Build my MVP / Portfolio" },
        ...SERVICES.mvpPortfolio,
        intakeUrl: INTAKE_URLS.mvpPortfolio,
    },
    {
        id: "dashboardReporting",
        index: "06",
        name: { ar: "التقارير ولوحات المتابعة", en: "Report & Dashboard" },
        headline: {
            ar: "خلّ بياناتك تعطيك قرار.",
            en: "Turn data into decisions.",
        },
        outcome: {
            ar: "تقارير ولوحات تختصر أرقامك الكثيرة في صورة واضحة.",
            en: "Professional reports and dashboards that turn complex information into a clear story.",
        },
        delivery: { ar: "5–7 أيام عمل", en: "5–7 business days" },
        cta: { ar: "ابدأ لوحتي", en: "Build my dashboard" },
        ...SERVICES.dashboardReporting,
        intakeUrl: INTAKE_URLS.dashboardReporting,
    },
]
var COMPLETE_BUNDLE = {
    id: "completeBundle",
    index: "07",
    name: { ar: "الباقة المتكاملة", en: "Complete Professional Package" },
    headline: {
        ar: "كل شيء،\nمربوط ببعضه.",
        en: "Everything. Working together.",
    },
    outcome: {
        ar: "السيرة، ولينكدإن، والعرض، والمنتج، واللوحة — قصة مهنية واحدة.",
        en: "CV, LinkedIn, speaking, product and reporting — one professional story.",
    },
    cta: { ar: "خذ الباقة كاملة", en: "Get the complete package" },
    ...SERVICES.completeBundle,
    individualTotal: INDIVIDUAL_TOTAL,
    intakeUrl: INTAKE_URLS.completeBundle,
}
var PRICE_RAIL = [
    ...CAREER_SERVICES.map((s) => ({
        index: s.index,
        name: s.name,
        price: s.price,
    })),
    {
        index: COMPLETE_BUNDLE.index,
        name: COMPLETE_BUNDLE.name,
        price: COMPLETE_BUNDLE.price,
    },
]
function formatPrice(price, lang) {
    return lang === "ar"
        ? `${price.sar.toLocaleString("en-US")} ريال`
        : `$${price.usd.toLocaleString("en-US")}`
}
var COMING_SOON = { ar: "قريبًا", en: "Coming Soon" }
function priceLabel(price, lang) {
    return price ? formatPrice(price, lang) : COMING_SOON[lang]
}
var TALK = {
    eyebrow: {
        ar: "غير متأكد من الخدمة المناسبة؟",
        en: "Not sure what you need?",
    },
    headline: {
        ar: "خلّنا نتكلم عن احتياجك.",
        en: "Let's talk about what you need.",
    },
    body: {
        ar: "شاركني وش تحتاج، وأساعدك في اختيار الخدمة المناسبة أو تحديد الحل الأنسب لك.",
        en: "Tell me what you're trying to achieve and I'll help you choose the right service — or suggest a custom approach.",
    },
    meeting: { ar: "احجز اجتماعًا معي", en: "Book a meeting" },
    contact: { ar: "تواصل معي", en: "Contact me" },
}

// ../src/config/contact.ts
var CONTACT = {
    /** Verified official email — agrees across Footer, /contact, and /about. */
    email: "turkialmalki202200@gmail.com",
    /**
     * Verified live LinkedIn URL (from Footer.tsx `SOCIAL_LINKS`).
     * See DISCREPANCY note above re: CareerObjects.tsx's unverified handle.
     */
    linkedinUrl: "https://www.linkedin.com/in/turki-almalki",
    /** Verified live GitHub URL (from Footer.tsx `SOCIAL_LINKS`). */
    githubUrl: "https://github.com/Turkialmalki",
    /** Canonical production site URL. No existing shared constant found. */
    siteUrl: "https://www.turkialmalki.com",
}

// ../src/i18n/translations.ts
var translations = {
    ar: {
        dir: "rtl",
        meta: {
            title: "تركي المالكي — قائد هندسة برمجيات ومستشار تقني",
            description:
                "الموقع الرسمي لتركي المالكي — قائد هندسة برمجيات ومستشار تقني معتمد، أساعد الشركات والمنشآت على بناء منتجات رقمية قابلة للتوسع وعالية الأثر.",
            servicesTitle: "الخدمات السريعة — تركي المالكي",
            servicesDescription:
                "اطلب استشارة تقنية، مراجعة كود، بناء MVP وغيرها من الخدمات الاحترافية مباشرة.",
        },
        nav: {
            home: "الرئيسية",
            career: "السيرة الذاتية",
            portfolio: "الأعمال",
            services: "الخدمات",
            about: "عنّي",
            blog: "المدونة",
            contact: "تواصل",
            journey: "الرحلة",
        },
        topbar: {
            /* the cabin window, which is the theme control */
            toggleTheme: "تبديل المظهر — اسحب ستارة النافذة",
            switchLanguage: "تغيير اللغة",
            /* the identity card */
            portraitAlt: "صورة تركي المالكي",
            openProfile: "افتح بطاقة التواصل",
            panelLabel: "بطاقة التواصل",
            closeProfile: "أغلق بطاقة التواصل",
            emailLabel: "راسلني",
            /* the booking action — opens the same Calendly page /contact links to */
            bookLabel: "احجز مكالمة",
        },
        hero: {
            eyebrow: "قائد هندسة برمجيات · مستشار تقني",
            greeting: "",
            name: "تركي",
            nameAccent: "المالكي",
            // identityRole: "مهندس ومنتج رقمي",
            positioning: "أحوّل الأفكار إلى منتجات رقمية كل يوم ... لأثرٍ يدوم",
            roleWords: ["المنتجات", "الابتكار"],
            description: "قائد هندسة برمجيات ومبتكر منتجات، أبني",
            descriptionStrong:
                "منتجات رقمية قابلة للتوسع، سهلة الاستخدام، وعالية الأثر.",
            ctaPrimary: "أعمالي",
            ctaSecondary: "شاهد أعمالي",
            viewPortfolio: "استعرض أعمالي",
            quickService: "اطلب خدمة سريعة",
            // analyzeCv: "حلّل سيرتك",
            yearsExperience: "سنوات خبرة",
            location: "الرياض، السعودية",
            trustBadges: [
                "‎+9 سنوات خبرة",
                "قائد فريق هندسي",
                "مستشار معتمد",
                "مستشار شركات ناشئة",
            ],
            monshaatTitle: "مستشار أعمال معتمد",
            monshaatBody:
                "أقدّم استشارات تقنية وإدارية رسمية لروّاد الأعمال عبر منصة الاستشارات التابعة لـ«منشآت» — الهيئة العامة للمنشآت الصغيرة والمتوسطة.",
            monshaatTag: "منصة منشآت للاستشارات",
            ihashTitle: "مدرّب معتمد",
            ihashBody:
                "أُدرّس هندسة البرمجيات والتقنية عبر منصة iHash+ التعليمية، وأنقل خبرة عملية من مشاريع حقيقية للمتدربين.",
            ihashTag: "منصة iHash+‎ التعليمية",
            viewCaseStudy: "عرض دراسة الحالة",
        },
        projectMeta: {
            country: "السعودية",
            categories: {
                banking: "تطبيقات بنكية",
                fintech: "تقنية مالية",
                government: "منصة حكومية",
                travel: "منصة سفر",
                platform: "منصة رقمية",
                social: "تطبيق اجتماعي",
            },
        },
        services: {
            heroTitle: "خدمات احترافية، بسرعة",
            heroHighlight: "وبجودة عالية",
            heroSubtitle:
                "اختر الخدمة التي تحتاجها، واحجزها خلال دقيقة. أتعامل مع كل طلب بنفس معايير الجودة التي أطبقها في المشاريع الكبرى.",
            requestService: "طلب الخدمة",
            startingFrom: "يبدأ من",
            sar: "ريال",
            duration: "المدة المتوقعة",
            customQuote: "حسب نطاق العمل",
            trustLine: "استجابة خلال أقل من 24 ساعة · دفع آمن · جودة مضمونة",
        },
        booking: {
            title: "طلب خدمة",
            name: "الاسم الكامل",
            phone: "رقم الجوال",
            email: "البريد الإلكتروني",
            company: "اسم الشركة (اختياري)",
            projectDescription: "وصف المشروع أو الطلب",
            budget: "الميزانية التقريبية",
            timeline: "الإطار الزمني المتوقع",
            contactMethod: "طريقة التواصل المفضلة",
            contactMethods: {
                whatsapp: "واتساب",
                call: "اتصال هاتفي",
                email: "بريد إلكتروني",
            },
            continueToPayment: "المتابعة للدفع",
            submitRequest: "إرسال الطلب",
            contactPromise:
                "سيتم التواصل معك خلال أقل من 24 ساعة لمناقشة تفاصيل المشروع.",
            expectedContact: "الوقت المتوقع للتواصل",
            requestReceived: "تم استلام طلبك بنجاح",
            close: "إغلاق",
            back: "رجوع",
            required: "هذا الحقل مطلوب",
            invalidEmail: "يرجى إدخال بريد إلكتروني صحيح",
            invalidPhone: "يرجى إدخال رقم جوال صحيح",
            totalPrice: "السعر",
            paymentNote:
                "سيتم تأكيد الدفع وإرسال التفاصيل عبر البريد الإلكتروني.",
        },
        sections: {
            featuredWork: "أعمال مختارة",
            metricsTitle: "أرقام تتحدث",
            faqTitle: "الأسئلة الشائعة",
            blogTitle: "من المدونة",
            readMore: "اقرأ المزيد",
            viewAll: "عرض الكل",
        },
        footer: {
            cta: "لنبنِ شيئًا عظيمًا معًا",
            getInTouch: "تواصل معي",
            rights: "جميع الحقوق محفوظة",
            madeWith: "صُنع بشغف في الرياض",
        },
        journey: {
            pill: "القيمة",
            title: "لماذا أنا؟",
            subtitle: "خبرة موثّقة، وأثر ملموس.",
            startupAria: "مشاريع ناشئة",
            impactTitle: "أكثر من 20 ورشة عمل",
            impactTitleLine2: "وأكثر من 1,000 ساعة استشارية",
            impactDesc:
                "عبر الخدمات المصرفية والتقنية المالية والشركات الناشئة والابتكار الحكومي — أساعد في بناء منتجات تنتقل من الفكرة إلى التنفيذ.",
            impactTags: ["قيادة هندسية", "بناء المنتجات", "عقلية الابتكار"],
            skillsLabel: "الأدوات التقنية",
            skillsTitle: "مهاراتي",
            skillsDesc:
                "ابتكار المنتجات، بناء MVP، التقنية المالية، وتجارب رقمية.",
        },
    },
    en: {
        dir: "ltr",
        meta: {
            title: "Turki Al-Malki — Engineering Leader & Technology Consultant",
            description:
                "Official website of Turki Al-Malki — engineering leader and certified technology consultant helping companies build scalable, high-impact digital products.",
            servicesTitle: "Quick Services — Turki Al-Malki",
            servicesDescription:
                "Request a technical consultation, code review, MVP build and more professional services instantly.",
        },
        nav: {
            home: "Home",
            career: "Career",
            portfolio: "Portfolio",
            services: "Services",
            about: "About",
            blog: "Blog",
            contact: "Contact",
            journey: "Journey",
        },
        topbar: {
            /* the cabin window, which is the theme control */
            toggleTheme: "Toggle theme — pull the window shade",
            switchLanguage: "Switch language",
            /* the identity card */
            portraitAlt: "Portrait of Turki Almalki",
            openProfile: "Open contact card",
            panelLabel: "Contact card",
            closeProfile: "Close contact card",
            emailLabel: "Email me",
            /* the booking action — opens the same Calendly page /contact links to */
            bookLabel: "Book a call",
        },
        hero: {
            eyebrow: "Engineering Leader · Technology Consultant",
            greeting: "Hello! 👋 I'm",
            name: "Turki Almalki",
            nameAccent: "Almalki",
            identityRole: "Engineer & Digital Product Builder",
            positioning:
                "I build digital products and turn ideas into experiences that work.",
            roleWords: ["Engineering", "Product", "AI", "Innovation"],
            description: "Engineering leader and product innovator building",
            descriptionStrong:
                "scalable, intuitive, and impactful digital products.",
            ctaPrimary: "My work",
            ctaSecondary: "View my work",
            viewPortfolio: "View Portfolio",
            quickService: "Request a Quick Service",
            analyzeCv: "Analyze your CV",
            yearsExperience: "Years Experience",
            location: "Riyadh, Saudi Arabia",
            trustBadges: [
                "9+ Years Experience",
                "Engineering Lead",
                "Certified Consultant",
                "Startup Advisor",
            ],
            monshaatTitle: "Official Business Consultant",
            monshaatBody:
                "I provide official business & technology consultations to entrepreneurs through the Monshaat Business Consultation Platform — Saudi SME General Authority.",
            monshaatTag: "Monshaat Consultation Platform",
            ihashTitle: "Official Instructor",
            ihashBody:
                "I teach software engineering and technology courses through the iHash+ learning platform, bringing real-world project experience to students.",
            ihashTag: "iHash+ Learning Platform",
            viewCaseStudy: "View Case Study",
        },
        projectMeta: {
            country: "Saudi Arabia",
            categories: {
                banking: "Mobile Banking",
                fintech: "Fintech",
                government: "Government Platform",
                travel: "Travel Platform",
                platform: "Digital Platform",
                social: "Social App",
            },
        },
        services: {
            heroTitle: "Professional services, fast",
            heroHighlight: "and world-class",
            heroSubtitle:
                "Pick the service you need and book it in under a minute. Every request gets the same quality bar I apply to enterprise projects.",
            requestService: "Request Service",
            startingFrom: "Starting from",
            sar: "SAR",
            duration: "Estimated duration",
            customQuote: "Scoped per project",
            trustLine:
                "Response within 24 hours · Secure payment · Quality guaranteed",
        },
        booking: {
            title: "Service Request",
            name: "Full name",
            phone: "Phone number",
            email: "Email address",
            company: "Company (optional)",
            projectDescription: "Project / request description",
            budget: "Approximate budget",
            timeline: "Expected timeline",
            contactMethod: "Preferred contact method",
            contactMethods: {
                whatsapp: "WhatsApp",
                call: "Phone call",
                email: "Email",
            },
            continueToPayment: "Continue to Payment",
            submitRequest: "Submit Request",
            contactPromise:
                "You will be contacted within 24 hours to discuss the project details.",
            expectedContact: "Expected contact within",
            requestReceived: "Your request has been received",
            close: "Close",
            back: "Back",
            required: "This field is required",
            invalidEmail: "Please enter a valid email address",
            invalidPhone: "Please enter a valid phone number",
            totalPrice: "Price",
            paymentNote:
                "Payment confirmation and details will be sent by email.",
        },
        sections: {
            featuredWork: "Featured Work",
            metricsTitle: "Numbers that speak",
            faqTitle: "Frequently Asked Questions",
            blogTitle: "From the Blog",
            readMore: "Read more",
            viewAll: "View all",
        },
        footer: {
            cta: "Let's build something great together",
            getInTouch: "Get in Touch",
            rights: "All rights reserved",
            madeWith: "Crafted with passion in Riyadh",
        },
        journey: {
            pill: "Value",
            title: "Why Me?",
            subtitle: "Backed by experience, driven by impact.",
            startupAria: "Startup ventures",
            impactTitle: "20+ Workshops",
            impactTitleLine2: "1,000+ Consultation Hours",
            impactDesc:
                "Across banking, fintech, startups, and government innovation — helping build products that move from idea to execution.",
            impactTags: [
                "Engineering Leadership",
                "Product Builder",
                "Innovation Mindset",
            ],
            skillsLabel: "Tech Stack",
            skillsTitle: "My Skills",
            skillsDesc:
                "Product innovation, MVP, fintech, and product experiences.",
        },
    },
}
var translations_default = translations
export {
    ANALYTICS_ID,
    ASSET_BASE,
    AWARDS,
    BUILDS,
    CAREER_SERVICES,
    CERTS,
    CHECKOUT_ORIGINS,
    COMING_SOON,
    COMPLETE_BUNDLE,
    CONTACT,
    CONTACT_URL,
    INDIVIDUAL_TOTAL,
    INTAKE_URLS,
    JOBS,
    LEMON_STORE_ORIGIN,
    MEETING_URL,
    PRICE_RAIL,
    PROJECTS,
    PROJECT_AR,
    SCHOOL,
    SERVICES,
    SERVICE_IDS,
    TALK,
    formatPrice,
    getProject,
    localizeProject,
    priceLabel,
    translations_default as translations,
}
