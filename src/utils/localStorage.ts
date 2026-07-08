import type { SiteContent, Project, Message } from '../types';
import { defaultSiteContent, defaultProjects } from '../data/defaultData';

const KEYS = {
  SITE_CONTENT: 'youssefdev_site_content',
  PROJECTS: 'youssefdev_projects',
  MESSAGES: 'youssefdev_messages',
  AUTH: 'youssefdev_auth',
  THEME: 'youssefdev_theme',
} as const;

export function getSiteContent(): SiteContent {
  try {
    const data = localStorage.getItem(KEYS.SITE_CONTENT);
    return data ? JSON.parse(data) : defaultSiteContent;
  } catch {
    return defaultSiteContent;
  }
}

export function setSiteContent(content: SiteContent): void {
  localStorage.setItem(KEYS.SITE_CONTENT, JSON.stringify(content));
}

export function getProjects(): Project[] {
  try {
    const data = localStorage.getItem(KEYS.PROJECTS);
    return data ? JSON.parse(data) : defaultProjects;
  } catch {
    return defaultProjects;
  }
}

export function setProjects(projects: Project[]): void {
  localStorage.setItem(KEYS.PROJECTS, JSON.stringify(projects));
}

export function getMessages(): Message[] {
  try {
    const data = localStorage.getItem(KEYS.MESSAGES);
    return data ? JSON.parse(data) : [];
  } catch {
    return [];
  }
}

export function addMessage(message: Message): void {
  const messages = getMessages();
  messages.unshift(message);
  localStorage.setItem(KEYS.MESSAGES, JSON.stringify(messages));
}

export function deleteMessage(id: string): void {
  const messages = getMessages().filter(m => m.id !== id);
  localStorage.setItem(KEYS.MESSAGES, JSON.stringify(messages));
}

export function markMessageRead(id: string): void {
  const messages = getMessages().map(m => m.id === id ? { ...m, read: true } : m);
  localStorage.setItem(KEYS.MESSAGES, JSON.stringify(messages));
}

export function getAuth(): boolean {
  try {
    return localStorage.getItem(KEYS.AUTH) === 'true';
  } catch {
    return false;
  }
}

export function setAuth(value: boolean): void {
  localStorage.setItem(KEYS.AUTH, value ? 'true' : 'false');
}

export function getTheme(): 'light' | 'dark' {
  try {
    const theme = localStorage.getItem(KEYS.THEME);
    if (theme === 'light' || theme === 'dark') return theme;
    return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  } catch {
    return 'dark';
  }
}

export function setTheme(theme: 'light' | 'dark'): void {
  localStorage.setItem(KEYS.THEME, theme);
}
