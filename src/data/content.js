import { GUB_BLUR } from './gubBlur';
import { GALLERY_BLUR } from './galleryBlur';

export const PROFILE = {
  name: 'Nazzas Ibn Shams Unib',
  first: 'Nazzas Ibn Shams',
  last: 'Unib',
  logo: { mark: 'NIS', tail: 'Unib.' },
  status: 'Available for opportunities · Dhaka, BD',
  roles: [
    'Textile Engineering Graduate',
    'Business Development Executive',
    'Aspiring Technologist',
    'Future-Focused Problem Solver',
  ],
  intro:
    "I'm a textile engineer from BUFT and now a Business Development Executive at NidusLab. I learned how a mill works from the floor up. These days I sit on the business side where good products meet the people who need them. I also build apps and spend way more time with AI tools than I should. My bad.",
  badge: { title: 'Business Development Executive', sub: 'at NidusLab Ecosystem' },
  resume: 'assets/Nazzas-Ibn-Shams-Unib-Resume.pdf',
  portrait: 'assets/portrait.jpg',
  email: 'mdnazzas@gmail.com',
  workEmail: 'unib@niduslab.com',
  phone: '+880 1312-347482',
  location: 'Gulshan 2, Dhaka, Bangladesh',
  whatsapp: '8801312347482',
  /* paste a Formspree / Web3Forms endpoint here to send messages straight to your inbox */
  formUrl: '',
  site: 'https://nazzasunib.github.io',
  mapQuery: 'Gulshan 2 Circle, Dhaka 1212, Bangladesh',
  github: 'nazzasunib',
  tagline: 'Textile · Business · Technology',
};

export const NAV = [
  { id: 'about', label: 'About' },
  { id: 'experience', label: 'Experience' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'events', label: 'Events' },
  { id: 'contact', label: 'Contact' },
];

/* secondary sections, listed in the footer only */
export const NAV_MORE = [
  { id: 'textile', label: 'Textile' },
  { id: 'business', label: 'Business' },
  { id: 'casestudy', label: 'Case Study' },
  { id: 'achievements', label: 'Achievements' },
  { id: 'now', label: 'Now' },
  { id: 'social', label: 'Social' },
];

/* "The engineer" section, under "Engineering with a sense of business." */
export const ENGINEER_PARAGRAPHS = [
  "I’ve always been someone who likes to get beneath the surface. Whether it's the science behind a fabric, the mechanics of a business or the possibilities of emerging technology, I'm curious about what makes things tick and how they can work better.",
  'My interests are anything but one-dimensional. From denim research and conductive textiles to building software and experimenting with AI, I enjoy crossing boundaries and connecting ideas. I like to get my hands dirty, test things out and turn a rough idea into something tangible.',
  "For me, curiosity is the starting point, but execution is what counts. I'm always looking for the next thing to figure out, build or make better. That's where I do my best work.",
];

export const ABOUT_HEADING = 'Engineering, Business & Technology.';

export const ABOUT_PARAGRAPHS = [
  'A Textile Engineering graduate from BGMEA University of Fashion & Technology (BUFT), now working as a Business Development Executive at NidusLab. My background bridges two sides of the industry: understanding how products are made and how businesses bring them to market.',
  'At Rising Knit Textiles Ltd, I gained hands-on exposure to the entire manufacturing chain, from spinning and knitting to dyeing and garment production. Working alongside the merchandising team also gave me a closer look at order costing, buyer communication and the commercial side of apparel manufacturing.',
  'Beyond engineering and business, I have a thing for building and creating. I held leadership roles across four university clubs, handling media, events and volunteer coordination. I have also built and launched four software applications independently and developed this portfolio from the ground up.',
  'I enjoy connecting the dots between engineering, business and technology. For me, understanding the product is where it starts; finding smarter ways to build, manage and grow is where it gets interesting.',
];

export const ABOUT_STATS = [
  { value: 4, suffix: '', label: 'Club Leadership Roles' },
  { value: 2022, suffix: '', label: 'B.Sc. Started', plain: true },
  { value: 3, suffix: '+', label: 'Domains Blended' },
];

export const EDUCATION = [
  {
    short: 'B.Sc.',
    title: 'B.Sc. in Textile Engineering',
    org: "BGMEA University of Fashion & Technology · Since 2022 (Batch 222)",
    desc: "Final year courses in spinning, knitting, dyeing, apparel making and quality control.",
  },
  {
    short: 'HSC',
    title: 'Higher Secondary Certificate (Science)',
    org: 'Bangla Bazar Fatema Khanam College · Passed 2021',
    desc: 'Built the scientific foundation that led into textile engineering.',
  },
  {
    short: 'SSC',
    title: 'Secondary School Certificate (Science)',
    org: 'Joynagar Secondary School · Passed 2019',
    desc: 'Where the curiosity for how things are made first took shape.',
  },
];

/* Skill domains. `tone` keys into the palette; order sets the filter order. */
export const SKILL_GROUPS = [
  { id: 'textile', label: 'Textile & Manufacturing', short: 'Textile', tone: 'saffron' },
  { id: 'business', label: 'Business & Commercial', short: 'Business', tone: 'vermilion' },
  { id: 'tech', label: 'Technology', short: 'Technology', tone: 'jade' },
  { id: 'human', label: 'Human Skills', short: 'Human', tone: 'iris' },
];

/* `value` is a self-assessed proficiency, rendered as a named level plus a
   segmented meter rather than a bare percentage. `note` is the evidence
   behind the claim — it is what the readout panel shows. */
export const SKILLS = [
  {
    name: 'Textile Engineering',
    group: 'textile',
    icon: 'weave',
    note: 'B.Sc. at BUFT, plus mill-floor time in spinning, knitting, dyeing and garments.',
  },
  {
    name: 'Textile Manufacturing',
    group: 'textile',
    icon: 'pulse',
    note: 'Followed a composite mill\'s workflow from yarn to finished garment.',
  },
  {
    name: 'Quality Assurance',
    group: 'textile',
    icon: 'check',
    note: 'Measured yarn counts, identified fabric types and assessed quality in an academic project.',
  },
  {
    name: 'Business Development',
    group: 'business',
    icon: 'trend',
    note: 'Building pipeline and partnerships for NidusLab products.',
  },
  {
    name: 'Marketing',
    group: 'business',
    icon: 'bars',
    note: 'Factory marketing support, campus campaigns and event promotion for four clubs.',
  },
  {
    name: 'Sales',
    group: 'business',
    icon: 'compass',
    note: 'Outreach and pricing grounded in how buyers actually behave.',
  },
  {
    name: 'GitHub / Git',
    group: 'tech',
    icon: 'code',
    note: 'Version control for my apps, experiments and this portfolio.',
  },
  {
    name: 'AI & Emerging Tech',
    group: 'tech',
    icon: 'chip',
    note: 'Hands-on with AI hiring tools through the NidusJob platform.',
  },
  {
    name: 'Web Technologies',
    group: 'tech',
    icon: 'laptop',
    note: 'HTML, CSS, JavaScript and React. You are looking at the result.',
  },
  {
    name: 'Communication',
    group: 'human',
    icon: 'chat',
    note: 'Buyer emails, B2B follow-ups and presenting at university seminars.',
  },
  {
    name: 'Leadership',
    group: 'human',
    icon: 'users',
    note: 'Four club leadership roles across media, events and volunteer teams.',
  },
];
/* Journey: the "Current work" card above Education / Work & Leadership */
export const CURRENT_WORK = {
  org: 'NidusLab',
  role: 'Business Development Executive',
  when: 'Since Jul 2026',
  place: 'Dhaka, Bangladesh · On-site',
  intro:
    "I work on the business side at NidusLab. I find the right clients, show them what we build and stay with them after they sign.",
  products: [
    {
      brand: 'NidusLab',
      name: 'Websites & Software',
      tag: 'I handle the clients',
      text: "Companies come to us for a website or custom software. I take the brief, put the proposal together and stay with them till delivery.",
    },
    {
      brand: 'NidusTime',
      name: 'HRM Software',
      tag: 'I handle the clients',
      text: "HR, attendance and payroll in one place. I demo it to companies, help them get set up and look after them once they go live.",
    },
    {
      brand: 'NidusJob',
      name: 'AI job marketplace',
      tag: 'Partnerships & outreach',
      text: "I bring employers on board and run campus seminars and career fairs for students and fresh grads.",
    },
  ],
};

