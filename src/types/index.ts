export interface Project {
  id: string;
  name: string;
  category: string;
  description: string;
  technologies: string[];
  liveUrl: string;
  githubUrl: string;
  coverImage: string;
  galleryImages: string[];
  featured: boolean;
}

export interface Service {
  id: string;
  title: string;
  description: string;
  icon: string;
}

export interface PricingPlan {
  id: string;
  name: string;
  price: string;
  description: string;
  features: string[];
  highlighted: boolean;
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  company: string;
  content: string;
  avatar: string;
}

export interface FAQItem {
  id: string;
  question: string;
  answer: string;
}

export interface Message {
  id: string;
  name: string;
  email: string;
  phone: string;
  messageContent: string;
  date: string;
  read: boolean;
}

export interface SiteContent {
  hero: {
    title: string;
    headline: string;
    subtitle: string;
    ctaText: string;
  };
  about: {
    title: string;
    content: string;
    image: string;
  };
  services: Service[];
  pricing: PricingPlan[];
  testimonials: Testimonial[];
  faq: FAQItem[];
  contact: {
    email: string;
    phone: string;
    whatsapp: string;
    address: string;
  };
  social: {
    github: string;
    linkedin: string;
    facebook: string;
    instagram: string;
  };
  profile: {
    name: string;
    title: string;
    avatar: string;
    logo: string;
  };
}
