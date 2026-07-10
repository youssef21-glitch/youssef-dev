import type { Project, Service, Testimonial, Message, SiteSettings, AdminUser } from '../types';

const KEYS = {
  PROJECTS: 'portfolio_projects',
  SERVICES: 'portfolio_services',
  TESTIMONIALS: 'portfolio_testimonials',
  MESSAGES: 'portfolio_messages',
  SETTINGS: 'portfolio_settings',
  ADMIN: 'portfolio_admin',
  AUTH: 'portfolio_auth',
};

function getItem<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

function setItem<T>(key: string, value: T): void {
  localStorage.setItem(key, JSON.stringify(value));
}

function generateId(): string {
  return Date.now().toString(36) + Math.random().toString(36).slice(2, 9);
}

const defaultSettings: SiteSettings = {
  siteName: 'My Portfolio',
  logoId: '',
  faviconId: '',
  primaryColor: '#6366f1',
  secondaryColor: '#8b5cf6',
  theme: 'dark',
  footerText: '© 2026 Portfolio. All rights reserved.',
  socialLinks: {
    github: '',
    linkedin: '',
    twitter: '',
    instagram: '',
    email: '',
  },
  aboutTitle: 'About Me',
  aboutText: 'I am a passionate developer creating amazing web experiences.',
  aboutImageId: '',
  heroTitle: 'Hello, I\'m',
  heroSubtitle: 'Full Stack Developer',
  heroDescription: 'Building modern web applications with cutting-edge technologies.',
};

const defaultAdmin: AdminUser = {
  username: 'admin',
  password: 'admin123',
};

export const storage = {
  // Auth
  isAuthenticated: (): boolean => getItem<boolean>(KEYS.AUTH, false),
  setAuth: (val: boolean): void => setItem(KEYS.AUTH, val),
  getAdmin: (): AdminUser => getItem<AdminUser>(KEYS.ADMIN, defaultAdmin),
  setAdmin: (user: AdminUser): void => setItem(KEYS.ADMIN, user),

  // Settings
  getSettings: (): SiteSettings => getItem<SiteSettings>(KEYS.SETTINGS, defaultSettings),
  setSettings: (s: SiteSettings): void => setItem(KEYS.SETTINGS, s),

  // Projects
  getProjects: (): Project[] => getItem<Project[]>(KEYS.PROJECTS, []),
  setProjects: (p: Project[]): void => setItem(KEYS.PROJECTS, p),
  addProject: (p: Omit<Project, 'id' | 'createdAt' | 'updatedAt'>): Project => {
    const projects = storage.getProjects();
    const now = new Date().toISOString();
    const newProject: Project = { ...p, id: generateId(), createdAt: now, updatedAt: now };
    projects.unshift(newProject);
    storage.setProjects(projects);
    return newProject;
  },
  updateProject: (id: string, data: Partial<Project>): void => {
    const projects = storage.getProjects();
    const idx = projects.findIndex((p) => p.id === id);
    if (idx !== -1) {
      projects[idx] = { ...projects[idx], ...data, updatedAt: new Date().toISOString() };
      storage.setProjects(projects);
    }
  },
  deleteProject: (id: string): void => {
    storage.setProjects(storage.getProjects().filter((p) => p.id !== id));
  },

  // Services
  getServices: (): Service[] => getItem<Service[]>(KEYS.SERVICES, []),
  setServices: (s: Service[]): void => setItem(KEYS.SERVICES, s),
  addService: (s: Omit<Service, 'id' | 'createdAt' | 'updatedAt'>): Service => {
    const services = storage.getServices();
    const now = new Date().toISOString();
    const newService: Service = { ...s, id: generateId(), createdAt: now, updatedAt: now };
    services.unshift(newService);
    storage.setServices(services);
    return newService;
  },
  updateService: (id: string, data: Partial<Service>): void => {
    const services = storage.getServices();
    const idx = services.findIndex((s) => s.id === id);
    if (idx !== -1) {
      services[idx] = { ...services[idx], ...data, updatedAt: new Date().toISOString() };
      storage.setServices(services);
    }
  },
  deleteService: (id: string): void => {
    storage.setServices(storage.getServices().filter((s) => s.id !== id));
  },

  // Testimonials
  getTestimonials: (): Testimonial[] => getItem<Testimonial[]>(KEYS.TESTIMONIALS, []),
  setTestimonials: (t: Testimonial[]): void => setItem(KEYS.TESTIMONIALS, t),
  addTestimonial: (t: Omit<Testimonial, 'id' | 'createdAt' | 'updatedAt'>): Testimonial => {
    const testimonials = storage.getTestimonials();
    const now = new Date().toISOString();
    const newTestimonial: Testimonial = { ...t, id: generateId(), createdAt: now, updatedAt: now };
    testimonials.unshift(newTestimonial);
    storage.setTestimonials(testimonials);
    return newTestimonial;
  },
  updateTestimonial: (id: string, data: Partial<Testimonial>): void => {
    const testimonials = storage.getTestimonials();
    const idx = testimonials.findIndex((t) => t.id === id);
    if (idx !== -1) {
      testimonials[idx] = { ...testimonials[idx], ...data, updatedAt: new Date().toISOString() };
      storage.setTestimonials(testimonials);
    }
  },
  deleteTestimonial: (id: string): void => {
    storage.setTestimonials(storage.getTestimonials().filter((t) => t.id !== id));
  },

  // Messages
  getMessages: (): Message[] => getItem<Message[]>(KEYS.MESSAGES, []),
  setMessages: (m: Message[]): void => setItem(KEYS.MESSAGES, m),
  addMessage: (m: Omit<Message, 'id' | 'read' | 'createdAt'>): Message => {
    const messages = storage.getMessages();
    const newMessage: Message = {
      ...m,
      id: generateId(),
      read: false,
      createdAt: new Date().toISOString(),
    };
    messages.unshift(newMessage);
    storage.setMessages(messages);
    return newMessage;
  },
  toggleRead: (id: string): void => {
    const messages = storage.getMessages();
    const msg = messages.find((m) => m.id === id);
    if (msg) {
      msg.read = !msg.read;
      storage.setMessages(messages);
    }
  },
  deleteMessage: (id: string): void => {
    storage.setMessages(storage.getMessages().filter((m) => m.id !== id));
  },
};
