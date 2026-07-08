import { useState } from 'react';
import { motion } from 'framer-motion';
import { Save, Eye, EyeOff } from 'lucide-react';
import { useAuth } from '../../contexts/AuthContext';
import { useNavigate } from 'react-router-dom';

export default function AdminSettings() {
  const { logout } = useAuth();
  const navigate = useNavigate();
  const [currentPassword, setCurrentPassword] = useState('');
  const [showCurrent, setShowCurrent] = useState(false);
  const [message, setMessage] = useState('');

  const handleChangePassword = async (e: React.FormEvent) => {
    e.preventDefault();
    if (currentPassword !== 'Admin@2026') {
      setMessage('Current password is incorrect.');
      return;
    }
    setMessage('');
    setCurrentPassword('');
    alert('Password change is not available in this version. The default password is always used.');
  };

  const handleResetData = () => {
    if (window.confirm('Are you sure? This will reset ALL website data to defaults and cannot be undone.')) {
      localStorage.clear();
      logout();
      navigate('/');
      window.location.reload();
    }
  };

  const handleClearMessages = () => {
    if (window.confirm('Delete all contact messages?')) {
      localStorage.removeItem('youssefdev_messages');
      window.location.reload();
    }
  };

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Settings</h1>
        <p className="text-gray-500 dark:text-gray-500 mt-1">Manage your account and application settings.</p>
      </div>

      <div className="space-y-6 max-w-2xl">
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="glass-card rounded-xl p-6"
        >
          <h2 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Change Password</h2>
          <form onSubmit={handleChangePassword} className="space-y-4">
            <div className="relative">
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Current Password</label>
              <input
                type={showCurrent ? 'text' : 'password'}
                value={currentPassword}
                onChange={e => setCurrentPassword(e.target.value)}
                className="w-full px-4 py-2 pr-12 rounded-xl glass text-gray-900 dark:text-white focus:outline-none focus:border-primary/50"
              />
              <button
                type="button"
                onClick={() => setShowCurrent(!showCurrent)}
                className="absolute right-3 bottom-2.5 text-gray-500 hover:text-gray-700 dark:hover:text-gray-300 cursor-pointer"
              >
                {showCurrent ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>
            </div>
            {message && <p className="text-sm text-red-500">{message}</p>}
            <button type="submit" className="flex items-center gap-2 px-4 py-2 bg-primary text-white font-medium rounded-xl hover:bg-primary-dark transition-all cursor-pointer">
              <Save className="w-4 h-4" /> Update Password
            </button>
          </form>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="glass-card rounded-xl p-6"
        >
          <h2 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Danger Zone</h2>
          <p className="text-sm text-gray-500 dark:text-gray-500 mb-4">These actions cannot be undone.</p>
          <div className="space-y-3">
            <button
              onClick={handleClearMessages}
              className="w-full text-left px-4 py-3 rounded-xl border border-red-500/30 text-red-500 hover:bg-red-50 dark:hover:bg-red-500/10 transition-colors cursor-pointer"
            >
              Delete All Messages
            </button>
            <button
              onClick={handleResetData}
              className="w-full text-left px-4 py-3 rounded-xl border border-red-500/30 text-red-500 hover:bg-red-50 dark:hover:bg-red-500/10 transition-colors cursor-pointer"
            >
              Reset All Data to Defaults
            </button>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="glass-card rounded-xl p-6"
        >
          <h2 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">About</h2>
          <p className="text-sm text-gray-500 dark:text-gray-500">
            Youssef Dev Portfolio v1.0. Built with React, TypeScript, Tailwind CSS, and Framer Motion. All data is stored locally in your browser.
          </p>
        </motion.div>
      </div>
    </div>
  );
}
