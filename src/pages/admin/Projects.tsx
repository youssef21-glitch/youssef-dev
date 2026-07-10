import { useState } from 'react';
import { motion } from 'framer-motion';
import { FiPlus, FiEdit2, FiTrash2, FiExternalLink, FiGithub } from 'react-icons/fi';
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

function ProjectRow({ project, onDelete }: { project: any; onDelete: (id: string) => void }) {
  const thumbUrl = useImageUrl(project.thumbnailId);
  return (
    <motion.tr initial="hidden" animate="visible" variants={fadeUp} className="border-b border-white/5 hover:bg-white/5">
      <td className="p-4">
        <div className="flex items-center gap-3">
          {thumbUrl ? (
            <img src={thumbUrl} alt="" className="w-12 h-12 rounded-lg object-cover" />
          ) : (
            <div className="w-12 h-12 rounded-lg bg-gray-800 flex items-center justify-center text-gray-600">N/A</div>
          )}
          <div>
            <p className="text-sm font-medium text-white">{project.title}</p>
            <p className="text-xs text-gray-400">{project.category}</p>
          </div>
        </div>
      </td>
      <td className="p-4 hidden md:table-cell">
        <div className="flex flex-wrap gap-1">
          {project.technologies.slice(0, 3).map((t: string) => (
            <span key={t} className="px-2 py-0.5 bg-white/5 text-gray-300 text-xs rounded">{t}</span>
          ))}
          {project.technologies.length > 3 && (
            <span className="text-xs text-gray-500">+{project.technologies.length - 3}</span>
          )}
        </div>
      </td>
      <td className="p-4 hidden lg:table-cell">
        {project.featured ? (
          <span className="px-2 py-1 bg-primary-500/10 text-primary-400 text-xs rounded-full">Featured</span>
        ) : (
          <span className="text-gray-500 text-xs">—</span>
        )}
      </td>
      <td className="p-4">
        <div className="flex items-center gap-2">
          <Link to={`/admin/projects/edit/${project.id}`} className="p-2 text-gray-400 hover:text-blue-400 rounded-lg hover:bg-blue-500/10 transition-all">
            <FiEdit2 size={16} />
          </Link>
          <button onClick={() => onDelete(project.id)} className="p-2 text-gray-400 hover:text-red-400 rounded-lg hover:bg-red-500/10 transition-all">
            <FiTrash2 size={16} />
          </button>
        </div>
      </td>
    </motion.tr>
  );
}

export function Projects() {
  const { projects, refreshProjects } = useData();
  const { addToast } = useToast();
  const [deleteId, setDeleteId] = useState<string | null>(null);

  const handleDelete = () => {
    if (!deleteId) return;
    const project = projects.find((p) => p.id === deleteId);
    storage.deleteProject(deleteId);
    refreshProjects();
    addToast('success', 'Project deleted');
    setDeleteId(null);
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-semibold text-white">Projects</h2>
        <Link
          to="/admin/projects/new"
          className="px-4 py-2 bg-primary-600 hover:bg-primary-500 text-white rounded-xl text-sm font-medium transition-all flex items-center gap-2"
        >
          <FiPlus size={16} /> Add Project
        </Link>
      </div>

      {projects.length === 0 ? (
        <div className="bg-gray-800/50 border border-white/5 rounded-2xl p-12 text-center">
          <p className="text-gray-500 mb-4">No projects yet</p>
          <Link to="/admin/projects/new" className="px-6 py-2 bg-primary-600 hover:bg-primary-500 text-white rounded-xl text-sm font-medium transition-all inline-flex items-center gap-2">
            <FiPlus size={16} /> Add Your First Project
          </Link>
        </div>
      ) : (
        <div className="bg-gray-800/50 border border-white/5 rounded-2xl overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-white/5">
                  <th className="text-left p-4 text-sm font-medium text-gray-400">Project</th>
                  <th className="text-left p-4 text-sm font-medium text-gray-400 hidden md:table-cell">Technologies</th>
                  <th className="text-left p-4 text-sm font-medium text-gray-400 hidden lg:table-cell">Status</th>
                  <th className="text-left p-4 text-sm font-medium text-gray-400">Actions</th>
                </tr>
              </thead>
              <tbody>
                {projects.map((p) => (
                  <ProjectRow key={p.id} project={p} onDelete={setDeleteId} />
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      <ConfirmDialog
        open={!!deleteId}
        title="Delete Project"
        message="Are you sure you want to delete this project? This action cannot be undone."
        onConfirm={handleDelete}
        onCancel={() => setDeleteId(null)}
      />
    </div>
  );
}
