import React from 'react';
import { motion } from 'framer-motion';
import { Heart, PhoneCall } from 'lucide-react';

function WilliesCTA({ phone, whatsapp }) {
  return (
    <section id="cta" className="py-24 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-r from-[#F472B6] to-[#A78BFA]" />
      <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10 mix-blend-overlay"></div>
      
      {/* Decorative Blur Circles */}
      <div className="absolute -top-24 -left-24 w-64 h-64 bg-white rounded-full mix-blend-overlay filter blur-[50px] opacity-30 animate-pulse" />
      <div className="absolute -bottom-24 -right-24 w-96 h-96 bg-white rounded-full mix-blend-overlay filter blur-[80px] opacity-20" />
      
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="bg-white/10 backdrop-blur-md rounded-[3rem] p-12 md:p-16 border border-white/20 shadow-[0_20px_50px_rgba(0,0,0,0.1)]"
        >
          <div className="w-20 h-20 mx-auto bg-white rounded-full flex items-center justify-center mb-8 shadow-inner">
            <Heart className="w-10 h-10 text-[#F472B6] fill-current" />
          </div>
          
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6 leading-tight">
            Let’s Deliver It For You <br /> Today 💕
          </h2>
          
          <p className="text-lg md:text-xl text-white/90 mb-12 max-w-2xl mx-auto">
            Experience logistics done with love, care, and precision. We are just a message away.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-6 justify-center">
            <a 
              href={whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-3 bg-white text-[#F472B6] px-10 py-4 rounded-full font-bold text-lg hover:bg-gray-50 transition-all shadow-xl hover:shadow-2xl hover:-translate-y-1"
            >
              Chat on WhatsApp
            </a>
            
            <a 
              href={`tel:${phone}`}
              className="flex items-center justify-center gap-3 bg-black/20 backdrop-blur-sm text-white border border-white/50 hover:bg-white/30 px-10 py-4 rounded-full font-bold text-lg transition-all shadow-lg hover:-translate-y-1"
            >
              <PhoneCall className="w-5 h-5" />
              Call Now
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

export default WilliesCTA;
