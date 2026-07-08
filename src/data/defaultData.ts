import type { SiteContent, Project } from '../types';

export const defaultProjects: Project[] = [
  {
    id: 'project-1',
    name: 'NovaTech Solutions',
    category: 'Corporate',
    description: 'A modern corporate website for a tech solutions company featuring sleek animations, comprehensive service pages, and a powerful admin dashboard.',
    technologies: ['React', 'TypeScript', 'Tailwind CSS', 'Framer Motion'],
    liveUrl: 'https://example.com/novatech',
    githubUrl: 'https://github.com/example/novatech',
    coverImage: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&q=80',
    galleryImages: [
      'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&q=80',
      'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&q=80',
    ],
    featured: true,
  },
  {
    id: 'project-2',
    name: 'Bella Napoli',
    category: 'Restaurant',
    description: 'An elegant restaurant website with online menu, reservation system, and food gallery. Built for a premium Italian restaurant.',
    technologies: ['React', 'Node.js', 'MongoDB', 'Stripe'],
    liveUrl: 'https://example.com/bella-napoli',
    githubUrl: 'https://github.com/example/bella-napoli',
    coverImage: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=800&q=80',
    galleryImages: [
      'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=800&q=80',
      'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=800&q=80',
    ],
    featured: true,
  },
  {
    id: 'project-3',
    name: 'MediCare Plus',
    category: 'Clinic',
    description: 'A professional healthcare clinic website with appointment booking, doctor profiles, and patient portal integration.',
    technologies: ['Next.js', 'TypeScript', 'Tailwind CSS', 'PostgreSQL'],
    liveUrl: 'https://example.com/medicare-plus',
    githubUrl: 'https://github.com/example/medicare-plus',
    coverImage: 'https://images.unsplash.com/photo-1631217868264-e5b90bb7e133?w=800&q=80',
    galleryImages: [
      'https://images.unsplash.com/photo-1631217868264-e5b90bb7e133?w=800&q=80',
      'https://images.unsplash.com/photo-1551076805-e1869033e561?w=800&q=80',
    ],
    featured: true,
  },
  {
    id: 'project-4',
    name: 'ShopGrid',
    category: 'E-Commerce',
    description: 'A feature-rich e-commerce platform with product management, shopping cart, payment integration, and order tracking.',
    technologies: ['React', 'Redux', 'Node.js', 'Stripe', 'MongoDB'],
    liveUrl: 'https://example.com/shopgrid',
    githubUrl: 'https://github.com/example/shopgrid',
    coverImage: 'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=800&q=80',
    galleryImages: [
      'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=800&q=80',
      'https://images.unsplash.com/photo-1472851294608-062f824d29cc?w=800&q=80',
    ],
    featured: false,
  },
  {
    id: 'project-5',
    name: 'PharmaCare',
    category: 'Pharmacy',
    description: 'A digital pharmacy platform with prescription management, medicine catalog, and home delivery scheduling system.',
    technologies: ['React', 'TypeScript', 'Firebase', 'Tailwind CSS'],
    liveUrl: 'https://example.com/pharmacare',
    githubUrl: 'https://github.com/example/pharmacare',
    coverImage: 'https://images.unsplash.com/photo-1585435557343-3b092031a831?w=800&q=80',
    galleryImages: [
      'https://images.unsplash.com/photo-1585435557343-3b092031a831?w=800&q=80',
      'https://images.unsplash.com/photo-1576602976047-174e57a47881?w=800&q=80',
    ],
    featured: false,
  },
  {
    id: 'project-6',
    name: 'Portfolio Pro',
    category: 'Portfolio',
    description: 'A stunning personal portfolio template for creative professionals. Features smooth animations, dark mode, and a fully editable CMS.',
    technologies: ['React', 'Framer Motion', 'Tailwind CSS', 'TypeScript'],
    liveUrl: 'https://example.com/portfolio-pro',
    githubUrl: 'https://github.com/example/portfolio-pro',
    coverImage: 'https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?w=800&q=80',
    galleryImages: [
      'https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?w=800&q=80',
      'https://images.unsplash.com/photo-1467232004584-a241de8bcf5d?w=800&q=80',
    ],
    featured: true,
  },
];

