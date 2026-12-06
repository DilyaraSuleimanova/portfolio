export type Language = 'kk' | 'ru' | 'en';

export type LocalizedText = Record<Language, string>;

export const languageOrder: Language[] = ['kk', 'ru', 'en'];

export const languageLabels: Record<Language, string> = {
  kk: 'Қазақша',
  ru: 'Русский',
  en: 'English',
};

export const ui = {
  navAbout: { kk: 'Мен туралы', ru: 'Обо мне', en: 'About' },
  navEducation: { kk: 'Білім', ru: 'Образование', en: 'Education' },
  navSkills: { kk: 'Дағдылар', ru: 'Навыки', en: 'Skills' },
  navProjects: { kk: 'Жобалар', ru: 'Проекты', en: 'Projects' },
  navContact: { kk: 'Байланыс', ru: 'Контакты', en: 'Contact' },
  greeting: { kk: 'Сәлеметсіз бе, мен', ru: 'Здравствуйте, я', en: "Hello, I'm" },
  role: {
    kk: 'KBTU компьютерлік ғылымдар студенті',
    ru: 'Студент компьютерных наук KBTU',
    en: 'KBTU Computer Science student',
  },
  aboutTitle: { kk: 'Мен туралы', ru: 'Обо мне', en: 'About Me' },
  biographyLabel: { kk: 'Биография', ru: 'Биография', en: 'Biography' },
  educationTitle: { kk: 'Білім', ru: 'Образование', en: 'Education' },
  degreeLabel: { kk: 'Дәреже', ru: 'Степень', en: 'Degree' },
  fieldLabel: { kk: 'Мамандық', ru: 'Направление', en: 'Field of Study' },
  periodLabel: { kk: 'Оқу кезеңі', ru: 'Период обучения', en: 'Period' },
  highSchoolLabel: { kk: 'Орта білім', ru: 'Среднее образование', en: 'Secondary Education' },
  completedSubjectsTitle: { kk: 'Оқылған пәндер', ru: 'Изученные дисциплины', en: 'Completed Subjects' },
  careerTitle: { kk: 'Мансап жоспары', ru: 'Карьерный план', en: 'Career Plan' },
  careerGoal: { kk: 'Android әзірлеуші болу', ru: 'Стать Android-разработчиком', en: 'Become an Android developer' },
  skillsTitle: { kk: 'Дағдылар', ru: 'Навыки', en: 'Skills' },
  skillsSubtitle: {
    kk: 'Практикалық жобаларда қолданған технологиялар',
    ru: 'Технологии, которые я применяю в своих проектах',
    en: 'Technologies I use in my projects',
  },
  projectsTitle: { kk: 'Жобалар', ru: 'Проекты', en: 'Projects' },
  projectsSubtitle: {
    kk: 'Жасаған және әзірлеуде болған жұмыстарым',
    ru: 'Работы, которые я создал и разрабатываю',
    en: 'Work I have built and continue to develop',
  },
  techLabel: { kk: 'Технологиялар', ru: 'Технологии', en: 'Technologies' },
  viewCode: { kk: 'Кодты көру', ru: 'Смотреть код', en: 'View Code' },
  contactTitle: { kk: 'Байланыс', ru: 'Контакты', en: 'Contact' },
  contactSubtitle: {
    kk: 'Жоба бойынша кеңес немесе сұрақ болса, хабарласыңыз',
    ru: 'Если есть вопрос или идея для проекта, свяжитесь со мной',
    en: 'If you have a question or a project idea, get in touch',
  },
  locationLabel: { kk: 'Орналасқан жері', ru: 'Расположение', en: 'Location' },
  location: { kk: 'Алматы, Қазақстан', ru: 'Алматы, Казахстан', en: 'Almaty, Kazakhstan' },
  socialsLabel: { kk: 'Әлеуметтік желілер', ru: 'Социальные сети', en: 'Social Platforms' },
  footerNote: {
    kk: 'Жеке портфолио сайты. Барлық құқықтар қорғалған.',
    ru: 'Личный сайт-портфолио. Все права защищены.',
    en: 'Personal portfolio website. All rights reserved.',
  },
  backToTop: { kk: 'Жоғары', ru: 'Наверх', en: 'Top' },
  openMenu: { kk: 'Мәзір', ru: 'Меню', en: 'Menu' },
} satisfies Record<string, LocalizedText>;

export type UiKey = keyof typeof ui;

