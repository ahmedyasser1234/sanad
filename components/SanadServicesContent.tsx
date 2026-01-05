import React from 'react';
import { Calendar, Lightbulb, AlertCircle, MessageSquare, FileText } from 'lucide-react';
import SanadCharacter from './SanadCharacter.tsx';
import { useNavigate } from 'react-router-dom';

interface SanadServicesContentProps {
  lang: 'ar' | 'en';
}

const SanadServicesContent: React.FC<SanadServicesContentProps> = ({ lang }) => {
  const navigate = useNavigate();
  
  const content = {
    ar: {
      title: 'خدمات سند الإلكترونية',
      description: 'اختر الخدمة المطلوبة وسنقوم بمعالجة طلبك في أسرع وقت ممكن.',
      items: [
        { 
          title: 'طلب موعد', 
          desc: 'حجز موعد لمراجعة الإدارات الجامعية أو الاستشارة الأكاديمية.', 
          icon: Calendar,
          path: '/service/appointment',
          color: 'text-blue-600',
          bg: 'bg-blue-50'
        },
        { 
          title: 'الاقتراحات', 
          desc: 'شاركنا أفكارك لتطوير الخدمات وتحسين البيئة الجامعية.', 
          icon: Lightbulb,
          path: '/service/suggestion',
          color: 'text-amber-600',
          bg: 'bg-amber-50'
        },
        { 
          title: 'الشكاوي', 
          desc: 'نظام إلكتروني لمتابعة ومعالجة الملاحظات والشكاوي بخصوصية تامة.', 
          icon: AlertCircle,
          path: '/service/complaint',
          color: 'text-rose-600',
          bg: 'bg-rose-50'
        },
        { 
          title: 'الاستفسارات', 
          desc: 'هل لديك سؤال؟ تواصل معنا للحصول على إجابات سريعة ودقيقة.', 
          icon: MessageSquare,
          path: '/service/inquiry',
          color: 'text-indigo-600',
          bg: 'bg-indigo-50'
        },
        { 
          title: 'طلب', 
          desc: 'تقديم طلبات عامة أو مستندات رسمية عبر البوابة الإلكترونية.', 
          icon: FileText,
          path: '/service/request',
          color: 'text-emerald-600',
          bg: 'bg-emerald-50'
        }
      ],
      btnText: 'ابدأ الخدمة'
    },
    en: {
      title: 'Sanad Electronic Services',
      description: 'Choose the desired service and we will process your request as soon as possible.',
      items: [
        { 
          title: 'Appointment Request', 
          desc: 'Book an appointment for university departments or academic advising.', 
          icon: Calendar,
          path: '/service/appointment',
          color: 'text-blue-600',
          bg: 'bg-blue-50'
        },
        { 
          title: 'Suggestions', 
          desc: 'Share your ideas to develop services and improve the university environment.', 
          icon: Lightbulb,
          path: '/service/suggestion',
          color: 'text-amber-600',
          bg: 'bg-amber-50'
        },
        { 
          title: 'Complaints', 
          desc: 'Electronic system to follow up and process feedback and complaints with complete privacy.', 
          icon: AlertCircle,
          path: '/service/complaint',
          color: 'text-rose-600',
          bg: 'bg-rose-50'
        },
        { 
          title: 'Inquiries', 
          desc: 'Have a question? Contact us for fast and accurate answers.', 
          icon: MessageSquare,
          path: '/service/inquiry',
          color: 'text-indigo-600',
          bg: 'bg-indigo-50'
        },
        { 
          title: 'Request', 
          desc: 'Submit general requests or official documents via the electronic portal.', 
          icon: FileText,
          path: '/service/request',
          color: 'text-emerald-600',
          bg: 'bg-emerald-50'
        }
      ],
      btnText: 'Start Service'
    }
  };

  const t = content[lang];

  return (
    <section className="py-20 bg-transparent relative overflow-visible">
      <div className="absolute top-0 left-1/2 transform -translate-x-1/2 -translate-y-1/2 z-20 w-full flex justify-center px-4">
        <div className="bg-white/40 backdrop-blur-xl border border-white/60 px-12 md:px-24 py-3 rounded-full shadow-[0_10px_30px_rgba(0,0,0,0.05)]">
            <h2 className="text-2xl md:text-4xl font-bold pb-1 bg-gradient-to-r from-[#b05df5] to-[#5582f6] bg-clip-text text-transparent whitespace-nowrap">
                {t.title}
            </h2>
        </div>
      </div>

      <div className="container mx-auto px-6 pt-12">
        <div className="max-w-4xl mx-auto text-center mb-16">
          <p className="text-xl md:text-2xl text-gray-700 leading-relaxed font-bold">
            {t.description}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10 max-w-6xl mx-auto">
          {t.items.map((item, idx) => {
            const Icon = item.icon;
            return (
              <div key={idx} className="relative mt-12 bg-white border border-purple-100 px-6 pb-8 pt-20 rounded-[2.5rem] shadow-sm hover:shadow-xl transition-all flex flex-col items-center text-center group">
                <div className="absolute -top-16 left-1/2 transform -translate-x-1/2 w-32 h-32 z-20 group-hover:-translate-y-2 transition-transform duration-500">
                  <SanadCharacter className="w-full h-full drop-shadow-xl" />
                </div>
                <div className={`${item.bg} p-5 rounded-3xl mb-4 group-hover:scale-110 transition-transform duration-300`}>
                  <Icon className={`w-10 h-10 ${item.color}`} />
                </div>
                <h3 className="text-2xl font-black text-gray-800 mb-4">{item.title}</h3>
                <p className="text-gray-500 font-bold text-lg mb-8 leading-relaxed flex-grow">{item.desc}</p>
                
                <button 
                  onClick={() => navigate(item.path)}
                  className="w-full bg-gradient-to-r from-[#be63f9] to-[#4b74f6] hover:opacity-95 text-white text-lg font-bold py-3 px-8 rounded-full shadow-lg hover:shadow-xl transition-all transform hover:scale-105 active:scale-95"
                >
                  {t.btnText}
                </button>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default SanadServicesContent;