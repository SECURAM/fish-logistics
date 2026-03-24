import React from 'react';
import Navbar from '../components/Navbar';
import Hero from '../components/Hero';
import TrustBar from '../components/TrustBar';
import Services from '../components/Services';
import HowItWorks from '../components/HowItWorks';
import WhyChooseUs from '../components/WhyChooseUs';
import Reviews from '../components/Reviews';
import CTA from '../components/CTA';
import Footer from '../components/Footer';
import WhatsAppButton from '../components/WhatsAppButton';

function FishLogisticsHome() {
  const companyInfo = {
    businessName: "Fish Logistics Lagos",
    phone: "08025273412",
    whatsapp: "https://wa.me/2348025273412",
    address: "No 35 Lateef Salami St, Ajao Estate, Lagos"
  };

  return (
    <div className="min-h-screen bg-white">
      <Navbar businessName={companyInfo.businessName} phone={companyInfo.phone} />
      <main>
        <Hero phone={companyInfo.phone} whatsapp={companyInfo.whatsapp} />
        <TrustBar />
        <Services />
        <HowItWorks />
        <WhyChooseUs />
        <Reviews />
        <CTA phone={companyInfo.phone} whatsapp={companyInfo.whatsapp} />
      </main>
      <Footer 
        businessName={companyInfo.businessName} 
        phone={companyInfo.phone} 
        address={companyInfo.address} 
      />
      <WhatsAppButton whatsapp={companyInfo.whatsapp} />
    </div>
  );
}

export default FishLogisticsHome;