export const profile = {
  fullName: {
    kk: 'Диляра Сулейманова',
    ru: 'Диляра Сулейманова',
    en: 'Dilyara Suleimanova',
  },
  introduction: {
    kk: 'Мен — Алматы қаласындағы Қазақстан-Британ техникалық университетінің компьютерлік ғылымдар бағдарының студентімін. Бағдарламалау, веб-әзірлеу және алгоритмдерді үйреніп, практикалық жобалар жасап жүрмін.',
    ru: 'Я студентка бакалавриата по компьютерным наукам в Казахстанско-Британском техническом университете в Алматы. Изучаю программирование, веб-разработку и алгоритмы, создаю практические проекты.',
    en: 'I am an undergraduate Computer Science student at the Kazakh-British Technical University in Almaty. I study programming, web development and algorithms, and build practical projects.',
  },
  biography: {
    kk: 'Мектепте алғашқы программаымды жазғаннан бері ақпараттық технологиялар маған шығармашылық әрі кәсіби бағыт болды. Университетте алгоритмдер, деректер құрылымдары, объектіге бағытталған бағдарламалау және веб-әзірлеу негіздерін меңгердім. C++, Java, Python және JavaScript тілдерінде зертханалық жобалар орындап келемін, ал бос уақытымда HTML, CSS және JavaScript қолданып веб-жобалар жасаймын. Мақсатым — білімімді тереңдетіп, нақты өнімдер жасайтын бағдарламашы болу.',
    ru: 'С тех пор, как я написала свою первую программу в школе, информационные технологии стали для меня творческим и профессиональным направлением. В университете я освоила алгоритмы, структуры данных, объектно-ориентированное программирование и основы веб-разработки. Выполняю учебные проекты на C++, Java, Python и JavaScript, а в свободное время создаю веб-проекты на HTML, CSS и JavaScript. Моя цель — углубить свои знания и стать разработчиком, создающей настоящие продукты.',
    en: 'Ever since I wrote my first program at school, information technology has been both a creative and professional path for me. At university I have mastered algorithms, data structures, object-oriented programming and the fundamentals of web development. I work on course projects in C++, Java, Python and JavaScript, and in my free time I build web projects with HTML, CSS and JavaScript. My goal is to deepen my knowledge and become a developer who builds real products.',
  },
  photoUrl: '/IMG_2107.JPG',
};

export const education = {
  institution: {
    kk: 'Қазақстан-Британ техникалық университеті (КБТУ)',
    ru: 'Казахстанско-Британский технический университет (КБТУ)',
    en: 'Kazakh-British Technical University (KBTU)',
  },
  degree: {
    kk: 'Бакалавриат',
    ru: 'Бакалавриат',
    en: 'Bachelor',
  },
  fieldOfStudy: {
    kk: 'Компьютерлік ғылымдар',
    ru: 'Компьютерные науки',
    en: 'Computer Science',
  },
  period: {
    kk: '2024 — 2028',
    ru: '2024 — 2028',
    en: '2024 — 2028',
  },
  details: {
    kk: 'Алгоритмдер мен деректер құрылымдары, деректер қоры, веб-әзірлеу, желілік қауіпсіздік және жасанды интеллект негіздері.',
    ru: 'Алгоритмы и структуры данных, базы данных, веб-разработка, основы сетевой безопасности и искусственного интеллекта.',
    en: 'Algorithms and data structures, databases, web development, fundamentals of network security and artificial intelligence.',
  },
  highSchool: {
    kk: 'М.Ганди атындағы №92 мамандандырылған лицей',
    ru: 'Специализированный лицей №92 имени М.Ганди',
    en: 'Specialized Lyceum No. 92 named after M. Gandhi',
  },
  completedSubjects: [
    { kk: 'ADS C++ тілінде', ru: 'ADS на C++', en: 'ADS in C++' },
    { kk: 'OOP Java тілінде', ru: 'OOP на Java', en: 'OOP in Java' },
    { kk: 'C++ және Python тілдеріндегі бағдарламалау принциптері', ru: 'Принципы программирования на C++ и Python', en: 'Programming Principles in C++ and Python' },
  ],
};

export type Skill = {
  name: string;
  category: 'languages' | 'frontend' | 'backend' | 'tools';
};

export type SkillCategory = Skill['category'];

export const skillCategoryLabels: Record<SkillCategory, LocalizedText> = {
  languages: { kk: 'Бағдарламау тілдері', ru: 'Языки программирования', en: 'Programming Languages' },
  frontend: { kk: 'Фронтенд', ru: 'Фронтенд', en: 'Frontend' },
  backend: { kk: 'Бэкенд', ru: 'Бэкенд', en: 'Backend' },
  tools: { kk: 'Құралдар', ru: 'Инструменты', en: 'Tools' },
};

export const skills: Skill[] = [
  { name: 'C++', category: 'languages' },
  { name: 'Java', category: 'languages' },
  { name: 'Python', category: 'languages' },
  { name: 'JavaScript', category: 'languages' },
  { name: 'HTML5', category: 'frontend' },
  { name: 'CSS3', category: 'frontend' },
  { name: 'Responsive Design', category: 'frontend' },
  { name: 'DOM Manipulation', category: 'frontend' },
  { name: 'Git', category: 'tools' },
  { name: 'GitHub', category: 'tools' },
  { name: 'VS Code', category: 'tools' },
  { name: 'IntelliJ IDEA', category: 'tools' },
];

