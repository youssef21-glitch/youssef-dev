import { useState } from 'react';
import { motion } from 'framer-motion';
import { FiPlus, FiEdit2, FiTrash2 } from 'react-icons/fi';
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

function ServiceCard({ service, onDelete }: { service: any; onDelete: (id: string) => void }) {
  const iconUrl = useImageUrl(service.iconId);
  return (
    <motion.div initial="hidden" animate="visible" variants={fadeUp} className="bg-gray-800/50 border border-white/5 rounded-2xl p-6 hover:border-primary-500/20 transition-all">
      <div className="flex items-start justify-between mb-4">
        <div className="w-12 h-12 rounded-xl bg-primary-500/10 flex items-center justify-center text-primary-400">
          {iconUrl ? <img src={iconUrl} alt="" className="w-6 h-6 object-contain" /> : <FiEdit2 size={20} />}
        </div>
        <div className="flex gap-1">
          <Link to={`/admin/services/edit/${service.id}`} className="p-2 text-gray-400 hover:text-blue-400 rounded-lg hover:bg-blue-500/10 transition-all">
            <FiEdit2 size={14} />
          </Link>
          <button onClick={() => onDelete(service.id)} className="p-2 text-gray-400 hover:text-red-400 rounded-lg hover:bg-red-500/10 transition-all">
            <FiTrash2 size={14} />
          </button>
        </div>
      </div>
      <h3 className="text-white font-semibold mb-1">{service.title}</h3>
      <p className="text-sm text-gray-400 line-clamp-2">{service.description}</p>
    </motion.div>
  );
}

export function ServicesAdmin() {
  const { services, refreshServices } = useData();
  const { addToast } = useToast();
  const [deleteId, setDeleteId] = useState<string | null>(null);

  const handleDelete = () => {
    if (!deleteId) return;
    storage.deleteService(deleteId);
    refreshServices();
    addToast('success', 'Service deleted');
    setDeleteId(null);
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-semibold text-white">Services</h2>
        <Link to="/admin/services/new" className="px-4 py-2 bg-primary-600 hover:bg-primary-500 text-white rounded-xl text-sm font-medium transition-all flex items-center gap-2">
          <FiPlus size={16} /> Add Service
        </Link>
      </div>

      {services.length === 0 ? (
        <div className="bg-gray-800/50 border border-white/5 rounded-2xl p-12 text-center">
          <p className="text-gray-500 mb-4">No services yet</p>
          <Link to="/admin/services/new" className="px-6 py-2 bg-primary-600 hover:bg-primary-500 text-white rounded-xl text-sm font-medium transition-all inline-flex items-center gap-2">
            <FiPlus size={16} /> Add Your First Service
          </Link>
        </div>
      ) : (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {services.map((s) => (
            <ServiceCard key={s.id} service={s} onDelete={setDeleteId} />
          ))}
        </div>
      )}

      <ConfirmDialog open={!!deleteId} title="Delete Service" message="Are you sure you want to delete this service?" onConfirm={handleDelete} onCancel={() => setDeleteId(null)} />
    </div>
  );
}