export const EXPERIENCE = [
  {
    title: 'Business Development Executive',
    org: 'NidusLab',
    when: "Since Jul 2026",
    place: 'Dhaka, Bangladesh · On-site',
    desc: 'I build partnerships and pipeline for NidusLab products, including the AI job marketplace NidusJob, and run campus outreach such as the AI & Career Guidance Seminar at Green University of Bangladesh.',
    tag: 'Work',
    points: [
      "I find new business leads and handle client outreach and follow ups.",
      "I help promote NidusLab's digital products and back up the business team.",
      "I set up university outreach and career seminars for NidusJob.",
      "I dig into companies to spot fresh opportunities.",
      "I stay in touch with clients and partners and keep those bonds solid.",
    ],
    related: [
      { label: 'Case study', id: 'casestudy' },
      { label: 'Events', id: 'events' },
    ],
  },
  {
    title: "Intern in integrated workflow and merchandising",
    org: 'Rising Knit Textiles Ltd',
    when: "Apr 1 to Jun 10, 2026",
    place: 'Dhaka, Bangladesh · On-site',
    desc: "Worked through the spinning, knitting, dyeing and apparel units. Helped merchandising with order costing and buyer talks.",
    tag: 'Industry',
    points: [
      "Got hands on training across the spinning and knitting units. Dyeing and apparel too.",
      "Saw how merchandising really works behind the scenes. Order costing and buyer emails and all the follow ups.",
      "Learned how production flows and where quality gets checked in each unit.",
      "Wrote technical reports on what I saw and learned.",
    ],
    exposure: "The whole chain from spinning to apparel. Plus merchandising, order costing and buyer talks.",
    related: [
      { label: 'Textile expertise', id: 'textile' },
      { label: 'Fabric project', id: 'fabric' },
    ],
  },
  {
    title: 'Assistant Press & Media Secretary',
    org: 'BUFT Textile Club',
    place: 'Dhaka, Bangladesh',
    desc: "Ran the club's social media and promoted its events.",
    tag: 'Leadership',
    points: ["Ran the club's social media and the promo campaigns for our events."],
    related: [{ label: 'Achievements', id: 'achievements' }],
  },
  {
    title: 'Joint Secretary (formerly Press & Media Secretary)',
    org: 'BUFT Social Welfare Club',
    place: 'Dhaka, Bangladesh',
    desc: "Kept the club running, helped the committee decide and led media for events.",
    tag: 'Leadership',
    points: [
      "Kept club activities on track and helped the committee make decisions.",
      "Handled media coverage and kept a record of every event.",
    ],
    related: [{ label: 'Achievements', id: 'achievements' }],
  },
  {
    title: "Volunteer at National Job Fest",
    org: 'BUFT Career Development Club',
    place: 'Dhaka, Bangladesh',
    desc: "Helped run a national job fair.",
    tag: 'Volunteer',
    points: ["Helped organize and run a national job fair for students and graduates."],
    related: [{ label: 'Events', id: 'events' }],
  },
  {
    title: "Event organizer and volunteer at Tarunner Utsob 2025",
    org: 'BUFT Debate Club',
    when: '2025',
    place: 'Dhaka, Bangladesh',
    desc: 'Organized event activities and managed volunteer coordination.',
    tag: 'Events',
    points: ["Organized the event activities and kept the volunteers in sync across sessions."],
    related: [{ label: 'Achievements', id: 'achievements' }],
  },
  {
    title: "Academic project on textile fabric analysis",
    org: 'BUFT',
    desc: 'Measured yarn counts, identified fabric types and assessed quality, then co-wrote the technical report.',
    tag: 'Academic',
    points: [
      "Checked fabric types, yarn counts and quality against standard specs.",
      "Mapped how textile production flows from fibre to finished fabric.",
      "Got better at teamwork and at writing technical reports from lab work.",
    ],
    related: [{ label: 'Project deep dive', id: 'fabric' }],
  },
  {
    title: "13 visits to 11 mills and apparel groups from 2024 to 2026",
    org: 'Industrial visits',
    desc: "Factory visits to spinning, fabric and apparel units.",
    tag: 'Industry',
    points: [
      'MBM Group · 18 May 2024 and 20 Jul 2024',
      'NZ Group · 13 Jun 2024 and 13 Sep 2024',
      'Armada Spinning Mills Ltd. · 01 Feb 2025',
      'DBL Group, DBL Jinnat Complex · 30 Aug 2025',
      'South East Textiles (Pvt.) Ltd. · 01 Sep 2025',
      'Interstoff Apparels Ltd. · 10 Sep 2025',
      'Consist Apparels Ltd. · 25 Oct 2025',
      'Day Apparels Ltd. · 30 Oct 2025',
      'Arunima Group · 27 Dec 2025',
      'Mondol Group (Mondol Fabrics Ltd.) · 15 Jun 2026',
      'Big Boss Corporation Ltd. (Aptech Group) · 20 Jun 2026',
    ],
    related: [],
  },
];

export const PROJECT_IMAGES = {
  'mealmate': 'assets/MealMate.png',
  'task-management': 'assets/Task Management.png',
  'niduslab-finance': 'assets/NidusLab Finance.png',
};

export const projectImage = (name) =>
  PROJECT_IMAGES[String(name || '').trim().toLowerCase()] || null;

