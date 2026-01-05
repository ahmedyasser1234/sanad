
import React, { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { ArrowRight, Send, CheckCircle2, X } from 'lucide-react';
import Header from './Header.tsx';
import Footer from './Footer.tsx';
import SanadCharacter from './SanadCharacter.tsx';
import ChatAssistant from './ChatAssistant.tsx';
import { db } from '../store.ts';

interface ServiceFormProps {
  lang: 'ar' | 'en';
  setLang: (lang: 'ar' | 'en') => void;
}

const ServiceForm: React.FC<ServiceFormProps> = ({ lang, setLang }) => {
  const { type } = useParams<{ type: string }>();
  const navigate = useNavigate();
  const user = db.getCurrentUser();
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    subject: '',
    details: '',
    preferredDate: '',
    department: ''
  });

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [type]);

  const serviceConfig: any = {
    appointment: {
      ar: { title: 'طلب موعد', placeholder: 'حدد سبب الموعد والوقت المفضل' },
      en: { title: 'Appointment Request', placeholder: 'Specify reason and preferred time' }
    },
    suggestion: {
      ar: { title: 'تقديم اقتراح', placeholder: 'شاركنا فكرتك لتطوير الخدمات' },
      en: { title: 'Submit Suggestion', placeholder: 'Share your idea for service development' }
    },
    complaint: {
      ar: { title: 'تقديم شكوى', placeholder: 'صف المشكلة التي واجهتها بالتفصيل' },
      en: { title: 'Submit Complaint', placeholder: 'Describe the issue you encountered in detail' }
    },
    inquiry: {
      ar: { title: 'استفسار', placeholder: 'ما هو سؤالك؟' },
      en: { title: 'Inquiry', placeholder: 'What is your question?' }
    },
    request: {
      ar: { title: 'طلب عام', placeholder: 'اكتب تفاصيل طلبك والمستندات المطلوبة' },
      en: { title: 'General Request', placeholder: 'Write your request details and required docs' }
    }
  };

  const currentService = serviceConfig[type || 'request'][lang];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitted(true);
    // Simulate API call
  };

  const t = {
    ar: {
      back: 'العودة',
      name: 'الاسم',
      id: 'الرقم الجامعي',
      details: 'التفاصيل',
      submit: 'إرسال الطلب',
      successTitle: 'تم استلام طلبك بنجاح!',
      successDesc: 'سيتم مراجعة طلبك من قبل فريق سند والرد عليك في أقرب وقت.',
      close: 'إغلاق',
      deptLabel: 'الجهة المعنية'
    },
    en: {
      back: 'Back',
      name: 'Name',
      id: 'Student ID',
      details: 'Details',
      submit: 'Submit Request',
      successTitle: 'Request Received Successfully!',
      successDesc: 'Your request will be reviewed by the Sanad team and we will reply shortly.',
      close: 'Close',
      deptLabel: 'Target Department'
    }
  }[lang];

  return (
    <div className="min-h-screen flex flex-col font-sans">
      <Header lang={lang} setLang={setLang} />
      
      <main className="flex-grow pt-32 pb-20 container mx-auto px-6">
        <div className="max-w-4xl mx-auto">
          <button 
            onClick={() => navigate(-1)} 
            className={`flex items-center gap-2 text-gray-400 hover:text-sanad-primary font-bold mb-8 transition-colors ${lang === 'ar' ? 'flex-row' : 'flex-row-reverse'}`}
          >
            <ArrowRight size={22} className={lang === 'ar' ? '' : 'rotate-180'} />
            <span className="text-xl pt-0.5">{t.back}</span>
          </button>

          {!isSubmitted ? (
            <div className="bg-white/70 backdrop-blur-xl rounded-[3rem] shadow-xl border border-white relative">
                {/* Sanad Character floating outside to the right - Moved by 150px more */}
                <div className="absolute -top-24 -right-24 md:-right-[342px] w-56 h-56 md:w-80 md:h-80 hidden md:block z-[60] pointer-events-none transition-all duration-500">
                    <SanadCharacter className="w-full h-full drop-shadow-2xl animate-pulse" />
                </div>

                <div className="bg-gradient-to-r from-[#be63f9] to-[#4b74f6] p-8 text-white relative rounded-t-[3rem]">
                    <h1 className="text-3xl md:text-4xl font-black text-center md:text-right">{currentService.title}</h1>
                </div>

                <form onSubmit={handleSubmit} className="p-8 md:p-12 space-y-8 relative z-10">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                        <div className="space-y-2 opacity-60">
                            <label className="block text-gray-700 font-black">{t.name}</label>
                            <input 
                                type="text" 
                                readOnly 
                                value={user ? (lang === 'ar' ? user.nameAr : user.nameEn) : ''}
                                className="w-full bg-gray-50 border-2 border-gray-100 rounded-2xl py-4 px-6 outline-none font-bold text-gray-600"
                            />
                        </div>
                        <div className="space-y-2 opacity-60">
                            <label className="block text-gray-700 font-black">{t.id}</label>
                            <input 
                                type="text" 
                                readOnly 
                                value={user?.id || ''}
                                className="w-full bg-gray-50 border-2 border-gray-100 rounded-2xl py-4 px-6 outline-none font-bold text-gray-600"
                            />
                        </div>
                    </div>

                    <div className="space-y-2">
                        <label className="block text-gray-700 font-black">{t.deptLabel}</label>
                        <select 
                            className="w-full bg-gray-50 border-2 border-gray-100 rounded-2xl py-4 px-6 outline-none focus:border-sanad-primary transition-all font-bold text-gray-700"
                            onChange={(e) => setFormData({...formData, department: e.target.value})}
                            required
                        >
                            <option value="">{lang === 'ar' ? 'اختر الجهة' : 'Select Dept'}</option>
                            <option value="admissions">{lang === 'ar' ? 'عمادة القبول والتسجيل' : 'Admissions'}</option>
                            <option value="student-affairs">{lang === 'ar' ? 'شؤون الطلاب' : 'Student Affairs'}</option>
                            <option value="finance">{lang === 'ar' ? 'الإدارة المالية' : 'Finance'}</option>
                            <option value="sanad">{lang === 'ar' ? 'مركز سند' : 'Sanad Center'}</option>
                        </select>
                    </div>

                    {type === 'appointment' && (
                         <div className="space-y-2">
                            <label className="block text-gray-700 font-black">{lang === 'ar' ? 'التاريخ المفضل' : 'Preferred Date'}</label>
                            <input 
                                type="date"
                                required
                                className="w-full bg-gray-50 border-2 border-gray-100 rounded-2xl py-4 px-6 outline-none focus:border-sanad-primary transition-all font-bold text-gray-700"
                                onChange={(e) => setFormData({...formData, preferredDate: e.target.value})}
                            />
                        </div>
                    )}

                    <div className="space-y-2">
                        <label className="block text-gray-700 font-black">{t.details}</label>
                        <textarea 
                            required
                            rows={5}
                            placeholder={currentService.placeholder}
                            className="w-full bg-gray-50 border-2 border-gray-100 rounded-2xl py-4 px-6 outline-none focus:border-sanad-primary transition-all font-bold text-gray-700 resize-none"
                            onChange={(e) => setFormData({...formData, details: e.target.value})}
                        />
                    </div>

                    <button 
                        type="submit"
                        className="w-full bg-gradient-to-r from-[#be63f9] to-[#4b74f6] text-white py-5 rounded-2xl text-2xl font-black shadow-xl hover:scale-[1.02] active:scale-[0.98] transition-all flex items-center justify-center gap-3"
                    >
                        <Send size={24} />
                        <span>{t.submit}</span>
                    </button>
                </form>
            </div>
          ) : (
            <div className="bg-white rounded-[4rem] shadow-2xl p-12 md:p-20 text-center space-y-8 animate-in zoom-in duration-500 relative">
                <div className="w-48 h-48 md:w-64 md:h-64 mx-auto mb-10">
                    <SanadCharacter className="w-full h-full drop-shadow-2xl" />
                </div>
                <div className="flex justify-center">
                    <div className="w-20 h-20 bg-green-50 rounded-full flex items-center justify-center">
                        <CheckCircle2 size={50} className="text-green-500" />
                    </div>
                </div>
                <h2 className="text-4xl font-black text-gray-800">{t.successTitle}</h2>
                <p className="text-2xl font-bold text-gray-500 max-w-2xl mx-auto leading-relaxed">{t.successDesc}</p>
                
                <button 
                  onClick={() => navigate('/sanad-portal-services')}
                  className="bg-gradient-to-r from-[#be63f9] to-[#4b74f6] text-white px-16 py-5 rounded-full text-2xl font-black shadow-xl hover:scale-105 transition-all"
                >
                    {t.close}
                </button>
            </div>
          )}
        </div>
      </main>

      <ChatAssistant lang={lang} />
      <Footer lang={lang} />
    </div>
  );
};

export default ServiceForm;
