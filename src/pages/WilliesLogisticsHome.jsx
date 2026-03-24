import React from 'react';
import WilliesNavbar from '../components/willies/WilliesNavbar';
import WilliesHero from '../components/willies/WilliesHero';
import WilliesServices from '../components/willies/WilliesServices';
import WilliesWhyChooseUs from '../components/willies/WilliesWhyChooseUs';
import WilliesHowItWorks from '../components/willies/WilliesHowItWorks';
import WilliesTestimonials from '../components/willies/WilliesTestimonials';
import WilliesCTA from '../components/willies/WilliesCTA';
import WilliesFooter from '../components/willies/WilliesFooter';
import WilliesWhatsAppButton from '../components/willies/WilliesWhatsAppButton';

function WilliesLogisticsHome() {
  const companyInfo = {
    businessName: "Willies Logistic Hub",
    phone: "08154479618",
    whatsapp: "https://wa.me/2348154479618",
    address: "400 Rd, Festac Town, Lagos",
    availability: "Open 24 hours"
  };

  return (
    <div className="min-h-screen bg-[#FFF5F8] text-gray-800 font-sans antialiased overflow-x-hidden selection:bg-[#F472B6] selection:text-white">
      <WilliesNavbar businessName={companyInfo.businessName} phone={companyInfo.phone} />
      <main>
        <WilliesHero phone={companyInfo.phone} whatsapp={companyInfo.whatsapp} />
        <WilliesServices />
        <WilliesWhyChooseUs />
        <WilliesHowItWorks />
        <WilliesTestimonials />
        <WilliesCTA phone={companyInfo.phone} whatsapp={companyInfo.whatsapp} />
      </main>
      <WilliesFooter 
        businessName={companyInfo.businessName} 
        phone={companyInfo.phone} 
        address={companyInfo.address} 
      />
      <WilliesWhatsAppButton whatsapp={companyInfo.whatsapp} />
    </div>
  );
}

export default WilliesLogisticsHome;
