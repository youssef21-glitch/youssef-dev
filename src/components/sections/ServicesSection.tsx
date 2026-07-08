import { motion } from 'framer-motion';
import {
  Building2, Layout, Briefcase, UtensilsCrossed, Stethoscope,
  Pill, ShoppingCart, RefreshCw, Smartphone, Search, Wrench,
  type LucideIcon,
} from 'lucide-react';
import { useData } from '../../contexts/DataContext';

const iconMap: Record<string, LucideIcon> = {
  Building2, Layout, Briefcase, UtensilsCrossed, Stethoscope,
  Pill, ShoppingCart, RefreshCw, Smartphone, Search, Wrench,
};

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.05 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0 },
};

export default function ServicesSection() {
  const { content } = useData();

  return (
    <section id="services" className="py-20 lg:py-32 bg-gray-50/50 dark:bg-dark-surface/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 dark:text-white mb-4">
            My Services
          </h2>
          <p className="text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
            Comprehensive web development services to help your business grow online
          </p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {content.services.map((service) => {
            const Icon = iconMap[service.icon] || Building2;
            return (
              <motion.div
                key={service.id}
                variants={itemVariants}
                className="glass-card rounded-xl p-6 group cursor-default"
              >
                <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors">
                  <Icon className="w-6 h-6 text-primary" />
                </div>
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
                  {service.title}
                </h3>
                <p className="text-sm text-gray-600 dark:text-gray-400 leading-relaxed">
                  {service.description}
                </p>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
