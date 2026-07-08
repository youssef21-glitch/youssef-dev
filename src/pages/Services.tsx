import { motion } from 'framer-motion';
import ServicesSection from '../components/sections/ServicesSection';

export default function Services() {
  return (
    <main className="pt-20">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="text-center py-12"
      >
        <h1 className="text-4xl font-bold text-gray-900 dark:text-white">My Services</h1>
        <p className="mt-4 text-gray-600 dark:text-gray-400 max-w-2xl mx-auto px-4">
          Comprehensive web solutions tailored to your business needs
        </p>
      </motion.div>
      <ServicesSection />
    </main>
  );
}
