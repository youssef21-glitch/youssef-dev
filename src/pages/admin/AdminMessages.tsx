import { motion } from 'framer-motion';
import { Trash2, Mail, Phone, Calendar, ChevronDown, ChevronUp } from 'lucide-react';
import { useState } from 'react';
import { useData } from '../../contexts/DataContext';

export default function AdminMessages() {
  const { messages, deleteMessage, markMessageRead } = useData();
  const [expandedId, setExpandedId] = useState<string | null>(null);

  const toggleExpand = (id: string) => {
    setExpandedId(prev => prev === id ? null : id);
    markMessageRead(id);
  };

  const formatDate = (dateStr: string) => {
    try {
      return new Date(dateStr).toLocaleDateString('en-US', {
        year: 'numeric', month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit',
      });
    } catch {
      return dateStr;
    }
  };

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Messages</h1>
        <p className="text-gray-500 dark:text-gray-500 mt-1">
          {messages.length} message{messages.length !== 1 ? 's' : ''} received
        </p>
      </div>

      <div className="space-y-3">
        {messages.map((msg) => (
          <motion.div
            key={msg.id}
            layout
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className={`glass-card rounded-xl overflow-hidden transition-colors ${
              !msg.read ? 'border-primary/30' : ''
            }`}
          >
            <button
              onClick={() => toggleExpand(msg.id)}
              className="w-full flex items-center gap-4 p-4 text-left cursor-pointer"
            >
              <div className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${
                !msg.read ? 'bg-primary/10' : 'bg-gray-100 dark:bg-dark-card'
              }`}>
                <Mail className={`w-5 h-5 ${!msg.read ? 'text-primary' : 'text-gray-500'}`} />
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2">
                  <span className="text-sm font-semibold text-gray-900 dark:text-white">
                    {msg.name}
                  </span>
                  {!msg.read && (
                    <span className="w-2 h-2 rounded-full bg-primary shrink-0" />
                  )}
                </div>
                <div className="text-xs text-gray-500 dark:text-gray-500 truncate mt-0.5">
                  {msg.email} &middot; {formatDate(msg.date)}
                </div>
              </div>
              <div className="flex items-center gap-2">
                <button
                  onClick={(e) => { e.stopPropagation(); if (window.confirm('Delete this message?')) deleteMessage(msg.id); }}
                  className="p-1.5 rounded-lg hover:bg-red-50 dark:hover:bg-red-500/10 text-red-500 cursor-pointer"
                  aria-label="Delete message"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
                {expandedId === msg.id ? (
                  <ChevronUp className="w-4 h-4 text-gray-500" />
                ) : (
                  <ChevronDown className="w-4 h-4 text-gray-500" />
                )}
              </div>
            </button>
            {expandedId === msg.id && (
              <div className="px-4 pb-4 pt-0 border-t border-gray-100 dark:border-dark-border">
                <div className="mt-3 space-y-2">
                  <div className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-400">
                    <Mail className="w-4 h-4" />
                    <a href={`mailto:${msg.email}`} className="hover:text-primary">{msg.email}</a>
                  </div>
                  {msg.phone && (
                    <div className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-400">
                      <Phone className="w-4 h-4" />
                      <a href={`tel:${msg.phone}`} className="hover:text-primary">{msg.phone}</a>
                    </div>
                  )}
                  <div className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-400">
                    <Calendar className="w-4 h-4" />
                    <span>{formatDate(msg.date)}</span>
                  </div>
                  <div className="mt-4 p-4 rounded-xl bg-gray-50 dark:bg-dark-card">
                    <p className="text-sm text-gray-700 dark:text-gray-300 leading-relaxed whitespace-pre-wrap">
                      {msg.messageContent}
                    </p>
                  </div>
                </div>
              </div>
            )}
          </motion.div>
        ))}
        {messages.length === 0 && (
          <div className="text-center py-20 text-gray-500 glass-card rounded-xl">
            No messages yet. Messages from the contact form will appear here.
          </div>
        )}
      </div>
    </div>
  );
}
