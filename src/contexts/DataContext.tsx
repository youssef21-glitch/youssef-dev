import { createContext, useContext, useState, type ReactNode } from 'react';
import type { SiteContent, Project, Message } from '../types';
import { getSiteContent, setSiteContent as saveSiteContent, getProjects, setProjects as saveProjects, getMessages, addMessage as saveAddMessage, deleteMessage as saveDeleteMessage, markMessageRead as saveMarkRead } from '../utils/localStorage';

interface DataContextType {
  content: SiteContent;
  projects: Project[];
  messages: Message[];
  updateContent: (content: SiteContent) => void;
  updateProjects: (projects: Project[]) => void;
  addProject: (project: Project) => void;
  deleteProject: (id: string) => void;
  addMessage: (message: Message) => void;
  deleteMessage: (id: string) => void;
  markMessageRead: (id: string) => void;
  refreshMessages: () => void;
}

const DataContext = createContext<DataContextType | undefined>(undefined);

export function DataProvider({ children }: { children: ReactNode }) {
  const [content, setContent] = useState<SiteContent>(getSiteContent);
  const [projects, setProjectsState] = useState<Project[]>(getProjects);
  const [messages, setMessages] = useState<Message[]>(getMessages);

  const updateContent = (newContent: SiteContent) => {
    setContent(newContent);
    saveSiteContent(newContent);
  };

  const updateProjects = (newProjects: Project[]) => {
    setProjectsState(newProjects);
    saveProjects(newProjects);
  };

  const addProject = (project: Project) => {
    const updated = [project, ...projects];
    setProjectsState(updated);
    saveProjects(updated);
  };

  const deleteProject = (id: string) => {
    const updated = projects.filter(p => p.id !== id);
    setProjectsState(updated);
    saveProjects(updated);
  };

  const addMessage = (message: Message) => {
    saveAddMessage(message);
    setMessages(getMessages());
  };

  const deleteMessage = (id: string) => {
    saveDeleteMessage(id);
    setMessages(getMessages());
  };

  const markMessageRead = (id: string) => {
    saveMarkRead(id);
    setMessages(getMessages());
  };

  const refreshMessages = () => {
    setMessages(getMessages());
  };

  return (
    <DataContext.Provider value={{ content, projects, messages, updateContent, updateProjects, addProject, deleteProject, addMessage, deleteMessage, markMessageRead, refreshMessages }}>
      {children}
    </DataContext.Provider>
  );
}

export function useData() {
  const context = useContext(DataContext);
  if (!context) throw new Error('useData must be used within DataProvider');
  return context;
}
