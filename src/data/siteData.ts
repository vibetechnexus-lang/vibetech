export interface ServiceSummary {
  slug: string;
  title: string;
  navTitle: string;
  description: string;
  features: string[];
  accent: string;
}

export interface ServiceDetail {
  slug: string;
  badge: string;
  titlePrefix: string;
  titleHighlight: string;
  subtitle: string;
  included: string[];
  advantages: { num: string; title: string; desc: string }[];
  stack: string[];
}

export interface ProjectItem {
  id: string;
  title: string;
  category: 'Web' | 'Web App' | 'Mobile' | 'AI' | 'Design';
  tags: string[];
  problem: string;
  solution: string;
  description: string;
  image: string;
  url: string;
}

export interface CompanyItem {
  id: string;
  name: string;
  industry: string;
  impact: string;
  accentBg: string;
  accentText: string;
}

export const NAV_SERVICES = [
  { label: 'Website Development', to: '/services/web' },
  { label: 'E-Commerce Website', to: '/services/ecommerce' },
  { label: 'Mobile Apps', to: '/services/app' },
  { label: 'UI/UX Design', to: '/services/ui-ux' },
  { label: 'Digital Marketing', to: '/services/marketing' },
  { label: 'Maintenance (AMC)', to: '/services/amc' },
  { label: 'Custom Software', to: '/services/software' },
  { label: 'AI & ML Solutions', to: '/services/ai-ml' },
];

export const ALL_SERVICES: ServiceSummary[] = [
  {
    slug: 'web',
    title: 'Web Development',
    navTitle: 'Website Development',
    description:
      'High-performance web applications built with React, Next.js, and modern frameworks. SEO-optimized, blazing fast.',
    features: ['React / Next.js', 'REST & GraphQL APIs', 'E-commerce Solutions', 'CMS Integration'],
    accent: 'from-rose-500/20 to-primary/20',
  },
  {
    slug: 'ecommerce',
    title: 'E-Commerce Stores',
    navTitle: 'E-Commerce Website',
    description:
      'Custom online stores designed to scale your sales with secure payment and inventory management.',
    features: ['Payment Gateway', 'Order Management', 'Coupon System', 'Unlimited Products'],
    accent: 'from-amber-500/20 to-primary/20',
  },
  {
    slug: 'app',
    title: 'Mobile Apps',
    navTitle: 'Mobile Apps',
    description:
      'Native iOS & Android apps and cross-platform solutions with React Native that users love.',
    features: ['React Native', 'iOS & Android', 'Push Notifications', 'Offline Support'],
    accent: 'from-sky-500/20 to-primary/20',
  },
  {
    slug: 'software',
    title: 'Custom Software',
    navTitle: 'Custom Software',
    description:
      'Bespoke enterprise software engineered for your exact workflow, scale, and business requirements.',
    features: ['ERP & CRM', 'Workflow Automation', 'Legacy Modernization', 'Cloud-Native'],
    accent: 'from-emerald-500/20 to-primary/20',
  },
  {
    slug: 'ui-ux',
    title: 'UI/UX Design',
    navTitle: 'UI/UX Design',
    description:
      'Research-driven design that converts. From wireframes to polished prototypes and design systems.',
    features: ['User Research', 'Wireframing', 'Figma Prototypes', 'Design Systems'],
    accent: 'from-purple-500/20 to-primary/20',
  },
  {
    slug: 'marketing',
    title: 'Digital Marketing',
    navTitle: 'Digital Marketing',
    description:
      'Boost your brand awareness and sales with data-driven social media and search campaigns.',
    features: ['Social Media Growth', 'SEO Strategy', 'Content Marketing', 'Ad Campaigns'],
    accent: 'from-orange-500/20 to-primary/20',
  },
  {
    slug: 'ai-ml',
    title: 'AI & ML Solutions',
    navTitle: 'AI & ML Solutions',
    description:
      'Intelligent automation, predictive analytics, and NLP solutions that give your business a competitive edge.',
    features: ['Predictive Analytics', 'NLP & Chatbots', 'Computer Vision', 'AutoML'],
    accent: 'from-cyan-500/20 to-primary/20',
  },
  {
    slug: 'amc',
    title: 'Maintenance (AMC)',
    navTitle: 'Maintenance (AMC)',
    description:
      'Reliable security updates, performance monitoring, and priority support for your peace of mind.',
    features: ['Security Updates', 'Monthly Backups', 'Performance Monitoring', 'Priority Support'],
    accent: 'from-red-500/20 to-primary/20',
  },
];

