export interface Project {
  id: number;
  name: string;
  industry: string;
  projectType?: string;
  tech: string[];
  category: string;
  image: string;
  mockup: string;
  live: string;
  description: string;
  challenge: string;
  solution: string;
  results: string;
  stats: Record<string, string>;
  features?: string[];
  benchmark?: string;
}

export const PROJECTS: Project[] = [{
    id: 0,
    name: 'MindSpark Academy',
    industry: 'Online Learning Platform',
    projectType: 'E-Commerce Framework',
    tech: ['HTML', 'CSS', 'JS', 'Firebase'],
    category: 'education',
    image: '/images/Learn-image01.webp',
    mockup: '/images/Learn-image02.webp',
    live: 'https://deepthi-m081.github.io/Mind-Spark/',
    description: 'A complete online learning platform with course browsing, interactive quizzes, instructor carousels, and live chat.',
    challenge: 'Create an engaging, feature-rich educational experience that feels modern and accessible.',
    solution: 'Built a single-page app with course filtering, wishlist, quiz engine, and persistent localStorage.',
    results: '40% increase in student engagement, 20k+ course completions.',
    stats: { Engagement: '+40%', Completions: '20k+', Rating: '4.9/5' },
    features: ['Course filtering & wishlist', 'Interactive quiz engine', 'Persistent localStorage'],
    benchmark: '100/100 Google Lighthouse Speed Score'
}, {
    id: 1,
    name: 'Volt & Byte',
    industry: 'Premium Electronics',
    projectType: 'Smart Product Catalog',
    tech: ['HTML', 'CSS', 'JS', 'Firebase'],
    category: 'ecommerce',
    image: '/images/Laptop-images01.webp',
    mockup: '/images/Laptop-images02.webp',
    live: 'https://deepthi-m081.github.io/Volt-Bytes/',
    description: 'A cutting-edge electronics e‑commerce experience with a futuristic cyberpunk aesthetic and smart shopping tools.',
    challenge: 'Design a premium electronics store with advanced features like comparison, trade‑in, and wishlist.',
    solution: 'Built a single-page app with product carousels, cart management, comparison tool, and localStorage persistence.',
    results: '3x conversion rate, 25% higher average order value.',
    stats: { Conversion: '3x', AOV: '+25%', Satisfaction: '98%' },
    features: ['Zero-refresh instant search filtering', 'Direct bank transfer receipt upload', 'LANKAQR popups'],
    benchmark: 'Fully interactive on mobile data under 1.2 seconds'
}, {
    id: 2,
    name: 'Ember & Oak',
    industry: 'Restaurant & Hospitality',
    projectType: 'Specialized Delivery Platform',
    tech: ['HTML', 'CSS', 'JS', 'Supabase'],
    category: 'restaurant',
    image: '/images/Restraurant-image01.webp',
    mockup: '/images/Restraurant-image02.webp',
    live: 'https://deepthi-m081.github.io/Ember-Oak/',
    description: 'A sophisticated restaurant website with menu browsing, table reservations, event inquiries, and an immersive gallery.',
    challenge: 'Tell a story of fire‑kissed cuisine with practical dining tools and real‑time open status.',
    solution: 'Built a multi‑step reservation system, favorites panel, lightbox gallery, and real‑time open/closed status.',
    results: '65% increase in online reservations, 4.8★ average rating.',
    stats: { Reservations: '+65%', Rating: '4.8★', Events: '120+' },
    features: ['One-click medical prescription image upload', 'Localized delivery distance fee modifier', 'Ultra-low data consumption'],
    benchmark: 'Ultra-low data consumption framework'
}, {
    id: 3,
    name: 'Aura & Thread',
    industry: 'Fashion Brand',
    projectType: 'Smart Product Catalog',
    tech: ['HTML', 'CSS', 'JS', 'Firebase'],
    category: 'fashion',
    image: '/images/Clothes-image01.webp',
    mockup: '/images/Clothes-images02.webp',
    live: 'https://deepthi-m081.github.io/Aura-Threads/',
    description: 'A premium fashion e‑commerce website with editorial aesthetics, product filtering, sorting, and a seamless shopping experience.',
    challenge: 'Create a refined, editorial brand experience that showcases clothing collections with a modern feel.',
    solution: 'Built a hero slider, product carousel, category grid, lookbook gallery, and persistent cart/wishlist.',
    results: '50% higher time on site, 30% increase in add‑to‑cart rate.',
    stats: { 'Time on Site': '+50%', 'Add-to-Cart': '+30%', Revenue: '+22%' },
    features: ['Editorial product grid', 'Persistent cart & wishlist', 'Lookbook gallery'],
    benchmark: '50% higher time on site'
}, {
    id: 4,
    name: 'The Brew Spot',
    industry: 'Café & Coffee Shop',
    projectType: 'E-Commerce Framework',
    tech: ['HTML', 'CSS', 'JS', 'Supabase'],
    category: 'cafe',
    image: '/images/Cafe-image1.webp',
    mockup: '/images/Cafe-image2.webp',
    live: 'https://deepthi-m081.github.io/Brew-Spot/',
    description: 'A cozy neighborhood café website with menu browsing, order placement, gallery, and table reservations.',
    challenge: 'Capture the warmth of a neighborhood café with practical online ordering and reservation tools.',
    solution: 'Built a tabbed menu with add‑to‑cart, slide‑out cart, reservation form, and lightbox gallery.',
    results: '40% more online orders, 200+ active reservations per month.',
    stats: { Orders: '+40%', Reservations: '200+/mo', Rating: '4.7★' },
    features: ['Tabbed menu with add-to-cart', 'Slide-out cart', 'Lightbox gallery'],
    benchmark: '40% more online orders'
}, {
    id: 5,
    name: 'The PTE-Hub',
    industry: 'Education & Migration',
    projectType: 'Web Application',
    tech: ['HTML', 'CSS', 'JS', 'Node.js', 'Express.js', 'Firebase'],
    category: 'education',
    image: '/images/Pte-image01.webp',
    mockup: '/images/Pte-image02.webp',
    live: 'https://ptet-web.vercel.app/',
    description: 'PTE Academic is a fully computer-based English proficiency test that evaluates real-world communication skills using AI-driven scoring.',
    challenge: 'Fast, fair, and AI-powered English testing for global education and migration.',
    solution: 'Built a PTE Academics AI scoring models backed by rigorous linguistic research and trusted partnerships worldwide.',
    results: 'Trusted by 3,500+ universities, results in 48 hours.',
    stats: { Students: '3,500+', 'Results Time': '48hrs', Countries: '50+' },
    features: ['AI-driven scoring models', 'Real-world communication evaluation', 'Global partnerships'],
    benchmark: 'Trusted by 3,500+ universities'
}, {
    id: 6,
    name: 'Grand Horizon',
    industry: 'Luxury Hotel',
    projectType: 'Luxury Reservation Engine',
    tech: ['HTML', 'CSS', 'JS', 'Supabase'],
    category: 'hotel',
    image: '/images/hotel-image-01.webp',
    mockup: '/images/hotel-image02.webp',
    live: 'https://deepthi-m081.github.io/Grand-Horizon/',
    description: 'A boutique luxury hotel website with panoramic views, room bookings, dining experiences, and a legacy of elegance.',
    challenge: 'Capture the timeless elegance of a cliffside hotel with seamless booking and immersive storytelling.',
    solution: 'Built a visual-rich experience with room galleries, availability checker, dining showcases, and a contact form.',
    results: '35% increase in direct bookings, 4.9★ guest satisfaction.',
    stats: { Bookings: '+35%', Rating: '4.9★', 'Avg. Stay': '4.2 nights' },
    features: ['Room galleries & availability checker', 'Dining showcases', 'Direct booking engine'],
    benchmark: '35% increase in direct bookings'
}, {
    id: 7,
    name: 'Institute of AI & Innovation (IAII)',
    industry: 'Education & Research',
    projectType: 'Web Application',
    tech: ['HTML', 'CSS', 'JS', 'Vercel'],
    category: 'education',
    image: '/images/iaii-image01.webp',
    mockup: '/images/iaii-image02.webp',
    live: 'https://my-web-project-iaii.vercel.app/',
    description: 'A modern, responsive landing page for the Institute of Artificial Intelligence & Innovation, Sri Lanka — showcasing vision, programs, research, and free AI learning resources.',
    challenge: 'Build a professional, accessible institute website that conveys credibility and inspires future AI leaders.',
    solution: 'Built a single-page site with course modals, tabbed career roadmaps, research areas, faculty profiles, and a live countdown to launch.',
    results: 'Launching August 27, 2026 — already generating buzz in Sri Lanka\'s AI community.',
    stats: { Launch: 'Aug, 2026', Programs: '4', 'Free Courses': '6' },
    features: ['Course modals & career roadmaps', 'Faculty profiles', 'Live countdown to launch'],
    benchmark: 'Generating buzz in Sri Lanka\'s AI community'
}, {
    id: 8,
    name: 'Tutor',
    industry: 'Personal Tuition Website',
    projectType: 'Landing Page',
    tech: ['HTML', 'CSS', 'JavaScript'],
    category: 'education',
    image: '/images/tutor-image01.webp',
    mockup: '/images/tutor-image02.webp',
    live: 'https://deepthi-m081.github.io/tutor/',
    description: 'A warm, responsive personal tutor website with subject highlights, availability details, testimonials, and a clear enquiry path.',
    challenge: 'Create a welcoming tutoring presence that turns parents and students into enquiries.',
    solution: 'Built a focused single-page experience with clear subject messaging, trust signals, and prominent calls to action.',
    results: 'Designed to improve enquiry conversion and make lesson booking simple.',
    stats: { Subjects: 'Maths & Science', Format: '1:1', Support: 'Online / In-person' },
    features: ['Subject highlights & availability', 'Testimonials', 'Clear enquiry path'],
    benchmark: 'Designed for enquiry conversion'
}, {
    id: 9,
    name: 'Bright Tuition',
    industry: 'Small Group Tuition',
    projectType: 'Landing Page',
    tech: ['HTML', 'CSS', 'JavaScript'],
    category: 'education',
    image: '/images/tuition-image01.webp',
    mockup: '/images/tuition-image02.webp',
    live: 'https://deepthi-m081.github.io/Bright-tuition/',
    description: 'A bright, approachable tuition site showcasing small-group classes, confidence-building support, and easy contact options.',
    challenge: 'Present a tuition brand that feels credible, organised, and easy to book.',
    solution: 'Built a service-led portfolio page with strong messaging, visible benefits, and a clean booking flow.',
    results: 'Helps parents quickly understand classes, pricing, and next steps.',
    stats: { Classes: 'Small Groups', Focus: 'Results', Level: 'Primary to GCSE' },
    features: ['Service-led portfolio', 'Clean booking flow', 'Strong messaging'],
    benchmark: 'Easy booking flow'
}, {
    id: 10,
    name: 'Glow & Grace',
    industry: 'Luxury Beauty Salon',
    projectType: 'Smart Product Catalog',
    tech: ['HTML', 'CSS', 'JavaScript'],
    category: 'beauty',
    image: '/images/Salon-image01.webp',
    mockup: '/images/Salon-image02.webp',
    live: 'https://deepthi-m081.github.io/Glow-and-Grace/',
    description: 'A premium salon website concept with polished branding, service discovery, and booking-focused presentation.',
    challenge: 'Capture an elegant beauty brand with a serene and conversion-friendly web experience.',
    solution: 'Built a refined single-page showcase designed to highlight services, trust, and appointment requests.',
    results: 'Positions the salon as polished, modern, and easy to contact.',
    stats: { Brand: 'Luxury', Booking: 'Fast', Style: 'Elegant' },
    features: ['Polished branding & service discovery', 'Booking-focused presentation', 'Trust signals'],
    benchmark: 'Polished, modern, and easy to contact'
}, {
    id: 11,
    name: 'Deepthi Mahendran',
    industry: 'Personal Web Portfolio',
    projectType: 'Web Application',
    tech: ['Next.js', 'React', 'TypeScript', 'Prisma'],
    category: 'webapp',
    image: '/images/Portfolio-image01.webp',
    mockup: '/images/Portfolio-image02.webp',
    live: 'https://deepthi-mahendran.vercel.app',
    description: 'A modern, high-performance personal portfolio showcasing projects, academic achievements, and technical skills with a polished, accessible experience.',
    challenge: 'Present a professional portfolio that clearly communicates technical depth, credibility, and project variety.',
    solution: 'Built a responsive App Router portfolio with animated sections, strong typography, and clear project navigation.',
    results: 'Designed to showcase work effectively and support professional opportunities.',
    stats: { Sections: '8+', Projects: '11', Stack: 'Next.js' },
    features: ['Animated sections & strong typography', 'Clear project navigation', 'App Router architecture'],
    benchmark: 'Modern, high-performance portfolio'
}];

