import { useState } from 'react';
import { motion } from 'framer-motion';
import { FiPlus, FiEdit2, FiTrash2, FiStar } from 'react-icons/fi';
import { Link } from 'react-router-dom';
import { useData } from '../../context/DataContext';
import { useToast } from '../../context/ToastContext';
import { ConfirmDialog } from '../../components/ui/ConfirmDialog';
import { storage } from '../../storage/localStorage';
import { useImageUrl } from '../../hooks/useImageUrl';

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0 },
};

function TestimonialRow({ testimonial, onDelete }: { testimonial: any; onDelete: (id: string) => void }) {
  const photoUrl = useImageUrl(testimonial.photoId);
  return (
    <motion.div initial="hidden" animate="visible" variants={fadeUp} className="bg-gray-800/50 border border-white/5 rounded-2xl p-6 hover:border-primary-500/20 transition-all">
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center gap-3">
          {photoUrl ? (
            <img src={photoUrl} alt="" className="w-12 h-12 rounded-full object-cover border-2 border-white/10" />
          ) : (
            <div className="w-12 h-12 rounded-full bg-gradient-to-br from-primary-500/30 to-secondary-500/30 flex items-center justify-center text-white font-semibold">
              {testimonial.clientName.charAt(0)}
            </div>
          )}
          <div>
            <h3 className="text-white font-semibold">{testimonial.clientName}</h3>
            <p className="text-xs text-gray-400">{testimonial.clientTitle}</p>
          </div>
        </div>
        <div className="flex gap-1">
          <Link to={`/admin/testimonials/edit/${testimonial.id}`} className="p-2 text-gray-400 hover:text-blue-400 rounded-lg hover:bg-blue-500/10 transition-all">
            <FiEdit2 size={14} />
          </Link>
          <button onClick={() => onDelete(testimonial.id)} className="p-2 text-gray-400 hover:text-red-400 rounded-lg hover:bg-red-500/10 transition-all">
            <FiTrash2 size={14} />
          </button>
        </div>
      </div>
      <div className="flex gap-0.5 mb-2">
        {Array.from({ length: 5 }).map((_, i) => (
          <FiStar key={i} size={12} className={i < testimonial.rating ? 'text-yellow-400 fill-yellow-400' : 'text-gray-600'} />
        ))}
      </div>
      <p className="text-sm text-gray-300 italic line-clamp-3">"{testimonial.content}"</p>
    </motion.div>
  );
}

export function TestimonialsAdmin() {
  const { testimonials, refreshTestimonials } = useData();
  const { addToast } = useToast();
  const [deleteId, setDeleteId] = useState<string | null>(null);

  const handleDelete = () => {
    if (!deleteId) return;
    storage.deleteTestimonial(deleteId);
    refreshTestimonials();
    addToast('success', 'Testimonial deleted');
    setDeleteId(null);
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-semibold text-white">Testimonials</h2>
        <Link to="/admin/testimonials/new" className="px-4 py-2 bg-primary-600 hover:bg-primary-500 text-white rounded-xl text-sm font-medium transition-all flex items-center gap-2">
          <FiPlus size={16} /> Add Testimonial
        </Link>
      </div>

      {testimonials.length === 0 ? (
        <div className="bg-gray-800/50 border border-white/5 rounded-2xl p-12 text-center">
          <p className="text-gray-500 mb-4">No testimonials yet</p>
          <Link to="/admin/testimonials/new" className="px-6 py-2 bg-primary-600 hover:bg-primary-500 text-white rounded-xl text-sm font-medium transition-all inline-flex items-center gap-2">
            <FiPlus size={16} /> Add Your First Testimonial
          </Link>
        </div>
      ) : (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {testimonials.map((t) => (
            <TestimonialRow key={t.id} testimonial={t} onDelete={setDeleteId} />
          ))}
        </div>
      )}

      <ConfirmDialog open={!!deleteId} title="Delete Testimonial" message="Are you sure you want to delete this testimonial?" onConfirm={handleDelete} onCancel={() => setDeleteId(null)} />
    </div>
  );
}
