import React from 'react';
import { motion } from 'framer-motion';
import { Bike, Truck, Plane } from 'lucide-react';

const services = [
  {
    id: 1,
    title: "Local Bike Delivery",
    desc: "Fast and nimble dispatch bikes across the entire Lagos metropolis.",
    icon: <Bike className="w-8 h-8" />
  },
  {
    id: 2,
    title: "Interstate Shipping",
    desc: "Secure freight forwarding and haulage across all Nigerian states.",
    icon: <Truck className="w-8 h-8" />
  },
  {
    id: 3,
    title: "International Delivery",
    desc: "Global reach with reliable air and sea freight logistics solutions.",
    icon: <Plane className="w-8 h-8" />
  }
];

function TfkServices() {
  return (
    <section id="services" className="py-24 bg-[#050505] relative overflow-hidden">
      {/* Decorative Blur */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-[#FF5722] mix-blend-screen filter blur-[200px] opacity-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-bold text-white mb-4"
          >
            Our Core <span className="text-[#007BFF]">Services</span>
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-gray-400 max-w-2xl mx-auto text-lg"
          >
            We deploy multiple modalities to ensure your cargo reaches its destination exactly when it should.
          </motion.p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <motion.div
              key={service.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.15 }}
              className="group relative bg-[#121212] rounded-2xl p-8 border border-gray-800 hover:border-[#FF5722]/50 transition-all duration-300 hover:shadow-[0_0_30px_rgba(255,87,34,0.1)] overflow-hidden"
            >
              {/* Card Hover Glow */}
              <div className="absolute -inset-2 bg-gradient-to-br from-[#FF5722]/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 blur-xl pointer-events-none" />
              
              <div className="relative z-10">
                <div className="w-16 h-16 rounded-2xl bg-[#1A1A1A] flex items-center justify-center text-[#007BFF] mb-6 group-hover:text-[#FF5722] group-hover:scale-110 transition-all duration-300">
                  {service.icon}
                </div>
                <h3 className="text-2xl font-bold text-white mb-3">{service.title}</h3>
                <p className="text-gray-400 leading-relaxed font-light">{service.desc}</p>
                
                <div className="mt-8 flex items-center text-[#FF5722] font-semibold opacity-0 group-hover:opacity-100 transform translate-y-2 group-hover:translate-y-0 transition-all duration-300">
                  Learn more <span className="ml-2">→</span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default TfkServices;
