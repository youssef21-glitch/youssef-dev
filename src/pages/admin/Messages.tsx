import { useState } from 'react';
import { motion } from 'framer-motion';
import { FiMail, FiEye, FiTrash2, FiX } from 'react-icons/fi';
import { useData } from '../../context/DataContext';
import { useToast } from '../../context/ToastContext';
import { ConfirmDialog } from '../../components/ui/ConfirmDialog';
import { storage } from '../../storage/localStorage';

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0 },
};

export function Messages() {
  const { messages, refreshMessages } = useData();
  const { addToast } = useToast();
  const [deleteId, setDeleteId] = useState<string | null>(null);
  const [viewMessage, setViewMessage] = useState<any>(null);

  const handleDelete = () => {
    if (!deleteId) return;
    storage.deleteMessage(deleteId);
    refreshMessages();
    addToast('success', 'Message deleted');
    setDeleteId(null);
    if (viewMessage?.id === deleteId) setViewMessage(null);
  };

  const toggleRead = (id: string) => {
    storage.toggleRead(id);
    refreshMessages();
    if (viewMessage?.id === id) {
      setViewMessage((prev: any) => ({ ...prev, read: !prev?.read }));
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-semibold text-white">Messages</h2>
        <span className="text-sm text-gray-400">{messages.length} total</span>
      </div>

      {messages.length === 0 ? (
        <div className="bg-gray-800/50 border border-white/5 rounded-2xl p-12 text-center">
          <FiMail className="text-gray-600 mx-auto mb-4" size={48} />
          <p className="text-gray-500">No messages yet</p>
        </div>
      ) : (
        <div className="space-y-3">
          {messages.map((m) => (
            <motion.div
              key={m.id}
              initial="hidden"
              animate="visible"
              variants={fadeUp}
              className={`bg-gray-800/50 border rounded-2xl p-4 flex items-center gap-4 hover:border-primary-500/20 transition-all cursor-pointer ${
                m.read ? 'border-white/5' : 'border-primary-500/20 bg-primary-500/5'
              }`}
              onClick={() => { setViewMessage(m); if (!m.read) toggleRead(m.id); }}
            >
              <div className="w-10 h-10 rounded-xl bg-primary-500/10 flex items-center justify-center text-primary-400 flex-shrink-0">
                {m.read ? <FiEye size={16} /> : <FiMail size={16} />}
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2">
                  <p className={`text-sm font-medium truncate ${m.read ? 'text-gray-300' : 'text-white'}`}>{m.name}</p>
                  {!m.read && <span className="w-2 h-2 rounded-full bg-primary-500 flex-shrink-0" />}
                </div>
                <p className="text-xs text-gray-400 truncate">{m.subject || m.content}</p>
              </div>
              <div className="flex items-center gap-2 flex-shrink-0">
                <span className="text-xs text-gray-500 hidden sm:block">{new Date(m.createdAt).toLocaleDateString()}</span>
                <button
                  onClick={(e) => { e.stopPropagation(); toggleRead(m.id); }}
                  className="p-2 text-gray-400 hover:text-white rounded-lg hover:bg-white/5 transition-all"
                  title={m.read ? 'Mark as unread' : 'Mark as read'}
                >
                  {m.read ? <FiMail size={14} /> : <FiEye size={14} />}
                </button>
                <button
                  onClick={(e) => { e.stopPropagation(); setDeleteId(m.id); }}
                  className="p-2 text-gray-400 hover:text-red-400 rounded-lg hover:bg-red-500/10 transition-all"
                >
                  <FiTrash2 size={14} />
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      )}

      {/* Message Detail Modal */}
      {viewMessage && (
        <div className="fixed inset-0 z-[9997] flex items-center justify-center bg-black/60 backdrop-blur-sm p-4" onClick={() => setViewMessage(null)}>
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="bg-gray-800 border border-white/5 rounded-2xl p-6 max-w-lg w-full shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-lg font-semibold text-white">Message Details</h3>
              <button onClick={() => setViewMessage(null)} className="text-gray-400 hover:text-white">
                <FiX size={20} />
              </button>
            </div>
            <div className="space-y-4">
              <div>
                <p className="text-xs text-gray-500 mb-1">From</p>
                <p className="text-white">{viewMessage.name}</p>
                <p className="text-sm text-gray-400">{viewMessage.email}</p>
              </div>
              {viewMessage.subject && (
                <div>
                  <p className="text-xs text-gray-500 mb-1">Subject</p>
                  <p className="text-white">{viewMessage.subject}</p>
                </div>
              )}
              <div>
                <p className="text-xs text-gray-500 mb-1">Message</p>
                <p className="text-gray-300 whitespace-pre-line">{viewMessage.content}</p>
              </div>
              <div>
                <p className="text-xs text-gray-500 mb-1">Received</p>
                <p className="text-sm text-gray-400">{new Date(viewMessage.createdAt).toLocaleString()}</p>
              </div>
            </div>
            <div className="flex gap-3 mt-6">
              <button
                onClick={() => toggleRead(viewMessage.id)}
                className="px-4 py-2 bg-white/5 hover:bg-white/10 text-white rounded-xl text-sm font-medium transition-all flex items-center gap-2"
              >
                {viewMessage.read ? <><FiMail size={14} /> Mark Unread</> : <><FiEye size={14} /> Mark Read</>}
              </button>
              <button
                onClick={() => { setDeleteId(viewMessage.id); setViewMessage(null); }}
                className="px-4 py-2 bg-red-600/10 hover:bg-red-600/20 text-red-400 rounded-xl text-sm font-medium transition-all flex items-center gap-2"
              >
                <FiTrash2 size={14} /> Delete
              </button>
            </div>
          </motion.div>
        </div>
      )}

      <ConfirmDialog open={!!deleteId} title="Delete Message" message="Are you sure you want to delete this message? This action cannot be undone." onConfirm={handleDelete} onCancel={() => setDeleteId(null)} />
    </div>
  );
}