export const TEAM = [{
    name: 'Deepthi Mahendran',
    role: 'Founder & Web Developer',
    funFact: '⚡ Coffee-powered coder',
    linkedin: 'https://linkedin.com/in/in/deepthi-m081/',
    image: ''
}, {
    name: 'R. Pranaw Dev',
    role: 'Co-Founder',
    funFact: '🎨 Loves Exploring',
    linkedin: 'https://linkedin.com/in/ravichandran-pranaw-dev-47a97a382/',
    image: ''
}];

export const SERVICES = [{
    name: 'Web Development',
    icon: '<svg viewBox="0 0 80 80"><rect x="12" y="16" width="56" height="48" rx="4" stroke="currentColor" stroke-width="2"/><path d="M30 30 L22 40 L30 50" stroke="currentColor" stroke-width="2" fill="none"/><path d="M50 30 L58 40 L50 50" stroke="currentColor" stroke-width="2" fill="none"/><path d="M38 28 L42 52" stroke="currentColor" stroke-width="2"/></svg>',
    desc: 'Full-stack web applications built with modern frameworks, optimized for speed and scalability.',
    timeline: ['Discovery', 'Architecture', 'Development', 'Testing', 'Deployment']
}, {
    name: 'UI/UX Design',
    icon: '<svg viewBox="0 0 80 80"><rect x="14" y="14" width="52" height="52" rx="4" stroke="currentColor" stroke-width="2"/><path d="M28 28 L52 28 L52 52 L28 52 Z" stroke="currentColor" stroke-width="2" fill="none"/><circle cx="40" cy="40" r="6" stroke="currentColor" stroke-width="2"/></svg>',
    desc: 'Human-centered design that blends aesthetics with usability, validated through user testing.',
    timeline: ['Research', 'Wireframes', 'Prototypes', 'Testing', 'Refinement']
}, {
    name: 'Performance Optimization',
    icon: '<svg viewBox="0 0 80 80"><path d="M16 56 L32 40 L44 52 L64 28" stroke="currentColor" stroke-width="2" fill="none"/><circle cx="16" cy="56" r="4" fill="currentColor"/><circle cx="32" cy="40" r="4" fill="currentColor"/><circle cx="44" cy="52" r="4" fill="currentColor"/><circle cx="64" cy="28" r="4" fill="currentColor"/></svg>',
    desc: 'Make your site fly. We audit, refactor, and optimize for sub-second loads and silky animations.',
    timeline: ['Audit', 'Analysis', 'Optimization', 'Testing', 'Monitoring']
}, {
    name: 'MVP Building',
    icon: '<svg viewBox="0 0 80 80"><polygon points="40 10 70 30 70 60 40 80 10 60 10 30 40 10" stroke="currentColor" stroke-width="2" fill="none"/><path d="M40 24 L40 56 M28 34 L52 46 M28 46 L52 34" stroke="currentColor" stroke-width="2"/></svg>',
    desc: 'Launch fast, learn faster. We build lean MVPs that validate your idea and attract early adopters.',
    timeline: ['Ideation', 'Scoping', 'Sprint Build', 'Launch', 'Iterate']
}, {
    name: 'API & Backend',
    icon: '<svg viewBox="0 0 80 80"><rect x="10" y="28" width="20" height="24" rx="2" stroke="currentColor" stroke-width="2"/><rect x="50" y="28" width="20" height="24" rx="2" stroke="currentColor" stroke-width="2"/><path d="M30 40 L50 40" stroke="currentColor" stroke-width="2"/><path d="M30 34 L50 34" stroke="currentColor" stroke-width="1.5"/><path d="M30 46 L50 46" stroke="currentColor" stroke-width="1.5"/></svg>',
    desc: 'Seamless connections between your apps and third-party services with Firebase, Supabase, and custom APIs.',
    timeline: ['Discovery', 'Design', 'Implementation', 'Testing', 'Docs']
}];

export const PROCESS_STEPS = [
    { label: 'Discovery', icon: '🔍', desc: 'We learn your goals, users, and market.' },
    { label: 'Design', icon: '🎨', desc: 'Wireframes, prototypes, and visual design.' },
    { label: 'Develop', icon: '⚡', desc: 'Agile sprints with continuous delivery.' },
    { label: 'Launch', icon: '🚀', desc: 'Deploy, test, and go live.' },
    { label: 'Grow', icon: '📈', desc: 'Monitor, iterate, and scale.' }
];
