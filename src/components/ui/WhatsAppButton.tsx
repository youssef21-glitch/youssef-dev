import { MessageCircle } from 'lucide-react';
import { motion } from 'framer-motion';
import { useData } from '../../contexts/DataContext';

export default function WhatsAppButton() {
  const { content } = useData();
  const whatsappUrl = `https://wa.me/${content.contact.whatsapp.replace(/\+/g, '').replace(/\s/g, '')}`;

  return (
    <motion.a
      href={whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-6 right-6 z-50 flex items-center gap-2 px-4 py-3 bg-green-500 text-white rounded-full shadow-lg hover:bg-green-600 transition-colors"
      initial={{ scale: 0, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      aria-label="Contact on WhatsApp"
    >
      <MessageCircle className="w-5 h-5" />
      <span className="text-sm font-medium hidden sm:inline">Chat on WhatsApp</span>
    </motion.a>
  );
}
