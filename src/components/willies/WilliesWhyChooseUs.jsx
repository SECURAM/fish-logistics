import React from 'react';
import { motion } from 'framer-motion';
import { HeartHandshake, ShieldCheck, Clock, Wallet } from 'lucide-react';

const reasons = [
  {
    title: "Customer First",
    desc: "Your satisfaction and peace of mind are our absolute top priorities.",
    icon: <HeartHandshake className="w-8 h-8 text-[#F472B6]" />
  },
  {
    title: "Safe Handling",
    desc: "Professional and delicate handling of all packages, big or small.",
    icon: <ShieldCheck className="w-8 h-8 text-[#A78BFA]" />
  },
  {
    title: "Fast & Reliable",
    desc: "Prompt pickups and precise delivery timelines you can always depend on.",
    icon: <Clock className="w-8 h-8 text-[#F472B6]" />
  },
  {
    title: "Affordable Pricing",
    desc: "Premium logistics services structured to be friendly on your pocket.",
    icon: <Wallet className="w-8 h-8 text-[#A78BFA]" />
  }
];

function WilliesWhyChooseUs() {
  return (
    <section id="why-us" className="py-24 bg-[#FFF5F8] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="flex flex-col lg:flex-row gap-16 items-center">
          
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="lg:w-1/2"
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white border border-pink-100 mb-6 shadow-sm">
              <span className="text-sm font-semibold tracking-wide text-[#F472B6]">Trust & Reliability</span>
            </div>
            
            <h2 className="text-4xl lg:text-5xl font-bold text-gray-800 mb-6 leading-tight">
              A Company That Actually <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#F472B6] to-[#A78BFA]">Cares About You</span>
            </h2>
            
            <p className="text-gray-500 text-lg mb-8 leading-relaxed max-w-lg">
              We know that behind every package is a promise. We treat your deliveries with the emotional intelligence and professional urgency they deserve.
            </p>
            
            <div className="flex gap-4">
              <div className="flex items-center -space-x-4">
                <div className="w-12 h-12 rounded-full border-4 border-[#FFF5F8] bg-pink-200"></div>
                <div className="w-12 h-12 rounded-full border-4 border-[#FFF5F8] bg-purple-200"></div>
                <div className="w-12 h-12 rounded-full border-4 border-[#FFF5F8] bg-pink-300"></div>
                <div className="w-12 h-12 rounded-full border-4 border-[#FFF5F8] bg-white flex items-center justify-center text-xs font-bold text-[#F472B6] shadow-sm">+5k</div>
              </div>
              <div className="flex flex-col justify-center">
                <span className="font-bold text-gray-800">Trusted by thousands</span>
                <span className="text-sm text-gray-500">of businesses in Lagos</span>
              </div>
            </div>
          </motion.div>

          <div className="lg:w-1/2 grid sm:grid-cols-2 gap-6 w-full">
            {reasons.map((reason, index) => (
              <motion.div 
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-white p-8 rounded-[2rem] shadow-[0_4px_20px_rgba(244,114,182,0.05)] hover:shadow-[0_10px_30px_rgba(244,114,182,0.1)] border border-transparent hover:border-pink-50 transition-all duration-300"
              >
                <div className="w-14 h-14 rounded-full bg-pink-50 flex items-center justify-center mb-6">
                  {reason.icon}
                </div>
                <h3 className="text-xl font-bold text-gray-800 mb-3">{reason.title}</h3>
                <p className="text-gray-500 leading-relaxed text-sm">{reason.desc}</p>
              </motion.div>
            ))}
          </div>

        </div>
      </div>
    </section>
  );
}

export default WilliesWhyChooseUs;