/* ---------- Featured apps: click a card to read the full details ---------- */
export const FEATURED_PROJECTS = [
  {
    id: 'task-management',
    repoName: 'task-management',
    name: 'Task Management',
    tagline: 'Plan your day. Get the nudge. Get it done.',
    logo: 'assets/Task Management.png',
    tags: ['Web', 'Android', 'Offline', 'Reminders'],
    about: [
      "Task Management helps you plan your day and get your work done. Add a task and set a time. Your phone reminds you before it's due.",
      "It runs on the web and as an Android app. It works offline too. Whatever you change offline stays on your phone and syncs once you're back online.",
    ],
    features: [
      { t: 'Simple tasks', d: "Add a task with a title and a date. Add a time if you want. Mark it done when you finish." },
      { t: 'Meetings', d: "Put a time on a meeting and get a heads up early." },
      { t: 'Long tasks', d: "Pick a start and an end date for work that takes a few days." },
      {
        t: 'Smart reminders on your phone',
        d: "They pop up even when the app is closed.",
        sub: [
          'Meeting: 20 minutes and 2 minutes before.',
          'Task with a time: 15 minutes before.',
          'Task with no time: a list of what is left at 9:00 AM, 2:30 PM, 5:00 PM and 11:40 PM.',
          'Overdue task: every morning at 8:30 AM until you finish it.',
          'Done tasks never remind you again.',
        ],
      },
      { t: 'Your own times', d: 'Change every reminder time in Settings.' },
      { t: 'Works offline', d: 'Add and edit tasks with no internet. They sync when you reconnect.' },
      { t: 'Sync across devices', d: 'Log in on your phone and your computer to see the same tasks.' },
      { t: 'Private login', d: 'Your tasks belong only to you.' },
    ],
    links: [
      { label: 'Open website', url: 'https://task-management-indol-eta.vercel.app', kind: 'web' },
      { label: 'Android download page', url: 'https://task-management-indol-eta.vercel.app/download', kind: 'android' },
      { label: 'Direct APK', url: 'https://github.com/nazzasunib/Task-Management/releases/download/latest-apk/TaskManagement.apk', kind: 'apk' },
      { label: 'Source code', url: 'https://github.com/nazzasunib/Task-Management', kind: 'code' },
    ],
    install:
      'Open the APK and tap Install. The first time Android asks you to allow "Install unknown apps". Say yes and head back.',
  },
  {
    id: 'money-keeper',
    repoName: 'money-keeper',
    name: 'Money Keeper',
    tagline: 'A simple money app made for people in Bangladesh.',
    logo: 'assets/MoneyKeeper.webp',
    tags: ['Web', 'Android', 'bKash · Nagad', 'Offline sync'],
    about: [
      "Money Keeper puts all your money in one place. Cash and bank accounts. bKash, Nagad and Rocket. Savings and DPS too. You always know what you have, what you spent and which bills are coming.",
      "It works on the web and on Android. Your data is saved online so one account works on both your phone and your computer.",
    ],
    features: [
      { t: 'All accounts in one place', d: "Cash, bank, bKash, Nagad, Rocket, savings, DPS and cards." },
      { t: 'Track spending and income', d: "Pick a category and a sub category. Move money between accounts." },
      { t: 'Balance can go below zero', d: "Got 500 in cash and spent 700? It shows minus 200. The app never stops you." },
      { t: 'Budgets', d: "Set a monthly limit per category. You get a heads up when you're close." },
      { t: 'Savings goals', d: 'Set a goal and watch it grow.' },
      { t: 'DPS and automatic payments', d: 'Instalments and repeat bills get paid right on time.' },
      { t: 'Loans', d: 'Record money you borrowed or lent. The account balance updates by itself. Paid loans move to the History tab.' },
      { t: 'Reports and charts', d: 'Income vs expense and spending by category. Cash flow and net worth too.' },
      { t: 'Monthly view and calendar', d: 'See any month at a glance.' },
      { t: 'Works without internet', d: 'Add data offline. It syncs when you are back online.' },
      { t: 'Phone friendly', d: 'Compact cards and a quick "+" button. Light and dark mode plus your own profile photo.' },
      { t: 'Search, export and import', d: 'Find any entry and move your data in or out.' },
    ],
    audience: 'Students, job holders, business owners and families. Anyone who wants to know where their money goes.',
    links: [
      { label: 'Open web app', url: 'https://money-keeper-theta.vercel.app', kind: 'web' },
      { label: 'Android download page', url: 'https://money-keeper-theta.vercel.app/download', kind: 'android' },
      { label: 'Direct APK', url: 'https://money-keeper-theta.vercel.app/downloads/money-keeper.apk', kind: 'apk' },
    ],
    install:
      'Open the download page on your phone and tap "Download for Android". Then open the file. If your phone asks just allow installs from this source. No account yet? Tap "Try the demo" on the login page.',
  },
  {
    id: 'mealmate',
    repoName: 'mealmate',
    name: 'MealMate',
    tagline: 'Meals, bazar and money for shared houses (messes).',
    logo: 'assets/MealMate.png',
    tags: ['Web', 'Android', 'iPhone (PWA)', 'Offline'],
    about: [
      "MealMate is for shared houses (messes) in Bangladesh. Everyone tracks meals, bazar costs, money and shopping in one app. No more notebooks and no more fights about who owes what.",
    ],
    features: [
      { t: 'Daily meals', d: "Turn Breakfast, Lunch and Dinner on or off for each day. Add a guest meal when a friend eats with you." },
      { t: 'Expenses', d: "Add or edit or delete bazar costs. Each one shows who added it and when." },
      { t: 'Money', d: "Record each member's deposits. See how much money is in hand." },
      { t: 'Shopping list', d: 'Make the bazar list. Admins or Moderators can hand it to certain members with a close date. Those members get a ping on their phone.' },
      { t: 'Store stock', d: 'Track what is left at home.' },
      { t: 'Settlement', d: 'See who needs to pay whom at the end of the month.' },
      { t: 'Monthly summary', d: "See the month's totals and download them as a PDF." },
      { t: 'Meal-off and guest requests', d: 'Members ask for a meal off or a guest meal. Admins and Moderators approve or reject it.' },
      { t: 'Notices', d: 'Admins and Moderators post house notices. Everyone sees them and the newest one stays on the Dashboard for 7 days.' },
      { t: 'Notifications', d: 'A bell shows recent activity. On the Android app, important changes also send a phone notification.' },
      { t: 'Themes', d: 'Light or Dark. Or pick System and it follows your phone.' },
      { t: 'Offline use', d: "Open it once with internet and it keeps working offline. Anything you change offline syncs once you're back." },
      { t: 'Bengali text', d: 'Names and labels can show in Bangla.' },
    ],
    roles: [
      { t: 'Admin', d: 'Full control. Members and roles included.' },
      { t: 'Moderator', d: 'Handles meals, expenses and shopping.' },
      { t: 'Member', d: 'Sees the mess data and makes requests.' },
    ],
    links: [
      { label: 'Open website', url: 'https://meal-mate-woad.vercel.app', kind: 'web' },
      { label: 'Android download page', url: 'https://meal-mate-woad.vercel.app/download', kind: 'android' },
      { label: 'Direct APK', url: 'https://github.com/nazzasunib/MealMate/releases/download/latest-apk/MealMate.apk', kind: 'apk' },
      { label: 'Source code', url: 'https://github.com/nazzasunib/MealMate', kind: 'code' },
    ],
    install:
      'On Android grab the APK from the download page and allow notifications when asked. On iPhone open the site in Safari and tap Add to Home Screen.',
  },
  {
    id: 'nidusflow-crm',
    repoName: 'nidusflow-crm',
    name: 'NidusFlow CRM',
    tagline: 'One place for every lead, follow-up and deal.',
    logo: 'assets/NidusFlow.png',
    tags: ['Web', 'Android', 'Team CRM', 'Sales pipeline'],
    about: [
      "I built NidusFlow for the NidusLab business development team. Every lead and company lives in one place. Contacts, follow ups and deals too. Nobody loses track of a conversation anymore.",
      "It runs in the browser and as a tiny Android app (about 2 MB). The whole team shares one workspace. Updates keep your login and your data safe.",
    ],
    features: [
      { t: 'Leads and opportunities', d: 'Add every new lead and move it through the pipeline until the deal closes.' },
      { t: 'Companies and contacts', d: 'Keep each company with its people, phone numbers and notes together.' },
      { t: 'Follow-ups', d: 'Set the next follow-up so no call or meeting slips through.' },
      { t: 'Deals', d: 'See which deals are open, won or lost at a glance.' },
      { t: 'Team workspace', d: "Teammates join the same group and see the same fresh data." },
      { t: 'Web and Android', d: 'Use it on a computer or install the small Android app on your phone.' },
    ],
    links: [
      { label: 'Open web app', url: 'https://nidusflow-crm.vercel.app', kind: 'web' },
      { label: 'Android download page', url: 'https://nidusflow-crm.vercel.app/download', kind: 'android' },
      { label: 'Direct APK', url: 'https://nidusflow-crm.vercel.app/nidusflow.apk', kind: 'apk' },
    ],
    install:
      'Open the download page in Chrome on your phone and tap "Download NidusFlow". Chrome will warn you so tap "Download anyway". Open NidusFlow.apk and allow "Install unknown apps" the first time. Then tap Install.',
  },
  {
    id: 'nutrimetric',
    repoName: 'nutrimetric',
    name: 'NutriMetric',
    tagline: 'Know what you eat. See where it takes you.',
    logo: 'assets/NutriMetric.webp',
    tags: ['Web', 'Nutrition', 'Meal planner', 'Bangla food search'],
    about: [
      "I built NutriMetric because most calorie apps don't know what a plate of rice and fish looks like in Bangladesh. Set up your profile once and it works out your own daily targets. Then you log what you actually ate and see right away how close you are. It has Bangladeshi and international foods, and you can search them in Bangla too.",
      "Planned meals and eaten meals stay separate, so a plan never sneaks into your totals. It runs without paid APIs or AI. Just a solid food database and the real formulas.",
    ],
    features: [
      { t: 'Your own targets', d: 'BMI, BMR and TDEE from your profile. Then calories, protein, carbs, fat, fiber and water for each day.' },
      { t: 'Log real food', d: 'Pick a food and an amount. Pieces, cups, spoons or grams. Calories and nutrients show up instantly.' },
      { t: 'Plan the whole day', d: 'Build tomorrow from breakfast to dinner and check it against your target. Mark it eaten when you eat it.' },
      { t: 'What fits right now', d: "See foods that fit what's left for today. Filtered by your diet and allergies." },
      { t: 'Water, weight and workouts', d: 'Quick-add water, track your weight and log exercise with honest calorie estimates.' },
      { t: 'Reports that tell the truth', d: 'Daily, weekly and monthly charts from what you recorded. A day with no entries shows as no data, never zero.' },
    ],
    links: [
      { label: 'Open web app', url: 'https://nutrimetric-five.vercel.app', kind: 'web' },
      { label: 'Create a free account', url: 'https://nutrimetric-five.vercel.app/register', kind: 'web' },
      { label: 'Try the calculator', url: 'https://nutrimetric-five.vercel.app/#calculator', kind: 'web' },
    ],
  },
];

export const FALLBACK_PROJECTS = [
  {
    name: 'Portfolio Website',
    description:
      'Personal portfolio blending textile engineering, business development and web technology.',
    html_url: 'https://github.com/nazzasunib',
    topics: ['html', 'css', 'javascript'],
  },
  {
    name: 'Textile Fabric Analysis',
    description: 'Academic project analyzing fabric types, yarn counts and quality metrics.',
    html_url: 'https://github.com/nazzasunib',
    topics: ['research', 'textile'],
  },
  {
    name: 'More on GitHub',
    description: 'Explore the full set of repositories, experiments and contributions.',
    html_url: 'https://github.com/nazzasunib?tab=repositories',
    topics: ['github'],
  },
];

export const BUSINESS = {
  eyebrow: 'Business Development',
  titleA: 'Turning conversations',
  titleB: 'into partnerships.',
  sub:
    "My commercial instincts took shape at Rising Knit Textiles Ltd, next to the merchandising desk, watching how costing, buyer emails and marketing kept the order book full. At NidusLab I put those lessons to work every day.",
  glyph: 'trend',
  items: [
    {
      icon: 'trend',
      title: 'Sales Strategy',
      desc: 'Outreach and pricing built on how buyers actually behave.',
    },
    {
      icon: 'compass',
      title: 'Market Research',
      desc: 'Reading demand and competitor moves before committing time or money.',
    },
    {
      icon: 'users',
      title: 'Client Acquisition',
      desc: 'Turning a first conversation into a lasting working relationship.',
    },
    {
      icon: 'chat',
      title: 'B2B Communication',
      desc: 'Prompt, clear correspondence with buyers, factories and vendors.',
    },
    {
      icon: 'check',
      title: 'Negotiation',
      desc: 'Weighing cost, quality and lead time to land deals that last.',
    },
    {
      icon: 'bars',
      title: 'Business Growth & Partnerships',
      desc: 'Relationships that outlive a single order.',
    },
  ],
};

export const TEXTILE = {
  eyebrow: 'Textile Engineering',
  titleA: 'From',
  titleB: 'yarn to finished garment.',
  sub:
    'Time on every stage of a composite mill at Rising Knit Textiles Ltd, backed by academic work on fabric structure and quality.',
  glyph: 'weave',
  items: [
    { icon: 'spool', title: 'Spinning', desc: 'Saw raw fibre drawn, twisted and wound into yarn.' },
    { icon: 'weave', title: 'Knitting', desc: 'Followed that yarn onto the knitting floor, where it becomes fabric.' },
    { icon: 'drop', title: 'Dyeing & Finishing', desc: 'Colour processing and finishing inside an integrated unit.' },
    { icon: 'shirt', title: 'Apparel & Garments', desc: 'Garment-floor operations, from cut panels to finished pieces.' },
    { icon: 'check', title: 'Quality Control', desc: 'Measured yarn counts and assessed fabric quality in an academic project.' },
    { icon: 'cap', title: 'Industry & Education', desc: 'A composite-mill internship paired with B.Sc. coursework at BUFT.' },
  ],
};

