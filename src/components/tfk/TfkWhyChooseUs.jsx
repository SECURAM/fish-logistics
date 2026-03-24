import React from 'react';
import { motion } from 'framer-motion';
import { Clock, Zap, ShieldCheck, Globe2 } from 'lucide-react';

const reasons = [
  {
    title: "24/7 Availability",
    desc: "Logistics doesn't sleep, and neither do we. We operate around the clock to ensure your supply chain never stops.",
    icon: <Clock className="w-10 h-10 text-[#FF5722]" />
  },
  {
    title: "Fast Dispatch System",
    desc: "Our automated dispatch algorithms ensure the closest available rider or truck is assigned instantly to your request.",
    icon: <Zap className="w-10 h-10 text-[#007BFF]" />
  },
  {
    title: "Reliable Network",
    desc: "With a 99.8% safe delivery rate, our vetted staff and secure vehicles guarantee your cargo arrives unharmed.",
    icon: <ShieldCheck className="w-10 h-10 text-green-500" />
  },
  {
    title: "Global Reach",
    desc: "From the streets of Lagos to international ports, our extensive network spans local and global destinations seamlessly.",
    icon: <Globe2 className="w-10 h-10 text-purple-500" />
  }
];

function TfkWhyChooseUs() {
  return (
    <section className="py-24 bg-[#0A0A0A] relative border-t border-[#1F1F1F]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="flex flex-col lg:flex-row gap-16 items-center">
          
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="lg:w-1/3"
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#1F1F1F] border border-[#333] w-fit mb-6">
              <span className="text-xs font-semibold tracking-widest uppercase text-gray-300">Premium Choice</span>
            </div>
            <h2 className="text-4xl lg:text-5xl font-bold text-white mb-6">
              Why Choose <br />
              <span className="text-[#007BFF]">TFK Global?</span>
            </h2>
            <p className="text-gray-400 text-lg mb-8 leading-relaxed">
              We understand that logistics is the backbone of your business. Here is why industry leaders trust us with their most critical deliveries.
            </p>
            <a href="#cta" className="hidden lg:inline-flex items-center gap-2 text-[#FF5722] font-semibold hover:gap-4 transition-all uppercase tracking-wide">
              Book a Shipment <span>→</span>
            </a>
          </motion.div>

          <div className="lg:w-2/3 grid sm:grid-cols-2 gap-6">
            {reasons.map((reason, index) => (
              <motion.div 
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-[#121212] p-8 rounded-2xl border border-gray-800 hover:-translate-y-2 transition-transform duration-300"
              >
                <div className="mb-6">{reason.icon}</div>
                <h3 className="text-xl font-bold text-white mb-3">{reason.title}</h3>
                <p className="text-gray-400 leading-relaxed font-light">{reason.desc}</p>
              </motion.div>
            ))}
          </div>

        </div>

      </div>
    </section>
  );
}

export default TfkWhyChooseUs;
