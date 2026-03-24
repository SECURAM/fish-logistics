import React from 'react';
import { motion } from 'framer-motion';
import { PackageSearch, Zap, CheckCircle2 } from 'lucide-react';

const steps = [
  {
    num: "01",
    title: "Request a Pickup",
    desc: "Use our online platform, call, or message us on WhatsApp to log your delivery details instantly.",
    icon: <PackageSearch className="w-8 h-8" />
  },
  {
    num: "02",
    title: "We Dispatch Immediately",
    desc: "Our automated system assigns the nearest rider or truck, ensuring near-instant pickup execution.",
    icon: <Zap className="w-8 h-8" />
  },
  {
    num: "03",
    title: "We Deliver Safely",
    desc: "Real-time tracking is provided while your goods are transported securely to their destination.",
    icon: <CheckCircle2 className="w-8 h-8" />
  }
];

function TfkHowItWorks() {
  return (
    <section id="how-it-works" className="py-24 bg-[#050505] relative px-4">
      <div className="max-w-7xl mx-auto">
        
        <div className="text-center mb-20">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-bold text-white mb-4"
          >
            How It <span className="text-gray-600">Works</span>
          </motion.h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            A streamlined process designed for speed. No bottlenecks, just seamless logistics execution.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-12 relative">
          {/* Connector Line (LG Screens only) */}
          <div className="hidden md:block absolute top-[60px] left-[15%] right-[15%] h-0.5 bg-gradient-to-r from-transparent via-gray-800 to-transparent z-0"></div>

          {steps.map((step, index) => (
            <motion.div 
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.2 }}
              className="relative z-10 flex flex-col items-center text-center"
            >
              <div className="w-28 h-28 rounded-full bg-[#121212] flex items-center justify-center border-4 border-[#1A1A1A] mb-8 relative shadow-xl">
                <div className="absolute inset-0 rounded-full border border-gray-700 m-2"></div>
                <div className="text-[#FF5722]">{step.icon}</div>
                <div className="absolute -top-3 -right-3 w-8 h-8 rounded-full bg-[#007BFF] flex items-center justify-center text-sm font-bold text-white">
                  {step.num}
                </div>
              </div>
              
              <h3 className="text-2xl font-bold text-white mb-4">{step.title}</h3>
              <p className="text-gray-400 leading-relaxed font-light">{step.desc}</p>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}

export default TfkHowItWorks;