export const EVENTS = [
  {
    id: 'aiub-job-fair-2026',
    name: 'AIUB Job Fair 2026',
    meta: '28 November 2026 · American International University-Bangladesh',
    blurb:
      "I was at Stall 45 for NidusLab. I met students and fresh grads and helped run candidate interviews.",
    cover: 'assets/events/aiub-job-fair-2026/1.jpg',
    coverSrcSet: 'assets/events/aiub-job-fair-2026/1.jpg 1x',
    photos: [
      { src: 'assets/events/aiub-job-fair-2026/1.jpg', srcSet: 'assets/events/aiub-job-fair-2026/1.jpg 1x', alt: 'Nazzas in a navy suit at AIUB' },
      { src: 'assets/events/aiub-job-fair-2026/2.jpg', srcSet: 'assets/events/aiub-job-fair-2026/2.jpg 1x', alt: 'With a colleague at the NidusLab booth' },
      { src: 'assets/events/aiub-job-fair-2026/3.jpg', srcSet: 'assets/events/aiub-job-fair-2026/3.jpg 1x', alt: 'Talking with students at the NidusLab stall' },
      { src: 'assets/events/aiub-job-fair-2026/4.jpg', srcSet: 'assets/events/aiub-job-fair-2026/4.jpg 1x', alt: 'Handing a NidusLab gift pack to a visitor' },
      { src: 'assets/events/aiub-job-fair-2026/5.jpg', srcSet: 'assets/events/aiub-job-fair-2026/5.jpg 1x', alt: 'With a visitor and a NidusLab polo' },
      { src: 'assets/events/aiub-job-fair-2026/6.jpg', srcSet: 'assets/events/aiub-job-fair-2026/6.jpg 1x', alt: 'Visitors at the NidusLab booth, Stall 45' },
      { src: 'assets/events/aiub-job-fair-2026/7.jpg', srcSet: 'assets/events/aiub-job-fair-2026/7.jpg 1x', alt: 'Nazzas outside the AIUB campus building' },
    ],
    article: {
      title: 'AIUB Job Fair 2026',
      blocks: [
        { t: 'h3', v: 'Connecting talent with career opportunities' },
        {
          t: 'p',
          v: "<strong>Date:</strong> 28 November 2026<br /><strong>Time:</strong> 10:00 AM to 4:00 PM<br /><strong>Location:</strong> American International University-Bangladesh (AIUB), Kuratoli, Dhaka<br /><strong>Organization:</strong> NidusLab<br /><strong>Role:</strong> Business Development Executive<br /><strong>Stall:</strong> 45 &nbsp;·&nbsp; <strong>Interview room:</strong> 2105, Annex 2<br /><strong>Organized by:</strong> American International University-Bangladesh (AIUB)",
        },
        { t: 'h3', v: 'About the event' },
        {
          t: 'p',
          v: "I went to the <strong>AIUB Job Fair 2026</strong> for <strong>NidusLab</strong>. I met lots of students and fresh grads and people just starting out.",
        },
        {
          t: 'p',
          v: "It was a great chance to show what NidusLab builds and to meet people we might hire. We did it face to face with real talks and interviews.",
        },
        { t: 'h3', v: 'My contributions' },
        {
          t: 'ul',
          v: [
            "Represented NidusLab at the AIUB Job Fair 2026.",
            "Showed visitors what NidusLab makes and how our products fit together.",
            "Talked with students and fresh grads about jobs.",
            "Kept candidates engaged and helped with hiring.",
            "Helped run candidate interviews in the interview room.",
            "Introduced <strong>NidusJob</strong>. It's our job marketplace powered by AI plus real human judgement.",
            "Helped build our employer brand and made lots of new connections.",
          ],
        },
        { t: 'h3', v: 'Key takeaways' },
        {
          t: 'p',
          v: "I got better at business talk and at running hiring on the spot. I also learned a lot about speaking for a company and meeting new people.",
        },
      ],
    },
  },
  {
    id: 'uiu-career-fair-2026',
    name: 'UIU National Career Fair 2026',
    meta: '25 November 2026 · United International University',
    blurb:
      "I was at the UIU National Career Fair 2026 for NidusLab. I met students, fresh grads and young people starting their careers.",
    cover: 'assets/events/uiu-career-fair-2026/1.jpg',
    coverSrcSet: 'assets/events/uiu-career-fair-2026/1.jpg 1x',
    photos: [
      { src: 'assets/events/uiu-career-fair-2026/1.jpg', srcSet: 'assets/events/uiu-career-fair-2026/1.jpg 1x', alt: 'Nazzas with the UIU National Career Fair 2026 award' },
      { src: 'assets/events/uiu-career-fair-2026/2.jpg', srcSet: 'assets/events/uiu-career-fair-2026/2.jpg 1x', alt: 'Selfie at the NidusLab booth' },
      { src: 'assets/events/uiu-career-fair-2026/3.jpg', srcSet: 'assets/events/uiu-career-fair-2026/3.jpg 1x', alt: 'Handing NidusLab merchandise to a visitor' },
      { src: 'assets/events/uiu-career-fair-2026/4.jpg', srcSet: 'assets/events/uiu-career-fair-2026/4.jpg 1x', alt: 'Helping a student sign up at the NidusLab booth' },
      { src: 'assets/events/uiu-career-fair-2026/5.jpg', srcSet: 'assets/events/uiu-career-fair-2026/5.jpg 1x', alt: 'At the fair ground beside the company stalls' },
      { src: 'assets/events/uiu-career-fair-2026/6.jpg', srcSet: 'assets/events/uiu-career-fair-2026/6.jpg 1x', alt: 'With a visitor holding a NidusLab gift pack' },
      { src: 'assets/events/uiu-career-fair-2026/7.jpg', srcSet: 'assets/events/uiu-career-fair-2026/7.jpg 1x', alt: 'Students crowding the NidusLab booth' },
      { src: 'assets/events/uiu-career-fair-2026/8.jpg', srcSet: 'assets/events/uiu-career-fair-2026/8.jpg 1x', alt: 'The NidusLab team receiving recognition at the fair' },
      { src: 'assets/events/uiu-career-fair-2026/9.jpg', srcSet: 'assets/events/uiu-career-fair-2026/9.jpg 1x', alt: 'The NidusLab booth team' },
    ],
    article: {
      title: 'UIU National Career Fair 2026',
      blocks: [
        { t: 'h3', v: 'One step closer to your career' },
        {
          t: 'p',
          v: '<strong>Date:</strong> 25 November 2026<br /><strong>Location:</strong> United International University (UIU), Dhaka, Bangladesh<br /><strong>Organization:</strong> NidusLab<br /><strong>Role:</strong> Business Development Executive<br /><strong>Organized by:</strong> United International University (UIU)',
        },
        { t: 'h3', v: 'About the event' },
        {
          t: 'p',
          v: "I joined the <strong>UIU National Career Fair 2026</strong> for <strong>NidusLab</strong>. I spent the day meeting students and fresh grads and people starting out.",
        },
        {
          t: 'p',
          v: "We showed what NidusLab builds and talked with people we might hire. We made real connections with new talent too.",
        },
        { t: 'h3', v: 'My contributions' },
        {
          t: 'ul',
          v: [
            "Represented NidusLab at the career fair.",
            "Walked visitors through NidusLab's products and tech.",
            "Talked with students and fresh grads about jobs.",
            "Helped with hiring and kept candidates engaged.",
            "Collected candidate details and set up intros.",
            "Introduced <strong>NidusJob</strong> and its job platform powered by AI plus real human judgement.",
          ],
        },
        { t: 'h3', v: 'Key takeaways' },
        {
          t: 'p',
          v: "I got real practice speaking for a company and meeting talent. Plus plenty of hands on work in branding and hiring and networking.",
        },
      ],
    },
  },
  {
    id: 'nidus-team-day-out-2026',
    name: 'Nidus Team Day-Out 2026',
    meta: '10 October 2026 · Suvarna Grama Amusement Park',
    blurb:
      "NidusLab's team day out at Suvarna Grama Amusement Park. Rides, water games and a whole day together away from the office.",
    cover: 'assets/events/nidus-team-day-out-2026/3-1024.webp',
    coverSrcSet:
      'assets/events/nidus-team-day-out-2026/3-640.webp 640w, assets/events/nidus-team-day-out-2026/3-1024.webp 1024w, assets/events/nidus-team-day-out-2026/3-1600.webp 1600w',
    coverBlur: GALLERY_BLUR['events/nidus-team-day-out-2026-3'],
    coverFit: 'fill',
    photos: [
      {
        src: 'assets/events/nidus-team-day-out-2026/3-1024.webp',
        srcSet:
          'assets/events/nidus-team-day-out-2026/3-640.webp 640w, assets/events/nidus-team-day-out-2026/3-1024.webp 1024w, assets/events/nidus-team-day-out-2026/3-1600.webp 1600w',
        blur: GALLERY_BLUR['events/nidus-team-day-out-2026-3'],
        alt: 'Three teammates in life jackets giving a thumbs-up',
      },
      {
        src: 'assets/events/nidus-team-day-out-2026/2-1024.webp',
        srcSet:
          'assets/events/nidus-team-day-out-2026/2-640.webp 640w, assets/events/nidus-team-day-out-2026/2-1024.webp 1024w, assets/events/nidus-team-day-out-2026/2-1600.webp 1600w',
        blur: GALLERY_BLUR['events/nidus-team-day-out-2026-2'],
        alt: 'Posing in a life jacket at the water park',
      },
      {
        src: 'assets/events/nidus-team-day-out-2026/1-1024.webp',
        srcSet:
          'assets/events/nidus-team-day-out-2026/1-640.webp 640w, assets/events/nidus-team-day-out-2026/1-1024.webp 1024w, assets/events/nidus-team-day-out-2026/1-1600.webp 1600w',
        blur: GALLERY_BLUR['events/nidus-team-day-out-2026-1'],
        alt: 'Nidus team lined up by the lake at Suvarna Grama',
      },
      {
        src: 'assets/events/nidus-team-day-out-2026/4-1024.webp',
        srcSet:
          'assets/events/nidus-team-day-out-2026/4-640.webp 640w, assets/events/nidus-team-day-out-2026/4-1024.webp 1024w, assets/events/nidus-team-day-out-2026/4-1600.webp 1600w',
        blur: GALLERY_BLUR['events/nidus-team-day-out-2026-4'],
        alt: 'Teammates in the pool with life rings',
      },
      {
        src: 'assets/events/nidus-team-day-out-2026/5-1024.webp',
        srcSet:
          'assets/events/nidus-team-day-out-2026/5-640.webp 640w, assets/events/nidus-team-day-out-2026/5-1024.webp 1024w, assets/events/nidus-team-day-out-2026/5-1600.webp 1600w',
        blur: GALLERY_BLUR['events/nidus-team-day-out-2026-5'],
        alt: 'Team selfie on the bus ride to the park',
      },
      {
        src: 'assets/events/nidus-team-day-out-2026/6-1024.webp',
        srcSet:
          'assets/events/nidus-team-day-out-2026/6-640.webp 640w, assets/events/nidus-team-day-out-2026/6-1024.webp 1024w, assets/events/nidus-team-day-out-2026/6-1600.webp 1600w',
        blur: GALLERY_BLUR['events/nidus-team-day-out-2026-6'],
        alt: 'NidusJob team photo in matching polo shirts',
      },
    ],
    article: {
      title: 'Nidus Team Day-Out 2026',
      blocks: [
        { t: 'h3', v: 'Organized by NidusLab • Suvarna Grama Amusement Park' },
        {
          t: 'p',
          v: "On <strong>October 10, 2026</strong> I joined <strong>Nidus Team Day-Out 2026</strong>. <strong>NidusLab</strong> took the whole team to <strong>Suvarna Grama Amusement Park</strong>. It was a much needed break from the office and a great chance to hang out with my colleagues.",
        },
        {
          t: 'p',
          v: "The whole day was full of fun and laughs. We tried the rides and cracked jokes and talked a lot. We took a ton of photos and made memories we'll keep for a long time.",
        },
        {
          t: 'p',
          v: "The best part? Getting to know my teammates in a chill setting. At the office we're all busy with our own tasks and meetings. This day let us connect beyond work and grow closer as a team.",
        },
        {
          t: 'p',
          v: "I loved the good vibes and the time with everyone. It reminded me how much good relationships matter at work. Days like this make working together even better.",
        },
        {
          t: 'p',
          v: "Big thanks to our <strong>Founder &amp; CEO Akh Karim Sir</strong> for setting this up. He gave the whole team a day to relax and have fun together. I really appreciate the thought and effort behind it.",
        },
        {
          t: 'p',
          v: "All in all the day was pure joy and friendship and team spirit. Grateful to be part of the NidusLab family.",
        },
        {
          t: 'p',
          v: "Definitely one of those days I'll remember with a smile! 💜",
        },
      ],
    },
  },
  {
    id: 'gub-2026',
    name: 'AI & Career Seminar · GUB 2026',
    meta: '23 August 2026 · Green University of Bangladesh',
    blurb: "NidusLab's campus seminar on AI and careers and where hiring is going.",
    cover: 'assets/gub/1-1024.webp',
    coverSrcSet:
      'assets/gub/1-640.webp 640w, assets/gub/1-1024.webp 1024w, assets/gub/1-1600.webp 1600w',
    coverBlur: GUB_BLUR['1'],
    photos: [
      {
        src: 'assets/gub/1-1024.webp',
        srcSet: 'assets/gub/1-640.webp 640w, assets/gub/1-1024.webp 1024w, assets/gub/1-1600.webp 1600w',
        blur: GUB_BLUR['1'],
        alt: 'AI and Career Guidance Seminar cover',
      },
      {
        src: 'assets/gub/2-1024.webp',
        srcSet: 'assets/gub/2-640.webp 640w, assets/gub/2-1024.webp 1024w, assets/gub/2-1600.webp 1600w',
        blur: GUB_BLUR['2'],
        alt: 'Seminar award presentation',
      },
      {
        src: 'assets/gub/3-1024.webp',
        srcSet: 'assets/gub/3-640.webp 640w, assets/gub/3-1024.webp 1024w, assets/gub/3-1600.webp 1600w',
        blur: GUB_BLUR['3'],
        alt: 'Signing event documents',
      },
      {
        src: 'assets/gub/4-1024.webp',
        srcSet: 'assets/gub/4-640.webp 640w, assets/gub/4-1024.webp 1024w, assets/gub/4-1600.webp 1600w',
        blur: GUB_BLUR['4'],
        alt: 'Seminar group photo',
      },
      {
        src: 'assets/gub/5-1024.webp',
        srcSet: 'assets/gub/5-640.webp 640w, assets/gub/5-1024.webp 1024w, assets/gub/5-1600.webp 1600w',
        blur: GUB_BLUR['5'],
        alt: 'Seminar audience',
      },
      {
        src: 'assets/gub/6-1024.webp',
        srcSet: 'assets/gub/6-640.webp 640w, assets/gub/6-1024.webp 1024w, assets/gub/6-1600.webp 1600w',
        blur: GUB_BLUR['6'],
        alt: 'Seminar team photo',
      },
    ],    article: {
      title: "GUB 2026 · AI & Career Guidance Seminar",
      blocks: [
        { t: 'h3', v: "Getting Students Ready for Careers in the Age of AI" },
        {
          t: 'p',
          v: "AI is changing how we learn, work and build careers. And it's moving fast. So <strong>NidusLab</strong> ran an <strong>AI &amp; Career Guidance Seminar</strong> at <strong>Green University of Bangladesh</strong> on <strong>23 August 2026</strong>. We did it together with the university’s <strong>Center for Career Development (CCD)</strong>.",
        },
        {
          t: 'p',
          v: "Students came to learn how AI is changing the job market. They wanted to know what skills employers want and how to stand out.",
        },
        { t: 'h3', v: "A Day of Learning and Meeting People" },
        {
          t: 'p',
          v: "We started early. The NidusLab team had a booth up on campus by <strong>9:00 AM</strong>. Students dropped by all day to learn about NidusLab, NidusJob and our AI career tools.",
        },
        {
          t: 'p',
          v: "The main seminar ran from <strong>2:00 PM to 4:30 PM</strong> on the Green University campus. It was all about how AI is changing careers and why you have to keep learning.",
        },
        { t: 'p', v: "Students got practical tips on topics like these." },
        {
          t: 'ul',
          v: [
            'The impact of AI on the future job market',
            'How AI is changing traditional career paths',
            'Skills students should develop for the future',
            'How to use AI as a career development tool',
            'Building a stronger and more competitive professional profile',
          ],
        },
        { t: 'h3', v: "How Hiring Is Changing" },
        {
          t: 'p',
          v: "A big focus was showing students how tech is changing the way companies hire.",
        },
        {
          t: 'p',
          v: "With <strong>NidusJob</strong> students can try AI career tools that make job hunting smarter and more personal. It matches you with the right jobs. It helps you fix your resume and shows what skills you're missing.",
        },
        {
          t: 'p',
          v: "Students saw that AI isn't some far off future thing. It's already part of today’s workplace.",
        },
        { t: 'h3', v: 'More Than Just a Seminar' },
        {
          t: 'p',
          v: "For NidusLab this was way more than one seminar. We got to talk with students directly and hear their real worries about jobs.",
        },
        {
          t: 'p',
          v: "At the booth students met our team. They learned what we build and saw how NidusJob can help them all through their careers.",
        },
        {
          t: 'p',
          v: "The students brought so much energy. That made the whole day special.",
        },
        { t: 'h3', v: 'Building a Smarter Career Ecosystem' },
        {
          t: 'p',
          v: "Tech keeps changing. So good grades alone won't cut it anymore. Students need to adapt and pick up digital skills. They need to talk well and solve problems and never stop learning.",
        },
        {
          t: 'p',
          v: "At NidusLab we think tech should make these chances easier for everyone to reach.",
        },
        {
          t: 'p',
          v: "With events like the <strong>AI &amp; Career Guidance Seminar</strong> we want to bring students, tech and the job market closer. That way young people walk into their careers better prepared.",
        },
        { t: 'h3', v: "Meet NidusJob. A Smarter Way to Build Your Career" },
        {
          t: 'p',
          v: "We also introduced <strong>NidusJob</strong>. It’s NidusLab’s AI job marketplace and it makes job hunting and hiring smarter and faster.",
        },
        {
          t: 'p',
          v: "Finding the right job is tough. You scroll through endless posts and fix your resume again and again. And you still wonder if a role really fits you. The old way is slow and full of guesswork.",
        },
        { t: 'p', v: "<strong>NidusJob uses AI to make all of this way simpler.</strong>" },
        { t: 'p', v: "Here's what job seekers get with NidusJob." },
        {
          t: 'ul',
          v: [
            "<strong>AI Job Matching.</strong> Find jobs that fit your background and skills",
            "<strong>CV and Job Match Score.</strong> See how well your CV fits a job",
            "<strong>AI Skill Gap Check.</strong> Know which skills to learn next",
            "<strong>Smarter Applications.</strong> Make career moves with less guesswork",
          ],
        },
        {
          t: 'p',
          v: "The goal is simple. <strong>Make job hunting easier and help people make smarter career moves.</strong>",
        },
        {
          t: 'p',
          v: "For the Green University students NidusJob was a real example of AI helping with more than study. It can help build a career too.",
        },
        { t: 'h3', v: 'Looking Ahead' },
        {
          t: 'p',
          v: "The Green University seminar was a great step. It brought education a little closer to the fast changing world of tech and jobs.",
        },
        {
          t: 'p',
          v: "Huge thanks to <strong>Green University of Bangladesh</strong> and the <strong>Center for Career Development (CCD)</strong> for their support. And thanks to every student who came to the seminar, visited our booth and jumped into the conversation.",
        },
        {
          t: 'p',
          v: "Work is changing. <strong>And the next generation needs to be ready for it.</strong>",
        },
        { t: 'h3', v: "NidusLab · Building Smart Solutions" },
        {
          t: 'p',
          v: '<strong>NidusLab:</strong> <a href="https://niduslab.com/" target="_blank" rel="noopener noreferrer">niduslab.com</a><br/><strong>NidusJob:</strong> <a href="https://nidusjob.com/" target="_blank" rel="noopener noreferrer">nidusjob.com</a>',
        },
      ],
    },
  },
  {
    id: 'bswc-winter-clothes-2026',
    name: 'Winter Clothes Distribution Program 2026',
    meta: '2026 · BUFT Social Welfare Club',
    blurb:
      "I helped plan and run a winter clothes drive with the BUFT Social Welfare Club. We packed the clothes and handed them out on the day.",
    cover: 'assets/events/bswc-winter-2026/1-1024.webp',
    coverSrcSet:
      'assets/events/bswc-winter-2026/1-640.webp 640w, assets/events/bswc-winter-2026/1-1024.webp 1024w, assets/events/bswc-winter-2026/1-1600.webp 1600w',
    coverBlur: GALLERY_BLUR['events/bswc-winter-2026-1'],
    photos: [
      {
        src: 'assets/events/bswc-winter-2026/1-1024.webp',
        srcSet:
          'assets/events/bswc-winter-2026/1-640.webp 640w, assets/events/bswc-winter-2026/1-1024.webp 1024w, assets/events/bswc-winter-2026/1-1600.webp 1600w',
        blur: GALLERY_BLUR['events/bswc-winter-2026-1'],
        alt: 'Winter clothes distribution programme',
      },
      {
        src: 'assets/events/bswc-winter-2026/2-1024.webp',
        srcSet:
          'assets/events/bswc-winter-2026/2-640.webp 640w, assets/events/bswc-winter-2026/2-1024.webp 1024w, assets/events/bswc-winter-2026/2-1600.webp 1600w',
        blur: GALLERY_BLUR['events/bswc-winter-2026-2'],
        alt: 'Distributing winter clothing',
      },
      {
        src: 'assets/events/bswc-winter-2026/3-1024.webp',
        srcSet:
          'assets/events/bswc-winter-2026/3-640.webp 640w, assets/events/bswc-winter-2026/3-1024.webp 1024w, assets/events/bswc-winter-2026/3-1600.webp 1600w',
        blur: GALLERY_BLUR['events/bswc-winter-2026-3'],
        alt: 'BUFT Social Welfare Club team at the distribution',
      },
    ],
    article: {
      title: 'Winter Clothes Distribution Program 2026',
      blocks: [
        { t: 'h3', v: 'Joint Secretary | BUFT Social Welfare Club' },
        {
          t: 'p',
          v: "In 2026 I joined a winter clothes drive run by the <strong>BUFT Social Welfare Club</strong>. As <strong>Joint Secretary of the club</strong> I helped plan and coordinate it with the team. We got the clothes ready and I helped run things on the day.",
        },
        {
          t: 'p',
          v: "The best part was meeting people who were struggling to get through the winter with very little. Handing over a warm piece of clothing feels small. But the smiles and thanks on people&rsquo;s faces showed me how much a little help can mean. It felt different from my usual study and club work. I got to meet people directly and understand what they go through.",
        },
        {
          t: 'p',
          v: "Being on the organizing team taught me a lot about teamwork and responsibility. We sorted the clothes and planned the handout. We made sure help reached the people who really needed it. It made me feel more responsible for my community.",
        },
        {
          t: 'p',
          v: "This one mattered to me. It showed me that social work isn't always about big changes. Sometimes a little time and an honest effort can bring someone comfort. It felt good and it pushed me to keep helping people in real ways.",
        },
      ],
    },
  },
  {
    id: 'dhaka-north-marathon-2025-season-1',
    name: "Organizer at Dhaka North Marathon 2025 | Season 1",
    meta: '2025 · Dhaka North Marathon',
    blurb:
      "I was an organizer for Dhaka North Marathon 2025 (Season 1). I handled planning and communication so race day went smooth.",
    cover: 'assets/events/Dhaka North/1.jpeg',
    coverSrcSet: 'assets/events/Dhaka North/1.jpeg 1x',
    photos: [
      {
        src: 'assets/events/Dhaka North/1.jpeg',
        srcSet: 'assets/events/Dhaka North/1.jpeg 1x',
        alt: 'Dhaka North Marathon 2025 | Season 1 cover photo',
      },
      {
        src: 'assets/events/Dhaka North/2.jpeg',
        srcSet: 'assets/events/Dhaka North/2.jpeg 1x',
        alt: 'Dhaka North Marathon 2025 | Season 1 event setup',
      },
      {
        src: 'assets/events/Dhaka North/3.jpeg',
        srcSet: 'assets/events/Dhaka North/3.jpeg 1x',
        alt: 'Dhaka North Marathon 2025 | Season 1 organizing moment',
      },
    ],
    article: {
      title: "Organizer at Dhaka North Marathon 2025 | Season 1",
      blocks: [
        { t: 'h3', v: "Organizer · Dhaka North Marathon 2025 | Season 1" },
        {
          t: 'p',
          v: "I worked as an <strong>Organizer at Dhaka North Marathon 2025 | Season 1</strong>. It got me into a big public event way beyond my usual study and work.",
        },
        {
          t: 'p',
          v: "Being on the team showed me how much planning and teamwork a big event needs. Tons of runners and volunteers and organizers all in one place. I helped prep the event and line up activities and keep everything running smooth. I got to own different parts of the day.",
        },
        {
          t: 'p',
          v: "Working behind the scenes of a marathon is a whole different game from running one. So many things need you at once. Sometimes you just have to make the call fast. It made me better at talking with people and working in a team. Better at managing time and fixing problems on the spot too.",
        },
        {
          t: 'p',
          v: "My favorite part was the energy of the runners on race day. People of all ages came together with one goal. Helping make that happen felt really good. Even from behind the scenes.",
        },
        {
          t: 'p',
          v: "I also learned that great events happen because lots of people put in the work. Every small job matters. Working with the team showed me that up close. It taught me a lot about running events and staying calm under pressure.",
        },
        {
          t: 'p',
          v: "I'm grateful I got to be part of <strong>Dhaka North Marathon 2025 | Season 1</strong>. It helped me grow and pick up real skills. And it showed me how much teamwork matters at real events.",
        },
      ],
    },
  },
];

