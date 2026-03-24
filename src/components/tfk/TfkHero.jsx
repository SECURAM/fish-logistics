import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, PhoneCall, Globe2 } from 'lucide-react';

function TfkHero({ phone, whatsapp }) {
  return (
    <section className="relative min-h-screen flex items-center pt-24 pb-12 overflow-hidden bg-[#0A0A0A]">
      {/* Background Effects */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-gradient-to-br from-[#0A0A0A] via-[#0A0A0A] to-[#121826] opacity-90" />
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-[#FF5722] rounded-full mix-blend-screen filter blur-[150px] opacity-20" />
        <div className="absolute bottom-1/4 right-1/4 w-[30rem] h-[30rem] bg-[#007BFF] rounded-full mix-blend-screen filter blur-[150px] opacity-20 animate-pulse" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-8 items-center">
          
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="flex flex-col justify-center text-left"
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#1F1F1F] border border-[#333] w-fit mb-6">
              <Globe2 className="w-4 h-4 text-[#007BFF]" />
              <span className="text-xs font-semibold tracking-widest uppercase text-gray-300">Worldwide Logistics Solutions</span>
            </div>
            
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-extrabold text-white leading-tight mb-6">
              Global Logistics. <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#FF5722] to-[#FF9800]">Fast.</span> Reliable. <br />
              24/7.
            </h1>
            
            <p className="text-lg md:text-xl text-gray-400 mb-10 max-w-xl leading-relaxed">
              TFK Global Express Logistics provides fast and secure delivery services across Lagos, Nigeria, and internationally. Experience precision at scale.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4">
              <a 
                href={whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center justify-center gap-2 bg-[#FF5722] hover:bg-[#e64a19] text-white px-8 py-4 rounded-lg font-bold text-lg transition-all"
              >
                Send via WhatsApp
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </a>
              <a 
                href={`tel:${phone}`}
                className="flex items-center justify-center gap-2 bg-transparent border-2 border-[#1F1F1F] hover:border-[#007BFF] text-white px-8 py-4 rounded-lg font-bold text-lg transition-all"
              >
                <PhoneCall className="w-5 h-5 text-[#007BFF]" />
                Call Now
              </a>
            </div>
          </motion.div>

          {/* Abstract Hero Graphic */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.2 }}
            className="hidden lg:flex relative h-[600px] w-full items-center justify-center"
          >
            <div className="absolute inset-0 border border-[#1F1F1F] rounded-2xl bg-[#121212]/50 backdrop-blur-xl flex flex-col items-center justify-center overflow-hidden shadow-2xl">
              <div className="w-3/4 h-64 bg-gradient-to-r from-[#007BFF]/20 to-[#FF5722]/20 rounded-xl mb-8 flex items-center justify-center border border-white/5 relative overflow-hidden">
                <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10"></div>
                <Globe2 className="w-24 h-24 text-white/50" />
              </div>
              
              <div className="flex w-3/4 gap-4">
                <div className="h-24 flex-1 bg-[#1F1F1F] rounded-lg border border-white/5 p-4 flex flex-col justify-between">
                  <div className="w-8 h-2 bg-[#FF5722] rounded-full"></div>
                  <div className="w-20 h-4 bg-gray-600 rounded"></div>
                </div>
                <div className="h-24 flex-1 bg-[#1F1F1F] rounded-lg border border-white/5 p-4 flex flex-col justify-between">
                  <div className="w-8 h-2 bg-[#007BFF] rounded-full"></div>
                  <div className="w-24 h-4 bg-gray-600 rounded"></div>
                </div>
              </div>
            </div>
            
            {/* Floating Elements */}
            <motion.div 
              animate={{ y: [-15, 15, -15] }} 
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              className="absolute -right-8 top-1/4 bg-[#1F1F1F] p-4 rounded-xl border border-gray-800 shadow-xl"
            >
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-green-500/20 flex items-center justify-center">
                  <div className="w-3 h-3 rounded-full bg-green-500 animate-pulse"></div>
                </div>
                <div>
                  <div className="text-sm font-bold text-white">Active Deliveries</div>
                  <div className="text-xs text-gray-400">1,240+ Shipments</div>
                </div>
              </div>
            </motion.div>
          </motion.div>
          
        </div>
      </div>
    </section>
  );
}

export default TfkHero;
