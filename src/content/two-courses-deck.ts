import type { Locale } from "@/lib/locale";

// The landing presentation about the two courses: why there are two stages, what stage I
// (agentic development) gives, the selection, and stage II (three years, up to production).
export type TwoCoursesDeck = {
  button: string;
  ui: { back: string; prev: string; next: string; fullscreen: string; of: string };
  cover: { kicker: string; title: string; lead: string; stage1: string; stage2: string };
  why: { kicker: string; title: string; items: { title: string; text: string }[] };
  stage1: { kicker: string; title: string; lead: string; facts: string[]; points: string[] };
  topics1: { kicker: string; title: string; groups: { title: string; items: string[] }[] };
  topics2: { kicker: string; title: string; groups: { title: string; items: string[] }[] };
  skills: { kicker: string; title: string; items: string[]; groups: { title: string; items: string[] }[] };
  selection: { kicker: string; title: string; lead: string; steps: string[] };
  stage2: { kicker: string; title: string; lead: string; years: { year: string; text: string; focus: string }[] };
  path: { kicker: string; title: string; steps: { label: string; text: string }[] };
  end: { kicker: string; title: string; lead: string; primary: string; secondary: string };
};

const ru: TwoCoursesDeck = {
  button: "Презентация",
  ui: { back: "На главную", prev: "Назад", next: "Далее", fullscreen: "Во весь экран", of: "из" },
  cover: {
    kicker: "Proto AI · два этапа",
    title: "От идеи до продакшена в два этапа",
    lead: "Сначала студент учится создавать продукты с ИИ-агентами. Затем лучшие проходят отбор и три года доводят свой продукт до продакшена.",
    stage1: "Этап I · агентная разработка",
    stage2: "Этап II · 3 года до продакшена",
  },
  why: {
    kicker: "Зачем два этапа",
    title: "Сначала навык, потом глубина",
    items: [
      { title: "Быстрый старт", text: "На первом этапе прототип собирает ИИ-агент: программировать заранее не нужно." },
      { title: "Осознанный выбор", text: "Студент видит, что ему интересно, и приходит на второй этап через отбор со своим прототипом." },
      { title: "Глубина", text: "Второй этап даёт инженерную базу, чтобы прототип стал настоящим продуктом." },
    ],
  },
  stage1: {
    kicker: "Этап I",
    title: "Proto AI: агентная разработка",
    lead: "Для студентов любой специальности: от проблемы в профессии до работающего прототипа.",
    facts: ["5 модулей", "36 часов", "любая специальность"],
    points: [
      "Найти живую проблему в своей профессии",
      "Поставить задачу ИИ-агенту и проверить его код",
      "Провести апробацию на реальных людях",
      "Защитить прототип с доказанной новизной",
    ],
  },
  topics1: {
    "kicker": "Основные темы · этап I",
    "title": "От проблемы к проверенному прототипу",
    "groups": [
      {
        "title": "Проблема и идея",
        "items": [
          "Потребности пользователей",
          "Поиск аналогов и новизна",
          "Техническое задание"
        ]
      },
      {
        "title": "ИИ и разработка",
        "items": [
          "LLM и промпты",
          "Работа с ИИ-агентом",
          "Проверка кода и прототип"
        ]
      },
      {
        "title": "Проверка и защита",
        "items": [
          "Апробация и обратная связь",
          "Стоимость, польза и риски",
          "Доказательства и защита"
        ]
      }
    ]
  },
  topics2: {
    "kicker": "Основные темы · этап II",
    "title": "Модули программы Proto AI Engineering",
    "groups": [
      {
        "title": "База",
        "items": [
          "Python и инженерная практика",
          "Математика для ИИ",
          "SQL и подготовка данных"
        ]
      },
      {
        "title": "Модели",
        "items": [
          "Машинное обучение",
          "Нейросети и LLM",
          "Промпты, RAG и инструменты"
        ]
      },
      {
        "title": "Надёжность",
        "items": [
          "Оценка качества моделей",
          "API, тесты и безопасность",
          "Мониторинг и продакшен"
        ]
      },
      { title: "Маркетинг", items: ["Аудитория и позиционирование", "Каналы продвижения", "Аналитика и рост продукта"] },
      { title: "Наука", items: ["Гипотезы и эксперименты", "Научная статья и публикация", "Гранты и исследовательский проект"] },
      { title: "Стартап", items: ["Бизнес-модель и рынок", "Акселераторы и инвестиции", "Питч и запуск стартапа"] }
    ]
  },
  skills: {
    kicker: "Этап I · основные темы",
    title: "От кастдева до своего продукта",
    groups: [
      { title: "Проблема и CustDev", items: ["Кастдев-интервью · The Mom Test", "JTBD и 5 «почему»", "Потребности и проверка гипотез"] },
      { title: "Идея и проектирование", items: ["Аналоги, новизна и права", "Baseline и метрики успеха", "Техническое задание и MVP"] },
      { title: "ИИ и агентная разработка", items: ["LLM, промпты и контекст", "ИИ-агенты и делегирование", "Codex, Git и архитектура"] },
      { title: "Прототип и надёжность", items: ["Проверка кода и тестирование", "Безопасность и личные данные", "Публикация и документация"] },
      { title: "Бэкенд и деплой", items: ["Сервер, API и база данных", "Деплой на серверы в Казахстане", "Безопасность, доступы и бэкапы"] },
      { title: "Pitch Day и защита", items: ["Питч-дек и живая демонстрация", "Защита и вопросы комиссии", "Командная работа и роли"] },
    ],
    items: [
      "Работать с ИИ-агентами как с командой",
      "Превращать проблему в техническое задание",
      "Проверять результат, а не верить ему",
      "Собирать и показывать прототип",
      "Считать стоимость и пользу решения",
      "Защищать идею перед комиссией",
    ],
  },
  selection: {
    kicker: "Отбор",
    title: "Дальше идут самые мотивированные",
    lead: "На второй этап студенты попадают по отбору: по результатам первого этапа и своему прототипу.",
    steps: ["Прототип и апробация", "Защита проекта", "Решение комиссии"],
  },
  stage2: {
    kicker: "Этап II",
    title: "Proto AI Engineering: три года до продакшена",
    lead: "От инженерной базы к своему продукту: технологии, маркетинг, наука и стартап в одном пути.",
    years: [
      { year: "1 год", text: "Python, инженерная практика, математика для ИИ и данные", focus: "Маркетинг: аудитория и позиционирование" },
      { year: "2 год", text: "Машинное обучение, нейросети и LLM, приложения на LLM", focus: "Наука: эксперименты, статьи и гранты" },
      { year: "3 год", text: "Оценка качества, продакшен и запуск продукта", focus: "Стартап: акселераторы, инвестиции и питч" },
    ],
  },
  path: {
    kicker: "Весь путь",
    title: "Один продукт от начала до конца",
    steps: [
      { label: "Этап I", text: "Прототип с ИИ-агентом" },
      { label: "Отбор", text: "Лучшие проекты" },
      { label: "Этап II", text: "3 года инженерии" },
      { label: "Продакшен", text: "Готовый продукт" },
    ],
  },
  end: {
    kicker: "Ваш ход",
    title: "Начните с первого этапа",
    lead: "Найдите проблему в своей профессии — и соберите первый прототип уже на этом курсе.",
    primary: "Начать обучение",
    secondary: "Смотреть программу",
  },
};

