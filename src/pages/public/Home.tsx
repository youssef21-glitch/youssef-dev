import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { FiArrowRight, FiCode, FiLayout, FiSmartphone } from 'react-icons/fi';
import { useData } from '../../context/DataContext';
import { useImageUrl } from '../../hooks/useImageUrl';

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0 },
};

function HeroSection() {
  const { settings } = useData();
  const aboutUrl = useImageUrl(settings.aboutImageId);

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-primary-900/20 via-gray-900 to-secondary-900/20" />
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary-500/10 rounded-full blur-3xl" />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-secondary-500/10 rounded-full blur-3xl" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <motion.div variants={fadeUp} initial="hidden" animate="visible" transition={{ duration: 0.6 }}>
            <p className="text-primary-400 font-medium mb-4">{settings.heroSubtitle}</p>
            <h1 className="text-4xl sm:text-5xl lg:text-7xl font-bold text-white mb-6 leading-tight">
              {settings.heroTitle}
              <span className="block bg-gradient-to-r from-primary-400 to-secondary-400 bg-clip-text text-transparent">
                {settings.heroSubtitle}
              </span>
            </h1>
            <p className="text-lg text-gray-400 mb-8 max-w-lg">{settings.heroDescription}</p>
            <div className="flex flex-wrap gap-4">
              <Link
                to="/portfolio"
                className="px-6 py-3 bg-primary-600 hover:bg-primary-500 text-white rounded-xl font-medium transition-all flex items-center gap-2 shadow-lg shadow-primary-600/25"
              >
                View My Work <FiArrowRight />
              </Link>
              <Link
                to="/contact"
                className="px-6 py-3 bg-white/5 hover:bg-white/10 text-white border border-white/10 rounded-xl font-medium transition-all"
              >
                Contact Me
              </Link>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="hidden lg:flex justify-center"
          >
            {aboutUrl ? (
              <img src={aboutUrl} alt="Profile" className="w-80 h-80 object-cover rounded-3xl border-2 border-white/10 shadow-2xl" />
            ) : (
              <div className="w-80 h-80 rounded-3xl bg-gradient-to-br from-primary-500/20 to-secondary-500/20 border-2 border-white/10 flex items-center justify-center">
                <FiCode size={80} className="text-primary-400/50" />
              </div>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function FeaturedProjects() {
  const { projects } = useData();
  const featured = projects.filter((p) => p.featured).slice(0, 3);

  if (featured.length === 0) return null;

  return (
    <section className="py-20 bg-gray-900/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">Featured Projects</h2>
          <p className="text-gray-400 max-w-2xl mx-auto">Some of my recent work</p>
        </motion.div>
        <div className="grid md:grid-cols-3 gap-8">
          {featured.map((p, i) => (
            <FeaturedProjectCard key={p.id} project={p} index={i} />
          ))}
        </div>
        <div className="text-center mt-10">
          <Link to="/portfolio" className="inline-flex items-center gap-2 px-6 py-3 bg-white/5 hover:bg-white/10 border border-white/10 text-white rounded-xl font-medium transition-all">
            View All Projects <FiArrowRight />
          </Link>
        </div>
      </div>
    </section>
  );
}

function FeaturedProjectCard({ project, index }: { project: any; index: number }) {
  const url = useImageUrl(project.thumbnailId);

  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true }}
      variants={fadeUp}
      transition={{ delay: index * 0.15 }}
      className="group bg-gray-800/50 border border-white/5 rounded-2xl overflow-hidden hover:border-primary-500/30 transition-all"
    >
      <div className="h-48 overflow-hidden">
        {url ? (
          <img src={url} alt={project.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
        ) : (
          <div className="w-full h-full bg-gradient-to-br from-primary-500/20 to-secondary-500/20 flex items-center justify-center">
            <FiCode size={40} className="text-primary-400/30" />
          </div>
        )}
      </div>
      <div className="p-6">
        <h3 className="text-lg font-semibold text-white mb-2">{project.title}</h3>
        <p className="text-sm text-gray-400 mb-4 line-clamp-2">{project.description}</p>
        <div className="flex flex-wrap gap-2">
          {project.technologies.slice(0, 3).map((t: string) => (
            <span key={t} className="px-2 py-1 bg-primary-500/10 text-primary-400 text-xs rounded-lg">{t}</span>
          ))}
        </div>
      </div>
    </motion.div>
  );
}

function ServiceHighlights() {
  const { services } = useData();
  const icons = [<FiCode size={24} />, <FiLayout size={24} />, <FiSmartphone size={24} />];

  if (services.length === 0) return null;

  return (
    <section className="py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">What I Do</h2>
          <p className="text-gray-400 max-w-2xl mx-auto">Services I offer</p>
        </motion.div>
        <div className="grid md:grid-cols-3 gap-8">
          {services.slice(0, 3).map((s, i) => (
            <motion.div
              key={s.id}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeUp}
              transition={{ delay: i * 0.15 }}
              className="bg-gray-800/50 border border-white/5 rounded-2xl p-8 text-center hover:border-primary-500/30 transition-all"
            >
              <div className="w-14 h-14 rounded-xl bg-primary-500/10 flex items-center justify-center text-primary-400 mx-auto mb-4">
                {icons[i % 3]}
              </div>
              <h3 className="text-lg font-semibold text-white mb-2">{s.title}</h3>
              <p className="text-sm text-gray-400">{s.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function CTASection() {
  return (
    <section className="py-20">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={fadeUp}
          className="bg-gradient-to-br from-primary-600/20 to-secondary-600/20 border border-white/10 rounded-3xl p-12 text-center"
        >
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">Let's Work Together</h2>
          <p className="text-gray-300 mb-8 max-w-xl mx-auto">
            Have a project in mind? Let's create something amazing together.
          </p>
          <Link
            to="/contact"
            className="inline-flex items-center gap-2 px-8 py-4 bg-primary-600 hover:bg-primary-500 text-white rounded-xl font-medium transition-all shadow-lg shadow-primary-600/25"
          >
            Get In Touch <FiArrowRight />
          </Link>
        </motion.div>
      </div>
    </section>
  );
}

export function Home() {
  return (
    <div>
      <HeroSection />
      <FeaturedProjects />
      <ServiceHighlights />
      <CTASection />
    </div>
  );
}
