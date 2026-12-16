/* ------------------------------------------------------------------
   ALL TEXT AND IMAGES FOR THE SITE LIVE IN THIS FILE.
   Content is taken from Shahzaman Shafiq's résumé.

   Inline marks you can use inside any text:
     {blue:words}    highlighter mark (blue, green, peach, pink, lime)
     {ul-pink:words} hand-drawn underline (any colour name from tokens.css)

   Stats: { to, from, prefix, suffix, decimals } counts up,
          { value: '1M+' } shows fixed text.
------------------------------------------------------------------- */

const skill = (name, note = '', links = []) => ({ name, note, links });
const RESUME = 'assets/Shahzaman_Shafiq_Resume.pdf';

export const content = {
  meta: {
    title: 'Shahzaman Shafiq · Senior Laravel & Full-Stack Engineer',
    description:
      'Shahzaman Shafiq, senior PHP/Laravel backend and full-stack engineer. 5+ years building SaaS, AI, healthcare and e-commerce products.',
  },

  person: {
    name: 'Shahzaman Shafiq',
    fullName: 'Shahzaman Shafiq',
    initials: 'SS', // the cursors form these letters in the intro
    location: 'Faisalabad, Pakistan',
    roles: ['Senior PHP/Laravel Engineer', 'Full-Stack Developer', 'SaaS · AI · Healthcare'],
  },

  /* Swap these paths for your own photos (see README.md). */
  images: {
    hero: 'assets/images/shahzaman-hero.webp', // cut-out photo, transparent background
    heroAlt: 'Portrait of Shahzaman Shafiq',
    about: 'assets/images/shahzaman-about.jpg', // portrait photo, 4:5
    aboutAlt: 'Shahzaman Shafiq',
    aboutVideo: '', // optional: 'assets/video/about-wave.mp4'
  },

  swarm: {
    pointers: 108, // how many cursors fly around
    size: 0.72, // cursor size: 1 = normal mouse-pointer size, smaller numbers = smaller cursors
    agents: [
      'Laravel Engineer',
      'API Architect',
      'Database Agent',
      'QA Agent',
      'Vue.js Agent',
      'DevOps Agent',
      'Code Reviewer',
      'AI Engineer',
    ],
  },

  loader: {
    line: 'Initializing the collective…',
    unit: 'pointers online',
    skip: 'Skip intro',
  },

  nav: [
    { id: 'about', label: 'About' },
    { id: 'expertise', label: 'Expertise' },
    { id: 'projects', label: 'Projects' },
    { id: 'experience', label: 'Experience' },
    { id: 'contact', label: 'Contact' },
  ],

  hero: {
    lines: ['Laravel', 'Backends.', 'Full-Stack', 'Products.'],
    draft: 'Websites.', // typed first, then selected and retyped as the last line
    bio: 'Senior PHP/Laravel backend and full-stack engineer with 5+ years of production SaaS, AI, healthcare and e-commerce work. Right now I build {peach:multi-tenant apps for 500+ clinics in Japan}, from database to interface.',
    primary: { label: 'Explore my work', href: '#projects' },
    secondary: { label: "Let's collaborate", href: '#contact' },
    resume: { label: 'Download résumé', href: RESUME },
    hint: 'Scroll to meet the human',
  },

  about: {
    label: 'The human behind the collective',
    lead: 'I like the parts of a product nobody sees: {blue:the migration} that moves 131 tables without losing a row, {green:the tenant boundary} that never leaks, {peach:the cache} that keeps a million users fast. Then I make the surface worthy of it.',
    facts: [
      { label: 'Experience', lines: ['5+ years in production', 'SaaS, AI, healthcare, e-commerce'] },
      { label: 'Currently', lines: ['Senior Full Stack Engineer, JSYS Technologies', 'Remote, since August 2025'] },
      { label: 'Based in', lines: ['Faisalabad, Pakistan', 'Working remotely with teams worldwide'] },
    ],
  },

  expertise: {
    label: 'Expertise',
    title: 'Everything {ul-pink:connects.}',
    note: 'Skills are linked when I used them together in real products. Hover or focus any of them to trace the connections.',
    groups: [
      {
        id: 'backend', label: 'Backend engineering', color: 'blue',
        skills: [
          skill('PHP', 'Core language for 5+ years of production work.', ['Laravel', 'WordPress', 'OOP & SOLID']),
          skill('Laravel', 'Main framework: APIs, SaaS, healthcare and AI products.', ['PHP', 'Eloquent ORM', 'Livewire', 'Inertia.js', 'PHPUnit', 'REST APIs', 'Queues & Jobs']),
          skill('Livewire', 'Reactive Laravel screens without a separate frontend.', ['Laravel']),
          skill('OOP & SOLID', 'Code that stays easy to change.', ['PHP', 'Clean Architecture']),
          skill('Clean Architecture', 'Clear layers in large Laravel codebases.', ['OOP & SOLID', 'Laravel']),
        ],
      },
      {
        id: 'api', label: 'APIs & architecture', color: 'orange',
        skills: [
          skill('REST APIs', 'Versioned, validated APIs for web and mobile apps.', ['Laravel', 'Flutter', 'Vue.js', 'Webhooks']),
          skill('Webhooks', 'Payment and third-party events, handled reliably.', ['REST APIs', 'Queues & Jobs']),
          skill('OAuth 2.1', 'Passkeys, OTP, Google and LINE sign-in for clinic apps.', ['RBAC', 'Laravel']),
          skill('RBAC', 'Role-based access, kept separate per tenant.', ['OAuth 2.1']),
          skill('WebSockets', 'Real-time collaboration and staff chat.', ['Laravel', 'Vue.js']),
          skill('Microservices', 'Laravel and Rust services for the healthcare platform.', ['Docker', 'Kafka']),
          skill('Kafka', 'Event-driven communication between services.', ['Microservices']),
        ],
      },
      {
        id: 'data', label: 'Data & performance', color: 'purple',
        skills: [
          skill('MySQL', 'Main database for SaaS and marketplace apps.', ['Eloquent ORM', 'Query Optimization']),
          skill('PostgreSQL', 'Relational data for SaaS platforms.', ['Eloquent ORM']),
          skill('Eloquent ORM', 'Laravel’s data layer, tuned for speed.', ['Laravel', 'MySQL', 'PostgreSQL']),
          skill('Redis', 'Caching that helps AI tools serve 1M+ monthly users.', ['Queues & Jobs', 'Query Optimization', 'LLM Integrations']),
          skill('Queues & Jobs', 'Background work, scheduling and retries.', ['Redis', 'Laravel']),
          skill('Query Optimization', 'Indexes and lean queries for 150K+ monthly visits.', ['MySQL', 'Redis']),
        ],
      },
      {
        id: 'frontend', label: 'Frontend & mobile', color: 'pink',
        skills: [
          skill('JavaScript', 'Interfaces, games and interactive tools.', ['Vue.js', 'React', 'TypeScript']),
          skill('TypeScript', 'Typed frontend code.', ['Vue.js', 'React']),
          skill('Vue.js', 'Progressive web apps for 500+ clinics.', ['Laravel', 'Inertia.js', 'Tailwind CSS']),
          skill('React', 'Component-based interfaces.', ['JavaScript', 'Inertia.js']),
          skill('Inertia.js', 'Laravel with Vue or React in one app.', ['Laravel', 'Vue.js', 'React']),
          skill('Flutter', 'Mobile apps on top of Laravel APIs.', ['REST APIs']),
          skill('Tailwind CSS', 'Fast, consistent responsive layouts.', ['Vue.js']),
        ],
      },
      {
        id: 'ecommerce', label: 'E-commerce', color: 'yellow',
        skills: [
          skill('WordPress', 'Custom themes and site builds.', ['PHP', 'WooCommerce', 'Custom Plugins']),
          skill('WooCommerce', 'Online stores and checkout logic.', ['WordPress']),
          skill('Custom Plugins', 'Features WordPress does not have out of the box.', ['WordPress', 'PHP']),
          skill('Elementor Pro', 'Page building for client sites.', ['WordPress']),
        ],
      },
      {
        id: 'devops', label: 'DevOps & quality', color: 'red', span: 2,
        skills: [
          skill('Git', 'Version control for every project.', ['GitHub Actions']),
          skill('Docker', 'The same environment from laptop to server.', ['Microservices', 'AWS', 'GitHub Actions']),
          skill('GitHub Actions', 'Automated tests and deployments.', ['PHPUnit', 'Playwright', 'Docker']),
          skill('AWS', 'Hosting and S3 media storage.', ['Docker', 'Linux']),
          skill('Linux', 'Server work for deployments.', ['Nginx', 'AWS']),
          skill('Nginx', 'Web serving and caching.', ['Linux']),
          skill('PHPUnit', 'Backend test coverage.', ['Laravel', 'GitHub Actions']),
          skill('Playwright', 'End-to-end tests for the clinic apps.', ['GitHub Actions', 'Vue.js']),
        ],
      },
      {
        id: 'ai', label: 'AI-assisted development', color: 'green',
        skills: [
          skill('OpenAI API', 'Text generation, OCR flows and realtime voice.', ['LLM Integrations', 'AI Agents']),
          skill('Claude Code', 'AI-assisted development in daily work.', ['AI Agents', 'MCP']),
          skill('AI Agents', 'Agents that automate real workflows.', ['MCP', 'OpenAI API']),
          skill('MCP', 'Connecting AI tools to real systems.', ['AI Agents', 'Claude Code']),
          skill('LLM Integrations', 'Summarise, paraphrase and translate for 1M+ users.', ['OpenAI API', 'Redis', 'Laravel']),
        ],
      },
    ],
  },

  projects: {
    label: 'Selected work',
    title: 'Under {ul-red:inspection}',
    caption: 'Illustration of the concept, not a product screenshot',
    items: [
      {
        visual: 'review', accent: 'green',
        title: 'summarizer.org AI suite',
        summary: 'AI writing and OCR tools used by more than a million people every month, built at Enzipe.',
        problem: 'AI tools with {pink:over a million monthly users} get slow and costly when every request waits on a language model.',
        solution: '{green:Redis caching and queue workers} with query tuning around reliable LLM integrations, extended to paraphrasing, grammar, translation and image to text.',
        stats: [
          { value: '1M+', label: 'monthly active users' },
          { to: 5, from: 1, label: 'AI services: summarise, paraphrase, grammar, translate, OCR' },
          { to: 150, from: 40, suffix: 'K+', label: 'monthly visits handled on Minifier.org' },
        ],
        stack: ['Laravel', 'Vue.js', 'Redis', 'Queues', 'LLM APIs', 'OCR'],
        links: [
          { label: 'summarizer.org', href: 'https://summarizer.org/' },
          { label: 'paraphrasing.io', href: 'https://paraphrasing.io/' },
          { label: 'imagetotext.io', href: 'https://imagetotext.io/' },
        ],
        vis: {
          file: 'article.txt',
          ask: 'Summarise',
          question: 'Summarise this article in three points',
          answer: 'Summary · 3 key points',
        },
      },
      {
        visual: 'checkout', accent: 'blue',
        title: 'SaaS POS Platform',
        summary: 'A point-of-sale platform for stores: inventory, billing, tax, reports and online payments, sold on subscription.',
        problem: 'Store owners juggle stock, bills and tax in separate tools, and {pink:every payment has to match the books}.',
        solution: 'One subscription platform with {blue:Stripe and PayPal payments} wired into inventory, billing, taxation and reporting.',
        stats: [
          { to: 5, from: 1, label: 'modules: inventory, billing, tax, reports, payments' },
          { to: 2, from: 0, label: 'payment providers: Stripe and PayPal' },
        ],
        stack: ['Subscriptions', 'Stripe', 'PayPal', 'Reporting'],
        links: [],
        note: 'Private commercial project',
        vis: {
          url: 'pos · checkout',
          title: 'Complete payment',
          amount: '$ 128.40',
          tabs: ['Card', 'Stripe', 'PayPal'],
          button: 'Charge customer',
          success: 'Invoice paid',
          states: ['Draft', 'Invoiced', 'Paid'],
        },
      },
      {
        visual: 'diagram', accent: 'paper',
        title: 'Rehasaku Healthcare Platform',
        summary: 'Multi-tenant clinic and patient apps used by 500+ clinics in Japan, built at JSYS Technologies.',
        problem: 'Hundreds of clinics share one platform, so {pink:patient data must never cross between tenants}, even during a full rewrite.',
        solution: 'Laravel APIs and Vue.js PWAs with {green:unified OAuth 2.1 sign-in}, plus a migration from Rails with ID mapping, per-tenant transactions and integrity checks.',
        stats: [
          { to: 500, from: 120, suffix: '+', label: 'clinics in Japan' },
          { to: 131, from: 20, label: 'database tables migrated' },
          { to: 0, from: 9, label: 'data lost in the migration' },
          { to: 30, from: 5, prefix: '>', label: 'integrity checks' },
        ],
        stack: ['Laravel', 'Vue.js PWA', 'Rust', 'OAuth 2.1', 'S3', 'PHPUnit', 'Playwright'],
        links: [
          { label: 'Clinic app', href: 'https://facility.rehasaku.net/' },
          { label: 'Patient app', href: 'https://patient.rehasaku.net/' },
        ],
        vis: {
          flow: [
            ['node', 'blue', 'Clinic & patient PWAs'],
            ['node', 'teal', 'Vue.js'],
            ['edge', '', 'REST API / JSON'],
            ['node', 'green', 'Laravel API'],
            ['node', 'pink', 'OAuth 2.1 · passkeys · LINE'],
            ['node', 'yellow', 'Tenant isolation'],
            ['edge', '', 'Rust microservices'],
            ['node', 'sky', 'Data + S3 media'],
          ],
          code: 'WHERE clinic_id = :tenant',
        },
      },
    ],
  },

  lab: {
    label: 'Independent & client work',
    titleTop: 'Curiosity,',
    titleBottom: ['version-', 'controlled.'],
    vizCaption: 'Concept visual, not a running model',
    items: [
      {
        tag: 'Education platform', title: 'IDRAAK',
        text: 'Connects applications, donations, administration, student portals, daily reporting and browser-based IoT camera streaming in one Laravel platform.',
        stack: ['Laravel', 'IoT streaming'],
        links: [{ label: 'idraak.net', href: 'https://idraak.net/' }],
      },
      {
        tag: 'AI automation services', title: 'Codexory',
        text: 'A responsive platform with pricing, case studies, booking, a live sandbox and admin tools that turns visitors into leads.',
        links: [{ label: 'codexory.com', href: 'https://codexory.com/' }],
      },
      {
        tag: 'Trading & e-commerce', title: 'Islamabad Bullion Exchange',
        text: 'Live price discovery with e-commerce, quote requests, secure checkout, mobile APIs and Flutter app upgrades.',
        stack: ['Mobile APIs', 'Flutter'],
        links: [{ label: 'islamabadbullionexchange.com', href: 'https://islamabadbullionexchange.com/' }],
      },
      {
        tag: 'Booking platform', title: 'WashMahal',
        text: 'Doorstep car wash booking with service areas, packages, subscriptions, discounts, reviews and admin tools.',
        links: [{ label: 'washmahal.com', href: 'https://washmahal.com/' }],
      },
      {
        tag: 'Real estate marketplace', title: 'Property Ki Dunya',
        text: 'Advanced search, listings, inquiry management and agent dashboards for faster property discovery.',
        links: [{ label: 'propertykidunya.com', href: 'https://propertykidunya.com/' }],
      },
      {
        tag: 'JavaScript game', title: 'Wordle Unlimited',
        text: 'A replayable word game with keyboard input, tile validation, game states, statistics and settings.',
        stack: ['JavaScript'],
        links: [{ label: 'wordle-unlimited.info', href: 'https://wordle-unlimited.info/' }],
      },
    ],
  },

  record: {
    label: 'Experience',
    title: 'The {ul-blue:record.}',
    timeline: [
      {
        when: 'Aug 2025 · Present', kind: 'Work',
        title: 'JSYS Technologies', sub: 'Senior Full Stack Engineer · Remote',
        points: [
          'Built Laravel APIs and Vue.js PWAs for exercise tracking, health, pain, staff chat and S3 media, used by 500+ clinics in Japan.',
          'Unified OAuth 2.1 passkeys, OTP, Google and LINE sign-in while keeping tenant data isolated.',
          'Migrated 131 tables, chat data and media from Ruby on Rails to Laravel and Rust with zero data loss.',
          'Fixed AI receptionist routing and escalation across LiveKit and OpenAI Realtime.',
        ],
      },
      {
        when: 'Oct 2023 · Aug 2025', kind: 'Work',
        title: 'Enzipe', sub: 'Senior Full Stack Developer · Faisalabad',
        points: [
          'Kept AI services for 1M+ monthly users fast with Redis caching, queue workers and query optimisation.',
          'Launched a subscription POS platform with inventory, billing, tax, reports, Stripe and PayPal.',
          'Scaled Minifier.org past 150K monthly visits with indexes, caching, a CDN and a responsive Vue.js design.',
          'Extended summarizer.org with paraphrasing, grammar, translation and image to text.',
        ],
      },
      {
        when: 'Sep 2021 · Oct 2023', kind: 'Work',
        title: 'Sunztech', sub: 'Backend Developer, then Senior Backend Developer · Faisalabad',
        points: [
          'Built Matgarli SaaS: inventory, orders, invoicing, access control and subscriptions for 100+ organisations.',
          'Added multilingual text generation, image analysis and real-time collaboration to Taam AI.',
          'Digitised RsTaxi booking, tracking, invoicing and dashboards, with automated nearest-rider search.',
          'Standardised Laravel REST APIs with authentication, versioning, validation and error handling.',
        ],
      },
      {
        when: 'In progress', kind: 'Education',
        title: 'Virtual University of Pakistan', sub: 'BS Computer Science · Faisalabad',
      },
    ],
    milestonesLabel: 'Milestones',
    milestones: [
      { name: 'Healthcare at scale', color: 'purple', text: 'Multi-tenant clinic and patient apps across Japan, with {blue:tenant data kept separate}.', to: 500, from: 120, suffix: '+', unit: 'clinics served' },
      { name: 'AI for millions', color: 'pink', text: 'AI writing and OCR tools on summarizer.org and its sister sites.', value: '1M+', unit: 'monthly active users' },
      { name: 'Zero data loss', color: 'green', text: 'Rails to Laravel and Rust migration with ID mapping, retries and integrity checks.', to: 131, from: 20, unit: 'tables migrated' },
      { name: 'SaaS for business', color: 'orange', text: 'Inventory, orders, invoicing and subscriptions on Matgarli.', to: 100, from: 20, suffix: '+', unit: 'organisations' },
    ],
    certsLabel: 'Education, certification & community',
    certs: [
      { issuer: 'Virtual University of Pakistan', items: ['BS Computer Science (in progress)'] },
      { issuer: 'Corvit Systems', items: ['Professional Certification in PHP Development'] },
      { issuer: 'Mentoring', items: ['Code reviews and pair programming', 'Production debugging with junior developers'] },
      { issuer: 'Writing', items: ['Articles on Laravel backend development', 'Articles on AI-assisted development'] },
    ],
  },

  process: {
    label: 'Process',
    title: 'One idea, from database to deployment.',
    sub: 'How I take a product from the first conversation to production, with AI-assisted tools at every step.',
    steps: [
      { name: 'Idea', color: 'ink', text: 'A real business problem worth solving.' },
      { name: 'Discovery', color: 'teal', text: 'Workflows, edge cases and requirements, agreed with the client and the team.' },
      { name: 'Architecture', color: 'indigo', text: 'Clean Architecture, SOLID, tenant isolation, OAuth 2.1 and RBAC.' },
      { name: 'Database Design', color: 'purple', text: 'MySQL or PostgreSQL schema, indexes and safe, repeatable migrations.' },
      { name: 'Backend & APIs', color: 'red', text: 'Laravel REST APIs, webhooks, queues, Redis caching and WebSockets.' },
      { name: 'Frontend', color: 'blue', text: 'Vue.js, React, Inertia.js or Livewire, responsive with Tailwind CSS.' },
      { name: 'AI Integration', color: 'green', text: 'OpenAI API, LLM features and AI agents connected through MCP.' },
      { name: 'Testing', color: 'pink', text: 'PHPUnit and Playwright catch problems before users do.' },
      { name: 'Deployment', color: 'ink', text: 'Docker, GitHub Actions CI/CD, AWS and Nginx. Then the next idea.' },
    ],
  },

  contact: {
    label: 'Contact',
    titleTop: 'Have an idea?',
    titleBottom: "Let's {ul-pink:build it.}",
    sub: "Have a project, collaboration or ambitious idea? Let's make it real.",
    cta: { label: 'Start a conversation', href: 'mailto:sheikhshahzaman001@gmail.com' },
    rows: [
      { label: 'Email', value: 'sheikhshahzaman001@gmail.com', href: 'mailto:sheikhshahzaman001@gmail.com' },
      { label: 'Website', value: 'shahzamanshafiq.github.io', href: 'https://shahzamanshafiq.github.io/' },
      { label: 'LinkedIn', value: 'shahzamandev', href: 'https://linkedin.com/in/shahzamandev' },
      { label: 'GitHub', value: 'shahzamanshafiq', href: 'https://github.com/shahzamanshafiq' },
      { label: 'Résumé', value: 'Shahzaman_Shafiq_Resume.pdf', href: RESUME },
    ],
    footerBig: '100+ minds. One digital identity.',
    footerNote: 'Designed and built by me. The pointers are choreography, not running agents.',
  },
};
