import React from 'react';
import { motion } from 'framer-motion';
import { MessageCircle, PhoneCall, Sparkles } from 'lucide-react';

function WilliesHero({ phone, whatsapp }) {
  return (
    <section className="relative min-h-screen flex items-center pt-24 pb-12 overflow-hidden bg-gradient-to-br from-[#FFF5F8] via-white to-[#F3E8FF]">
      {/* Soft Decorative Background Elements */}
      <div className="absolute top-20 -left-20 w-72 h-72 bg-[#F472B6] rounded-full mix-blend-multiply filter blur-[100px] opacity-20 animate-pulse" />
      <div className="absolute bottom-20 -right-20 w-96 h-96 bg-[#A78BFA] rounded-full mix-blend-multiply filter blur-[120px] opacity-20" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full text-center">
        
        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="flex flex-col items-center justify-center max-w-4xl mx-auto"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-pink-50 border border-pink-100 mb-8 text-[#F472B6] shadow-sm">
            <Sparkles className="w-4 h-4" />
            <span className="text-sm font-semibold tracking-wide">Welcome to Willies Logistic Hub</span>
          </div>
          
          <h1 className="text-5xl md:text-6xl lg:text-7xl font-extrabold text-gray-800 leading-tight mb-6">
            Fast, Safe & Reliable <br />
            Delivery You Can <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#F472B6] to-[#A78BFA]">Trust</span> 💖
          </h1>
          
          <p className="text-lg md:text-xl text-gray-500 mb-10 max-w-2xl leading-relaxed">
            Willies Logistic Hub provides swift, secure, and customer-focused delivery services across Lagos and beyond. We care about your packages as much as you do.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center w-full sm:w-auto">
            <a 
              href={whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 bg-gradient-to-r from-[#F472B6] to-[#A78BFA] text-white px-8 py-4 rounded-full font-bold text-lg shadow-lg hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
            >
              <MessageCircle className="w-5 h-5 fill-current" />
              Chat on WhatsApp
            </a>
            <a 
              href={`tel:${phone}`}
              className="flex items-center justify-center gap-2 bg-white text-gray-800 border-2 border-pink-100 px-8 py-4 rounded-full font-bold text-lg shadow-sm hover:shadow-md hover:border-pink-200 hover:text-[#F472B6] transition-all duration-300"
            >
              <PhoneCall className="w-5 h-5" />
              Call Now
            </a>
          </div>
        </motion.div>

        {/* Abstract Floating UI elements representing packages */}
        <motion.div 
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.3 }}
          className="mt-16 relative h-48 md:h-64 flex justify-center items-end"
        >
          <div className="absolute bottom-0 w-3/4 max-w-2xl h-32 bg-white/60 backdrop-blur-xl rounded-t-3xl border border-white border-b-0 shadow-[0_-10px_40px_rgba(244,114,182,0.1)] flex justify-evenly items-center px-4">
             <div className="flex flex-col items-center">
               <div className="w-12 h-12 bg-pink-100 text-[#F472B6] rounded-2xl flex items-center justify-center font-bold text-xl mb-2 shadow-sm">1k+</div>
               <span className="text-xs text-gray-500 font-medium">Happy Clients</span>
             </div>
             <div className="w-px h-12 bg-pink-100"></div>
             <div className="flex flex-col items-center">
               <div className="w-12 h-12 bg-purple-100 text-[#A78BFA] rounded-2xl flex items-center justify-center font-bold text-xl mb-2 shadow-sm">24/7</div>
               <span className="text-xs text-gray-500 font-medium">Support</span>
             </div>
             <div className="w-px h-12 bg-pink-100"></div>
             <div className="flex flex-col items-center">
               <div className="w-12 h-12 bg-pink-100 text-[#F472B6] rounded-2xl flex items-center justify-center font-bold text-xl mb-2 shadow-sm">🌟</div>
               <span className="text-xs text-gray-500 font-medium">Top Rated</span>
             </div>
          </div>
        </motion.div>

      </div>
    </section>
  );
}

export default WilliesHero;