export const SERVICE_DETAILS: Record<string, ServiceDetail> = {
  web: {
    slug: 'web',
    badge: 'Web Development',
    titlePrefix: 'Websites That ',
    titleHighlight: 'Work & Wow',
    subtitle:
      'From lightning-fast marketing sites to complex web platforms, we build with React, Next.js, and modern frameworks that rank on Google and delight users.',
    included: [
      'Custom React & Next.js Apps',
      'SEO & Core Web Vitals',
      'CMS Integration (Sanity, Contentful)',
      'E-commerce (Shopify, WooCommerce)',
      'REST & GraphQL APIs',
      'Real-time Features',
      'Progressive Web Apps (PWA)',
      'Multilingual / Internationalization',
      'Performance Optimization',
    ],
    advantages: [
      { num: '1', title: 'Speed First', desc: 'Every site scores 95+ on Lighthouse. Fast sites rank higher and convert more.' },
      { num: '2', title: 'Design + Dev', desc: 'We handle both design and development, ensuring pixel-perfect consistency.' },
      { num: '3', title: 'SEO Built-In', desc: 'Technical SEO is baked into every build, not bolted on after.' },
      { num: '4', title: 'Scalable Architecture', desc: 'Your site grows with you. No rewrites needed as traffic increases.' },
      { num: '5', title: 'Ongoing Support', desc: '3 months of free maintenance and support included with every project.' },
      { num: '6', title: 'CMS Ready', desc: 'Your team can update content easily — no developer required.' },
    ],
    stack: ['Next.js', 'React', 'TypeScript', 'Tailwind CSS', 'Node.js', 'PostgreSQL', 'Sanity CMS', 'Vercel', 'AWS', 'Stripe'],
  },
  ecommerce: {
    slug: 'ecommerce',
    badge: 'E-Commerce Solutions',
    titlePrefix: 'Scalable Online ',
    titleHighlight: 'Marketplaces',
    subtitle:
      'We build high-performance e-commerce platforms that offer seamless shopping experiences and robust backend management to scale your business.',
    included: [
      'Custom Storefronts',
      'Payment Gateway Integration',
      'Inventory Management',
      'Order Tracking Systems',
      'Multi-currency Support',
      'Coupon & Discount Systems',
      'Mobile-First Shopping',
      'Customer Analytics',
      'SEO for E-commerce',
    ],
    advantages: [
      { num: '1', title: 'Conversion Focus', desc: 'Every element is designed to lead the user towards a purchase, maximizing your ROI.' },
      { num: '2', title: 'Secure Payments', desc: 'Full integration with world-class payment providers ensuring safe transactions.' },
      { num: '3', title: 'Easy Management', desc: 'User-friendly admin dashboards that let you manage products and orders with ease.' },
      { num: '4', title: 'Global Reach', desc: 'Expand your market globally with multi-language and multi-currency capabilities.' },
      { num: '5', title: 'Mobile Readiness', desc: 'Optimized for mobile shoppers who make up over 60% of online traffic.' },
      { num: '6', title: 'Scalable Growth', desc: 'Platforms that handle traffic spikes during sales and grow with your inventory.' },
    ],
    stack: ['Next.js', 'Shopify', 'Stripe', 'Node.js', 'PostgreSQL', 'Tailwind CSS', 'Redux', 'AWS'],
  },
  app: {
    slug: 'app',
    badge: 'Mobile App Development',
    titlePrefix: 'Apps Users ',
    titleHighlight: 'Actually Love',
    subtitle:
      'We build iOS, Android, and cross-platform apps with React Native that feel native, perform flawlessly, and keep users coming back.',
    included: [
      'iOS & Android Development',
      'React Native Cross-Platform',
      'Native Swift & Kotlin',
      'App Store & Play Store Publishing',
      'Push Notifications',
      'Offline Support',
      'In-App Purchases',
      'Social Login & Auth',
      'Analytics & Crash Reporting',
    ],
    advantages: [
      { num: '1', title: 'Native Performance', desc: "We use React Native's native modules for features that demand hardware-level performance." },
      { num: '2', title: 'One Codebase', desc: 'Cross-platform means 60% faster delivery and lower maintenance cost.' },
      { num: '3', title: 'App Store Ready', desc: 'We handle submission, screenshots, ASO, and review response.' },
      { num: '4', title: 'Push & Notify', desc: 'Intelligent push notification strategy to maximize retention and engagement.' },
      { num: '5', title: 'Secure by Default', desc: 'Biometric auth, encrypted storage, and OWASP mobile top-10 compliance.' },
      { num: '6', title: 'Analytics Built-In', desc: 'Track every user interaction to continuously improve the experience.' },
    ],
    stack: ['React Native', 'Expo', 'Swift', 'Kotlin', 'Firebase', 'Redux', 'Jest', 'Fastlane', 'Sentry', 'RevenueCat'],
  },
  software: {
    slug: 'software',
    badge: 'Custom Software',
    titlePrefix: 'Software Built ',
    titleHighlight: 'For Your Exact Needs',
    subtitle:
      'Generic software holds your business back. We build bespoke systems — ERPs, CRMs, automation platforms — engineered precisely for your workflows and scale.',
    included: [
      'ERP & CRM Systems',
      'Workflow Automation',
      'Legacy System Modernization',
      'SaaS Platform Development',
      'API Development & Integration',
      'Admin Portals & Dashboards',
      'Microservices Architecture',
      'Cloud-Native & DevOps',
      'Multi-tenant Architecture',
    ],
    advantages: [
      { num: '1', title: 'Zero Compromises', desc: "Built for YOUR process — no bending your business to fit someone else's software." },
      { num: '2', title: 'Infinite Scalability', desc: 'Cloud-native architecture that scales from 10 to 10 million users without breaking.' },
      { num: '3', title: 'Integrations', desc: 'We connect to any third-party system — Salesforce, SAP, QuickBooks, and beyond.' },
      { num: '4', title: 'Security First', desc: 'SOC 2, GDPR, and HIPAA-compliant development practices from day one.' },
      { num: '5', title: 'Documentation', desc: 'Complete technical documentation and knowledge transfer so your team is always in control.' },
      { num: '6', title: 'Maintenance Plans', desc: 'Ongoing SLA-backed support and feature development after launch.' },
    ],
    stack: ['Node.js', 'Python', 'Django', 'FastAPI', 'PostgreSQL', 'Redis', 'Docker', 'Kubernetes', 'AWS', 'Terraform'],
  },
  'ui-ux': {
    slug: 'ui-ux',
    badge: 'UI/UX Design',
    titlePrefix: 'Interfaces That ',
    titleHighlight: 'Convert & Captivate',
    subtitle:
      'We design digital experiences grounded in psychology, user research, and aesthetic excellence. Beautiful on the surface, intuitive at the core.',
    included: [
      'User Research & Personas',
      'Information Architecture',
      'Wireframing & Prototyping',
      'Visual Design & Branding',
      'Design Systems & Style Guides',
      'Usability Testing',
      'Figma & Adobe XD',
      'Micro-interactions & Animation',
      'Responsive & Accessible Design',
    ],
    advantages: [
      { num: '1', title: 'Research-Driven', desc: 'Decisions backed by user interviews, competitor analysis, and data — not guesses.' },
      { num: '2', title: 'Conversion Focused', desc: 'We design for business outcomes: signups, purchases, and retention.' },
      { num: '3', title: 'Dev-Ready Specs', desc: 'Every Figma file includes specs, tokens, and documentation for developers.' },
      { num: '4', title: 'Accessibility', desc: 'WCAG 2.1 AA compliant designs that work for everyone.' },
      { num: '5', title: 'Design Systems', desc: 'Scalable component libraries that keep your product consistent across every screen.' },
      { num: '6', title: 'Rapid Iteration', desc: 'Initial concepts within 5 days. We iterate fast based on your feedback.' },
    ],
    stack: ['Figma', 'Adobe XD', 'Framer', 'Principle', 'Maze', 'Hotjar', 'Lottie', 'InVision', 'Zeplin', 'Notion'],
  },
  marketing: {
    slug: 'marketing',
    badge: 'Digital Marketing',
    titlePrefix: 'Data-Driven ',
    titleHighlight: 'Brand Growth',
    subtitle:
      'We combine creativity with analytics to build digital marketing campaigns that drive engagement, visibility, and measurable results.',
    included: [
      'Social Media Management',
      'Search Engine Optimization (SEO)',
      'PPC Campaign Management',
      'Content Marketing Strategy',
      'Email Marketing Automation',
      'Brand Identity Design',
      'Performance Analytics',
      'Influencer Marketing',
      'Conversion Rate Optimization',
    ],
    advantages: [
      { num: '1', title: 'Targeted Reach', desc: 'Connect with your ideal customers through precision-targeted digital campaigns.' },
      { num: '2', title: 'ROI Focused', desc: 'We track every penny spent to ensure you get the maximum return on your investment.' },
      { num: '3', title: 'Brand Visibility', desc: 'Dominate your industry by appearing where your customers are searching and scrolling.' },
      { num: '4', title: 'Engagement Strategy', desc: 'Convert passive followers into loyal brand advocates with engaging content.' },
      { num: '5', title: 'Real-time Analytics', desc: 'Access transparent reports and data to see exactly how your campaigns perform.' },
      { num: '6', title: 'Holistic Growth', desc: 'A multi-channel approach that covers all touchpoints of the customer journey.' },
    ],
    stack: ['Google Analytics', 'Meta Ads', 'Google Ads', 'SEMRush', 'HubSpot', 'Mailchimp', 'Canva', 'Hootsuite'],
  },
  'ai-ml': {
    slug: 'ai-ml',
    badge: 'AI & Machine Learning',
    titlePrefix: 'Intelligence That ',
    titleHighlight: 'Drives Growth',
    subtitle:
      "We build AI systems that don't just automate — they predict, personalize, and optimize. From ML pipelines to production LLM integrations.",
    included: [
      'Predictive Analytics & Forecasting',
      'Natural Language Processing (NLP)',
      'Computer Vision Systems',
      'Recommendation Engines',
      'LLM Integration (GPT, Gemini, Claude)',
      'Chatbots & Virtual Assistants',
      'Anomaly Detection',
      'AutoML & Model Training',
      'MLOps & Model Monitoring',
    ],
    advantages: [
      { num: '1', title: 'Production-Grade', desc: 'We build ML systems that survive real production traffic, not just Jupyter notebooks.' },
      { num: '2', title: 'Explainable AI', desc: 'Every model comes with interpretability reports your stakeholders can understand.' },
      { num: '3', title: 'Fast Time-to-Value', desc: 'Pre-built ML components and proven patterns cut development time by 40%.' },
      { num: '4', title: 'Data Privacy', desc: 'Privacy-preserving ML, on-premise options, and full GDPR compliance.' },
      { num: '5', title: 'Continuous Learning', desc: 'Models that retrain on new data automatically to stay accurate over time.' },
      { num: '6', title: 'Cloud Agnostic', desc: 'Deploy on AWS SageMaker, GCP Vertex AI, Azure ML, or your own infrastructure.' },
    ],
    stack: ['Python', 'PyTorch', 'TensorFlow', 'scikit-learn', 'LangChain', 'OpenAI API', 'FastAPI', 'Spark', 'Airflow', 'MLflow'],
  },
  amc: {
    slug: 'amc',
    badge: 'Maintenance (AMC)',
    titlePrefix: 'Premium Support ',
    titleHighlight: '& Performance',
    subtitle:
      'Peace of mind through proactive maintenance, security audits, and continuous performance monitoring for your digital assets.',
    included: [
      '24/7 Uptime Monitoring',
      'Proactive Security Patches',
      'Monthly Data Backups',
      'Performance Optimization',
      'Priority Technical Support',
      'System Health Reports',
      'Cloud Infrastructure Management',
      'Database Maintenance',
      'Platform Version Updates',
    ],
    advantages: [
      { num: '1', title: 'Proactive Security', desc: 'We identify and patch vulnerabilities before they can be exploited.' },
      { num: '2', title: 'Uninterrupted Uptime', desc: 'Minimize downtime with constant monitoring and rapid incident response.' },
      { num: '3', title: 'Peak Performance', desc: 'Regular audits and optimizations keep your system running at maximum speed.' },
      { num: '4', title: 'Data Integrity', desc: 'Encrypted, automated backups ensure your business data is always safe.' },
      { num: '5', title: 'Expert Guidance', desc: 'Direct access to senior developers for technical consulting and advice.' },
      { num: '6', title: 'Predictable Costs', desc: 'Fixed monthly fees that prevent expensive emergency repair bills later.' },
    ],
    stack: ['AWS CloudWatch', 'Sentry', 'Datadog', 'GitHub Actions', 'Docker', 'Kubernetes', 'Cloudflare'],
  },
  'web-app': {
    slug: 'web-app',
    badge: 'Web Apps & SaaS',
    titlePrefix: 'Complex Interfaces Built ',
    titleHighlight: 'For Scale and Speed',
    subtitle:
      'We build interactive, highly-scalable web applications and SaaS platforms that function like desktop software but live in the browser.',
    included: [
      'Progressive Web Apps (PWAs)',
      'SaaS Platform Architecture',
      'Real-Time Dashboards',
      'Custom Admin Panels',
      'API Development & GraphQL',
      'Micro-Frontend Architecture',
      'State Management',
      'WebSockets',
      'Serverless Infrastructure',
    ],
    advantages: [
      { num: '1', title: 'Lightning Fast', desc: 'Optimized rendering and caching strategies ensure your users never wait.' },
      { num: '2', title: 'Offline Capabilities', desc: 'PWAs that continue functioning even when the user drops their internet connection.' },
      { num: '3', title: 'Cross-Platform', desc: 'Code once, deploy everywhere. Your web app will work flawlessly on desktop, tablet, and mobile.' },
      { num: '4', title: 'Data Security', desc: 'Enterprise-grade security protocols, JWT authentication, and secure data storage.' },
      { num: '5', title: 'Seamless UI/UX', desc: 'Fluid animations and intuitive interactions that rival native applications.' },
      { num: '6', title: 'Scalable Backends', desc: 'Microservices architectures designed to handle massive concurrent user spikes.' },
    ],
    stack: ['React', 'Next.js', 'Vue / Nuxt', 'TypeScript', 'Node.js', 'GraphQL', 'WebSockets', 'AWS Serverless', 'Tailwind CSS'],
  },
};

