import { ArrowLeft, ShieldCheck, FileText, AlertCircle } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'motion/react';
import { useLanguage } from '../context/LanguageContext';

export default function Terms() {
  const navigate = useNavigate();
  const { language } = useLanguage();

  const sections = [
    {
      icon: ShieldCheck,
      title: language === 'KO' ? '제1조 (목적)' : 'Article 1 (Purpose)',
      content: language === 'KO' 
        ? '본 약관은 "힘이되는 말씀"(이하 "서비스")이 제공하는 모든 서비스의 이용 조건 및 절차에 관한 사항을 규정함을 목적으로 합니다.' 
        : 'These terms aim to define the conditions and procedures for using all services provided by "Scripture of Strength" (hereinafter "Service").'
    },
    {
      icon: FileText,
      title: language === 'KO' ? '제2조 (이용 방식 및 회원가입)' : 'Article 2 (Usage & Registration)',
      content: language === 'KO'
        ? '본 서비스는 별도의 회원가입 절차 없이 모든 기능을 무료로 이용할 수 있습니다. 사용자의 어떠한 개인정보도 서버에 저장하지 않으며, 즐겨찾기 등의 데이터는 사용자의 기기에만 저장됩니다.'
        : 'This service allows free use of all features without a separate registration process. No personal information is stored on our servers, and data such as favorites are stored only on the user\'s device.'
    },
    {
      icon: AlertCircle,
      title: language === 'KO' ? '제3조 (콘텐츠의 저작권)' : 'Article 3 (Copyright of Content)',
      content: language === 'KO'
        ? '서비스에서 제공되는 성경 구절 및 관련 이미지는 개인적 용도로만 사용할 수 있습니다. 상업적 목적으로 무단 복제, 배포하거나 수정하는 행위는 금지됩니다.'
        : 'Scripture verses and related images provided in the service are for personal use only. Unauthorized reproduction, distribution, or modification for commercial purposes is prohibited.'
    },
    {
      icon: ShieldCheck,
      title: language === 'KO' ? '제4조 (책임의 한계)' : 'Article 4 (Limitation of Liability)',
      content: language === 'KO'
        ? '본 서비스는 정보 제공을 목적으로 하며, 서비스 이용 중 발생할 수 있는 데이터 손실이나 중단에 대해 고의적인 과실이 없는 한 책임을 지지 않습니다.'
        : 'This service is for informational purposes. We are not liable for any data loss or service interruption during use, unless caused by intentional negligence.'
    }
  ];

  return (
    <div className="flex-1 flex flex-col bg-white dark:bg-slate-950 transition-colors duration-300">
      <header className="sticky top-0 z-50 bg-white/95 dark:bg-slate-950/95 backdrop-blur-xl px-4 py-4 flex items-center justify-between border-b border-slate-50 dark:border-slate-900">
        <button 
          onClick={() => navigate(-1)} 
          className="w-10 h-10 flex items-center justify-center bg-slate-50 dark:bg-slate-900 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-2xl transition-all active:scale-95 text-slate-800 dark:text-white border border-slate-100 dark:border-slate-800"
        >
          <ArrowLeft size={20} strokeWidth={2.5} />
        </button>
        <h1 className="text-lg font-bold text-slate-900 dark:text-white">
          {language === 'KO' ? '서비스 이용약관' : 'Terms of Service'}
        </h1>
        <div className="w-10" />
      </header>

      <main className="p-6 space-y-8 pb-32">
        <div className="space-y-4">
          <p className="text-sm text-slate-500 dark:text-slate-400 leading-relaxed font-medium">
            {language === 'KO' 
              ? '힘이되는 말씀 서비스를 이용해 주셔서 감사합니다. 본 약관은 2026년 5월 5일부터 적용됩니다.' 
              : 'Thank you for using the Scripture of Strength service. These terms are effective from May 5, 2026.'}
          </p>
        </div>

        <div className="space-y-6">
          {sections.map((section, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: idx * 0.1 }}
              className="space-y-3"
            >
              <div className="flex items-center gap-3 text-primary">
                <section.icon size={18} />
                <h3 className="text-sm font-black uppercase tracking-wider">
                  {section.title}
                </h3>
              </div>
              <div className="p-5 bg-slate-50 dark:bg-slate-900 rounded-[24px] border border-slate-100 dark:border-slate-800">
                <p className="text-[14px] text-slate-600 dark:text-slate-300 leading-relaxed break-keep font-medium">
                  {section.content}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

        <footer className="pt-12 text-center border-t border-slate-50 dark:border-slate-900">
          <p className="text-[10px] font-black text-slate-200 dark:text-slate-800 tracking-[0.4em] uppercase">
            Scripture of Strength • Terms
          </p>
        </footer>
      </main>
    </div>
  );
}