export const defaultServices = [
  { id: 'service-1', title: 'Corporate Websites', description: 'Professional websites for businesses that establish credibility and drive growth with modern design.', icon: 'Building2' },
  { id: 'service-2', title: 'Landing Pages', description: 'High-converting landing pages designed to capture leads and maximize your marketing ROI.', icon: 'Layout' },
  { id: 'service-3', title: 'Portfolio Websites', description: 'Stunning portfolio sites that showcase your work and attract new opportunities.', icon: 'Briefcase' },
  { id: 'service-4', title: 'Restaurant Websites', description: 'Beautiful restaurant sites with online menus, reservations, and food galleries.', icon: 'UtensilsCrossed' },
  { id: 'service-5', title: 'Clinic Websites', description: 'Professional medical websites with appointment booking and patient information.', icon: 'Stethoscope' },
  { id: 'service-6', title: 'Pharmacy Websites', description: 'Digital pharmacy platforms with medicine catalogs and prescription management.', icon: 'Pill' },
  { id: 'service-7', title: 'E-Commerce Websites', description: 'Full-featured online stores with secure payments, inventory, and order management.', icon: 'ShoppingCart' },
  { id: 'service-8', title: 'Website Redesign', description: 'Transform your outdated website into a modern, fast, and engaging experience.', icon: 'RefreshCw' },
  { id: 'service-9', title: 'Responsive Web Design', description: 'Websites that look perfect on every device, from phones to large desktop screens.', icon: 'Smartphone' },
  { id: 'service-10', title: 'SEO Optimization', description: 'Improve your search rankings and drive organic traffic with expert SEO strategies.', icon: 'Search' },
  { id: 'service-11', title: 'Website Maintenance', description: 'Keep your website secure, updated, and running smoothly with ongoing maintenance.', icon: 'Wrench' },
];

export const defaultPricing: import('../types').PricingPlan[] = [
  {
    id: 'pricing-1',
    name: 'Basic',
    price: '$499',
    description: 'Perfect for small businesses and startups looking to establish their online presence.',
    features: [
      '1 Page Website',
      'Responsive Design',
      'Basic SEO Setup',
      'Contact Form',
      'Social Media Integration',
      '1 Revision Round',
      '5 Days Delivery',
    ],
    highlighted: false,
  },
  {
    id: 'pricing-2',
    name: 'Professional',
    price: '$1,299',
    description: 'Ideal for growing businesses that need a powerful online presence.',
    features: [
      'Up to 5 Pages',
      'Responsive Design',
      'Advanced SEO',
      'Contact Form',
      'Social Media Integration',
      'CMS Integration',
      '3 Revision Rounds',
      '7 Days Delivery',
      'Basic Analytics',
    ],
    highlighted: true,
  },
  {
    id: 'pricing-3',
    name: 'Premium',
    price: '$2,999',
    description: 'For businesses demanding a complete digital solution with full customization.',
    features: [
      'Up to 15 Pages',
      'Responsive Design',
      'Premium SEO Package',
      'Custom Features',
      'E-Commerce Ready',
      'Full CMS',
      'Unlimited Revisions',
      '14 Days Delivery',
      'Advanced Analytics',
      'Priority Support',
      '1 Month Maintenance',
    ],
    highlighted: false,
  },
];

export const defaultTestimonials: import('../types').Testimonial[] = [
  {
    id: 'test-1',
    name: 'Sarah Johnson',
    role: 'CEO',
    company: 'NovaTech Solutions',
    content: 'Working with Youssef was an incredible experience. He transformed our outdated website into a modern masterpiece. Our client engagement increased by 200% within the first month.',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&q=80',
  },
  {
    id: 'test-2',
    name: 'Ahmed Hassan',
    role: 'Owner',
    company: 'Bella Napoli Restaurant',
    content: 'Youssef built a stunning website for our restaurant. The online reservation system is seamless, and our customers love the digital menu. Highly recommended!',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&q=80',
  },
  {
    id: 'test-3',
    name: 'Dr. Maria Lopez',
    role: 'Medical Director',
    company: 'MediCare Plus Clinic',
    content: 'The clinic website Youssef created is both professional and user-friendly. The appointment booking feature has streamlined our operations significantly.',
    avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&q=80',
  },
  {
    id: 'test-4',
    name: 'James Wilson',
    role: 'Founder',
    company: 'ShopGrid',
    content: 'Youssef delivered an exceptional e-commerce platform for us. The attention to detail, performance optimization, and beautiful UI surpassed our expectations.',
    avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&q=80',
  },
  {
    id: 'test-5',
    name: 'Layla Mahmoud',
    role: 'Marketing Manager',
    company: 'PharmaCare',
    content: 'The pharmacy platform Youssef developed is incredibly intuitive. Our customers love the easy prescription management and delivery scheduling features.',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&q=80',
  },
];