const kk: TwoCoursesDeck = {
  button: "Презентация",
  ui: { back: "Басты бетке", prev: "Артқа", next: "Әрі қарай", fullscreen: "Толық экран", of: "/" },
  cover: {
    kicker: "Proto AI · екі кезең",
    title: "Идеядан продакшенге дейін екі кезеңде",
    lead: "Алдымен студент ЖИ-агенттермен өнім жасауды үйренеді. Содан кейін үздіктер іріктеуден өтіп, үш жыл бойы өз өнімін продакшенге дейін жеткізеді.",
    stage1: "I кезең · агенттік әзірлеу",
    stage2: "II кезең · продакшенге дейін 3 жыл",
  },
  why: {
    kicker: "Неге екі кезең",
    title: "Алдымен дағды, кейін тереңдік",
    items: [
      { title: "Жылдам бастау", text: "Бірінші кезеңде прототипті ЖИ-агент жинайды: алдын ала бағдарламалау қажет емес." },
      { title: "Саналы таңдау", text: "Студент өзіне не қызық екенін көріп, екінші кезеңге іріктеу арқылы өз прототипімен келеді." },
      { title: "Тереңдік", text: "Екінші кезең прототип нағыз өнімге айналуы үшін инженерлік негіз береді." },
    ],
  },
  stage1: {
    kicker: "I кезең",
    title: "Proto AI: агенттік әзірлеу",
    lead: "Кез келген мамандық студенттеріне: кәсіптегі мәселеден жұмыс істейтін прототипке дейін.",
    facts: ["5 модуль", "36 сағат", "кез келген мамандық"],
    points: [
      "Кәсібіңіздегі өзекті мәселені табу",
      "ЖИ-агентке тапсырма беріп, оның кодын тексеру",
      "Нақты адамдармен апробация жүргізу",
      "Жаңалығы дәлелденген прототипті қорғау",
    ],
  },
  topics1: {
    "kicker": "Негізгі тақырыптар · I кезең",
    "title": "Мәселеден тексерілген прототипке",
    "groups": [
      {
        "title": "Мәселе және идея",
        "items": [
          "Пайдаланушы қажеттіліктері",
          "Баламалар мен жаңалық",
          "Техникалық тапсырма"
        ]
      },
      {
        "title": "ЖИ және әзірлеу",
        "items": [
          "LLM және промпттар",
          "ЖИ-агентпен жұмыс",
          "Кодты тексеру және прототип"
        ]
      },
      {
        "title": "Тексеру және қорғау",
        "items": [
          "Апробация және кері байланыс",
          "Құн, пайда және тәуекелдер",
          "Дәлелдер және қорғау"
        ]
      }
    ]
  },
  topics2: {
    "kicker": "Негізгі тақырыптар · II кезең",
    "title": "Proto AI Engineering бағдарламасының модульдері",
    "groups": [
      {
        "title": "Негіз",
        "items": [
          "Python және инженерлік тәжірибе",
          "ЖИ үшін математика",
          "SQL және деректерді дайындау"
        ]
      },
      {
        "title": "Модельдер",
        "items": [
          "Машиналық оқыту",
          "Нейрожелілер және LLM",
          "Промпттар, RAG және құралдар"
        ]
      },
      {
        "title": "Сенімділік",
        "items": [
          "Модель сапасын бағалау",
          "API, тесттер және қауіпсіздік",
          "Мониторинг және продакшен"
        ]
      },
      { title: "Маркетинг", items: ["Аудитория және позициялау", "Ілгерілету арналары", "Аналитика және өнімнің өсуі"] },
      { title: "Ғылым", items: ["Гипотезалар мен эксперименттер", "Ғылыми мақала және жарияланым", "Гранттар және зерттеу жобасы"] },
      { title: "Стартап", items: ["Бизнес-модель және нарық", "Акселераторлар, инвестициялар", "Питч және стартапты іске қосу"] }
    ]
  },
  skills: {
    kicker: "I кезең · негізгі тақырыптар",
    title: "Кастдевтен өз өніміңізге дейін",
    groups: [
      { title: "Мәселе және CustDev", items: ["Кастдев-сұхбат · The Mom Test", "JTBD және 5 «неге»", "Қажеттіліктер мен гипотезалар"] },
      { title: "Идея және жобалау", items: ["Баламалар, жаңалық және құқықтар", "Baseline және табыс метрикалары", "Техникалық тапсырма және MVP"] },
      { title: "ЖИ және агенттік әзірлеу", items: ["LLM, промпттар және контекст", "ЖИ-агенттер және міндеттерді бөлу", "Codex, Git және архитектура"] },
      { title: "Прототип және сенімділік", items: ["Кодты тексеру және тестілеу", "Қауіпсіздік және жеке деректер", "Жариялау және құжаттама"] },
      { title: "Бэкенд және деплой", items: ["Сервер, API және дерекқор", "Қазақстан серверлеріне деплой", "Қауіпсіздік, рұқсаттар, көшірмелер"] },
      { title: "Pitch Day және қорғау", items: ["Питч-дек және тікелей көрсетілім", "Қорғау, комиссия сұрақтары", "Командалық жұмыс және рөлдер"] },
    ],
    items: [
      "ЖИ-агенттермен команда ретінде жұмыс істеу",
      "Мәселені техникалық тапсырмаға айналдыру",
      "Нәтижеге сенбей, оны тексеру",
      "Прототипті жинап, көрсету",
      "Шешімнің құны мен пайдасын есептеу",
      "Идеяны комиссия алдында қорғау",
    ],
  },
  selection: {
    kicker: "Іріктеу",
    title: "Әрі қарай ең ынталылары өтеді",
    lead: "Екінші кезеңге студенттер іріктеу арқылы түседі: бірінші кезеңнің нәтижелері мен өз прототипі бойынша.",
    steps: ["Прототип және апробация", "Жобаны қорғау", "Комиссия шешімі"],
  },
  stage2: {
    kicker: "II кезең",
    title: "Proto AI Engineering: продакшенге дейін үш жыл",
    lead: "Инженерлік негізден өз өніміңізге: технология, маркетинг, ғылым және стартап бір жолда.",
    years: [
      { year: "1 жыл", text: "Python, инженерлік тәжірибе, ЖИ үшін математика және деректер", focus: "Маркетинг: аудитория және позициялау" },
      { year: "2 жыл", text: "Машиналық оқыту, нейрожелілер мен LLM, LLM қосымшалары", focus: "Ғылым: эксперименттер, мақалалар, гранттар" },
      { year: "3 жыл", text: "Сапаны бағалау, продакшен және өнімді іске қосу", focus: "Стартап: акселераторлар, инвестициялар, питч" },
    ],
  },
  path: {
    kicker: "Бүкіл жол",
    title: "Бір өнім басынан аяғына дейін",
    steps: [
      { label: "I кезең", text: "ЖИ-агентпен прототип" },
      { label: "Іріктеу", text: "Үздік жобалар" },
      { label: "II кезең", text: "3 жыл инженерия" },
      { label: "Продакшен", text: "Дайын өнім" },
    ],
  },
  end: {
    kicker: "Кезек сізде",
    title: "Бірінші кезеңнен бастаңыз",
    lead: "Кәсібіңіздегі мәселені тауып, алғашқы прототипті осы курста-ақ жинаңыз.",
    primary: "Оқуды бастау",
    secondary: "Бағдарламаны көру",
  },
};

