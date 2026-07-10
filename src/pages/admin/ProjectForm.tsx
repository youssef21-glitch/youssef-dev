import { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FiSave, FiArrowLeft } from 'react-icons/fi';
import { useData } from '../../context/DataContext';
import { useToast } from '../../context/ToastContext';
import { storage } from '../../storage/localStorage';
import { ImageUpload, MultiImageUpload } from '../../components/ui/ImageUpload';
import { Link } from 'react-router-dom';
import type { Project } from '../../types';

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0 },
};

const defaultProject = {
  title: '',
  description: '',
  technologies: [] as string[],
  liveUrl: '',
  githubUrl: '',
  thumbnailId: '',
  galleryIds: [] as string[],
  featured: false,
  category: '',
};

export function ProjectForm() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { projects, refreshProjects } = useData();
  const { addToast } = useToast();
  const isEdit = !!id;
  const [form, setForm] = useState(defaultProject);
  const [techInput, setTechInput] = useState('');
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (isEdit) {
      const project = projects.find((p) => p.id === id);
      if (project) {
        setForm({
          title: project.title,
          description: project.description,
          technologies: project.technologies,
          liveUrl: project.liveUrl,
          githubUrl: project.githubUrl,
          thumbnailId: project.thumbnailId,
          galleryIds: project.galleryIds,
          featured: project.featured,
          category: project.category,
        });
      }
    }
  }, [id, isEdit, projects]);

  const handleSave = () => {
    if (!form.title || !form.description) {
      addToast('error', 'Title and description are required');
      return;
    }
    setSaving(true);
    setTimeout(() => {
      if (isEdit && id) {
        storage.updateProject(id, form);
        addToast('success', 'Project updated');
      } else {
        storage.addProject(form);
        addToast('success', 'Project created');
      }
      refreshProjects();
      navigate('/admin/projects');
      setSaving(false);
    }, 300);
  };

  const addTech = () => {
    if (techInput.trim() && !form.technologies.includes(techInput.trim())) {
      setForm({ ...form, technologies: [...form.technologies, techInput.trim()] });
      setTechInput('');
    }
  };

  const removeTech = (t: string) => {
    setForm({ ...form, technologies: form.technologies.filter((tech) => tech !== t) });
  };

  return (
    <div className="max-w-4xl space-y-6">
      <div className="flex items-center gap-4">
        <Link to="/admin/projects" className="p-2 text-gray-400 hover:text-white rounded-lg hover:bg-white/5 transition-all">
          <FiArrowLeft size={20} />
        </Link>
        <h2 className="text-xl font-semibold text-white">{isEdit ? 'Edit Project' : 'New Project'}</h2>
      </div>

      <motion.div initial="hidden" animate="visible" variants={fadeUp} className="bg-gray-800/50 border border-white/5 rounded-2xl p-6 space-y-5">
        <div className="grid sm:grid-cols-2 gap-5">
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2">Title *</label>
            <input
              type="text"
              value={form.title}
              onChange={(e) => setForm({ ...form, title: e.target.value })}
              className="w-full px-4 py-3 bg-gray-900/50 border border-white/10 rounded-xl text-white focus:outline-none focus:border-primary-500 transition-colors"
              placeholder="Project name"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2">Category</label>
            <input
              type="text"
              value={form.category}
              onChange={(e) => setForm({ ...form, category: e.target.value })}
              className="w-full px-4 py-3 bg-gray-900/50 border border-white/10 rounded-xl text-white focus:outline-none focus:border-primary-500 transition-colors"
              placeholder="e.g. Web App, Mobile, Design"
            />
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-300 mb-2">Description *</label>
          <textarea
            value={form.description}
            onChange={(e) => setForm({ ...form, description: e.target.value })}
            rows={4}
            className="w-full px-4 py-3 bg-gray-900/50 border border-white/10 rounded-xl text-white focus:outline-none focus:border-primary-500 transition-colors resize-none"
            placeholder="Describe the project..."
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-300 mb-2">Technologies</label>
          <div className="flex gap-2 mb-2">
            <input
              type="text"
              value={techInput}
              onChange={(e) => setTechInput(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && (e.preventDefault(), addTech())}
              className="flex-1 px-4 py-2.5 bg-gray-900/50 border border-white/10 rounded-xl text-white focus:outline-none focus:border-primary-500 transition-colors text-sm"
              placeholder="Add technology"
            />
            <button onClick={addTech} className="px-4 py-2.5 bg-white/5 hover:bg-white/10 text-white rounded-xl text-sm transition-colors">
              Add
            </button>
          </div>
          <div className="flex flex-wrap gap-2">
            {form.technologies.map((t) => (
              <span key={t} className="px-3 py-1 bg-primary-500/10 text-primary-400 text-sm rounded-lg flex items-center gap-1">
                {t}
                <button onClick={() => removeTech(t)} className="text-primary-400/60 hover:text-primary-400">×</button>
              </span>
            ))}
          </div>
        </div>

        <div className="grid sm:grid-cols-2 gap-5">
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2">Live URL</label>
            <input
              type="url"
              value={form.liveUrl}
              onChange={(e) => setForm({ ...form, liveUrl: e.target.value })}
              className="w-full px-4 py-3 bg-gray-900/50 border border-white/10 rounded-xl text-white focus:outline-none focus:border-primary-500 transition-colors"
              placeholder="https://..."
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2">GitHub URL</label>
            <input
              type="url"
              value={form.githubUrl}
              onChange={(e) => setForm({ ...form, githubUrl: e.target.value })}
              className="w-full px-4 py-3 bg-gray-900/50 border border-white/10 rounded-xl text-white focus:outline-none focus:border-primary-500 transition-colors"
              placeholder="https://github.com/..."
            />
          </div>
        </div>

        <div className="flex items-center gap-3">
          <label className="relative inline-flex items-center cursor-pointer">
            <input
              type="checkbox"
              checked={form.featured}
              onChange={(e) => setForm({ ...form, featured: e.target.checked })}
              className="sr-only peer"
            />
            <div className="w-11 h-6 bg-gray-700 peer-focus:ring-2 peer-focus:ring-primary-500/20 rounded-full peer peer-checked:after:translate-x-full after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary-600"></div>
          </label>
          <span className="text-sm text-gray-300">Featured Project</span>
        </div>

        <ImageUpload
          currentId={form.thumbnailId}
          onUpload={(id) => setForm({ ...form, thumbnailId: id })}
          onRemove={() => setForm({ ...form, thumbnailId: '' })}
          label="Thumbnail Image"
        />

        <MultiImageUpload
          ids={form.galleryIds}
          onUpload={(id) => setForm({ ...form, galleryIds: [...form.galleryIds, id] })}
          onRemove={(id) => setForm({ ...form, galleryIds: form.galleryIds.filter((g) => g !== id) })}
        />

        <div className="flex justify-end pt-4">
          <button
            onClick={handleSave}
            disabled={saving}
            className="px-8 py-3 bg-primary-600 hover:bg-primary-500 disabled:opacity-50 text-white rounded-xl font-medium transition-all flex items-center gap-2 shadow-lg shadow-primary-600/25"
          >
            <FiSave size={18} />
            {saving ? 'Saving...' : isEdit ? 'Update Project' : 'Create Project'}
          </button>
        </div>
      </motion.div>
    </div>
  );
}
