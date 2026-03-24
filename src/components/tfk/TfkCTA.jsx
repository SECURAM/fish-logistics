import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, PhoneCall } from 'lucide-react';

function TfkCTA({ phone, whatsapp }) {
  return (
    <section id="cta" className="py-24 relative overflow-hidden">
      {/* High Contrast Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#FF5722] to-[#D84315]" />
      <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/black-scales.png')] opacity-10 mix-blend-overlay"></div>
      
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
        <motion.h2 
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-white mb-8 tracking-tight"
        >
          Need Urgent Delivery Right Now?
        </motion.h2>
        
        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          className="text-xl text-white/90 mb-12"
        >
          Our fleet is standing by. Contact our dispatch team and get your shipment moving in minutes.
        </motion.p>
        
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="flex flex-col sm:flex-row gap-6 justify-center"
        >
          <a 
            href={whatsapp}
            target="_blank"
            rel="noopener noreferrer"
            className="group flex flex-1 sm:flex-none items-center justify-center gap-3 bg-white text-[#FF5722] px-8 py-4 rounded-xl font-bold text-lg hover:bg-gray-100 transition-all shadow-xl hover:shadow-2xl"
          >
            Chat on WhatsApp
            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </a>
          
          <a 
            href={`tel:${phone}`}
            className="flex flex-1 sm:flex-none items-center justify-center gap-3 bg-black text-white px-8 py-4 rounded-xl font-bold text-lg hover:bg-gray-900 transition-all shadow-xl hover:shadow-2xl"
          >
            <PhoneCall className="w-5 h-5" />
            Call Dispatch
          </a>
        </motion.div>
      </div>
    </section>
  );
}

export default TfkCTA;
