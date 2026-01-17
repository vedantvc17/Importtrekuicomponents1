import { MessageCircle, Phone } from 'lucide-react';
import { motion } from 'motion/react';

export function FloatingActions() {
  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col gap-3">
      {/* WhatsApp Button */}
      <motion.a
        href="https://wa.me/9856122727"
        target="_blank"
        rel="noopener noreferrer"
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ delay: 0.5, type: 'spring', stiffness: 260, damping: 20 }}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        className="size-14 rounded-full bg-gradient-to-br from-green-400 to-green-600 shadow-lg hover:shadow-xl flex items-center justify-center text-white transition-all duration-300 group"
      >
        <MessageCircle className="size-6 group-hover:scale-110 transition-transform" />
        <span className="absolute right-full mr-3 bg-gray-900 text-white px-3 py-1.5 rounded-lg text-sm opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
          Chat with us
        </span>
      </motion.a>

      {/* Call Button */}
      <motion.a
        href="tel:+919856112727"
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ delay: 0.6, type: 'spring', stiffness: 260, damping: 20 }}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        className="size-14 rounded-full bg-gradient-to-br from-orange-400 to-orange-600 shadow-lg hover:shadow-xl flex items-center justify-center text-white transition-all duration-300 group md:hidden"
      >
        <Phone className="size-6 group-hover:scale-110 transition-transform" />
      </motion.a>
    </div>
  );
}
