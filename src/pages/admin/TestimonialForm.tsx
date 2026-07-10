import { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FiSave, FiArrowLeft, FiStar } from 'react-icons/fi';
import { Link } from 'react-router-dom';
import { useData } from '../../context/DataContext';
import { useToast } from '../../context/ToastContext';
import { storage } from '../../storage/localStorage';
import { ImageUpload } from '../../components/ui/ImageUpload';

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0 },
};

export function TestimonialForm() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { testimonials, refreshTestimonials } = useData();
  const { addToast } = useToast();
  const isEdit = !!id;
  const [form, setForm] = useState({ clientName: '', clientTitle: '', content: '', rating: 5, photoId: '' });
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (isEdit) {
      const t = testimonials.find((t) => t.id === id);
      if (t) setForm({ clientName: t.clientName, clientTitle: t.clientTitle, content: t.content, rating: t.rating, photoId: t.photoId });
    }
  }, [id, isEdit, testimonials]);

  const handleSave = () => {
    if (!form.clientName || !form.content) {
      addToast('error', 'Client name and content are required');
      return;
    }
    setSaving(true);
    setTimeout(() => {
      if (isEdit && id) {
        storage.updateTestimonial(id, form);
        addToast('success', 'Testimonial updated');
      } else {
        storage.addTestimonial(form);
        addToast('success', 'Testimonial created');
      }
      refreshTestimonials();
      navigate('/admin/testimonials');
      setSaving(false);
    }, 300);
  };

  return (
    <div className="max-w-4xl space-y-6">
      <div className="flex items-center gap-4">
        <Link to="/admin/testimonials" className="p-2 text-gray-400 hover:text-white rounded-lg hover:bg-white/5 transition-all">
          <FiArrowLeft size={20} />
        </Link>
        <h2 className="text-xl font-semibold text-white">{isEdit ? 'Edit Testimonial' : 'New Testimonial'}</h2>
      </div>

      <motion.div initial="hidden" animate="visible" variants={fadeUp} className="bg-gray-800/50 border border-white/5 rounded-2xl p-6 space-y-5">
        <div className="grid sm:grid-cols-2 gap-5">
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2">Client Name *</label>
            <input
              type="text"
              value={form.clientName}
              onChange={(e) => setForm({ ...form, clientName: e.target.value })}
              className="w-full px-4 py-3 bg-gray-900/50 border border-white/10 rounded-xl text-white focus:outline-none focus:border-primary-500 transition-colors"
              placeholder="Client name"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2">Client Title</label>
            <input
              type="text"
              value={form.clientTitle}
              onChange={(e) => setForm({ ...form, clientTitle: e.target.value })}
              className="w-full px-4 py-3 bg-gray-900/50 border border-white/10 rounded-xl text-white focus:outline-none focus:border-primary-500 transition-colors"
              placeholder="e.g. CEO, Developer"
            />
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-300 mb-2">Content *</label>
          <textarea
            value={form.content}
            onChange={(e) => setForm({ ...form, content: e.target.value })}
            rows={4}
            className="w-full px-4 py-3 bg-gray-900/50 border border-white/10 rounded-xl text-white focus:outline-none focus:border-primary-500 transition-colors resize-none"
            placeholder="What the client said..."
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-300 mb-2">Rating</label>
          <div className="flex gap-1">
            {[1, 2, 3, 4, 5].map((r) => (
              <button
                key={r}
                onClick={() => setForm({ ...form, rating: r })}
                className="p-1"
              >
                <FiStar
                  size={24}
                  className={`transition-colors ${r <= form.rating ? 'text-yellow-400 fill-yellow-400' : 'text-gray-600 hover:text-gray-500'}`}
                />
              </button>
            ))}
          </div>
        </div>

        <ImageUpload
          currentId={form.photoId}
          onUpload={(id) => setForm({ ...form, photoId: id })}
          onRemove={() => setForm({ ...form, photoId: '' })}
          label="Client Photo"
        />

        <div className="flex justify-end pt-4">
          <button
            onClick={handleSave}
            disabled={saving}
            className="px-8 py-3 bg-primary-600 hover:bg-primary-500 disabled:opacity-50 text-white rounded-xl font-medium transition-all flex items-center gap-2 shadow-lg shadow-primary-600/25"
          >
            <FiSave size={18} />
            {saving ? 'Saving...' : isEdit ? 'Update Testimonial' : 'Create Testimonial'}
          </button>
        </div>
      </motion.div>
    </div>
  );
}
