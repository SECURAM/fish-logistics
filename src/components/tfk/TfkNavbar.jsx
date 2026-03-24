import React, { useState, useEffect } from 'react';
import { Menu, X, Globe } from 'lucide-react';

function TfkNavbar({ businessName, phone }) {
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
    <nav className={`fixed w-full z-50 transition-all duration-300 ${isScrolled ? 'bg-[#0A0A0A]/90 backdrop-blur-md shadow-lg py-4' : 'bg-transparent py-6'}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center">
          <div className="flex items-center gap-2">
            <Globe className="w-8 h-8 text-[#FF5722]" />
            <span className="text-xl md:text-2xl font-bold tracking-tight text-white">
              TFK <span className="text-[#FF5722]">GLOBAL</span>
            </span>
          </div>
          
          <div className="hidden md:flex items-center space-x-8">
            <a href="#services" className="text-gray-300 hover:text-[#FF5722] transition-colors text-sm font-medium tracking-wide uppercase">Services</a>
            <a href="#coverage" className="text-gray-300 hover:text-[#FF5722] transition-colors text-sm font-medium tracking-wide uppercase">Coverage</a>
            <a href="#how-it-works" className="text-gray-300 hover:text-[#FF5722] transition-colors text-sm font-medium tracking-wide uppercase">How it Works</a>
            <a href={`tel:${phone}`} className="bg-[#007BFF] hover:bg-[#0056b3] text-white px-6 py-2.5 rounded-full font-medium transition-all transform hover:scale-105 shadow-[0_0_15px_rgba(0,123,255,0.5)]">
              Call Now
            </a>
          </div>

          <div className="md:hidden flex items-center">
            <button onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)} className="text-white hover:text-[#FF5722] transition-colors">
              {isMobileMenuOpen ? <X className="w-7 h-7" /> : <Menu className="w-7 h-7" />}
            </button>
          </div>
        </div>
      </div>

      {isMobileMenuOpen && (
        <div className="md:hidden bg-[#0A0A0A] border-t border-[#1F1F1F] absolute w-full left-0 top-full">
          <div className="px-4 pt-2 pb-6 space-y-1 shadow-2xl">
            <a href="#services" onClick={() => setIsMobileMenuOpen(false)} className="block px-3 py-4 text-base font-medium text-gray-300 hover:text-[#FF5722] border-b border-[#1F1F1F]">Services</a>
            <a href="#coverage" onClick={() => setIsMobileMenuOpen(false)} className="block px-3 py-4 text-base font-medium text-gray-300 hover:text-[#FF5722] border-b border-[#1F1F1F]">Coverage</a>
            <a href="#how-it-works" onClick={() => setIsMobileMenuOpen(false)} className="block px-3 py-4 text-base font-medium text-gray-300 hover:text-[#FF5722] border-b border-[#1F1F1F]">How it Works</a>
            <div className="pt-4">
              <a href={`tel:${phone}`} className="block w-full text-center bg-[#007BFF] text-white px-4 py-3 rounded-md font-medium">Call Us: {phone}</a>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
}

export default TfkNavbar;