/* Awards & Achievements section (after Journey) */
export const AWARDS = [
  {
    kind: 'Award',
    year: '2026',
    title: 'Excellence in Punctuality',
    org: 'NidusLab',
    text: 'For outstanding punctuality and consistency throughout the year. One of three people picked for it.',
    photo: 'assets/achievements/punctuality/nazzas.jpg',
    featured: true,
  },
  {
    kind: 'Appreciation',
    year: '2026',
    title: 'Certificate of Appreciation',
    org: 'Shukhee (Grameen HealthTech)',
    text: 'For helping run the health camp and mental health seminar at BUFT.',
  },
  {
    kind: 'Certificate',
    year: '2025',
    title: 'Tarunno Utsab 2025',
    org: 'BUFT Debate Club',
    text: 'For organizing the event and keeping the volunteers in sync on the day.',
  },
];
export const AWARD_LISTS = [
  {
    label: 'Volunteer work',
    items: [
      { t: 'National Job Fest', s: 'BUFT Career Development Club · Volunteer' },
      { t: 'Tarunno Utsab 2025', s: 'BUFT Debate Club · Organizer and volunteer' },
      { t: 'Health camp & mental health seminar', s: 'BUFT Social Welfare Club with Shukhee · 9 April 2026' },
    ],
  },
  {
    label: 'On the field',
    items: [
      { t: 'Referee · KPL Football Tournament 2026', s: 'Season 3' },
      { t: 'Referee · KPL Football Tournament 2025', s: 'Season 2' },
    ],
  },
];

