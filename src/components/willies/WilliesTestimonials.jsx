import React from 'react';
import { motion } from 'framer-motion';
import { Quote } from 'lucide-react';

function WilliesTestimonials() {
  return (
    <section className="py-24 bg-gradient-to-br from-[#FFF5F8] to-white relative overflow-hidden">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        <div className="text-center mb-12">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl text-gray-800 font-bold"
          >
            What Our <span className="text-[#F472B6]">Clients</span> Say
          </motion.h2>
        </div>

        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="relative bg-white rounded-[3rem] p-10 md:p-16 shadow-[0_20px_50px_rgba(244,114,182,0.1)] text-center border border-pink-50"
        >
          <Quote className="w-16 h-16 text-[#A78BFA] opacity-20 mx-auto mb-8 transform -scale-x-100" />
          
          <p className="text-2xl md:text-3xl text-gray-700 font-medium leading-relaxed italic mb-10">
            "Your number one logistics company you can rely on. Efficient, trusted and reliable."
          </p>
          
          <div className="flex items-center justify-center gap-4">
            <div className="w-16 h-16 rounded-full bg-pink-100 flex items-center justify-center text-[#F472B6] font-bold text-xl shadow-inner">
              SA
            </div>
            <div className="text-left">
              <h4 className="font-bold text-gray-800 text-lg">Verified Customer</h4>
              <div className="flex text-yellow-400 text-sm">
                ★★★★★
              </div>
            </div>
          </div>
          
        </motion.div>

      </div>
    </section>
  );
}

export default WilliesTestimonials;
