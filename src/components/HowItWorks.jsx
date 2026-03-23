import React from 'react';
import { PhoneCall, MapPin, CheckCircle } from 'lucide-react';
import { motion } from 'framer-motion';

export default function HowItWorks() {
  const steps = [
    { step: 1, title: 'Contact Us', desc: 'Call or WhatsApp us with your delivery details.', icon: <PhoneCall className="w-7 h-7" /> },
    { step: 2, title: 'We Pickup', desc: 'Our rider arrives to securely pick up your item.', icon: <MapPin className="w-7 h-7" /> },
    { step: 3, title: 'Safe Delivery', desc: 'We deliver your item to the exact destination.', icon: <CheckCircle className="w-7 h-7" /> },
  ];

  return (
    <section id="how-it-works" className="py-20 lg:py-28 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        <div className="text-center">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl md:text-5xl font-black text-gray-900 mb-6"
          >
            How It <span className="text-primary">Works</span>
          </motion.h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto font-medium">Three simple steps to get your items delivered fast.</p>
        </div>

        <div className="relative">
          {/* Connecting line */}
          <div className="absolute top-1/2 left-0 w-full h-1 bg-gray-100 -translate-y-1/2 hidden md:block z-0" />
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 relative z-10">
            {steps.map((item, index) => (
              <motion.div 
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.2 }}
                className="relative flex flex-col items-center text-center"
              >
                <div className="w-20 h-20 bg-white border-4 border-gray-50 flex items-center justify-center rounded-full shadow-[0_10px_25px_rgba(0,0,0,0.05)] text-accent mb-6 relative group hover:scale-110 transition-transform cursor-pointer">
                  {item.icon}
                  <div className="absolute -top-3 -right-3 w-8 h-8 bg-primary rounded-full flex items-center justify-center text-white font-bold text-sm border-2 border-white">
                    {item.step}
                  </div>
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-3">{item.title}</h3>
                <p className="text-gray-600 text-lg leading-relaxed max-w-xs">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
