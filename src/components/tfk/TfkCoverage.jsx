import React from 'react';
import { motion } from 'framer-motion';
import { MapPin, Navigation, Globe2 } from 'lucide-react';

function TfkCoverage() {
  return (
    <section id="coverage" className="py-24 bg-[#0A0A0A] relative border-t border-[#1F1F1F]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl lg:text-5xl font-bold text-white mb-6">
              Boundless <br />
              <span className="text-[#FF5722]">Logistics Coverage</span>
            </h2>
            <p className="text-gray-400 text-lg mb-10 leading-relaxed max-w-lg">
              Whether it's a hyper-local drop in Victoria Island or an international freight shipment, our network operates without borders.
            </p>

            <div className="space-y-8">
              <div className="flex gap-4 items-start group">
                <div className="w-12 h-12 rounded-xl bg-[#1F1F1F] flex items-center justify-center text-[#007BFF] group-hover:bg-[#007BFF] group-hover:text-white transition-colors shrink-0">
                  <MapPin className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="text-xl font-bold text-white mb-1">Lagos Wide Delivery</h4>
                  <p className="text-gray-500 text-sm">Rapid dispatch to all local government areas in Lagos.</p>
                </div>
              </div>
              
              <div className="flex gap-4 items-start group">
                <div className="w-12 h-12 rounded-xl bg-[#1F1F1F] flex items-center justify-center text-[#FF5722] group-hover:bg-[#FF5722] group-hover:text-white transition-colors shrink-0">
                  <Navigation className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="text-xl font-bold text-white mb-1">Nationwide Shipping</h4>
                  <p className="text-gray-500 text-sm">Interstate haulage mapping out 36 states reliably.</p>
                </div>
              </div>

              <div className="flex gap-4 items-start group">
                <div className="w-12 h-12 rounded-xl bg-[#1F1F1F] flex items-center justify-center text-purple-500 group-hover:bg-purple-500 group-hover:text-white transition-colors shrink-0">
                  <Globe2 className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="text-xl font-bold text-white mb-1">Global Delivery Capability</h4>
                  <p className="text-gray-500 text-sm">Export operations to major international hubs.</p>
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="w-full relative h-[500px]"
          >
            {/* Minimalist World Map Illustration using CSS */}
            <div className="absolute inset-0 bg-[#0A0A0A] rounded-3xl border border-[#1F1F1F] overflow-hidden flex items-center justify-center relative">
               <div className="absolute inset-0 opacity-10 bg-[url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0naHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmcnIHdpZHRoPSc2MCcgaGVpZ2h0PSc2MCc+CjxwYXRoIGQ9J001NC4yIDBoLTdoMTR2MTQuMmgtN1YwaHogTTI5LjIgMEgyNHYxNC4yaC00LjdWMGgxMCAgTTQuMiAwaC00Ljd2MTQuMkg0LjJWMGhpIDBNNTQuMiA0NS44aC03djE0LjJoMTRWNDUuOGgtN1Y0NS44eiBNMjkuMiA0NS44SDI0djE0LjJoLTQuN1Y0NS44aDEwIE00LjIgNDUuOGgtNC43djE0Mkg0LjJWNDUuOGhpIDBNNTQuMiA2MGgtN1Y0NS44aDE0VjYwaC03VjYweiBNMjkuMiA2MEgyNFY0NS4yaC00LjdWNjBoMTAgIE00LjIgNjBoLTQuN1Y0NS4yaC00LjJWNjBoenp6JyBmaWxsPSdibGFjaycgZmlsbC1vcGFjaXR5PScwLjQnLz4KPC9zdmc+')]"></div>
               
               {/* Radars */}
               <motion.div 
                 animate={{ scale: [1, 2], opacity: [0.8, 0] }}
                 transition={{ duration: 2, repeat: Infinity }}
                 className="absolute top-1/3 left-1/3 w-8 h-8 rounded-full border border-[#007BFF]"
               />
               <div className="absolute top-[31%] left-[31%] w-3 h-3 bg-[#007BFF] rounded-full shadow-[0_0_15px_#007BFF]" />

               <motion.div 
                 animate={{ scale: [1, 2], opacity: [0.8, 0] }}
                 transition={{ duration: 2, delay: 1, repeat: Infinity }}
                 className="absolute top-1/2 right-1/4 w-12 h-12 rounded-full border border-[#FF5722]"
               />
               <div className="absolute top-[48%] right-[23.5%] w-3 h-3 bg-[#FF5722] rounded-full shadow-[0_0_15px_#FF5722]" />
               
               {/* Abstract connecting lines */}
               <svg className="absolute inset-0 w-full h-full" xmlns="http://www.w3.org/2000/svg">
                 <motion.path 
                    initial={{ pathLength: 0 }}
                    animate={{ pathLength: 1 }}
                    transition={{ duration: 3, repeat: Infinity, repeatType: "reverse" }}
                    d="M 120 180 Q 200 100 350 250" 
                    fill="transparent" 
                    stroke="rgba(255, 255, 255, 0.2)" 
                    strokeWidth="2" 
                    strokeDasharray="4 4"
                  />
               </svg>
            </div>
          </motion.div>
        </div>

      </div>
    </section>
  );
}

export default TfkCoverage;
