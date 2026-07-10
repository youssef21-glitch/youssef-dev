import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { FiSave, FiRefreshCw } from 'react-icons/fi';
import { useData } from '../../context/DataContext';
import { useTheme } from '../../context/ThemeContext';
import { useToast } from '../../context/ToastContext';
import { useAuth } from '../../context/AuthContext';
import { storage } from '../../storage/localStorage';
import { ImageUpload } from '../../components/ui/ImageUpload';
import type { SiteSettings } from '../../types';

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0 },
};

export function Settings() {
  const { settings, refreshSettings } = useData();
  const { setTheme, setColors } = useTheme();
  const { addToast } = useToast();
  const [form, setForm] = useState<SiteSettings>(settings);
  const [saving, setSaving] = useState(false);

  useEffect(() => { setForm(settings); }, [settings]);

  const handleSave = () => {
    setSaving(true);
    setTimeout(() => {
      storage.setSettings(form);
      setTheme(form.theme);
      setColors(form.primaryColor, form.secondaryColor);
      refreshSettings();
      addToast('success', 'Settings saved successfully');
      setSaving(false);
    }, 500);
  };

  const update = (key: keyof SiteSettings, value: any) => {
    setForm((prev) => ({ ...prev, [key]: value }));
  };

  const updateSocial = (key: string, value: string) => {
    setForm((prev) => ({
      ...prev,
      socialLinks: { ...prev.socialLinks, [key]: value },
    }));
  };

  return (
    <div className="space-y-6 max-w-4xl">
      {/* General */}
      <motion.div initial="hidden" animate="visible" variants={fadeUp} className="bg-gray-800/50 border border-white/5 rounded-2xl p-6">
        <h2 className="text-lg font-semibold text-white mb-4">General Settings</h2>
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2">Website Name</label>
            <input
              type="text"
              value={form.siteName}
              onChange={(e) => update('siteName', e.target.value)}
              className="w-full px-4 py-3 bg-gray-900/50 border border-white/10 rounded-xl text-white focus:outline-none focus:border-primary-500 transition-colors"
            />
          </div>

          <div className="grid sm:grid-cols-2 gap-4">
            <ImageUpload
              currentId={form.logoId}
              onUpload={(id) => update('logoId', id)}
              onRemove={() => update('logoId', '')}
              label="Logo"
            />
            <ImageUpload
              currentId={form.faviconId}
              onUpload={(id) => update('faviconId', id)}
              onRemove={() => update('faviconId', '')}
              label="Favicon"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2">Footer Text</label>
            <input
              type="text"
              value={form.footerText}
              onChange={(e) => update('footerText', e.target.value)}
              className="w-full px-4 py-3 bg-gray-900/50 border border-white/10 rounded-xl text-white focus:outline-none focus:border-primary-500 transition-colors"
            />
          </div>
        </div>
      </motion.div>

      {/* Hero */}
      <motion.div initial="hidden" animate="visible" variants={fadeUp} className="bg-gray-800/50 border border-white/5 rounded-2xl p-6">
        <h2 className="text-lg font-semibold text-white mb-4">Hero Section</h2>
        <div className="space-y-4">
          <div className="grid sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">Hero Title</label>
              <input
                type="text"
                value={form.heroTitle}
                onChange={(e) => update('heroTitle', e.target.value)}
                className="w-full px-4 py-3 bg-gray-900/50 border border-white/10 rounded-xl text-white focus:outline-none focus:border-primary-500 transition-colors"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">Hero Subtitle</label>
              <input
                type="text"
                value={form.heroSubtitle}
                onChange={(e) => update('heroSubtitle', e.target.value)}
                className="w-full px-4 py-3 bg-gray-900/50 border border-white/10 rounded-xl text-white focus:outline-none focus:border-primary-500 transition-colors"
              />
            </div>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2">Hero Description</label>
            <textarea
              value={form.heroDescription}
              onChange={(e) => update('heroDescription', e.target.value)}
              rows={3}
              className="w-full px-4 py-3 bg-gray-900/50 border border-white/10 rounded-xl text-white focus:outline-none focus:border-primary-500 transition-colors resize-none"
            />
          </div>
        </div>
      </motion.div>

      {/* About */}
      <motion.div initial="hidden" animate="visible" variants={fadeUp} className="bg-gray-800/50 border border-white/5 rounded-2xl p-6">
        <h2 className="text-lg font-semibold text-white mb-4">About Section</h2>
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2">About Title</label>
            <input
              type="text"
              value={form.aboutTitle}
              onChange={(e) => update('aboutTitle', e.target.value)}
              className="w-full px-4 py-3 bg-gray-900/50 border border-white/10 rounded-xl text-white focus:outline-none focus:border-primary-500 transition-colors"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2">About Text</label>
            <textarea
              value={form.aboutText}
              onChange={(e) => update('aboutText', e.target.value)}
              rows={4}
              className="w-full px-4 py-3 bg-gray-900/50 border border-white/10 rounded-xl text-white focus:outline-none focus:border-primary-500 transition-colors resize-none"
            />
          </div>
          <ImageUpload
            currentId={form.aboutImageId}
            onUpload={(id) => update('aboutImageId', id)}
            onRemove={() => update('aboutImageId', '')}
            label="About Image"
          />
        </div>
      </motion.div>

      {/* Theme & Colors */}
      <motion.div initial="hidden" animate="visible" variants={fadeUp} className="bg-gray-800/50 border border-white/5 rounded-2xl p-6">
        <h2 className="text-lg font-semibold text-white mb-4">Theme & Colors</h2>
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2">Theme</label>
            <div className="flex gap-2">
              {(['dark', 'light', 'auto'] as const).map((t) => (
                <button
                  key={t}
                  onClick={() => update('theme', t)}
                  className={`px-4 py-2 rounded-xl text-sm font-medium transition-all capitalize ${
                    form.theme === t ? 'bg-primary-600 text-white' : 'bg-white/5 text-gray-400 hover:bg-white/10'
                  }`}
                >
                  {t}
                </button>
              ))}
            </div>
          </div>
          <div className="grid sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">Primary Color</label>
              <div className="flex gap-3 items-center">
                <input
                  type="color"
                  value={form.primaryColor}
                  onChange={(e) => update('primaryColor', e.target.value)}
                  className="w-12 h-12 rounded-xl border border-white/10 cursor-pointer"
                />
                <input
                  type="text"
                  value={form.primaryColor}
                  onChange={(e) => update('primaryColor', e.target.value)}
                  className="flex-1 px-4 py-3 bg-gray-900/50 border border-white/10 rounded-xl text-white focus:outline-none focus:border-primary-500 transition-colors font-mono"
                />
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">Secondary Color</label>
              <div className="flex gap-3 items-center">
                <input
                  type="color"
                  value={form.secondaryColor}
                  onChange={(e) => update('secondaryColor', e.target.value)}
                  className="w-12 h-12 rounded-xl border border-white/10 cursor-pointer"
                />
                <input
                  type="text"
                  value={form.secondaryColor}
                  onChange={(e) => update('secondaryColor', e.target.value)}
                  className="flex-1 px-4 py-3 bg-gray-900/50 border border-white/10 rounded-xl text-white focus:outline-none focus:border-primary-500 transition-colors font-mono"
                />
              </div>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Social Links */}
      <motion.div initial="hidden" animate="visible" variants={fadeUp} className="bg-gray-800/50 border border-white/5 rounded-2xl p-6">
        <h2 className="text-lg font-semibold text-white mb-4">Social Media Links</h2>
        <div className="space-y-3">
          {(['github', 'linkedin', 'twitter', 'instagram', 'email'] as const).map((s) => (
            <div key={s}>
              <label className="block text-sm font-medium text-gray-300 mb-1 capitalize">{s}</label>
              <input
                type="text"
                value={(form.socialLinks as any)[s]}
                onChange={(e) => updateSocial(s, e.target.value)}
                className="w-full px-4 py-3 bg-gray-900/50 border border-white/10 rounded-xl text-white focus:outline-none focus:border-primary-500 transition-colors"
                placeholder={`Your ${s} URL`}
              />
            </div>
          ))}
        </div>
      </motion.div>

      {/* Credentials */}
      <CredentialsSection />

      {/* Save */}
      <motion.div initial="hidden" animate="visible" variants={fadeUp} className="flex justify-end">
        <button
          onClick={handleSave}
          disabled={saving}
          className="px-8 py-3 bg-primary-600 hover:bg-primary-500 disabled:opacity-50 text-white rounded-xl font-medium transition-all flex items-center gap-2 shadow-lg shadow-primary-600/25"
        >
          {saving ? <FiRefreshCw size={18} className="animate-spin" /> : <FiSave size={18} />}
          {saving ? 'Saving...' : 'Save All Settings'}
        </button>
      </motion.div>
    </div>
  );
}

