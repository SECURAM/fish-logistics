import React from 'react';
import { motion } from 'framer-motion';
import { MessageSquareHeart, PackageOpen, ThumbsUp } from 'lucide-react';

const steps = [
  {
    num: "1",
    title: "Contact Us",
    desc: "Reach out via WhatsApp or phone. Our friendly support team is always ready to assist you.",
    icon: <MessageSquareHeart className="w-6 h-6 text-[#F472B6]" />
  },
  {
    num: "2",
    title: "We Pick Up",
    desc: "A professional rider picks up your package swiftly and handles it securely.",
    icon: <PackageOpen className="w-6 h-6 text-white" />
  },
  {
    num: "3",
    title: "Safe Delivery",
    desc: "We deliver your items safely, exactly on time, to the recipient's doorstep.",
    icon: <ThumbsUp className="w-6 h-6 text-[#A78BFA]" />
  }
];

function WilliesHowItWorks() {
  return (
    <section id="how-it-works" className="py-24 bg-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center mb-20">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-bold text-gray-800 mb-4"
          >
            How We Make It <span className="text-[#A78BFA]">Simple</span>
          </motion.h2>
          <p className="text-gray-500 text-lg max-w-2xl mx-auto">
            Three easy steps to peace of mind. Let us handle the stressful part of logistics.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-12 relative max-w-5xl mx-auto">
          {/* Connecting dashed line */}
          <div className="hidden md:block absolute top-12 left-[20%] right-[20%] h-0.5 border-t-2 border-dashed border-pink-200 z-0"></div>

          {steps.map((step, index) => (
            <motion.div 
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.2 }}
              className="relative z-10 flex flex-col items-center text-center group"
            >
              <div className={`w-24 h-24 rounded-[2rem] rotate-3 group-hover:rotate-0 transition-transform duration-300 flex items-center justify-center mb-8 relative shadow-lg ${
                index === 1 
                  ? 'bg-gradient-to-tr from-[#F472B6] to-[#A78BFA]' 
                  : 'bg-white border-2 border-pink-100'
              }`}>
                {/* Floating step number */}
                <div className="absolute -top-3 -right-3 w-8 h-8 rounded-full bg-white shadow-md flex items-center justify-center font-bold text-gray-800 border border-pink-50">
                  {step.num}
                </div>
                {step.icon}
              </div>
              
              <h3 className="text-xl font-bold text-gray-800 mb-3">{step.title}</h3>
              <p className="text-gray-500 leading-relaxed text-sm max-w-xs">{step.desc}</p>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}

export default WilliesHowItWorks;
