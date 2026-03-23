import React from 'react';
import { Phone, MessageCircle } from 'lucide-react';
import { motion } from 'framer-motion';

export default function CTA({ phone, whatsapp }) {
  return (
    <section className="py-20 lg:py-24 bg-accent relative overflow-hidden">
      <div className="absolute inset-0 bg-black/10 mix-blend-multiply" />
      
      {/* Abstract Background Shapes */}
      <div className="absolute top-0 left-0 w-64 h-64 bg-white/10 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2" />
      <div className="absolute bottom-0 right-0 w-64 h-64 bg-black/10 rounded-full blur-3xl translate-x-1/2 translate-y-1/2" />

      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <motion.h2 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-4xl md:text-5xl lg:text-6xl font-black text-white mb-6"
        >
          Need Fast Delivery Today?
        </motion.h2>
        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="text-xl md:text-2xl text-white/90 mb-10 max-w-2xl mx-auto font-medium"
        >
          Our logistics team is on standby to pick up your package right now. Get your items delivered securely!
        </motion.p>
        
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4 }}
          className="flex flex-col sm:flex-row justify-center items-center space-y-4 sm:space-y-0 sm:space-x-6"
        >
          <a href={`tel:${phone}`} className="w-full sm:w-auto flex items-center justify-center px-8 py-4 border border-transparent text-xl font-bold rounded-full text-accent bg-white hover:bg-gray-50 shadow-xl transition-all hover:scale-105">
            <Phone className="w-6 h-6 mr-2" />
            Call Us Now
          </a>
          <a href={whatsapp} target="_blank" rel="noopener noreferrer" className="w-full sm:w-auto flex items-center justify-center px-8 py-4 border-2 border-white text-xl font-bold rounded-full text-white bg-transparent hover:bg-white/10 shadow-lg transition-all hover:scale-105">
            <MessageCircle className="w-6 h-6 mr-2" />
            WhatsApp Us
          </a>
        </motion.div>
      </div>
    </section>
  );
}
