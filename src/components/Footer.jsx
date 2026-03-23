import React from 'react';
import { MapPin, Phone, Mail, Instagram, Facebook, Twitter } from 'lucide-react';

export default function Footer({ businessName, phone, address }) {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-primary text-gray-300 py-12 lg:py-16 relative overflow-hidden">
      <div className="absolute inset-0 bg-black/40 mix-blend-multiply" />
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 lg:gap-8">
          
          <div className="space-y-6">
            <a href="#" className="flex items-center space-x-2 text-2xl font-black text-white">
              <span className="bg-accent text-white p-2 rounded-xl text-xl shadow-lg">FL</span>
              <span>{businessName}</span>
            </a>
            <p className="text-gray-400 max-w-xs leading-relaxed font-medium">
              Premium logistics and delivery services focused on speed, security, and reliability across Lagos and beyond.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-accent hover:text-white transition-colors">
                <Facebook className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-accent hover:text-white transition-colors">
                <Instagram className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-accent hover:text-white transition-colors">
                <Twitter className="w-5 h-5" />
              </a>
            </div>
          </div>

          <div>
            <h4 className="text-white text-xl font-bold mb-6">Quick Links</h4>
            <ul className="space-y-4 font-medium">
              <li><a href="#home" className="hover:text-accent transition-colors flex items-center before:content-[''] before:w-2 before:h-2 before:bg-accent before:rounded-full before:mr-3 before:opacity-0 hover:before:opacity-100 before:transition-opacity">Home</a></li>
              <li><a href="#services" className="hover:text-accent transition-colors flex items-center before:content-[''] before:w-2 before:h-2 before:bg-accent before:rounded-full before:mr-3 before:opacity-0 hover:before:opacity-100 before:transition-opacity">Services</a></li>
              <li><a href="#how-it-works" className="hover:text-accent transition-colors flex items-center before:content-[''] before:w-2 before:h-2 before:bg-accent before:rounded-full before:mr-3 before:opacity-0 hover:before:opacity-100 before:transition-opacity">How it Works</a></li>
              <li><a href="#why-us" className="hover:text-accent transition-colors flex items-center before:content-[''] before:w-2 before:h-2 before:bg-accent before:rounded-full before:mr-3 before:opacity-0 hover:before:opacity-100 before:transition-opacity">Why Choose Us</a></li>
              <li><a href="#reviews" className="hover:text-accent transition-colors flex items-center before:content-[''] before:w-2 before:h-2 before:bg-accent before:rounded-full before:mr-3 before:opacity-0 hover:before:opacity-100 before:transition-opacity">Reviews</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white text-xl font-bold mb-6">Contact Info</h4>
            <ul className="space-y-5 font-medium">
              <li className="flex items-start">
                <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center mr-4 flex-shrink-0">
                  <MapPin className="w-5 h-5 text-accent" />
                </div>
                <span className="mt-2">{address}</span>
              </li>
              <li className="flex items-center">
                <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center mr-4 flex-shrink-0">
                  <Phone className="w-5 h-5 text-accent" />
                </div>
                <a href={`tel:${phone}`} className="hover:text-accent transition-colors">{phone}</a>
              </li>
              <li className="flex items-center">
                <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center mr-4 flex-shrink-0">
                  <Mail className="w-5 h-5 text-accent" />
                </div>
                <a href="mailto:info@logistics.com" className="hover:text-accent transition-colors">info@{businessName.toLowerCase().replace(/\s+/g, '')}.com</a>
              </li>
            </ul>
          </div>
          
        </div>

        <div className="border-t border-white/10 mt-16 pt-8 flex flex-col md:flex-row justify-between items-center text-sm font-medium">
          <p className="text-gray-400">
            &copy; {currentYear} {businessName}. All rights reserved.
          </p>
          <div className="flex space-x-6 mt-4 md:mt-0">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