export const ACHIEVEMENTS = [
  {
    id: 'buft-tarunno-utsab-2025',
    name: 'BUFT Tarunno Utsab 2025',
    role: 'Organizer | BUFT Debate Club',
    date: 'August 2025',
    meta: 'August 2025 · BUFT Debate Club',
    blurb:
      "I helped organize BUFT Tarunno Utsab 2025 with the BUFT Debate Club. From planning to running the day on the ground.",
    /* portrait certificate scans — letterbox them rather than crop */
    fit: 'contain',
    cover: 'assets/achievements/debate-club/1-1024.webp',
    coverSrcSet:
      'assets/achievements/debate-club/1-640.webp 640w, assets/achievements/debate-club/1-1024.webp 1024w, assets/achievements/debate-club/1-1600.webp 1600w',
    coverBlur: GALLERY_BLUR['achievements/debate-club-1'],
    photos: [
      {
        src: 'assets/achievements/debate-club/1-1024.webp',
        srcSet:
          'assets/achievements/debate-club/1-640.webp 640w, assets/achievements/debate-club/1-1024.webp 1024w, assets/achievements/debate-club/1-1600.webp 1600w',
        blur: GALLERY_BLUR['achievements/debate-club-1'],
        alt: 'BUFT Tarunno Utsab 2025 certificate',
      },
      {
        src: 'assets/achievements/debate-club/2-1024.webp',
        srcSet:
          'assets/achievements/debate-club/2-640.webp 640w, assets/achievements/debate-club/2-1024.webp 1024w, assets/achievements/debate-club/2-1600.webp 1600w',
        blur: GALLERY_BLUR['achievements/debate-club-2'],
        alt: 'BUFT Tarunno Utsab 2025 recognition',
      },
    ],
    article: {
      title: 'BUFT Tarunno Utsab 2025',
      blocks: [
        { t: 'h3', v: 'Organizer | BUFT Debate Club' },
        {
          t: 'p',
          v: "I joined the <strong>BUFT Debate Club</strong> as an organizer for <strong>BUFT Tarunno Utsab 2025</strong>. I helped plan and coordinate the event. On the day I handled activities and helped the participants out.",
        },
      ],
    },
  },

  {
    id: 'shukhee-seminar-2026',
    name: 'Shukhee Mental Health Awareness Seminar',
    role: 'BUFT Social Welfare Club',
    date: '9 April 2026',
    meta: '9 April 2026 · BUFT Social Welfare Club',
    blurb:
      "Got a Certificate of Appreciation from Shukhee (Grameen HealthTech) for helping with the health camp and mental health seminar at BUFT.",
    /* portrait photograph of the framed certificate — letterbox, do not crop */
    fit: 'contain',
    cover: 'assets/achievements/shukhee-seminar-2026/1-1024.webp',
    coverSrcSet:
      'assets/achievements/shukhee-seminar-2026/1-640.webp 640w, assets/achievements/shukhee-seminar-2026/1-1024.webp 1024w, assets/achievements/shukhee-seminar-2026/1-1600.webp 1600w',
    coverBlur: GALLERY_BLUR['achievements/shukhee-seminar-2026-1'],
    photos: [
      {
        src: 'assets/achievements/shukhee-seminar-2026/1-1024.webp',
        srcSet:
          'assets/achievements/shukhee-seminar-2026/1-640.webp 640w, assets/achievements/shukhee-seminar-2026/1-1024.webp 1024w, assets/achievements/shukhee-seminar-2026/1-1600.webp 1600w',
        blur: GALLERY_BLUR['achievements/shukhee-seminar-2026-1'],
        alt: 'Certificate of Appreciation from Shukhee for the BUFT Social Welfare Club',
      },
    ],
    article: {
      title: 'Shukhee Mental Health Awareness Seminar',
      blocks: [
        { t: 'h3', v: 'Certificate of Appreciation · Shukhee (Grameen HealthTech)' },
        {
          t: 'p',
          v: "I joined the <strong>Shukhee Mental Health Awareness Seminar</strong>. It was about health and social issues people deal with every day. I learned why health awareness matters. The right info really helps people make better choices for themselves and their families.",
        },
        {
          t: 'p',
          v: "It was a great chance to learn outside the classroom. I heard different views on health and well being. Turns out lots of health problems get easier when people have the right info and feel free to talk about them.",
        },
        {
          t: 'p',
          v: "It also showed me how much good communication matters with people from all walks of life. Listening to the speakers and chatting with others made one thing clear. Programs like this really get people to care about their health.",
        },
        {
          t: 'p',
          v: "For me it was special because it tied learning to real life. It made me pay more attention to the people around me. Sharing what you know is a simple way to give back.",
        },
      ],
    },
  },
  {
    id: 'kpl-football-tournament-2025-season-2',
    name: "Referee at KPL Football Tournament 2025 | Season 2",
    role: 'Football Referee',
    date: '2025',
    meta: '2025 · KPL Football Tournament',
    blurb:
      "I refereed KPL Football Tournament 2025 (Season 2). Kept the games fair and stayed calm under pressure.",
    fit: 'cover',
    cover: 'assets/achievements/Football/1.jpeg',
    coverSrcSet: 'assets/achievements/Football/1.jpeg 1x',
    photos: [
      {
        src: 'assets/achievements/Football/1.jpeg',
        srcSet: 'assets/achievements/Football/1.jpeg 1x',
        alt: 'KPL Football Tournament 2025 | Season 2 referee moment',
      },
    ],
    article: {
      title: "Referee at KPL Football Tournament 2025 | Season 2",
      blocks: [
        { t: 'h3', v: "Football Referee · KPL Football Tournament 2025 | Season 2" },
        {
          t: 'p',
          v: "I worked as a <strong>Football Referee at KPL Football Tournament 2025 | Season 2</strong>. It was a great experience. I got to help the tournament right from the field and make sure every match was fair and by the rules.",
        },
        {
          t: 'p',
          v: "Refereeing taught me football isn't just about the players. You need sharp focus and quick calls. Patience too and a cool head when things get heated. No two matches were the same and each one made me more confident.",
        },
        {
          t: 'p',
          v: "I really loved being part of the tournament and the whole vibe around it. Looking back it gave me great memories and some real lessons beyond the classroom. ❤️",
        },
      ],
    },
  },
  {
    id: 'kpl-football-tournament-2026-season-3',
    name: "Referee at KPL Football Tournament 2026 | Season 3",
    role: 'Football Referee',
    date: '2026',
    meta: '2026 · KPL Football Tournament',
    blurb:
      "I refereed KPL Football Tournament 2026 (Season 3). Kept the games fair and stayed calm under pressure.",
    fit: 'cover',
    cover: 'assets/achievements/Football/KPL 3..jpeg',
    coverSrcSet: 'assets/achievements/Football/KPL%203..jpeg 1x',
    photos: [
      {
        src: 'assets/achievements/Football/KPL 3..jpeg',
        srcSet: 'assets/achievements/Football/KPL%203..jpeg 1x',
        alt: 'KPL Football Tournament 2026 | Season 3 referee receiving the tournament referee trophy',
      },
      {
        src: 'assets/achievements/Football/KPL3.3.jpeg',
        srcSet: 'assets/achievements/Football/KPL3.3.jpeg 1x',
        alt: 'KPL Football Tournament 2026 | Season 3 referee with a player on the field',
      },
      {
        src: 'assets/achievements/Football/KPL3.4.jpeg',
        srcSet: 'assets/achievements/Football/KPL3.4.jpeg 1x',
        alt: 'KPL Football Tournament 2026 | Season 3 referee on the field',
      },
    ],
    article: {
      title: "Referee at KPL Football Tournament 2026 | Season 3",
      blocks: [
        { t: 'h3', v: "Football Referee · KPL Football Tournament 2026 | Season 3" },
        {
          t: 'p',
          v: "I got to be a <strong>Football Referee at KPL Football Tournament 2026 | Season 3</strong>. Being out on the field was unforgettable. I had to keep play fair, stick to the rules and make calls under pressure.",
        },
        {
          t: 'p',
          v: "Football has always been more than a game for me. Seeing it as a referee gave me a whole new view of the sport. Running the match and staying focused the whole time made me more confident and more disciplined.",
        },
        {
          t: 'p',
          v: "Big thanks to the KPL organizers for having me. It was a great experience and a memory I'm gonna carry with me. ❤️",
        },
        {
          t: 'p',
          v: "<strong>🎥 My Vlog</strong><br />KPL Football Tournament 2026 | Season 3<br /><a href=\"https://www.facebook.com/share/v/14s2exX5dQC/\" target=\"_blank\" rel=\"noreferrer\">Watch my vlog on Facebook</a>",
        },
      ],
    },
  },
];

