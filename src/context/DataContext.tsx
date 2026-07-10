import React, { createContext, useContext, useState, useCallback, useMemo } from 'react';
import type { Project, Service, Testimonial, Message, SiteSettings } from '../types';
import { storage } from '../storage/localStorage';

interface DataContextType {
  projects: Project[];
  services: Service[];
  testimonials: Testimonial[];
  messages: Message[];
  settings: SiteSettings;
  refreshProjects: () => void;
  refreshServices: () => void;
  refreshTestimonials: () => void;
  refreshMessages: () => void;
  refreshSettings: () => void;
  refreshAll: () => void;
  stats: { projects: number; messages: number; services: number; testimonials: number; unread: number };
}

const DataContext = createContext<DataContextType>({
  projects: [],
  services: [],
  testimonials: [],
  messages: [],
  settings: storage.getSettings(),
  refreshProjects: () => {},
  refreshServices: () => {},
  refreshTestimonials: () => {},
  refreshMessages: () => {},
  refreshSettings: () => {},
  refreshAll: () => {},
  stats: { projects: 0, messages: 0, services: 0, testimonials: 0, unread: 0 },
});

export function DataProvider({ children }: { children: React.ReactNode }) {
  const [projects, setProjects] = useState<Project[]>(storage.getProjects());
  const [services, setServices] = useState<Service[]>(storage.getServices());
  const [testimonials, setTestimonials] = useState<Testimonial[]>(storage.getTestimonials());
  const [messages, setMessages] = useState<Message[]>(storage.getMessages());
  const [settings, setSettings] = useState<SiteSettings>(storage.getSettings());

  const refreshProjects = useCallback(() => setProjects(storage.getProjects()), []);
  const refreshServices = useCallback(() => setServices(storage.getServices()), []);
  const refreshTestimonials = useCallback(() => setTestimonials(storage.getTestimonials()), []);
  const refreshMessages = useCallback(() => setMessages(storage.getMessages()), []);
  const refreshSettings = useCallback(() => setSettings(storage.getSettings()), []);
  const refreshAll = useCallback(() => {
    refreshProjects();
    refreshServices();
    refreshTestimonials();
    refreshMessages();
    refreshSettings();
  }, [refreshProjects, refreshServices, refreshTestimonials, refreshMessages, refreshSettings]);

  const stats = useMemo(() => ({
    projects: projects.length,
    messages: messages.length,
    services: services.length,
    testimonials: testimonials.length,
    unread: messages.filter((m) => !m.read).length,
  }), [projects, messages, services, testimonials]);

  return (
    <DataContext.Provider value={{
      projects, services, testimonials, messages, settings,
      refreshProjects, refreshServices, refreshTestimonials, refreshMessages, refreshSettings, refreshAll, stats,
    }}>
      {children}
    </DataContext.Provider>
  );
}

export const useData = () => useContext(DataContext);
