import { motion } from 'framer-motion';
import { FolderKanban, MessageSquare, Eye, FileText } from 'lucide-react';
import { useData } from '../../contexts/DataContext';
import { Link } from 'react-router-dom';

const statsCards = [
  { label: 'Total Projects', icon: FolderKanban, color: 'text-blue-500', bg: 'bg-blue-500/10', link: '/admin/projects' },
  { label: 'Messages', icon: MessageSquare, color: 'text-green-500', bg: 'bg-green-500/10', link: '/admin/messages' },
  { label: 'Services', icon: FileText, color: 'text-purple-500', bg: 'bg-purple-500/10', link: '/admin/content' },
  { label: 'Page Views', icon: Eye, color: 'text-amber-500', bg: 'bg-amber-500/10', link: '#' },
];

export default function AdminDashboard() {
  const { projects, messages } = useData();
  const unreadMessages = messages.filter(m => !m.read).length;

  const getStatValue = (label: string) => {
    switch (label) {
      case 'Total Projects': return projects.length;
      case 'Messages': return messages.length;
      case 'Services': return 11;
      case 'Page Views': return 'N/A';
      default: return 0;
    }
  };

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Dashboard</h1>
        <p className="text-gray-500 dark:text-gray-500 mt-1">Welcome back! Here is an overview of your website.</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {statsCards.map((stat, index) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
          >
            <Link to={stat.link} className="glass-card rounded-xl p-6 block hover:border-primary/30 transition-all">
              <div className="flex items-center justify-between mb-4">
                <div className={`w-12 h-12 rounded-xl ${stat.bg} flex items-center justify-center`}>
                  <stat.icon className={`w-6 h-6 ${stat.color}`} />
                </div>
                {stat.label === 'Messages' && unreadMessages > 0 && (
                  <span className="px-2 py-1 bg-red-500 text-white text-xs font-bold rounded-full">
                    {unreadMessages} new
                  </span>
                )}
              </div>
              <div className="text-3xl font-bold text-gray-900 dark:text-white">
                {getStatValue(stat.label)}
              </div>
              <div className="text-sm text-gray-500 dark:text-gray-500 mt-1">{stat.label}</div>
            </Link>
          </motion.div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="glass-card rounded-xl p-6"
        >
          <h2 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Recent Projects</h2>
          <div className="space-y-3">
            {projects.slice(0, 4).map((project) => (
              <div key={project.id} className="flex items-center gap-3 p-3 rounded-lg bg-gray-50 dark:bg-dark-card">
                <img src={project.coverImage} alt={project.name} className="w-10 h-10 rounded-lg object-cover" />
                <div className="flex-1 min-w-0">
                  <div className="text-sm font-medium text-gray-900 dark:text-white truncate">{project.name}</div>
                  <div className="text-xs text-gray-500 dark:text-gray-500">{project.category}</div>
                </div>
              </div>
            ))}
            {projects.length === 0 && (
              <p className="text-sm text-gray-500">No projects yet.</p>
            )}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="glass-card rounded-xl p-6"
        >
          <h2 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Recent Messages</h2>
          <div className="space-y-3">
            {messages.slice(0, 4).map((msg) => (
              <div key={msg.id} className="flex items-center gap-3 p-3 rounded-lg bg-gray-50 dark:bg-dark-card">
                <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                  <MessageSquare className="w-5 h-5 text-primary" />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2">
                    <span className="text-sm font-medium text-gray-900 dark:text-white truncate">{msg.name}</span>
                    {!msg.read && <span className="w-2 h-2 rounded-full bg-primary shrink-0" />}
                  </div>
                  <div className="text-xs text-gray-500 dark:text-gray-500 truncate">{msg.messageContent}</div>
                </div>
              </div>
            ))}
            {messages.length === 0 && (
              <p className="text-sm text-gray-500">No messages yet.</p>
            )}
          </div>
        </motion.div>
      </div>
    </div>
  );
}
