import React from 'react';
import { Truck, MapPin, Zap } from 'lucide-react';
import { motion } from 'framer-motion';

export default function TrustBar() {
  const items = [
    { icon: <Zap className="w-6 h-6 text-accent" />, text: "Fast nationwide delivery" },
    { icon: <MapPin className="w-6 h-6 text-accent" />, text: "Based in Lagos" },
    { icon: <Truck className="w-6 h-6 text-accent" />, text: "Trusted by 100+ customers" },
  ];

  return (
    <div className="bg-white border-b border-gray-100 py-8 transform relative z-20 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-0 divide-y md:divide-y-0 md:divide-x divide-gray-200">
          {items.map((item, index) => (
            <motion.div 
              key={index} 
              className="flex items-center justify-center space-x-4 py-4 md:py-0"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ delay: index * 0.2, duration: 0.5 }}
            >
              <div className="flex-shrink-0 bg-orange-50 p-3 rounded-2xl shadow-sm">
                {item.icon}
              </div>
              <span className="font-bold text-lg text-primary">{item.text}</span>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