export const SOCIALS = [
  {
    icon: 'github',
    name: 'GitHub',
    handle: 'github.com/nazzasunib',
    url: 'https://github.com/nazzasunib',
    tone: '#f5f2ea',
  },
  {
    icon: 'linkedin',
    name: 'LinkedIn',
    handle: 'Nazzas Ibn Shams Unib',
    url: 'https://www.linkedin.com/in/nazzas-ibn-shams-unib17',
    tone: '#4ea3ff',
  },
  {
    icon: 'facebook',
    name: 'Facebook',
    handle: 'facebook.com/It.is.me.Unib',
    url: 'https://www.facebook.com/It.is.me.Unib',
    tone: '#5a8cff',
  },
  {
    icon: 'instagram',
    name: 'Instagram',
    handle: '@nazzas_unib',
    url: 'https://www.instagram.com/nazzas_unib',
    tone: '#ff7db0',
  },
  {
    icon: 'facebook',
    name: 'Facebook Page',
    handle: 'Business / Professional',
    url: 'https://www.facebook.com/profile.php?id=61559838521019',
    tone: '#5a8cff',
  },
  {
    icon: 'youtube',
    name: 'YouTube',
    handle: '@your_bother',
    url: 'https://youtube.com/@your_bother',
    tone: '#ff5c39',
  },
  {
    icon: 'globe',
    name: 'Portfolio',
    handle: 'nazzasunib.github.io',
    url: 'https://nazzasunib.github.io/my-portfolio/',
    tone: '#23d3b0',
  },
  {
    icon: 'cart',
    name: 'Shop at UNA Mart',
    handle: 'Explore products & shop online',
    url: 'https://unamart.online/',
    tone: '#ffb020',
  },
];

/* =====================================================================
   RECRUITER SECTIONS — Now, Case study, Project deep dive.

   Everything here comes from facts already in this file.
   ===================================================================== */

/* ---------- Now: what I'm doing at the moment (update every few months) ---------- */
/* repo names (lowercase) to show under "More on GitHub". Empty = every public non-fork repo with a description */
export const PINNED_REPOS = [];

export const NOW = {
  items: [
    {
      label: 'Working on',
      text: 'Business development at NidusLab, mainly university partnerships and campus outreach for NidusJob.',
    },
    { label: 'Studying', text: 'Final year of B.Sc. Textile Engineering at BUFT (Batch 222).' },
    {
      label: 'Learning',
      text: 'Web development and AI tools. Every new feature on this site is practice.',
    },
    {
      label: 'Open to',
      text: 'Full-time roles, internships and collaborations in textiles, business development and tech.',
    },
  ],
};

