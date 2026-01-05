import React from 'react';
import { Instagram, Twitter, MessageCircle, Music2 } from 'lucide-react';
import { Link } from 'react-router-dom';

interface FooterProps {
    lang: 'ar' | 'en';
}

const FOOTER_DECORATION_IMAGE = "/images/Asset 14@2x.png";

const Footer: React.FC<FooterProps> = ({ lang }) => {
  const content = {
      ar: {
          links: [
              { label: 'الرئيسية', path: '/' },
              { label: 'رحلة القبول', path: '/admissions' },
              { label: 'رحلة الحياة الجامعية', path: '/university-life' },
              { label: 'رحلة المنح الدراسية والحلول المالية', path: '/scholarships-journey' },
              { label: 'رحلة الأكاديمية', path: '/academic-journey' },
              { label: 'رحلة قيمية', path: '/values-journey' },
              { label: 'خدمـــاتي', path: '/#services-section' },
              { label: 'خدمات سند', path: '/#sanad-services-section' }
          ],
          title: 'مركز سند',
          subtitle: 'لرعاية الطلاب المستفيدين',
          desc: 'مركز سند نموذجاً رائداً في رعاية وتمكين المستفيدين بالجامعة.'
      },
      en: {
          links: [
              { label: 'Home', path: '/' },
              { label: 'Admissions Journey', path: '/admissions' },
              { label: 'University Life Journey', path: '/university-life' },
              { label: 'Scholarships & Financial Solutions', path: '/scholarships-journey' },
              { label: 'Academic Journey', path: '/academic-journey' },
              { label: 'Values Journey', path: '/values-journey' },
              { label: 'My Services', path: '/#services-section' },
              { label: 'Sanad Services', path: '/#sanad-services-section' }
          ],
          title: 'Sanad Center',
          subtitle: 'Student Care & Support',
          desc: 'Sanad Center is a pioneering model in caring for and empowering beneficiaries at the university.'
      }
  };

  const t = content[lang];

  const handleLinkClick = (path: string) => {
    if (path.includes('#')) {
      const id = path.split('#')[1];
      const element = document.getElementById(id);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
      }
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const SocialLinks = () => (
    <>
        <a href="https://twitter.com" target="_blank" rel="noreferrer" className="w-10 h-10 md:w-14 md:h-14 bg-white rounded-full flex items-center justify-center text-[#9b8bd9] hover:scale-110 transition-transform shadow-lg">
             <Twitter className="w-5 h-5 md:w-7 md:h-7 fill-current" />
        </a>
        <a href="https://tiktok.com" target="_blank" rel="noreferrer" className="w-10 h-10 md:w-14 md:h-14 bg-white rounded-full flex items-center justify-center text-[#9b8bd9] hover:scale-110 transition-transform shadow-lg">
            <Music2 className="w-5 h-5 md:w-7 md:h-7" />
        </a>
        <a href="https://instagram.com" target="_blank" rel="noreferrer" className="w-10 h-10 md:w-14 md:h-14 bg-white rounded-full flex items-center justify-center text-[#9b8bd9] hover:scale-110 transition-transform shadow-lg">
            <Instagram className="w-5 h-5 md:w-7 md:h-7" />
        </a>
        <a href="https://wa.me/yournumber" target="_blank" rel="noreferrer" className="w-10 h-10 md:w-14 md:h-14 bg-white rounded-full flex items-center justify-center text-[#9b8bd9] hover:scale-110 transition-transform shadow-lg">
             <MessageCircle className="w-5 h-5 md:w-7 md:h-7 fill-current" />
        </a>
    </>
  );

  return (
    <footer id="main-footer" className="relative w-full bg-[#9b8bd9] text-white pt-6 pb-4 md:pt-16 md:pb-12 overflow-visible z-0 rounded-t-[50px] md:rounded-t-[100px]">
        <div className="container mx-auto px-6 md:px-20 relative z-10">
            <div className="flex flex-col md:flex-row justify-between items-center md:items-start gap-6 md:gap-4">
                
                {/* 1. Decoration Image - Order 1 on mobile */}
                <div className="order-1 md:order-3 md:w-1/3 flex flex-col items-center md:items-end">
                    <div className="mb-2 md:-mt-24 relative z-20">
                         <img src={FOOTER_DECORATION_IMAGE} alt="Decoration" className="w-24 md:w-56 h-auto object-contain drop-shadow-xl hover:scale-105 transition-transform duration-500" />
                    </div>
                    {/* Social icons for desktop only in this column */}
                    <div className={`hidden md:flex flex-col gap-5 items-center ${lang === 'ar' ? 'md:items-end' : 'md:items-start'}`}>
                        <SocialLinks />
                    </div>
                </div>

                {/* 2. Navigation Links - Order 2 on mobile */}
                <div className={`w-full md:w-1/3 text-center order-2 md:order-1 ${lang === 'ar' ? 'md:text-right' : 'md:text-left'}`}>
                    <ul className="space-y-2 md:space-y-4 text-sm md:text-xl font-bold">
                        {t.links.map((link, idx) => (
                             <li key={idx}>
                                <Link 
                                    to={link.path} 
                                    onClick={() => handleLinkClick(link.path)}
                                    className="hover:opacity-80 transition-opacity inline-block"
                                >
                                    {link.label}
                                </Link>
                             </li>
                        ))}
                    </ul>
                </div>

                {/* 3. CENTER SECTION - Order 3 on mobile */}
                <div className="w-full md:w-1/3 text-center order-3 md:order-2 md:mt-0 flex flex-col items-center">
                    <h2 className="text-2xl md:text-6xl font-black mb-1 md:mb-2 tracking-wide">{t.title}</h2>
                    <p className="text-sm md:text-2xl font-bold mb-3 md:mb-8 opacity-90">{t.subtitle}</p>
                    <p className="text-xs md:text-2xl leading-relaxed md:leading-loose font-medium opacity-95 max-w-sm mx-auto mb-2 md:mb-0">
                        {t.desc}
                    </p>
                </div>

                {/* 4. Social Icons - Mobile Only - Order 4 on mobile */}
                <div className="order-4 md:hidden flex gap-3 items-center justify-center py-2">
                    <SocialLinks />
                </div>

            </div>
        </div>
    </footer>
  );
};

export default Footer;