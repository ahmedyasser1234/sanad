
import React, { useEffect } from 'react';
import Header from './Header.tsx';
import Hero from './Hero.tsx';
import Footer from './Footer.tsx';
import ChatAssistant from './ChatAssistant.tsx';
import SanadServicesContent from './SanadServicesContent.tsx';

interface SanadServicesPageProps {
  lang: 'ar' | 'en';
  setLang: (lang: 'ar' | 'en') => void;
}

const SanadServicesPage: React.FC<SanadServicesPageProps> = ({ lang, setLang }) => {
  
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const content = {
      ar: {
          heroWelcome: 'خدمات سند',
          heroTitle: 'نحن هنا لخدمتك.. منصة متكاملة للطلبات، الاقتراحات، والشكاوي لضمان أفضل تجربة جامعية.',
      },
      en: {
          heroWelcome: 'Sanad Services',
          heroTitle: 'We are here to serve you.. an integrated platform for requests, suggestions, and complaints to ensure the best university experience.',
      }
  };
  
  const t = content[lang];

  return (
    <div className="flex flex-col relative font-sans">
      <Header lang={lang} setLang={setLang} />
      <Hero lang={lang} customTitle={t.heroTitle} customWelcome={t.heroWelcome} />
      
      <main className="flex-grow">
        <SanadServicesContent lang={lang} />
      </main>

      <ChatAssistant lang={lang} />
      <Footer lang={lang} />
    </div>
  );
};

export default SanadServicesPage;
