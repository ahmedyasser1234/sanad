
import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { User, Lock, Mail, ArrowLeft, ArrowRight, BookOpen } from 'lucide-react';
import SanadCharacter from './SanadCharacter';
import ChatAssistant from './ChatAssistant';

interface RegisterProps {
  lang: 'ar' | 'en';
}

const Register: React.FC<RegisterProps> = ({ lang }) => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    name: '',
    studentId: '',
    email: '',
    password: '',
    college: ''
  });

  const t = {
    ar: {
      title: 'إنشاء حساب جديد',
      subtitle: 'انضم إلى بوابة سند الطلابية',
      nameLabel: 'الاسم الكامل',
      idLabel: 'الرقم الجامعي',
      emailLabel: 'البريد الجامعي',
      collegeLabel: 'الكلية',
      passLabel: 'كلمة المرور',
      registerBtn: 'إنشاء حساب',
      hasAccount: 'لديك حساب بالفعل؟',
      loginBtn: 'تسجيل الدخول',
      back: 'العودة للرئيسية'
    },
    en: {
      title: 'Create Account',
      subtitle: 'Join Sanad Student Portal',
      nameLabel: 'Full Name',
      idLabel: 'Student ID',
      emailLabel: 'University Email',
      collegeLabel: 'College',
      passLabel: 'Password',
      registerBtn: 'Register',
      hasAccount: 'Already have an account?',
      loginBtn: 'Login',
      back: 'Back to Home'
    }
  }[lang];

  const handleRegister = (e: React.FormEvent) => {
    e.preventDefault();
    // For demo purposes
    navigate('/profile');
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-6 bg-transparent relative overflow-hidden font-sans">
      {/* Decorative Elements */}
      <div className="absolute top-[-10%] left-[-10%] w-96 h-96 bg-purple-200/30 rounded-full blur-3xl animate-pulse"></div>
      <div className="absolute bottom-[-10%] right-[-10%] w-96 h-96 bg-blue-200/30 rounded-full blur-3xl"></div>

      <div className="max-w-5xl w-full flex flex-col md:flex-row bg-white/70 backdrop-blur-2xl rounded-[3rem] shadow-[0_20px_60px_rgba(0,0,0,0.05)] border border-white overflow-hidden relative z-10">
        
        {/* Left Side: Form */}
        <div className="w-full md:w-1/2 p-10 md:p-16 flex flex-col justify-center order-2 md:order-1">
            <button 
                onClick={() => navigate('/')}
                className={`flex items-center gap-2 text-gray-400 hover:text-sanad-primary font-bold mb-8 transition-colors ${lang === 'ar' ? 'flex-row' : 'flex-row-reverse'}`}
            >
                {lang === 'ar' ? <ArrowRight size={20} /> : <ArrowLeft size={20} />}
                <span>{t.back}</span>
            </button>

            <h2 className="text-4xl font-black text-gray-800 mb-2">{t.title}</h2>
            <div className="w-20 h-1.5 bg-gradient-to-r from-[#be63f9] to-[#4b74f6] rounded-full mb-10"></div>

            <form onSubmit={handleRegister} className="space-y-4">
                <div className="space-y-1">
                    <label className="block text-gray-700 font-bold px-2 text-sm">{t.nameLabel}</label>
                    <div className="relative">
                        <User className="absolute top-1/2 -translate-y-1/2 left-4 text-gray-400" size={18} />
                        <input 
                            type="text" 
                            required
                            className="w-full bg-gray-50/50 border-2 border-gray-100 rounded-2xl py-3 pl-12 pr-6 focus:border-sanad-primary outline-none transition-all font-bold text-gray-700"
                        />
                    </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-1">
                        <label className="block text-gray-700 font-bold px-2 text-sm">{t.idLabel}</label>
                        <input 
                            type="text" 
                            required
                            className="w-full bg-gray-50/50 border-2 border-gray-100 rounded-2xl py-3 px-6 focus:border-sanad-primary outline-none transition-all font-bold text-gray-700"
                        />
                    </div>
                    <div className="space-y-1">
                        <label className="block text-gray-700 font-bold px-2 text-sm">{t.collegeLabel}</label>
                        <div className="relative">
                            <BookOpen className="absolute top-1/2 -translate-y-1/2 left-4 text-gray-400" size={18} />
                            <input 
                                type="text" 
                                required
                                className="w-full bg-gray-50/50 border-2 border-gray-100 rounded-2xl py-3 pl-12 pr-6 focus:border-sanad-primary outline-none transition-all font-bold text-gray-700"
                            />
                        </div>
                    </div>
                </div>

                <div className="space-y-1">
                    <label className="block text-gray-700 font-bold px-2 text-sm">{t.emailLabel}</label>
                    <div className="relative">
                        <Mail className="absolute top-1/2 -translate-y-1/2 left-4 text-gray-400" size={18} />
                        <input 
                            type="email" 
                            required
                            className="w-full bg-gray-50/50 border-2 border-gray-100 rounded-2xl py-3 pl-12 pr-6 focus:border-sanad-primary outline-none transition-all font-bold text-gray-700"
                        />
                    </div>
                </div>

                <div className="space-y-1">
                    <label className="block text-gray-700 font-bold px-2 text-sm">{t.passLabel}</label>
                    <div className="relative">
                        <Lock className="absolute top-1/2 -translate-y-1/2 left-4 text-gray-400" size={18} />
                        <input 
                            type="password" 
                            required
                            className="w-full bg-gray-50/50 border-2 border-gray-100 rounded-2xl py-3 pl-12 pr-6 focus:border-sanad-primary outline-none transition-all font-bold text-gray-700"
                        />
                    </div>
                </div>

                <button 
                    type="submit"
                    className="w-full bg-gradient-to-r from-[#be63f9] to-[#4b74f6] text-white py-4 rounded-2xl text-xl font-black shadow-lg hover:shadow-xl hover:scale-[1.02] active:scale-[0.98] transition-all mt-6"
                >
                    {t.registerBtn}
                </button>
            </form>

            <div className="mt-8 text-center text-gray-500 font-bold">
                {t.hasAccount} <Link to="/login" className="text-sanad-primary hover:underline ml-1">{t.loginBtn}</Link>
            </div>
        </div>

        {/* Right Side: Branding */}
        <div className="w-full md:w-1/2 bg-gradient-to-br from-[#be63f9] to-[#4b74f6] p-12 flex flex-col items-center justify-center text-white text-center order-1 md:order-2">
            <div className="w-48 h-48 md:w-64 md:h-64 mb-8 transform hover:scale-105 transition-transform duration-500">
                <SanadCharacter className="w-full h-full drop-shadow-2xl" />
            </div>
            <h1 className="text-3xl md:text-4xl font-black mb-4 leading-relaxed whitespace-pre-line">{t.subtitle}</h1>
            <p className="text-lg opacity-90 font-bold max-w-xs">{lang === 'ar' ? 'سند هو رفيقك في رحلتك الجامعية، انضم إلينا الآن.' : 'Sanad is your companion in your university journey, join us now.'}</p>
        </div>
      </div>
      <ChatAssistant lang={lang} />
    </div>
  );
};

export default Register;