const en: TwoCoursesDeck = {
  button: "Presentation",
  ui: { back: "Home", prev: "Back", next: "Next", fullscreen: "Full screen", of: "of" },
  cover: {
    kicker: "Proto AI · two stages",
    title: "From idea to production in two stages",
    lead: "First, students learn to build products with AI agents. Then the best are selected and spend three years taking their product to production.",
    stage1: "Stage I · agentic development",
    stage2: "Stage II · 3 years to production",
  },
  why: {
    kicker: "Why two stages",
    title: "Skill first, depth second",
    items: [
      { title: "Fast start", text: "In stage I an AI agent builds the prototype: no programming needed beforehand." },
      { title: "An informed choice", text: "Students see what interests them and come to stage II through selection with their own prototype." },
      { title: "Depth", text: "Stage II gives the engineering base that turns a prototype into a real product." },
    ],
  },
  stage1: {
    kicker: "Stage I",
    title: "Proto AI: agentic development",
    lead: "For students of any major: from a problem in their profession to a working prototype.",
    facts: ["5 modules", "36 hours", "any major"],
    points: [
      "Find a real problem in your profession",
      "Brief an AI agent and check its code",
      "Run a pilot with real people",
      "Defend a prototype with proven novelty",
    ],
  },
  topics1: {
    "kicker": "Core topics · stage I",
    "title": "From a problem to a tested prototype",
    "groups": [
      {
        "title": "Problem and idea",
        "items": [
          "User needs",
          "Alternatives and novelty",
          "Technical specification"
        ]
      },
      {
        "title": "AI and development",
        "items": [
          "LLMs and prompts",
          "Working with an AI agent",
          "Code review and prototype"
        ]
      },
      {
        "title": "Testing and defence",
        "items": [
          "Pilot and feedback",
          "Cost, value and risks",
          "Evidence and project defence"
        ]
      }
    ]
  },
  topics2: {
    "kicker": "Core topics · stage II",
    "title": "Proto AI Engineering programme modules",
    "groups": [
      {
        "title": "Foundations",
        "items": [
          "Python and engineering practice",
          "Mathematics for AI",
          "SQL and data preparation"
        ]
      },
      {
        "title": "Models",
        "items": [
          "Machine learning",
          "Neural networks and LLMs",
          "Prompts, RAG and tools"
        ]
      },
      {
        "title": "Reliability",
        "items": [
          "Model quality evaluation",
          "APIs, tests and security",
          "Monitoring and production"
        ]
      },
      { title: "Marketing", items: ["Audience and positioning", "Promotion channels", "Analytics and product growth"] },
      { title: "Science", items: ["Hypotheses and experiments", "Research paper and publication", "Grants and research projects"] },
      { title: "Startup", items: ["Business model and market", "Accelerators and investment", "Pitch and startup launch"] }
    ]
  },
  skills: {
    kicker: "Stage I · core topics",
    title: "From customer discovery to a product",
    groups: [
      { title: "Problem and CustDev", items: ["Discovery interviews · The Mom Test", "JTBD and the 5 whys", "User needs and hypothesis testing"] },
      { title: "Idea and design", items: ["Alternatives, novelty and IP rights", "Baseline and success metrics", "Technical specification and MVP"] },
      { title: "AI and agentic development", items: ["LLMs, prompts and context", "AI agents and delegation", "Codex, Git and architecture"] },
      { title: "Prototype and reliability", items: ["Code review and testing", "Safety and personal data", "Deployment and documentation"] },
      { title: "Backend and deployment", items: ["Server, APIs and database", "Deployment to Kazakhstan servers", "Security, access and backups"] },
      { title: "Pitch Day and defence", items: ["Pitch deck and live demo", "Defence and panel questions", "Teamwork and project roles"] },
    ],
    items: [
      "Work with AI agents as a team",
      "Turn a problem into a specification",
      "Check results instead of trusting them",
      "Build and demo a prototype",
      "Weigh a solution's cost and value",
      "Defend an idea before a panel",
    ],
  },
  selection: {
    kicker: "Selection",
    title: "The most motivated go on",
    lead: "Students enter stage II by selection, based on their stage I results and their prototype.",
    steps: ["Prototype and pilot", "Project defence", "Panel decision"],
  },
  stage2: {
    kicker: "Stage II",
    title: "Proto AI Engineering: three years to production",
    lead: "From engineering foundations to your product: technology, marketing, science and startup on one path.",
    years: [
      { year: "Year 1", text: "Python, engineering practice, maths for AI and data", focus: "Marketing: audience and positioning" },
      { year: "Year 2", text: "Machine learning, neural networks and LLMs, LLM applications", focus: "Science: experiments, papers and grants" },
      { year: "Year 3", text: "Evaluating quality, production and product launch", focus: "Startup: accelerators, investment and pitch" },
    ],
  },
  path: {
    kicker: "The whole path",
    title: "One product from start to finish",
    steps: [
      { label: "Stage I", text: "Prototype with an AI agent" },
      { label: "Selection", text: "The best projects" },
      { label: "Stage II", text: "3 years of engineering" },
      { label: "Production", text: "A finished product" },
    ],
  },
  end: {
    kicker: "Your move",
    title: "Start with stage I",
    lead: "Find a problem in your profession and build your first prototype in this very course.",
    primary: "Start learning",
    secondary: "See the programme",
  },
};

