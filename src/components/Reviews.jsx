import React from 'react';
import { Star, Quote } from 'lucide-react';
import { motion } from 'framer-motion';

export default function Reviews() {
  const reviews = [
    {
      name: "Chioma Adeyemi",
      role: "Small Business Owner",
      text: "Since I started using their logistics service, my customer complaints about late deliveries have dropped to zero. Truly reliable!",
      rating: 5
    },
    {
      name: "Emeka Okafor",
      role: "E-commerce Merchant",
      text: "The pickup and drop-off process is incredibly smooth. The riders are professional and the tracking gives me peace of mind.",
      rating: 5
    },
    {
      name: "Sarah Johnson",
      role: "Individual Customer",
      text: "I needed a package delivered urgently across Lagos and they delivered within hours. Highly recommended for fast logistics.",
      rating: 5
    }
  ];

  return (
    <section id="reviews" className="py-20 lg:py-28 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl md:text-5xl font-black text-gray-900 mb-6"
          >
            What Our <span className="text-accent">Customers</span> Say
          </motion.h2>
          <p className="text-xl text-gray-600 font-medium">Don't just take our word for it. Here is what people are saying about our deliveries.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 cursor-default">
          {reviews.map((review, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.2 }}
              className="bg-white p-8 rounded-3xl shadow-sm hover:shadow-xl transition-shadow border border-gray-100 relative group"
            >
              <Quote className="absolute top-6 right-6 w-12 h-12 text-gray-50 group-hover:text-accent/10 transition-colors" />
              <div className="flex space-x-1 mb-6">
                {[...Array(review.rating)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 text-yellow-400 fill-yellow-400" />
                ))}
              </div>
              <p className="text-gray-700 text-lg mb-8 relative z-10 font-medium leading-relaxed">"{review.text}"</p>
              <div className="flex items-center space-x-4">
                <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center text-primary font-bold text-xl">
                  {review.name.charAt(0)}
                </div>
                <div>
                  <h4 className="font-bold text-gray-900">{review.name}</h4>
                  <p className="text-gray-500 text-sm">{review.role}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