export const defaultFAQ: import('../types').FAQItem[] = [
  {
    id: 'faq-1',
    question: 'How long does it take to build a website?',
    answer: 'Timeline depends on the project complexity. A simple landing page can be ready in 3-5 days, while a full e-commerce site may take 2-4 weeks. I always provide a clear timeline during our initial consultation.',
  },
  {
    id: 'faq-2',
    question: 'What is your design process?',
    answer: 'I follow a structured process: Discovery & Research, Wireframing, Design & Prototyping, Development, Testing, and Launch. You are involved throughout to ensure the final product matches your vision.',
  },
  {
    id: 'faq-3',
    question: 'Do you offer website maintenance?',
    answer: 'Yes! I offer ongoing maintenance packages to keep your website secure, updated, and running smoothly. This includes content updates, security patches, backups, and performance optimization.',
  },
  {
    id: 'faq-4',
    question: 'Will my website be mobile-friendly?',
    answer: 'Absolutely. Every website I build is fully responsive and looks perfect on all devices including phones, tablets, and desktops. Mobile optimization is a top priority.',
  },
  {
    id: 'faq-5',
    question: 'Do you provide SEO services?',
    answer: 'Yes, SEO optimization is included in all my packages. I implement on-page SEO best practices, meta tags, schema markup, and performance optimization to help your site rank better.',
  },
  {
    id: 'faq-6',
    question: 'Can I update the website myself?',
    answer: 'Depending on the package, I can integrate a Content Management System (CMS) that allows you to easily update content, add pages, and manage your site without technical knowledge.',
  },
  {
    id: 'faq-7',
    question: 'What information do you need to get started?',
    answer: 'I need your business details, brand assets (logo, colors, images), content for each page, and any references or examples of websites you like. We will discuss everything in detail during our first meeting.',
  },
  {
    id: 'faq-8',
    question: 'Do you offer refunds?',
    answer: 'I am committed to your satisfaction. If you are not happy with the initial design concepts, I will revise them until they meet your expectations. Custom terms are discussed before the project begins.',
  },
];

export const defaultSiteContent: SiteContent = {
  hero: {
    title: 'Youssef Dev',
    headline: 'I Build Modern, Fast & Professional Websites for Businesses',
    subtitle: 'Helping businesses, startups, restaurants, clinics, pharmacies and brands grow online with premium websites.',
    ctaText: 'Get a Free Quote',
  },
  about: {
    title: 'About Me',
    content: 'I specialize in creating modern, responsive and high-performance websites with beautiful UI/UX. My goal is to help businesses grow by providing professional web solutions.',
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&q=80',
  },
  services: defaultServices,
  pricing: defaultPricing,
  testimonials: defaultTestimonials,
  faq: defaultFAQ,
  contact: {
    email: 'hello@youssefdev.com',
    phone: '+20 100 000 0000',
    whatsapp: '+201000000000',
    address: 'Egypt',
  },
  social: {
    github: 'https://github.com/youssefdev',
    linkedin: 'https://linkedin.com/in/youssefdev',
    facebook: 'https://facebook.com/youssefdev',
    instagram: 'https://instagram.com/youssefdev',
  },
  profile: {
    name: 'Youssef',
    title: 'Freelance Web Designer & Frontend Developer',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&q=80',
    logo: '',
  },
};

export const initialProjects: Project[] = defaultProjects;
