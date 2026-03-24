import React, { useState, useEffect } from 'react';
import { Menu, X, Heart } from 'lucide-react';

function WilliesNavbar({ businessName, phone }) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`fixed w-full z-50 transition-all duration-300 ${isScrolled ? 'bg-white/90 backdrop-blur-md shadow-sm py-4' : 'bg-transparent py-6'}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center">
          
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#F472B6] to-[#A78BFA] flex items-center justify-center text-white shadow-md">
              <Heart className="w-5 h-5 fill-current" />
            </div>
            <span className="text-xl md:text-2xl font-bold tracking-tight text-gray-800">
              Willies <span className="text-[#F472B6]">Logistic</span>
            </span>
          </div>
          
          <div className="hidden md:flex items-center space-x-8">
            <a href="#services" className="text-gray-600 hover:text-[#F472B6] transition-colors font-medium">Services</a>
            <a href="#why-us" className="text-gray-600 hover:text-[#F472B6] transition-colors font-medium">Why Us</a>
            <a href="#how-it-works" className="text-gray-600 hover:text-[#F472B6] transition-colors font-medium">How it Works</a>
            <a href={`tel:${phone}`} className="bg-gradient-to-r from-[#F472B6] to-[#A78BFA] hover:opacity-90 text-white px-8 py-3 rounded-full font-medium transition-all shadow-md hover:shadow-lg transform hover:-translate-y-0.5">
              Call Now
            </a>
          </div>

          <div className="md:hidden flex items-center">
            <button onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)} className="text-gray-800 hover:text-[#F472B6] transition-colors">
              {isMobileMenuOpen ? <X className="w-7 h-7" /> : <Menu className="w-7 h-7" />}
            </button>
          </div>
        </div>
      </div>

      {isMobileMenuOpen && (
        <div className="md:hidden bg-white/95 backdrop-blur-md border-t border-pink-100 absolute w-full left-0 top-full">
          <div className="px-4 pt-2 pb-6 space-y-1 shadow-lg">
            <a href="#services" onClick={() => setIsMobileMenuOpen(false)} className="block px-3 py-4 font-medium text-gray-600 hover:text-[#F472B6] hover:bg-pink-50 rounded-xl">Services</a>
            <a href="#why-us" onClick={() => setIsMobileMenuOpen(false)} className="block px-3 py-4 font-medium text-gray-600 hover:text-[#F472B6] hover:bg-pink-50 rounded-xl">Why Choose Us</a>
            <a href="#how-it-works" onClick={() => setIsMobileMenuOpen(false)} className="block px-3 py-4 font-medium text-gray-600 hover:text-[#F472B6] hover:bg-pink-50 rounded-xl">How it Works</a>
            <div className="pt-4 px-3">
              <a href={`tel:${phone}`} className="block w-full text-center bg-gradient-to-r from-[#F472B6] to-[#A78BFA] text-white px-4 py-3 rounded-full font-medium shadow-md">Call: {phone}</a>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
}

export default WilliesNavbar;
