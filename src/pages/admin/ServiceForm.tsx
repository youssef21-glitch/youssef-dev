import { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FiSave, FiArrowLeft } from 'react-icons/fi';
import { Link } from 'react-router-dom';
import { useData } from '../../context/DataContext';
import { useToast } from '../../context/ToastContext';
import { storage } from '../../storage/localStorage';
import { ImageUpload } from '../../components/ui/ImageUpload';

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0 },
};

export function ServiceForm() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { services, refreshServices } = useData();
  const { addToast } = useToast();
  const isEdit = !!id;
  const [form, setForm] = useState({ title: '', description: '', iconId: '' });
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (isEdit) {
      const service = services.find((s) => s.id === id);
      if (service) setForm({ title: service.title, description: service.description, iconId: service.iconId });
    }
  }, [id, isEdit, services]);

  const handleSave = () => {
    if (!form.title || !form.description) {
      addToast('error', 'Title and description are required');
      return;
    }
    setSaving(true);
    setTimeout(() => {
      if (isEdit && id) {
        storage.updateService(id, form);
        addToast('success', 'Service updated');
      } else {
        storage.addService(form);
        addToast('success', 'Service created');
      }
      refreshServices();
      navigate('/admin/services');
      setSaving(false);
    }, 300);
  };

  return (
    <div className="max-w-4xl space-y-6">
      <div className="flex items-center gap-4">
        <Link to="/admin/services" className="p-2 text-gray-400 hover:text-white rounded-lg hover:bg-white/5 transition-all">
          <FiArrowLeft size={20} />
        </Link>
        <h2 className="text-xl font-semibold text-white">{isEdit ? 'Edit Service' : 'New Service'}</h2>
      </div>

      <motion.div initial="hidden" animate="visible" variants={fadeUp} className="bg-gray-800/50 border border-white/5 rounded-2xl p-6 space-y-5">
        <div>
          <label className="block text-sm font-medium text-gray-300 mb-2">Title *</label>
          <input
            type="text"
            value={form.title}
            onChange={(e) => setForm({ ...form, title: e.target.value })}
            className="w-full px-4 py-3 bg-gray-900/50 border border-white/10 rounded-xl text-white focus:outline-none focus:border-primary-500 transition-colors"
            placeholder="Service name"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-300 mb-2">Description *</label>
          <textarea
            value={form.description}
            onChange={(e) => setForm({ ...form, description: e.target.value })}
            rows={4}
            className="w-full px-4 py-3 bg-gray-900/50 border border-white/10 rounded-xl text-white focus:outline-none focus:border-primary-500 transition-colors resize-none"
            placeholder="Describe the service..."
          />
        </div>
        <ImageUpload
          currentId={form.iconId}
          onUpload={(id) => setForm({ ...form, iconId: id })}
          onRemove={() => setForm({ ...form, iconId: '' })}
          label="Service Icon"
        />
        <div className="flex justify-end pt-4">
          <button
            onClick={handleSave}
            disabled={saving}
            className="px-8 py-3 bg-primary-600 hover:bg-primary-500 disabled:opacity-50 text-white rounded-xl font-medium transition-all flex items-center gap-2 shadow-lg shadow-primary-600/25"
          >
            <FiSave size={18} />
            {saving ? 'Saving...' : isEdit ? 'Update Service' : 'Create Service'}
          </button>
        </div>
      </motion.div>
    </div>
  );
}
