import React from 'react';
import { Heart } from 'lucide-react';

function WilliesFooter({ businessName, phone, address }) {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-pink-50 text-gray-700 py-16 border-t border-pink-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid md:grid-cols-3 gap-12 mb-12">
          
          <div className="col-span-1">
            <div className="flex items-center gap-2 mb-6 text-gray-800">
              <div className="w-8 h-8 rounded-full bg-gradient-to-br from-[#F472B6] to-[#A78BFA] flex items-center justify-center text-white">
                <Heart className="w-4 h-4 fill-current" />
              </div>
              <span className="text-xl md:text-2xl font-bold tracking-tight">
                Willies <span className="text-[#F472B6]">Logistic</span>
              </span>
            </div>
            <p className="text-sm leading-relaxed mb-6 max-w-sm text-gray-500">
              Bringing a soft, caring approach to professional logistics. Your packages are safe with us.
            </p>
            <div className="inline-block px-4 py-1.5 bg-gradient-to-r from-pink-100 to-purple-100 text-[#F472B6] text-sm font-semibold rounded-full border border-pink-200 shadow-sm">
              Open 24 hours
            </div>
          </div>

          <div>
            <h4 className="text-[#A78BFA] font-bold mb-6 uppercase tracking-wider text-sm">Contact Us</h4>
            <ul className="space-y-4 text-sm text-gray-500">
              <li>
                <span className="block text-gray-400 mb-1 text-xs uppercase tracking-wider">Address</span>
                <span className="font-medium text-gray-700">{address}</span>
              </li>
              <li>
                <span className="block text-gray-400 mb-1 text-xs uppercase tracking-wider">Phone</span>
                <a href={`tel:${phone}`} className="text-[#F472B6] hover:text-[#A78BFA] transition-colors font-medium text-lg">{phone}</a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-[#A78BFA] font-bold mb-6 uppercase tracking-wider text-sm">Quick Links</h4>
            <ul className="space-y-4 text-sm font-medium">
              <li><a href="#services" className="hover:text-[#F472B6] transition-colors">Our Services</a></li>
              <li><a href="#how-it-works" className="hover:text-[#F472B6] transition-colors">How Delivery Works</a></li>
              <li><a href="#why-us" className="hover:text-[#F472B6] transition-colors">Why Choose Us</a></li>
              <li><a href="#" className="hover:text-[#F472B6] transition-colors">Privacy Policy</a></li>
            </ul>
          </div>

        </div>

        <div className="border-t border-pink-200/60 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-gray-400">
          <p>&copy; {currentYear} {businessName}. All rights reserved.</p>
          <p className="font-light flex items-center gap-1">
            Delivered with <Heart className="w-4 h-4 text-[#F472B6] fill-current" /> across everywhere.
          </p>
        </div>

      </div>
    </footer>
  );
}

export default WilliesFooter;