const uz: TwoCoursesDeck = {
  button: "Taqdimot",
  ui: { back: "Bosh sahifa", prev: "Orqaga", next: "Keyingi", fullscreen: "Toʻliq ekran", of: "/" },
  cover: {
    kicker: "Proto AI · ikki bosqich",
    title: "Gʻoyadan ishlab chiqarishgacha ikki bosqichda",
    lead: "Avval talaba SI-agentlar bilan mahsulot yaratishni oʻrganadi. Soʻng eng yaxshilari saralashdan oʻtib, uch yil davomida oʻz mahsulotini ishlab chiqarishgacha yetkazadi.",
    stage1: "I bosqich · agentli ishlab chiqish",
    stage2: "II bosqich · ishlab chiqarishgacha 3 yil",
  },
  why: {
    kicker: "Nega ikki bosqich",
    title: "Avval koʻnikma, keyin chuqurlik",
    items: [
      { title: "Tez start", text: "Birinchi bosqichda prototipni SI-agent yigʻadi: oldindan dasturlash shart emas." },
      { title: "Ongli tanlov", text: "Talaba nima qiziqligini koʻradi va ikkinchi bosqichga saralash orqali oʻz prototipi bilan keladi." },
      { title: "Chuqurlik", text: "Ikkinchi bosqich prototip haqiqiy mahsulotga aylanishi uchun muhandislik asosini beradi." },
    ],
  },
  stage1: {
    kicker: "I bosqich",
    title: "Proto AI: agentli ishlab chiqish",
    lead: "Har qanday mutaxassislik talabalari uchun: kasbdagi muammodan ishlaydigan prototipgacha.",
    facts: ["5 modul", "36 soat", "har qanday mutaxassislik"],
    points: [
      "Kasbingizdagi dolzarb muammoni topish",
      "SI-agentga vazifa berish va uning kodini tekshirish",
      "Haqiqiy odamlar bilan aprobatsiya oʻtkazish",
      "Yangiligi isbotlangan prototipni himoya qilish",
    ],
  },
  topics1: {
    "kicker": "Asosiy mavzular · I bosqich",
    "title": "Muammodan tekshirilgan prototipgacha",
    "groups": [
      {
        "title": "Muammo va gʻoya",
        "items": [
          "Foydalanuvchi ehtiyojlari",
          "Analoglar va yangilik",
          "Texnik topshiriq"
        ]
      },
      {
        "title": "SI va ishlab chiqish",
        "items": [
          "LLM va promptlar",
          "SI-agent bilan ishlash",
          "Kodni tekshirish va prototip"
        ]
      },
      {
        "title": "Tekshirish va himoya",
        "items": [
          "Aprobatsiya va fikr-mulohaza",
          "Narx, foyda va xavflar",
          "Dalillar va loyiha himoyasi"
        ]
      }
    ]
  },
  topics2: {
    "kicker": "Asosiy mavzular · II bosqich",
    "title": "Proto AI Engineering dasturining modullari",
    "groups": [
      {
        "title": "Asos",
        "items": [
          "Python va muhandislik amaliyoti",
          "SI uchun matematika",
          "SQL va maʼlumotlarni tayyorlash"
        ]
      },
      {
        "title": "Modellar",
        "items": [
          "Mashinali oʻqitish",
          "Neyron tarmoqlar va LLM",
          "Promptlar, RAG va vositalar"
        ]
      },
      {
        "title": "Ishonchlilik",
        "items": [
          "Model sifatini baholash",
          "API, testlar va xavfsizlik",
          "Monitoring va ishlab chiqarish"
        ]
      },
      { title: "Marketing", items: ["Auditoriya va pozitsiyalash", "Targʻibot kanallari", "Tahlil va mahsulot oʻsishi"] },
      { title: "Ilm-fan", items: ["Gipotezalar va tajribalar", "Ilmiy maqola va nashr", "Grantlar va tadqiqot loyihasi"] },
      { title: "Startap", items: ["Biznes-model va bozor", "Akseleratorlar va investitsiyalar", "Pitch va startapni ishga tushirish"] }
    ]
  },
  skills: {
    kicker: "I bosqich · asosiy mavzular",
    title: "Kastdevdan oʻz mahsulotingizgacha",
    groups: [
      { title: "Muammo va CustDev", items: ["Kastdev intervyusi · The Mom Test", "JTBD va 5 «nega»", "Ehtiyojlar va gipotezani tekshirish"] },
      { title: "Gʻoya va loyihalash", items: ["Analoglar, yangilik va huquqlar", "Baseline va muvaffaqiyat mezonlari", "Texnik topshiriq va MVP"] },
      { title: "SI va agentli ishlab chiqish", items: ["LLM, promptlar va kontekst", "SI-agentlar va vazifa taqsimoti", "Codex, Git va arxitektura"] },
      { title: "Prototip va ishonchlilik", items: ["Kodni tekshirish va testlash", "Xavfsizlik va shaxsiy maʼlumotlar", "Nashr qilish va hujjatlar"] },
      { title: "Bekend va deploy", items: ["Server, API va maʼlumotlar bazasi", "Qozogʻiston serverlariga deploy", "Xavfsizlik, ruxsatlar va zaxira"] },
      { title: "Pitch Day va himoya", items: ["Pitch-dek va jonli namoyish", "Himoya va komissiya savollari", "Jamoaviy ish va loyiha rollari"] },
    ],
    items: [
      "SI-agentlar bilan jamoa kabi ishlash",
      "Muammoni texnik topshiriqqa aylantirish",
      "Natijaga ishonmay, uni tekshirish",
      "Prototipni yigʻish va koʻrsatish",
      "Yechimning narxi va foydasini hisoblash",
      "Gʻoyani komissiya oldida himoya qilish",
    ],
  },
  selection: {
    kicker: "Saralash",
    title: "Eng gʻayratlilari davom etadi",
    lead: "Ikkinchi bosqichga talabalar saralash orqali kiradi: birinchi bosqich natijalari va oʻz prototipi boʻyicha.",
    steps: ["Prototip va aprobatsiya", "Loyiha himoyasi", "Komissiya qarori"],
  },
  stage2: {
    kicker: "II bosqich",
    title: "Proto AI Engineering: ishlab chiqarishgacha uch yil",
    lead: "Muhandislik asosidan oʻz mahsulotingizgacha: texnologiya, marketing, ilm-fan va startap bir yoʻlda.",
    years: [
      { year: "1-yil", text: "Python, muhandislik amaliyoti, SI uchun matematika va maʼlumotlar", focus: "Marketing: auditoriya va pozitsiyalash" },
      { year: "2-yil", text: "Mashinali oʻqitish, neyron tarmoqlar va LLM, LLM ilovalari", focus: "Ilm-fan: tajribalar, maqolalar va grantlar" },
      { year: "3-yil", text: "Sifatni baholash, ishlab chiqarish va mahsulotni ishga tushirish", focus: "Startap: akseleratorlar, investitsiya va pitch" },
    ],
  },
  path: {
    kicker: "Butun yoʻl",
    title: "Bitta mahsulot boshidan oxirigacha",
    steps: [
      { label: "I bosqich", text: "SI-agent bilan prototip" },
      { label: "Saralash", text: "Eng yaxshi loyihalar" },
      { label: "II bosqich", text: "3 yil muhandislik" },
      { label: "Ishlab chiqarish", text: "Tayyor mahsulot" },
    ],
  },
  end: {
    kicker: "Navbat sizda",
    title: "Birinchi bosqichdan boshlang",
    lead: "Kasbingizdagi muammoni toping va birinchi prototipni shu kursning oʻzida yigʻing.",
    primary: "Oʻqishni boshlash",
    secondary: "Dasturni koʻrish",
  },
};