/* ---------- Case studies: business development work with real outcomes ---------- */
export const CASE_STUDIES = [
  {
    id: 'gub-campus-outreach',
    eventId: 'gub-2026', // opens this event's full story
    title: 'Taking NidusJob to campus',
    client: 'Green University of Bangladesh · Center for Career Development',
    type: 'University partnership',
    date: '23 August 2026',
    role: 'Business Development Executive, NidusLab',
    cover: 'assets/gub/4-1024.webp',
    coverSrcSet:
      'assets/gub/4-640.webp 640w, assets/gub/4-1024.webp 1024w, assets/gub/4-1600.webp 1600w',
    coverBlur: GUB_BLUR['4'],
    challenge:
      'Students wanted to know how AI is reshaping hiring. NidusLab wanted to meet young job seekers face to face and put NidusJob in their hands.',
    approach: [
      "Partnered with the university's Center for Career Development to host an AI & Career Guidance Seminar on campus.",
      'Ran a NidusLab booth from 9:00 AM so students could meet the team and try NidusJob first-hand.',
      'Held a 2:00 to 4:30 PM session on the AI job market, changing career paths and the skills employers look for.',
      'Introduced NidusJob: AI job matching, CV match score, skills-gap analysis and smarter applications.',
    ],
    facts: [
      { value: '1', label: 'University partnership' },
      { value: '9 AM', label: 'Booth opened' },
      { value: '2.5 h', label: 'Seminar session' },
      { value: '4', label: 'NidusJob features shown' },
    ],
  },
];

/* ---------- Project deep dive: the fabric analysis project ---------- */
export const FABRIC_PROJECT = {
  title: 'Textile Fabric Analysis',
  org: 'BUFT · Academic project',
  summary:
    'A team project at BUFT: we tested a set of fabric samples for yarn count, structure and quality, then wrote the findings up as a technical report.',
  scope: [
    { icon: 'spool', title: 'Yarn count', text: 'Measured the yarn count of every sample.' },
    { icon: 'weave', title: 'Fabric type', text: 'Identified each sample\'s type and structure.' },
    { icon: 'check', title: 'Fabric quality', text: 'Checked each fabric\'s quality against the brief.' },
    { icon: 'users', title: 'Technical report', text: 'Documented our method and findings as a team.' },
  ],
};

/* ---------- B.Sc. thesis: denting order and denim quality ---------- */
export const DENIM_PROJECT = {
  id: 'denting',
  title: 'Influence of Denting Order on 100% Cotton-based Denim Fabric Quality and Appearance',
  short: 'Denting order vs. denim quality',
  kind: 'B.Sc. thesis project',
  org: 'Department of Textile Engineering, BUFT',
  date: 'November 2026',
  supervisor: 'Mohammad Hossain, Lecturer, Dept. of Textile Engineering, BUFT',
  team: ['Hredoy Ahasan Shahim', 'Md. Rifat Bin Shadat', 'Riyad', 'Nazzas Ibn Shams Unib', 'MD Shakib Rayhan'],
  pdf: 'assets/projects/denting-order-denim-thesis.pdf',
  summary:
    "Denting order is how warp ends go through the dents of a loom reed. We wove four 100% cotton 3/1 twill denim samples. The only thing we changed was the denting order. Then we checked what that one change does to strength, wear and looks.",
  setup: [
    { k: 'Fabric', v: '100% cotton denim, 3/1 RHT' },
    { k: 'Warp / weft', v: 'Indigo 9 Ne / white 10 Ne' },
    { k: 'Construction', v: '60 EPI, 3,800 ends, 63 in wide' },
    { k: 'Testing', v: 'Square Denims Ltd. physical lab, ISO methods' },
  ],
  orders: [
    { name: 'Regular-2,2', pattern: [2, 2, 2, 2, 2, 2], note: '2 ends per dent' },
    { name: 'Regular-4,4', pattern: [4, 4, 4], note: '4 ends per dent' },
    { name: 'Irregular', pattern: [2, 4, 2, 4], note: '2 and 4 ends, alternating' },
    { name: 'Skip', pattern: [2, 0, 4, 0, 2, 0], note: "2, 0, 4, 0 with empty dents" },
  ],
  tear: [
    { name: 'Regular-2,2', warp: 57.5, weft: 75.6 },
    { name: 'Regular-4,4', warp: 49.4, weft: 43.8 },
    { name: 'Irregular', warp: 44.7, weft: 42.9 },
    { name: 'Skip', warp: 43.0, weft: 33.8 },
  ],
  tensile: [
    { name: 'Regular-2,2', warp: 796, weft: 477 },
    { name: 'Regular-4,4', warp: 612, weft: 466 },
    { name: 'Irregular', warp: 443, weft: 444 },
    { name: 'Skip', warp: 337, weft: 413 },
  ],
  findings: [
    { value: '57.7%', label: 'lower warp tensile strength with skip denting than Regular-2,2' },
    { value: '55.3%', label: 'lower weft tear strength with skip denting than Regular-2,2' },
    { value: '1 grade', label: 'poorer pilling for the irregular and skip samples' },
    { value: 'No change', label: 'in GSM, seam slippage (above 200 N) or abrasion (20,000 rubs)' },
  ],
  conclusion:
    "Regular-2,2 gave the strongest fabric. Every step away from it cost strength. Skip denting was the worst and it even showed white weft through the empty dents as stripes. So denting order shapes both the quality and the look of cotton denim.",
};

/* ---------- B.Sc. final project: lappet-woven conductive fabric ---------- */
export const CONDUCTIVE_PROJECT = {
  kind: 'B.Sc. final project',
  short: 'Woven Circuits',
  title: 'Design, Development and Characterization of Stainless Steel–PET Conductive Yarn Based Plain-Woven Fabric Using Lappet Movement',
  supervisor: 'Aiead Ibne Fahim, Lecturer, Dept. of Textile Engineering, BUFT',
  team: ['Sifatul Islam', 'Mridul Hassan', 'Nazzas Ibn Shams Unib', 'Israt Jahan', 'Md. Sajjadul Islam'],
  pdf: 'assets/projects/conductive-lappet-fabric-project.pdf',
  cover: 'assets/projects/conductive/cover.jpg',
  story: [
    [
      "I · The question",
      'Can the loom draw a circuit?',
      "Most conductive fabrics keep the conductive yarn in one straight warp or weft line. Want a bent circuit? Then you have to embroider it or print it or coat it later. We wanted to know if lappet movement could move the yarn while the cloth is being woven.",
    ],
    [
      "II · The loom",
      'Two needle bars and four heald frames',
      "We used a hand loom we set up ourselves. Needle bars A and B carried a stainless steel and PET yarn and lifted with frames 1 and 3. After every cycle the yarn shifted four dents sideways. That drew a two lobe circuit right inside a 1/1 cotton plain weave.",
    ],
    [
      "III · The tests",
      'Current, wear, wash and sweat',
      "We checked EPI, PPI and GSM and the resistance of the yarn and the woven path. Then came 1000 Martindale rubs and 20 washes. We also tested acid and alkaline sweat and crease recovery with and without the yarn.",
    ],
    [
      "IV · The finding",
      'The fabric lights up',
      "The woven path lit a 3 V LED. It kept working after rubbing and washing and sweat. Resistance stayed steady between samples too (CV 5.7%). Washing pushed resistance up the most. So that's the next thing to fix.",
    ],
  ],
  photos: [
    { src: 'assets/projects/conductive/led-fabric.jpg', cap: 'The finished fabric lighting LEDs from a 3 V battery' },
    { src: 'assets/projects/conductive/lappet-loom.jpg', cap: 'Lappet needle-bar mechanism on our hand loom' },
    { src: 'assets/projects/conductive/fabric-template.jpg', cap: 'Woven fabric beside its paper circuit template' },
    { src: 'assets/projects/conductive/conductive-yarn.jpg', cap: "Stainless steel and PET conductive yarn" },
  ],
  findings: [
    { value: '82 × 70', label: 'EPI × PPI, 170 GSM plain 1/1' },
    { value: '17 Ω/m', label: 'Measured yarn resistance' },
    { value: '3.63 Ω', label: 'Mean resistance of a 7.5 cm woven path' },
    { value: '5.7%', label: "CV between samples. The yarn lands right where we planned" },
    { value: '1000', label: "Martindale rubs and the path still works" },
    { value: '−8.3%', label: 'Specimen mass after 1000 cycles' },
    { value: '+186%', label: "Resistance after 20 washes. Still conducting" },
    { value: '91.7%', label: "Crease recovery kept (120° to 110°)" },
  ],
  /* % change in resistance of the conductive path */
  change: [
    { name: 'Washing, 20 cycles', v: 186.4, note: '2.2 → 6.3 Ω' },
    { name: 'Acidic perspiration', v: 18.2, note: '2.2 → 2.6 Ω' },
    { name: 'Alkaline perspiration (wet)', v: 4.2, note: '2.4 → 2.5 Ω' },
    { name: 'Abrasion, 1000 cycles', v: -42.9, note: '2.1 → 1.2 Ω' },
  ],
  /* resistance (Ω) during Martindale abrasion */
  abrasion: [
    { c: 0, r: 2.1 },
    { c: 50, r: 2.4 },
    { c: 150, r: 2.7 },
    { c: 400, r: 1.9 },
    { c: 650, r: 1.5 },
    { c: 750, r: 1.5 },
    { c: 1000, r: 1.2 },
  ],
};
