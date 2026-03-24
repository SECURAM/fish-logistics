import React from 'react';
import TfkNavbar from '../components/tfk/TfkNavbar';
import TfkHero from '../components/tfk/TfkHero';
import TfkServices from '../components/tfk/TfkServices';
import TfkCoverage from '../components/tfk/TfkCoverage';
import TfkHowItWorks from '../components/tfk/TfkHowItWorks';
import TfkWhyChooseUs from '../components/tfk/TfkWhyChooseUs';
import TfkCTA from '../components/tfk/TfkCTA';
import TfkFooter from '../components/tfk/TfkFooter';
import TfkWhatsAppButton from '../components/tfk/TfkWhatsAppButton';

function TFKGlobalHome() {
  const tfkInfo = {
    businessName: "TFK Global Express Logistics",
    phone: "08120662963",
    whatsapp: "https://wa.me/2348120662963",
    address: "9 Aremu St, Ilasamaja, Lagos",
    availability: "Open 24 hours"
  };

  return (
    <div className="min-h-screen bg-[#0A0A0A] text-white selection:bg-[#FF5722] selection:text-white font-sans antialiased overflow-x-hidden">
      <TfkNavbar businessName={tfkInfo.businessName} phone={tfkInfo.phone} />
      <main>
        <TfkHero phone={tfkInfo.phone} whatsapp={tfkInfo.whatsapp} />
        <TfkServices />
        <TfkCoverage />
        <TfkHowItWorks />
        <TfkWhyChooseUs />
        <TfkCTA phone={tfkInfo.phone} whatsapp={tfkInfo.whatsapp} />
      </main>
      <TfkFooter 
        businessName={tfkInfo.businessName} 
        phone={tfkInfo.phone} 
        address={tfkInfo.address} 
        availability={tfkInfo.availability}
      />
      <TfkWhatsAppButton whatsapp={tfkInfo.whatsapp} />
    </div>
  );
}

export default TFKGlobalHome;