export type Project = {
  title: LocalizedText;
  description: LocalizedText;
  technologies: string[];
  githubUrl: string;
};

export const projects: Project[] = [
  {
    title: {
      kk: 'ADS — алгоритмдер және деректер құрылымдары',
      ru: 'ADS — алгоритмы и структуры данных',
      en: 'ADS — Algorithms and Data Structures',
    },
    description: {
      kk: 'C++ тілінде жазылған зертханалық жұмыстар: сұрыптау алгоритмдері, тізімдер, ағаштар, графиктер және хэш-кестелерді өз қолымен жүзеге асыру.',
      ru: 'Лабораторные работы на C++: собственная реализация алгоритмов сортировки, списков, деревьев, графов и хеш-таблиц.',
      en: 'Course labs written in C++: hands-on implementations of sorting algorithms, lists, trees, graphs and hash tables.',
    },
    technologies: ['C++', 'STL', 'Algorithms'],
    githubUrl: 'https://github.com/DilyaraSuleimanova/ADS',
  },
  {
    title: {
      kk: 'OOP — объектіге бағытталған бағдарламалау',
      ru: 'OOP — объектно-ориентированное программирование',
      en: 'OOP — Object-Oriented Programming',
    },
    description: {
      kk: 'Java тіліндегі курстық жобалар: сыныптар мен мұрагерлік, интерфейстер, коллекциялар және объектіге бағытталған дизайн принциптері.',
      ru: 'Учебные проекты на Java: классы и наследование, интерфейсы, коллекции и принципы объектно-ориентированного дизайна.',
      en: 'Course projects in Java: classes and inheritance, interfaces, collections and object-oriented design principles.',
    },
    technologies: ['Java', 'OOP', 'Git'],
    githubUrl: 'https://github.com/DilyaraSuleimanova/OOP',
  },
  {
    title: {
      kk: 'PP2 — Python бағдарламалау зертханалары',
      ru: 'PP2 — лабораторные работы по Python',
      en: 'PP2 — Python Programming Labs',
    },
    description: {
      kk: 'Python тілінде орындалған практикум: файлдармен жұмыс, деректерді өңдеу, функциялар және дәрісханалық есептерді шешу.',
      ru: 'Практикум на Python: работа с файлами, обработка данных, функции и решение учебных задач.',
      en: 'Python practice work: file handling, data processing, functions and solutions to course problems.',
    },
    technologies: ['Python', 'OOP', 'Data Processing'],
    githubUrl: 'https://github.com/DilyaraSuleimanova/PP2',
  },
  {
    title: {
      kk: 'Web-Dev — веб-әзірлеу практикасы',
      ru: 'Web-Dev — практика веб-разработки',
      en: 'Web-Dev — Web Development Practice',
    },
    description: {
      kk: 'HTML, CSS және JavaScript қолданып жасалған тәжірибелік жобалар: беттердің орналасуы, пішіндер, анимациялар және DOM-мен жұмыс.',
      ru: 'Практические проекты на HTML, CSS и JavaScript: вёрстка страниц, формы, анимации и работа с DOM.',
      en: 'Practice projects built with HTML, CSS and JavaScript: page layouts, forms, animations and DOM manipulation.',
    },
    technologies: ['HTML5', 'CSS3', 'JavaScript'],
    githubUrl: 'https://github.com/DilyaraSuleimanova/Web-Dev',
  },
];

export type ContactLink = {
  type: 'github' | 'whatsapp' | 'telegram' | 'linkedin';
  url: string;
  handle: string;
};

export const contactLinks: ContactLink[] = [
  { type: 'github', url: 'https://github.com/DilyaraSuleimanova', handle: 'github.com/DilyaraSuleimanova' },
  { type: 'whatsapp', url: 'https://wa.me/77777315544', handle: '+7 777 7315544' },
  { type: 'telegram', url: 'https://t.me/disul', handle: 't.me/disul' },
  { type: 'linkedin', url: 'https://www.linkedin.com/in/dilyara-suleimanova/', handle: 'in/dilyara-suleimanova' },
];

export const contactLabels: Record<ContactLink['type'], LocalizedText> = {
  github: { kk: 'GitHub', ru: 'GitHub', en: 'GitHub' },
  whatsapp: { kk: 'WhatsApp', ru: 'WhatsApp', en: 'WhatsApp' },
  telegram: { kk: 'Telegram', ru: 'Telegram', en: 'Telegram' },
  linkedin: { kk: 'LinkedIn', ru: 'LinkedIn', en: 'LinkedIn' },
};

export function t(text: LocalizedText, lang: Language): string {
  return text[lang] ?? text.en;
}
