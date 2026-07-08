import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, Edit3, Trash2, X, ExternalLink, Code2 } from 'lucide-react';
import { useData } from '../../contexts/DataContext';
import type { Project } from '../../types';

const defaultProject: Omit<Project, 'id'> = {
  name: '',
  category: '',
  description: '',
  technologies: [],
  liveUrl: '',
  githubUrl: '',
  coverImage: '',
  galleryImages: [],
  featured: false,
};

export default function AdminProjects() {
  const { projects, addProject, deleteProject, updateProjects } = useData();
  const [showModal, setShowModal] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [form, setForm] = useState<Omit<Project, 'id'>>(defaultProject);
  const [techInput, setTechInput] = useState('');

  const openAdd = () => {
    setForm(defaultProject);
    setEditingId(null);
    setShowModal(true);
  };

  const openEdit = (project: Project) => {
    setForm({
      name: project.name,
      category: project.category,
      description: project.description,
      technologies: [...project.technologies],
      liveUrl: project.liveUrl,
      githubUrl: project.githubUrl,
      coverImage: project.coverImage,
      galleryImages: [...project.galleryImages],
      featured: project.featured,
    });
    setEditingId(project.id);
    setShowModal(true);
  };

  const handleSave = () => {
    if (!form.name) return;

    if (editingId) {
      updateProjects(projects.map(p => p.id === editingId ? { ...form, id: editingId } : p));
    } else {
      addProject({ ...form, id: crypto.randomUUID() });
    }
    setShowModal(false);
  };

  const handleDelete = (id: string) => {
    if (window.confirm('Are you sure you want to delete this project?')) {
      deleteProject(id);
    }
  };

  const addTechnology = () => {
    if (techInput && !form.technologies.includes(techInput)) {
      setForm(prev => ({ ...prev, technologies: [...prev.technologies, techInput] }));
      setTechInput('');
    }
  };

  const removeTechnology = (tech: string) => {
    setForm(prev => ({ ...prev, technologies: prev.technologies.filter(t => t !== tech) }));
  };

  return (
    <div>
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Projects</h1>
          <p className="text-gray-500 dark:text-gray-500 mt-1">Manage your portfolio projects.</p>
        </div>
        <button
          onClick={openAdd}
          className="flex items-center gap-2 px-4 py-2 bg-primary text-white font-medium rounded-xl hover:bg-primary-dark transition-all cursor-pointer"
        >
          <Plus className="w-4 h-4" />
          Add Project
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {projects.map((project) => (
          <motion.div
            key={project.id}
            layout
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="glass-card rounded-xl overflow-hidden"
          >
            <div className="relative aspect-video">
              <img src={project.coverImage} alt={project.name} className="w-full h-full object-cover" />
              {project.featured && (
                <span className="absolute top-2 left-2 px-2 py-1 bg-primary text-white text-xs font-semibold rounded-lg">
                  Featured
                </span>
              )}
            </div>
            <div className="p-4">
              <div className="flex items-start justify-between">
                <div>
                  <h3 className="font-semibold text-gray-900 dark:text-white">{project.name}</h3>
                  <span className="text-xs text-primary">{project.category}</span>
                </div>
                <div className="flex gap-1">
                  {project.liveUrl && (
                    <a href={project.liveUrl} target="_blank" rel="noopener noreferrer" className="p-1.5 rounded-lg hover:bg-gray-100 dark:hover:bg-dark-card text-gray-500" aria-label="Live demo">
                      <ExternalLink className="w-4 h-4" />
                    </a>
                  )}
                  {project.githubUrl && (
                    <a href={project.githubUrl} target="_blank" rel="noopener noreferrer" className="p-1.5 rounded-lg hover:bg-gray-100 dark:hover:bg-dark-card text-gray-500" aria-label="GitHub">
                      <Code2 className="w-4 h-4" />
                    </a>
                  )}
                  <button onClick={() => openEdit(project)} className="p-1.5 rounded-lg hover:bg-gray-100 dark:hover:bg-dark-card text-gray-500 cursor-pointer" aria-label="Edit">
                    <Edit3 className="w-4 h-4" />
                  </button>
                  <button onClick={() => handleDelete(project.id)} className="p-1.5 rounded-lg hover:bg-red-50 dark:hover:bg-red-500/10 text-red-500 cursor-pointer" aria-label="Delete">
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          </motion.div>
        ))}
        {projects.length === 0 && (
          <div className="col-span-2 text-center py-20 text-gray-500 glass-card rounded-xl">
            No projects yet. Click "Add Project" to get started.
          </div>
        )}
      </div>

      <AnimatePresence>
        {showModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60"
            onClick={() => setShowModal(false)}
          >
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="w-full max-w-lg max-h-[80vh] overflow-y-auto glass-card rounded-2xl p-6"
              onClick={e => e.stopPropagation()}
            >
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-bold text-gray-900 dark:text-white">
                  {editingId ? 'Edit Project' : 'Add Project'}
                </h2>
                <button onClick={() => setShowModal(false)} className="p-1 rounded-lg text-gray-500 hover:bg-gray-100 dark:hover:bg-dark-card cursor-pointer">
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Name</label>
                  <input
                    type="text"
                    value={form.name}
                    onChange={e => setForm(prev => ({ ...prev, name: e.target.value }))}
                    className="w-full px-4 py-2 rounded-xl glass text-gray-900 dark:text-white focus:outline-none focus:border-primary/50"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Category</label>
                  <input
                    type="text"
                    value={form.category}
                    onChange={e => setForm(prev => ({ ...prev, category: e.target.value }))}
                    className="w-full px-4 py-2 rounded-xl glass text-gray-900 dark:text-white focus:outline-none focus:border-primary/50"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Description</label>
                  <textarea
                    value={form.description}
                    onChange={e => setForm(prev => ({ ...prev, description: e.target.value }))}
                    rows={3}
                    className="w-full px-4 py-2 rounded-xl glass text-gray-900 dark:text-white focus:outline-none focus:border-primary/50 resize-none"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                    Technologies <span className="text-xs text-gray-500">(press Enter to add)</span>
                  </label>
                  <div className="flex flex-wrap gap-1.5 mb-2">
                    {form.technologies.map(tech => (
                      <span key={tech} className="inline-flex items-center gap-1 px-2 py-1 text-xs rounded-full bg-primary/10 text-primary">
                        {tech}
                        <button onClick={() => removeTechnology(tech)} className="hover:text-red-500 cursor-pointer">&times;</button>
                      </span>
                    ))}
                  </div>
                  <input
                    type="text"
                    value={techInput}
                    onChange={e => setTechInput(e.target.value)}
                    onKeyDown={e => { if (e.key === 'Enter') { e.preventDefault(); addTechnology(); } }}
                    className="w-full px-4 py-2 rounded-xl glass text-gray-900 dark:text-white focus:outline-none focus:border-primary/50"
                    placeholder="e.g. React"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Cover Image URL</label>
                  <input
                    type="url"
                    value={form.coverImage}
                    onChange={e => setForm(prev => ({ ...prev, coverImage: e.target.value }))}
                    className="w-full px-4 py-2 rounded-xl glass text-gray-900 dark:text-white focus:outline-none focus:border-primary/50"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Live URL</label>
                  <input
                    type="url"
                    value={form.liveUrl}
                    onChange={e => setForm(prev => ({ ...prev, liveUrl: e.target.value }))}
                    className="w-full px-4 py-2 rounded-xl glass text-gray-900 dark:text-white focus:outline-none focus:border-primary/50"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">GitHub URL</label>
                  <input
                    type="url"
                    value={form.githubUrl}
                    onChange={e => setForm(prev => ({ ...prev, githubUrl: e.target.value }))}
                    className="w-full px-4 py-2 rounded-xl glass text-gray-900 dark:text-white focus:outline-none focus:border-primary/50"
                  />
                </div>
                <label className="flex items-center gap-3 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={form.featured}
                    onChange={e => setForm(prev => ({ ...prev, featured: e.target.checked }))}
                    className="w-4 h-4 rounded border-gray-300 text-primary focus:ring-primary"
                  />
                  <span className="text-sm font-medium text-gray-700 dark:text-gray-300">Featured Project</span>
                </label>
              </div>

              <div className="flex justify-end gap-3 mt-6">
                <button
                  onClick={() => setShowModal(false)}
                  className="px-4 py-2 rounded-xl glass text-gray-700 dark:text-gray-200 hover:bg-white/10 dark:hover:bg-white/5 transition-colors cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  onClick={handleSave}
                  className="px-4 py-2 bg-primary text-white font-medium rounded-xl hover:bg-primary-dark transition-all cursor-pointer"
                >
                  {editingId ? 'Update' : 'Add'} Project
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
