import { motion } from 'framer-motion';
import { FiCode, FiLayout, FiSmartphone, FiDatabase, FiGlobe, FiCpu } from 'react-icons/fi';
import { useData } from '../../context/DataContext';
import { useImageUrl } from '../../hooks/useImageUrl';

const icons = [<FiCode size={28} />, <FiLayout size={28} />, <FiSmartphone size={28} />, <FiDatabase size={28} />, <FiGlobe size={28} />, <FiCpu size={28} />];

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0 },
};

function ServiceItem({ service, index }: { service: any; index: number }) {
  const iconUrl = useImageUrl(service.iconId);

  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true }}
      variants={fadeUp}
      transition={{ delay: index * 0.1 }}
      className="bg-gray-800/50 border border-white/5 rounded-2xl p-8 hover:border-primary-500/30 transition-all group"
    >
      <div className="w-16 h-16 rounded-2xl bg-primary-500/10 flex items-center justify-center text-primary-400 mb-6 group-hover:bg-primary-500/20 transition-colors">
        {iconUrl ? <img src={iconUrl} alt="" className="w-8 h-8 object-contain" /> : icons[index % 6]}
      </div>
      <h3 className="text-xl font-semibold text-white mb-3">{service.title}</h3>
      <p className="text-gray-400 leading-relaxed">{service.description}</p>
    </motion.div>
  );
}

export function Services() {
  const { services } = useData();

  return (
    <div className="min-h-screen pt-24 pb-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div initial="hidden" animate="visible" variants={fadeUp} className="text-center mb-16">
          <h1 className="text-4xl sm:text-5xl font-bold text-white mb-4">Services</h1>
          <p className="text-gray-400 max-w-2xl mx-auto text-lg">What I can do for you</p>
        </motion.div>

        {services.length === 0 ? (
          <div className="text-center py-20">
            <p className="text-gray-500 text-lg">No services added yet. Check back soon!</p>
          </div>
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((s, i) => (
              <ServiceItem key={s.id} service={s} index={i} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
