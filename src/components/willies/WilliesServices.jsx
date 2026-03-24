import React from 'react';
import { motion } from 'framer-motion';
import { Map, Truck, PackageCheck } from 'lucide-react';

const services = [
  {
    id: 1,
    title: "Local Delivery",
    desc: "Swift and secure door-to-door delivery within Lagos, ensuring your packages arrive the very same day.",
    icon: <Map className="w-8 h-8" />,
    color: "pink"
  },
  {
    id: 2,
    title: "Interstate Shipping",
    desc: "Seamless logistics infrastructure connecting Lagos to other states with absolute reliability and care.",
    icon: <Truck className="w-8 h-8" />,
    color: "purple"
  },
  {
    id: 3,
    title: "Special Handling",
    desc: "White-glove service for fragile, high-value, or sensitive items that require extra love and attention.",
    icon: <PackageCheck className="w-8 h-8" />,
    color: "pink"
  }
];

function WilliesServices() {
  return (
    <section id="services" className="py-24 bg-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-bold text-gray-800 mb-4"
          >
            Our Delivery <span className="text-[#F472B6]">Services</span> ✨
          </motion.h2>
          <p className="text-gray-500 max-w-2xl mx-auto text-lg leading-relaxed">
            We handle every package with the utmost care, offering a range of services tailored to your specific logistics needs.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <motion.div
              key={service.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.15 }}
              className="bg-white rounded-[2rem] p-8 shadow-[0_8px_30px_rgba(244,114,182,0.08)] hover:shadow-[0_20px_40px_rgba(244,114,182,0.15)] transition-all duration-300 border border-pink-50 hover:-translate-y-2 group"
            >
              <div className={`w-16 h-16 rounded-2xl flex items-center justify-center mb-6 transition-transform duration-300 group-hover:scale-110 shadow-sm ${
                  service.color === 'pink' 
                  ? 'bg-pink-100 text-[#F472B6]' 
                  : 'bg-purple-100 text-[#A78BFA]'
                }`}
              >
                {service.icon}
              </div>
              
              <h3 className="text-2xl font-bold text-gray-800 mb-3">{service.title}</h3>
              <p className="text-gray-500 leading-relaxed font-normal">{service.desc}</p>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}

export default WilliesServices;
