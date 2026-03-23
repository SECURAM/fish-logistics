import React from 'react';
import { motion } from 'framer-motion';
import { Phone, MessageCircle } from 'lucide-react';

export default function Hero({ phone, whatsapp }) {
  return (
    <section className="relative pt-24 pb-12 lg:pt-32 lg:pb-24 overflow-hidden bg-primary" id="home">
      <div className="absolute inset-0 z-0 bg-primary">
        <img 
          src="https://images.unsplash.com/photo-1580674285054-bed31e145f59?auto=format&fit=crop&w=1920&q=80" 
          alt="Delivery truck on road" 
          className="w-full h-full object-cover opacity-15 mix-blend-overlay"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-primary via-primary/80 to-transparent" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center pt-16 lg:pt-24 pb-12">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
          className="inline-block text-accent font-bold tracking-wider uppercase text-sm mb-6 bg-accent/10 px-4 py-1.5 rounded-full"
        >
          #1 Logistics Company
        </motion.div>
        
        <motion.h1 
          className="text-4xl md:text-5xl lg:text-7xl font-black text-white tracking-tight mb-6 leading-tight"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          Fast & Reliable Logistics <br className="hidden md:block"/> Across Lagos <span className="text-4xl lg:text-6xl inline-block -translate-y-1 sm:-translate-y-2 lg:-translate-y-4">🚚</span>
        </motion.h1>

        <motion.p 
          className="mt-6 text-xl md:text-2xl text-blue-100 max-w-3xl mx-auto mb-10 font-medium"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          Your trusted partner for seamless delivery and supply chain solutions. We pick up and drop off on time, every time.
        </motion.p>

        <motion.div 
          className="flex flex-col sm:flex-row justify-center items-center space-y-4 sm:space-y-0 sm:space-x-6"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
        >
          <a href={`tel:${phone}`} className="w-full sm:w-auto flex items-center justify-center px-8 py-4 border border-transparent text-lg font-bold rounded-full text-white bg-accent hover:bg-orange-600 shadow-[0_0_20px_rgba(255,122,0,0.4)] hover:shadow-[0_0_30px_rgba(255,122,0,0.6)] transition-all hover:-translate-y-1">
            <Phone className="w-5 h-5 mr-2" />
            Call Us Now
          </a>
          <a href={whatsapp} target="_blank" rel="noopener noreferrer" className="w-full sm:w-auto flex items-center justify-center px-8 py-4 border-2 border-white/80 text-lg font-bold rounded-full text-white bg-white/10 backdrop-blur-sm hover:bg-white hover:text-primary shadow-lg transition-all hover:-translate-y-1">
            <MessageCircle className="w-5 h-5 mr-2" />
            WhatsApp Us
          </a>
        </motion.div>
      </div>
    </section>
  );
}
