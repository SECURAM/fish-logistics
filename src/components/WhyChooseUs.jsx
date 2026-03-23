import React from 'react';
import { Target, ShieldCheck, Banknote, Clock } from 'lucide-react';
import { motion } from 'framer-motion';

export default function WhyChooseUs() {
  const points = [
    { icon: <Clock className="w-6 h-6 text-accent" />, title: 'Fast', desc: 'We prioritize speed to meet your deadlines.' },
    { icon: <ShieldCheck className="w-6 h-6 text-accent" />, title: 'Secure', desc: 'Your items are insured and handled carefully.' },
    { icon: <Banknote className="w-6 h-6 text-accent" />, title: 'Affordable', desc: 'Competitive pricing with no hidden charges.' },
    { icon: <Target className="w-6 h-6 text-accent" />, title: 'Reliable', desc: 'Track your deliveries with full transparency.' },
  ];

  return (
    <section id="why-us" className="py-20 lg:py-28 bg-primary text-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row items-center gap-16">
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:w-1/2 space-y-8"
          >
            <h2 className="text-3xl md:text-5xl font-black leading-tight">
              Why Choose <br className="hidden md:block"/> Our Logistics <span className="text-accent underline decoration-4 underline-offset-8">Network?</span>
            </h2>
            <p className="text-xl text-gray-300 font-medium">
              We stand apart from the competition by focusing relentlessly on customer satisfaction, security, and velocity.
            </p>
            <ul className="space-y-6">
              {points.map((pt, idx) => (
                <li key={idx} className="flex items-start space-x-4">
                  <div className="flex-shrink-0 w-12 h-12 bg-white/10 rounded-xl flex items-center justify-center backdrop-blur-sm shadow-inner group-hover:scale-110 transition-transform">
                    {pt.icon}
                  </div>
                  <div>
                    <h4 className="text-xl font-bold">{pt.title}</h4>
                    <p className="text-gray-400 mt-1 leading-relaxed text-lg">{pt.desc}</p>
                  </div>
                </li>
              ))}
            </ul>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="lg:w-1/2 w-full"
          >
            <div className="relative rounded-3xl overflow-hidden shadow-[0_20px_50px_rgba(0,0,0,0.3)]">
              <div className="absolute inset-0 bg-primary/20 bg-blend-multiply z-10 hover:bg-transparent transition-colors duration-500" />
              <img 
                src="https://images.unsplash.com/photo-1593182440959-9d5165b29b59?auto=format&fit=crop&w=1000&q=80" 
                alt="Logistics warehouse" 
                className="w-full h-full object-cover aspect-square md:aspect-auto md:h-[600px] hover:scale-105 transition-transform duration-700"
              />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