const ky: TwoCoursesDeck = {
  button: "Презентация",
  ui: { back: "Башкы бет", prev: "Артка", next: "Кийинки", fullscreen: "Толук экран", of: "/" },
  cover: {
    kicker: "Proto AI · эки баскыч",
    title: "Идеядан продакшенге чейин эки баскычта",
    lead: "Адегенде студент ЖИ-агенттер менен продукт түзүүнү үйрөнөт. Андан кийин мыктылар тандоодон өтүп, үч жыл бою өз продуктусун продакшенге чейин жеткирет.",
    stage1: "I баскыч · агенттик иштеп чыгуу",
    stage2: "II баскыч · продакшенге чейин 3 жыл",
  },
  why: {
    kicker: "Эмне үчүн эки баскыч",
    title: "Адегенде көндүм, андан соң тереңдик",
    items: [
      { title: "Тез баштоо", text: "Биринчи баскычта прототипти ЖИ-агент чогултат: алдын ала программалоо керек эмес." },
      { title: "Аң-сезимдүү тандоо", text: "Студент эмне кызык экенин көрүп, экинчи баскычка тандоо аркылуу өз прототиби менен келет." },
      { title: "Тереңдик", text: "Экинчи баскыч прототип чыныгы продуктка айланышы үчүн инженердик негиз берет." },
    ],
  },
  stage1: {
    kicker: "I баскыч",
    title: "Proto AI: агенттик иштеп чыгуу",
    lead: "Каалаган адистиктин студенттери үчүн: кесиптеги көйгөйдөн иштеген прототипке чейин.",
    facts: ["5 модуль", "36 саат", "каалаган адистик"],
    points: [
      "Кесибиңиздеги актуалдуу көйгөйдү табуу",
      "ЖИ-агентке тапшырма берип, анын кодун текшерүү",
      "Чыныгы адамдар менен апробация өткөрүү",
      "Жаңылыгы далилденген прототипти коргоо",
    ],
  },
  topics1: {
    "kicker": "Негизги темалар · I баскыч",
    "title": "Көйгөйдөн текшерилген прототипке",
    "groups": [
      {
        "title": "Көйгөй жана идея",
        "items": [
          "Колдонуучунун муктаждыктары",
          "Аналогдор жана жаңылык",
          "Техникалык тапшырма"
        ]
      },
      {
        "title": "ЖИ жана иштеп чыгуу",
        "items": [
          "LLM жана промпттор",
          "ЖИ-агент менен иштөө",
          "Кодду текшерүү жана прототип"
        ]
      },
      {
        "title": "Текшерүү жана коргоо",
        "items": [
          "Апробация жана пикирлер",
          "Баа, пайда жана тобокелдиктер",
          "Далилдер жана долбоорду коргоо"
        ]
      }
    ]
  },
  topics2: {
    "kicker": "Негизги темалар · II баскыч",
    "title": "Proto AI Engineering программасынын модулдары",
    "groups": [
      {
        "title": "Негиз",
        "items": [
          "Python жана инженердик практика",
          "ЖИ үчүн математика",
          "SQL жана маалыматты даярдоо"
        ]
      },
      {
        "title": "Моделдер",
        "items": [
          "Машиналык окутуу",
          "Нейрон тармактар жана LLM",
          "Промпттор, RAG жана куралдар"
        ]
      },
      {
        "title": "Ишенимдүүлүк",
        "items": [
          "Моделдин сапатын баалоо",
          "API, тесттер жана коопсуздук",
          "Мониторинг жана продакшен"
        ]
      },
      { title: "Маркетинг", items: ["Аудитория жана позициялоо", "Илгерилетүү каналдары", "Аналитика жана продукттун өсүшү"] },
      { title: "Илим", items: ["Гипотезалар жана эксперименттер", "Илимий макала жана жарыялоо", "Гранттар жана изилдөө долбоору"] },
      { title: "Стартап", items: ["Бизнес-модель жана рынок", "Акселераторлор, инвестициялар", "Питч жана стартапты баштоо"] }
    ]
  },
  skills: {
    kicker: "I баскыч · негизги темалар",
    title: "Кастдевден өз продуктуңузга чейин",
    groups: [
      { title: "Көйгөй жана CustDev", items: ["Кастдев-маек · The Mom Test", "JTBD жана 5 «эмне үчүн»", "Муктаждыктар жана гипотезалар"] },
      { title: "Идея жана долбоорлоо", items: ["Аналогдор, жаңылык жана укуктар", "Baseline жана ийгилик метрикалары", "Техникалык тапшырма жана MVP"] },
      { title: "ЖИ жана агенттик иштеп чыгуу", items: ["LLM, промпттор жана контекст", "ЖИ-агенттер жана тапшырма бөлүшүү", "Codex, Git жана архитектура"] },
      { title: "Прототип жана ишенимдүүлүк", items: ["Кодду текшерүү жана тесттер", "Коопсуздук жана жеке маалымат", "Жарыялоо жана документтер"] },
      { title: "Бэкенд жана деплой", items: ["Сервер, API, маалымат базасы", "Казакстан серверлерине деплой", "Коопсуздук, уруксаттар, көчүрмөлөр"] },
      { title: "Pitch Day жана коргоо", items: ["Питч-дек жана жандуу көрсөтүү", "Коргоо, комиссиянын суроолору", "Командалык иш жана ролдор"] },
    ],
    items: [
      "ЖИ-агенттер менен команда катары иштөө",
      "Көйгөйдү техникалык тапшырмага айлантуу",
      "Натыйжага ишенбей, аны текшерүү",
      "Прототипти чогултуп, көрсөтүү",
      "Чечимдин баасын жана пайдасын эсептөө",
      "Идеяны комиссиянын алдында коргоо",
    ],
  },
  selection: {
    kicker: "Тандоо",
    title: "Андан ары эң шыктуулары өтөт",
    lead: "Экинчи баскычка студенттер тандоо аркылуу өтөт: биринчи баскычтын жыйынтыктары жана өз прототиби боюнча.",
    steps: ["Прототип жана апробация", "Долбоорду коргоо", "Комиссиянын чечими"],
  },
  stage2: {
    kicker: "II баскыч",
    title: "Proto AI Engineering: продакшенге чейин үч жыл",
    lead: "Инженердик негизден өз продуктуңузга: технология, маркетинг, илим жана стартап бир жолдо.",
    years: [
      { year: "1-жыл", text: "Python, инженердик практика, ЖИ үчүн математика жана маалыматтар", focus: "Маркетинг: аудитория жана позициялоо" },
      { year: "2-жыл", text: "Машиналык окутуу, нейрон тармактар жана LLM, LLM колдонмолору", focus: "Илим: эксперименттер, макалалар, гранттар" },
      { year: "3-жыл", text: "Сапатты баалоо, продакшен жана продуктту ишке киргизүү", focus: "Стартап: акселераторлор, инвестиция, питч" },
    ],
  },
  path: {
    kicker: "Бүт жол",
    title: "Бир продукт башынан аягына чейин",
    steps: [
      { label: "I баскыч", text: "ЖИ-агент менен прототип" },
      { label: "Тандоо", text: "Мыкты долбоорлор" },
      { label: "II баскыч", text: "3 жыл инженерия" },
      { label: "Продакшен", text: "Даяр продукт" },
    ],
  },
  end: {
    kicker: "Кезек сизде",
    title: "Биринчи баскычтан баштаңыз",
    lead: "Кесибиңиздеги көйгөйдү таап, биринчи прототипти ушул курста эле чогултуңуз.",
    primary: "Окууну баштоо",
    secondary: "Программаны көрүү",
  },
};

export const twoCoursesDeck: Record<Locale, TwoCoursesDeck> = { ru, kk, en, uz, ky };
