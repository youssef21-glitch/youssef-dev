import { motion } from 'framer-motion';
import { FiStar } from 'react-icons/fi';
import { useData } from '../../context/DataContext';
import { useImageUrl } from '../../hooks/useImageUrl';

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0 },
};

function TestimonialCard({ testimonial, index }: { testimonial: any; index: number }) {
  const photoUrl = useImageUrl(testimonial.photoId);

  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true }}
      variants={fadeUp}
      transition={{ delay: index * 0.1 }}
      className="bg-gray-800/50 border border-white/5 rounded-2xl p-8 hover:border-primary-500/30 transition-all"
    >
      <div className="flex gap-1 mb-4">
        {Array.from({ length: 5 }).map((_, i) => (
          <FiStar
            key={i}
            size={16}
            className={i < testimonial.rating ? 'text-yellow-400 fill-yellow-400' : 'text-gray-600'}
          />
        ))}
      </div>
      <p className="text-gray-300 mb-6 italic leading-relaxed">"{testimonial.content}"</p>
      <div className="flex items-center gap-3">
        {photoUrl ? (
          <img src={photoUrl} alt={testimonial.clientName} className="w-12 h-12 rounded-full object-cover border-2 border-white/10" />
        ) : (
          <div className="w-12 h-12 rounded-full bg-gradient-to-br from-primary-500/30 to-secondary-500/30 flex items-center justify-center text-white font-semibold">
            {testimonial.clientName.charAt(0)}
          </div>
        )}
        <div>
          <h4 className="text-white font-semibold">{testimonial.clientName}</h4>
          <p className="text-sm text-gray-400">{testimonial.clientTitle}</p>
        </div>
      </div>
    </motion.div>
  );
}

export function Testimonials() {
  const { testimonials } = useData();

  return (
    <div className="min-h-screen pt-24 pb-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div initial="hidden" animate="visible" variants={fadeUp} className="text-center mb-16">
          <h1 className="text-4xl sm:text-5xl font-bold text-white mb-4">Testimonials</h1>
          <p className="text-gray-400 max-w-2xl mx-auto text-lg">What clients say about me</p>
        </motion.div>

        {testimonials.length === 0 ? (
          <div className="text-center py-20">
            <p className="text-gray-500 text-lg">No testimonials yet. Check back soon!</p>
          </div>
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {testimonials.map((t, i) => (
              <TestimonialCard key={t.id} testimonial={t} index={i} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
