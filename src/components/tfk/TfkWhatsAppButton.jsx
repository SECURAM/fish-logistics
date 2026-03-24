import React from 'react';
import { motion } from 'framer-motion';
import { MessageCircle } from 'lucide-react';

function TfkWhatsAppButton({ whatsapp }) {
  return (
    <motion.a
      href={whatsapp}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-6 right-6 z-50 flex items-center justify-center w-14 h-14 bg-green-500 text-white rounded-full shadow-[0_0_20px_rgba(34,197,94,0.4)] hover:bg-green-600 transition-colors"
      whileHover={{ scale: 1.1 }}
      whileTap={{ scale: 0.9 }}
      animate={{ 
        y: [0, -10, 0],
      }}
      transition={{ 
        y: {
          duration: 2,
          repeat: Infinity,
          ease: "easeInOut"
        }
      }}
    >
      <MessageCircle className="w-8 h-8" />
    </motion.a>
  );
}

export default TfkWhatsAppButton;
