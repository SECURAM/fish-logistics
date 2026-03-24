import React from 'react';
import { motion } from 'framer-motion';
import { MessageCircleHeart } from 'lucide-react';

function WilliesWhatsAppButton({ whatsapp }) {
  return (
    <motion.a
      href={whatsapp}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-6 right-6 z-50 flex items-center justify-center w-16 h-16 bg-gradient-to-tr from-[#F472B6] to-[#A78BFA] text-white rounded-full shadow-[0_10px_20px_rgba(244,114,182,0.4)]"
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      animate={{ 
        y: [0, -8, 0],
      }}
      transition={{ 
        y: {
          duration: 2.5,
          repeat: Infinity,
          ease: "easeInOut"
        }
      }}
    >
      <MessageCircleHeart className="w-8 h-8 fill-current" />
    </motion.a>
  );
}

export default WilliesWhatsAppButton;
