import React, { useState } from 'react';
import { Menu, X, Phone } from 'lucide-react';

export default function Navbar({ businessName, phone }) {
  const [isOpen, setIsOpen] = useState(false);

  const links = [
    { name: 'Services', href: '#services' },
    { name: 'How It Works', href: '#how-it-works' },
    { name: 'Why Us', href: '#why-us' },
    { name: 'Reviews', href: '#reviews' },
  ];

  return (
    <nav className="fixed w-full bg-white shadow-sm z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-20 items-center">
          <div className="flex-shrink-0 flex items-center">
            <a href="#" className="flex items-center space-x-2 text-2xl font-black text-primary hover:text-accent transition-colors">
              <span className="bg-primary text-white p-1.5 rounded-lg text-lg">FL</span>
              <span>{businessName}</span>
            </a>
          </div>
          
          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-8">
            {links.map((link) => (
              <a key={link.name} href={link.href} className="text-gray-700 hover:text-accent font-semibold transition-colors">
                {link.name}
              </a>
            ))}
            <a href={`tel:${phone}`} className="flex items-center bg-primary text-white px-6 py-2.5 rounded-full font-bold shadow-md hover:bg-primary/90 hover:shadow-lg hover:-translate-y-0.5 transition-all">
              <Phone className="w-4 h-4 mr-2" />
              Call Now
            </a>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden flex items-center">
            <button onClick={() => setIsOpen(!isOpen)} className="text-primary focus:outline-none p-2 bg-gray-50 rounded-lg">
              {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-white border-t border-gray-100 shadow-xl absolute w-full pb-4 z-40">
          <div className="px-4 pt-4 pb-3 space-y-2 sm:px-6">
            {links.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="block px-4 py-3 text-lg font-semibold text-gray-800 hover:text-accent hover:bg-gray-50 rounded-lg"
                onClick={() => setIsOpen(false)}
              >
                {link.name}
              </a>
            ))}
            <a href={`tel:${phone}`} className="flex items-center justify-center px-4 py-3 mt-4 text-center bg-primary text-white rounded-xl font-bold text-lg shadow-md">
              <Phone className="w-5 h-5 mr-2" />
              {phone}
            </a>
          </div>
        </div>
      )}
    </nav>
  );
}