export const PROJECTS: ProjectItem[] = [
  {
    id: 'auto-portfolio-maker',
    title: 'Auto Portfolio Maker',
    category: 'Web App',
    tags: ['React', 'Tailwind', 'AI'],
    problem: 'Developers spend too much time building and updating text-heavy portfolios.',
    solution: 'Deployed a streamlined generator for building interactive web portfolios instantly.',
    description:
      'Deployed a streamlined generator for building interactive web portfolios instantly, reducing technical overhead.',
    image: 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?q=80&w=2600&auto=format&fit=crop',
    url: 'https://vibeportfoliomaker.netlify.app/',
  },
  {
    id: 'dessi-chaska',
    title: 'Dessi Chaska',
    category: 'Web',
    tags: ['React', 'Firebase', 'Tailwind'],
    problem: 'Needed a modern digital presence to streamline food ordering.',
    solution: 'Developed a premium food ordering website with a smart payment overview.',
    description:
      'A premium, desi-themed food ordering website with a smart payment overview and 3D visual integration.',
    image: 'https://images.unsplash.com/photo-1555939594-58d7cb561ad1?q=80&w=2600&auto=format&fit=crop',
    url: 'https://dessichaska.web.app/',
  },
  {
    id: 'stepper-shoes',
    title: 'Stepper Shoes',
    category: 'Web',
    tags: ['Next.js', 'E-commerce', 'Tailwind'],
    problem: 'Legacy e-commerce platform had poor conversion rates and UX.',
    solution: 'Built a premium, sustainable footwear platform focused on conscious comfort.',
    description:
      'A premium, sustainable footwear platform focused on conscious comfort and modern minimalist aesthetics.',
    image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?q=80&w=2600&auto=format&fit=crop',
    url: 'https://jocular-centaur-ef899b.netlify.app/',
  },
  {
    id: 'layered-love',
    title: 'Layered Love',
    category: 'Web',
    tags: ['React', 'Firebase', 'Tailwind'],
    problem: 'Required an engaging platform to showcase custom cake designs.',
    solution: 'Created an interactive web application with seamless user experience.',
    description: 'Interactive web application with seamless user experience.',
    image: 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?q=80&w=2600&auto=format&fit=crop',
    url: 'https://layerredlove.web.app/',
  },
  {
    id: 'resume-maker',
    title: 'Resume Maker',
    category: 'Web',
    tags: ['React', 'Firebase', 'Tailwind'],
    problem: 'Users struggled to create ATS-friendly resumes quickly.',
    solution: 'Designed a professional resume building tool for polished CVs.',
    description: 'Professional resume building tool for polished CVs.',
    image: 'https://images.unsplash.com/photo-1586281380349-632531db7ed4?q=80&w=2600&auto=format&fit=crop',
    url: 'https://autoresumemaker.netlify.app/',
  },
  {
    id: 'attendance-io',
    title: 'AttendanceIO',
    category: 'AI',
    tags: ['React', 'Face Recognition', 'Analytics'],
    problem: 'Manual attendance tracking was prone to errors and time-consuming.',
    solution: 'Deployed an AI-powered attendance system with face recognition.',
    description:
      'AI-powered attendance tracking system with face recognition, RFID support, and real-time analytics.',
    image: 'https://images.unsplash.com/photo-1485827404703-89b55fcc595e?q=80&w=2600&auto=format&fit=crop',
    url: 'https://attendence-syatem-app.web.app/',
  },
];

