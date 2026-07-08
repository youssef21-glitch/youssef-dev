import { motion } from 'framer-motion';
import { useData } from '../../contexts/DataContext';
import { Code2, Palette, Globe, Users } from 'lucide-react';

const stats = [
  { icon: Code2, value: '50+', label: 'Projects' },
  { icon: Palette, value: '3+', label: 'Years Experience' },
  { icon: Globe, value: '20+', label: 'Clients Worldwide' },
  { icon: Users, value: '100%', label: 'Client Satisfaction' },
];

export default function AboutSection() {
  const { content } = useData();

  return (
    <section id="about" className="py-20 lg:py-32">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="relative">
              <div className="w-full aspect-square rounded-2xl overflow-hidden glass-card">
                <img
                  src={content.about.image}
                  alt={content.profile.name}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="absolute -bottom-6 -right-6 w-32 h-32 bg-primary/20 rounded-2xl blur-2xl" />
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 dark:text-white mb-6">
              {content.about.title}
            </h2>
            <p className="text-gray-600 dark:text-gray-400 leading-relaxed mb-8">
              {content.about.content}
            </p>
            <div className="grid grid-cols-2 gap-4">
              {stats.map((stat) => (
                <div key={stat.label} className="glass-card rounded-xl p-4 text-center">
                  <stat.icon className="w-6 h-6 text-primary mx-auto mb-2" />
                  <div className="text-2xl font-bold text-gray-900 dark:text-white">{stat.value}</div>
                  <div className="text-xs text-gray-500 dark:text-gray-500">{stat.label}</div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