function CredentialsSection() {
  const { changeCredentials } = useAuth();
  const { addToast } = useToast();
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPass, setConfirmPass] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (password !== confirmPass) {
      addToast('error', 'Passwords do not match');
      return;
    }
    if (!username || !password) {
      addToast('error', 'Fill in all fields');
      return;
    }
    changeCredentials(username, password);
    addToast('success', 'Credentials updated');
    setUsername('');
    setPassword('');
    setConfirmPass('');
  };

  return (
    <motion.div initial="hidden" animate="visible" variants={fadeUp} className="bg-gray-800/50 border border-white/5 rounded-2xl p-6">
      <h2 className="text-lg font-semibold text-white mb-4">Change Credentials</h2>
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-gray-300 mb-2">New Username</label>
          <input
            type="text"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            className="w-full px-4 py-3 bg-gray-900/50 border border-white/10 rounded-xl text-white focus:outline-none focus:border-primary-500 transition-colors"
          />
        </div>
        <div className="grid sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2">New Password</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full px-4 py-3 bg-gray-900/50 border border-white/10 rounded-xl text-white focus:outline-none focus:border-primary-500 transition-colors"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2">Confirm Password</label>
            <input
              type="password"
              value={confirmPass}
              onChange={(e) => setConfirmPass(e.target.value)}
              className="w-full px-4 py-3 bg-gray-900/50 border border-white/10 rounded-xl text-white focus:outline-none focus:border-primary-500 transition-colors"
            />
          </div>
        </div>
        <button type="submit" className="px-6 py-2 bg-white/5 hover:bg-white/10 text-white rounded-xl text-sm font-medium transition-all border border-white/10">
          Update Credentials
        </button>
      </form>
    </motion.div>
  );
}
