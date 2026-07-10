import { useState } from 'react';
import { motion } from 'framer-motion';
import { FiGithub, FiExternalLink, FiCode } from 'react-icons/fi';
import { useData } from '../../context/DataContext';
import { useImageUrl } from '../../hooks/useImageUrl';

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0 },
};

function ProjectCard({ project, index }: { project: any; index: number }) {
  const thumbnailUrl = useImageUrl(project.thumbnailId);

  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true }}
      variants={fadeUp}
      transition={{ delay: index * 0.1 }}
      className="bg-gray-800/50 border border-white/5 rounded-2xl overflow-hidden hover:border-primary-500/30 transition-all group"
    >
      <div className="h-52 overflow-hidden relative">
        {thumbnailUrl ? (
          <img src={thumbnailUrl} alt={project.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
        ) : (
          <div className="w-full h-full bg-gradient-to-br from-primary-500/20 to-secondary-500/20 flex items-center justify-center">
            <FiCode size={48} className="text-primary-400/30" />
          </div>
        )}
        {project.featured && (
          <span className="absolute top-3 right-3 px-3 py-1 bg-primary-600 text-white text-xs font-medium rounded-full">Featured</span>
        )}
      </div>
      <div className="p-6">
        <span className="text-xs font-medium text-primary-400 uppercase tracking-wider">{project.category}</span>
        <h3 className="text-lg font-semibold text-white mt-1 mb-2">{project.title}</h3>
        <p className="text-sm text-gray-400 mb-4 line-clamp-3">{project.description}</p>
        <div className="flex flex-wrap gap-2 mb-4">
          {project.technologies.map((t: string) => (
            <span key={t} className="px-2.5 py-1 bg-white/5 text-gray-300 text-xs rounded-lg">{t}</span>
          ))}
        </div>
        <div className="flex gap-3">
          {project.liveUrl && (
            <a href={project.liveUrl} target="_blank" rel="noopener noreferrer" className="flex items-center gap-1.5 px-3 py-2 bg-primary-600/10 text-primary-400 text-sm rounded-lg hover:bg-primary-600/20 transition-colors">
              <FiExternalLink size={14} /> Live
            </a>
          )}
          {project.githubUrl && (
            <a href={project.githubUrl} target="_blank" rel="noopener noreferrer" className="flex items-center gap-1.5 px-3 py-2 bg-white/5 text-gray-300 text-sm rounded-lg hover:bg-white/10 transition-colors">
              <FiGithub size={14} /> Code
            </a>
          )}
        </div>
      </div>
    </motion.div>
  );
}

export function Portfolio() {
  const { projects } = useData();
  const categories = ['All', ...new Set(projects.map((p) => p.category))];
  const [activeCategory, setActiveCategory] = useState('All');

  const filtered = activeCategory === 'All' ? projects : projects.filter((p) => p.category === activeCategory);

  return (
    <div className="min-h-screen pt-24 pb-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div initial="hidden" animate="visible" variants={fadeUp} className="text-center mb-12">
          <h1 className="text-4xl sm:text-5xl font-bold text-white mb-4">Portfolio</h1>
          <p className="text-gray-400 max-w-2xl mx-auto text-lg">My recent projects</p>
        </motion.div>

        {categories.length > 1 && (
          <div className="flex flex-wrap justify-center gap-2 mb-12">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-4 py-2 rounded-xl text-sm font-medium transition-all ${
                  activeCategory === cat
                    ? 'bg-primary-600 text-white'
                    : 'bg-white/5 text-gray-400 hover:text-white hover:bg-white/10'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        )}

        {filtered.length === 0 ? (
          <div className="text-center py-20">
            <p className="text-gray-500 text-lg">No projects yet. Check back soon!</p>
          </div>
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filtered.map((p, i) => (
              <ProjectCard key={p.id} project={p} index={i} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