export const TECH_STACK = [
  { icon: '⚛️', name: 'React' },
  { icon: '▲', name: 'Next.js' },
  { icon: '🟢', name: 'Node.js' },
  { icon: '🐍', name: 'Python' },
  { icon: '💙', name: 'Flutter' },
  { icon: '📱', name: 'React Native' },
  { icon: '☁️', name: 'AWS' },
  { icon: '🔥', name: 'Firebase' },
  { icon: '🧠', name: 'TensorFlow' },
  { icon: '🔷', name: 'TypeScript' },
  { icon: '🍃', name: 'MongoDB' },
  { icon: '🐘', name: 'PostgreSQL' },
  { icon: '🐳', name: 'Docker' },
  { icon: '🎨', name: 'Figma' },
];

export const COMPANIES: CompanyItem[] = [
  { id: 'dessi-chaska', name: 'Dessi Chaska', industry: 'Food & Beverage', impact: '+180% Online Orders', accentBg: 'bg-amber-50 border-amber-200', accentText: 'text-amber-600' },
  { id: 'stepper-footwear', name: 'Stepper Footwear', industry: 'E-Commerce', impact: '3.2x Conversion Lift', accentBg: 'bg-rose-50 border-rose-200', accentText: 'text-rose-600' },
  { id: 'layered-love', name: 'Layered Love', industry: 'Food & Beverage', impact: '2.5x Repeat Buyers', accentBg: 'bg-pink-50 border-pink-200', accentText: 'text-pink-600' },
  { id: 'attendance-io', name: 'AttendanceIO', industry: 'SaaS & AI', impact: '50k+ Daily Scans', accentBg: 'bg-sky-50 border-sky-200', accentText: 'text-sky-600' },
  { id: 'nexacloud', name: 'NexaCloud', industry: 'Enterprise', impact: '99.98% Uptime SLA', accentBg: 'bg-indigo-50 border-indigo-200', accentText: 'text-indigo-600' },
  { id: 'finpulse', name: 'FinPulse', industry: 'FinTech', impact: '40% Faster Ops', accentBg: 'bg-emerald-50 border-emerald-200', accentText: 'text-emerald-600' },
  { id: 'urbankart', name: 'UrbanKart', industry: 'E-Commerce', impact: '120+ Active Vendors', accentBg: 'bg-orange-50 border-orange-200', accentText: 'text-orange-600' },
  { id: 'aura-health', name: 'Aura Health', industry: 'HealthTech', impact: '4.9/5 Patient UX', accentBg: 'bg-teal-50 border-teal-200', accentText: 'text-teal-600' },
  { id: 'veloce-motors', name: 'Veloce Motors', industry: 'Automotive', impact: '2.1x Test Drives', accentBg: 'bg-red-50 border-red-200', accentText: 'text-red-600' },
  { id: 'kinetix-labs', name: 'Kinetix Labs', industry: 'AI & Biotech', impact: '10x Faster R&D', accentBg: 'bg-violet-50 border-violet-200', accentText: 'text-violet-600' },
  { id: 'solace-living', name: 'Solace Living', industry: 'PropTech', impact: '85k+ Monthly Visits', accentBg: 'bg-cyan-50 border-cyan-200', accentText: 'text-cyan-600' },
  { id: 'pulsegrid', name: 'PulseGrid', industry: 'Clean Energy', impact: '30% Grid Efficiency', accentBg: 'bg-lime-50 border-lime-200', accentText: 'text-lime-700' },
];
