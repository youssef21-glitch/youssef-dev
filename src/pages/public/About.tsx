import { motion } from 'framer-motion';
import { useData } from '../../context/DataContext';
import { useImageUrl } from '../../hooks/useImageUrl';

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0 },
};

export function About() {
  const { settings } = useData();
  const imageUrl = useImageUrl(settings.aboutImageId);

  return (
    <div className="min-h-screen pt-24 pb-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial="hidden"
            animate="visible"
            variants={fadeUp}
            transition={{ duration: 0.6 }}
          >
            <h1 className="text-4xl sm:text-5xl font-bold text-white mb-6">{settings.aboutTitle}</h1>
            <p className="text-lg text-gray-400 leading-relaxed whitespace-pre-line">{settings.aboutText}</p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="flex justify-center"
          >
            {imageUrl ? (
              <img src={imageUrl} alt="About" className="w-full max-w-md rounded-3xl border-2 border-white/10 shadow-2xl" />
            ) : (
              <div className="w-full max-w-md aspect-square rounded-3xl bg-gradient-to-br from-primary-500/20 to-secondary-500/20 border-2 border-white/10 flex items-center justify-center">
                <span className="text-6xl text-primary-400/30">👩‍💻</span>
              </div>
            )}
          </motion.div>
        </div>
      </div>
    </div>
  );
}
