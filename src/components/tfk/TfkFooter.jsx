import React from 'react';
import { Globe } from 'lucide-react';

function TfkFooter({ businessName, phone, address, availability }) {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#050505] text-gray-400 py-16 border-t border-[#1F1F1F]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid md:grid-cols-3 gap-12 mb-12">
          
          <div className="col-span-1">
            <div className="flex items-center gap-2 mb-6 text-white">
              <Globe className="w-8 h-8 text-[#FF5722]" />
              <span className="text-xl md:text-2xl font-bold tracking-tight">
                TFK <span className="text-[#FF5722]">GLOBAL</span>
              </span>
            </div>
            <p className="text-sm leading-relaxed mb-6 max-w-sm">
              Premium logistics solutions connecting Lagos securely to the rest of the world. Fast, reliable, and trackable.
            </p>
            <div className="inline-block px-3 py-1 bg-green-500/10 text-green-500 text-sm font-semibold rounded-full border border-green-500/20">
              {availability}
            </div>
          </div>

          <div>
            <h4 className="text-white font-bold mb-6 uppercase tracking-wider text-sm">Contact Details</h4>
            <ul className="space-y-4 text-sm">
              <li>
                <span className="block text-gray-500 mb-1">Address</span>
                <span className="text-gray-300">{address}</span>
              </li>
              <li>
                <span className="block text-gray-500 mb-1">Phone Line</span>
                <a href={`tel:${phone}`} className="text-white hover:text-[#FF5722] transition-colors font-medium">{phone}</a>
              </li>
              <li>
                <span className="block text-gray-500 mb-1">Email</span>
                <a href="mailto:info@tfkglobal.com" className="text-white hover:text-[#FF5722] transition-colors font-medium">info@tfkglobal.com</a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-bold mb-6 uppercase tracking-wider text-sm">Quick Links</h4>
            <ul className="space-y-4 text-sm">
              <li><a href="#services" className="hover:text-[#FF5722] transition-colors">Logistics Services</a></li>
              <li><a href="#coverage" className="hover:text-[#FF5722] transition-colors">Our Coverage</a></li>
              <li><a href="#how-it-works" className="hover:text-[#FF5722] transition-colors">How It Works</a></li>
              <li><a href="#" className="hover:text-[#FF5722] transition-colors">Terms of Service</a></li>
            </ul>
          </div>

        </div>

        <div className="border-t border-[#1F1F1F] pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-sm">
          <p>&copy; {currentYear} {businessName}. All rights reserved.</p>
          <p className="font-light text-gray-500">Engineered for speed and reliability.</p>
        </div>

      </div>
    </footer>
  );
}

export default TfkFooter;
