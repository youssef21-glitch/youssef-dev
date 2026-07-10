export interface Project {
  id: string;
  title: string;
  description: string;
  technologies: string[];
  liveUrl: string;
  githubUrl: string;
  thumbnailId: string;
  galleryIds: string[];
  featured: boolean;
  category: string;
  createdAt: string;
  updatedAt: string;
}

export interface Service {
  id: string;
  title: string;
  description: string;
  iconId: string;
  createdAt: string;
  updatedAt: string;
}

export interface Testimonial {
  id: string;
  clientName: string;
  clientTitle: string;
  content: string;
  rating: number;
  photoId: string;
  createdAt: string;
  updatedAt: string;
}

export interface Message {
  id: string;
  name: string;
  email: string;
  subject: string;
  content: string;
  read: boolean;
  createdAt: string;
}

export interface MediaItem {
  id: string;
  name: string;
  blob: Blob;
  type: string;
  size: number;
  createdAt: string;
}

export interface SiteSettings {
  siteName: string;
  logoId: string;
  faviconId: string;
  primaryColor: string;
  secondaryColor: string;
  theme: 'dark' | 'light' | 'auto';
  footerText: string;
  socialLinks: {
    github: string;
    linkedin: string;
    twitter: string;
    instagram: string;
    email: string;
  };
  aboutTitle: string;
  aboutText: string;
  aboutImageId: string;
  heroTitle: string;
  heroSubtitle: string;
  heroDescription: string;
}

export interface AdminUser {
  username: string;
  password: string;
}

export interface Toast {
  id: string;
  type: 'success' | 'error' | 'info';
  message: string;
}
