import { motion } from 'framer-motion';
import AboutSection from '../components/sections/AboutSection';

export default function About() {
  return (
    <main className="pt-20">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="text-center py-12"
      >
        <h1 className="text-4xl font-bold text-gray-900 dark:text-white">About Me</h1>
        <p className="mt-4 text-gray-600 dark:text-gray-400 max-w-2xl mx-auto px-4">
          Learn more about my journey, skills, and passion for web development
        </p>
      </motion.div>
      <AboutSection />
    </main>
  );
}
