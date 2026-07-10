import { motion } from 'framer-motion';
import { FiFolder, FiMessageSquare, FiLayers, FiStar, FiMail, FiAlertCircle } from 'react-icons/fi';
import { useData } from '../../context/DataContext';
import { Link } from 'react-router-dom';

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0 },
};

function StatCard({ icon, label, value, color, to }: { icon: React.ReactNode; label: string; value: number; color: string; to: string }) {
  return (
    <Link to={to}>
      <motion.div
        initial="hidden"
        animate="visible"
        variants={fadeUp}
        whileHover={{ scale: 1.02, y: -2 }}
        className="bg-gray-800/50 border border-white/5 rounded-2xl p-6 hover:border-primary-500/20 transition-all cursor-pointer"
      >
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm text-gray-400 mb-1">{label}</p>
            <p className="text-3xl font-bold text-white">{value}</p>
          </div>
          <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${color}`}>
            {icon}
          </div>
        </div>
      </motion.div>
    </Link>
  );
}

export function Dashboard() {
  const { stats, messages } = useData();
  const recentMessages = messages.slice(0, 5);

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard icon={<FiFolder size={24} />} label="Projects" value={stats.projects} color="bg-blue-500/10 text-blue-400" to="/admin/projects" />
        <StatCard icon={<FiLayers size={24} />} label="Services" value={stats.services} color="bg-green-500/10 text-green-400" to="/admin/services" />
        <StatCard icon={<FiStar size={24} />} label="Testimonials" value={stats.testimonials} color="bg-yellow-500/10 text-yellow-400" to="/admin/testimonials" />
        <StatCard icon={<FiMessageSquare size={24} />} label="Messages" value={stats.messages} color="bg-purple-500/10 text-purple-400" to="/admin/messages" />
      </div>

      {stats.unread > 0 && (
        <motion.div
          initial="hidden"
          animate="visible"
          variants={fadeUp}
          className="bg-yellow-500/10 border border-yellow-500/20 rounded-2xl p-4 flex items-center gap-3"
        >
          <FiAlertCircle className="text-yellow-400" size={20} />
          <p className="text-yellow-200 text-sm">You have {stats.unread} unread message{stats.unread > 1 ? 's' : ''}</p>
          <Link to="/admin/messages" className="ml-auto text-yellow-400 hover:text-yellow-300 text-sm font-medium">
            View
          </Link>
        </motion.div>
      )}

      <motion.div initial="hidden" animate="visible" variants={fadeUp} className="bg-gray-800/50 border border-white/5 rounded-2xl p-6">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-semibold text-white">Recent Messages</h2>
          <Link to="/admin/messages" className="text-sm text-primary-400 hover:text-primary-300">View All</Link>
        </div>
        {recentMessages.length === 0 ? (
          <p className="text-gray-500 text-sm py-4">No messages yet</p>
        ) : (
          <div className="space-y-3">
            {recentMessages.map((m) => (
              <div key={m.id} className={`flex items-center gap-4 p-3 rounded-xl ${m.read ? 'bg-white/5' : 'bg-primary-500/5 border border-primary-500/10'}`}>
                <div className="w-10 h-10 rounded-xl bg-primary-500/10 flex items-center justify-center text-primary-400 flex-shrink-0">
                  <FiMail size={16} />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2">
                    <p className="text-sm font-medium text-white truncate">{m.name}</p>
                    {!m.read && <span className="w-2 h-2 rounded-full bg-primary-500 flex-shrink-0" />}
                  </div>
                  <p className="text-xs text-gray-400 truncate">{m.subject || m.content}</p>
                </div>
                <span className="text-xs text-gray-500 flex-shrink-0">
                  {new Date(m.createdAt).toLocaleDateString()}
                </span>
              </div>
            ))}
          </div>
        )}
      </motion.div>
    </div>
  );
}
