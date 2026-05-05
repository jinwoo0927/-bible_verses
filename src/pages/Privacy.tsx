import { ArrowLeft, Shield, Lock, EyeOff, Database } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'motion/react';
import { useLanguage } from '../context/LanguageContext';

export default function Privacy() {
  const navigate = useNavigate();
  const { language } = useLanguage();

  const sections = [
    {
      icon: EyeOff,
      title: language === 'KO' ? '1. 개인정보 수집 및 이용' : '1. Collection of Personal Info',
      content: language === 'KO' 
        ? '본 서비스는 회원가입이 없으며, 사용자의 이름, 이메일, 전화번호 등 어떠한 개인정보도 수집하거나 서버에 저장하지 않습니다.' 
        : 'As this service has no registration, we do not collect or store any personal information such as your name, email, or phone number on our servers.'
    },
    {
      icon: Database,
      title: language === 'KO' ? '2. 데이터 저장 방식 (로컬 저장)' : '2. Data Storage Policy',
      content: language === 'KO'
        ? '사용자가 저장한 "즐겨찾기" 또는 "설정" 데이터는 전적으로 사용자의 기기(Local Storage) 내에만 저장됩니다. 앱을 삭제하거나 브라우저 캐시를 삭제하면 해당 데이터는 소멸될 수 있습니다.'
        : 'Your "Favorites" and "Settings" data are stored exclusively on your device (Local Storage). This data may be lost if you delete the app or clear your browser cache.'
    },
    {
      icon: Lock,
      title: language === 'KO' ? '3. 정보 보호 조치' : '3. Information Security',
      content: language === 'KO'
        ? '서버로 전송되는 개인 식별 데이터가 없으므로 개인정보 유출의 위험이 없습니다. 다만, 서비스 개선을 위한 익명의 기술적 로그가 발생할 수 있으나 이 또한 개인을 식별할 수 없습니다.'
        : 'Since no personally identifiable data is sent to the server, there is no risk of personal info leakage. Anonymous technical logs for service improvement may occur but cannot identify individuals.'
    },
    {
      icon: Shield,
      title: language === 'KO' ? '4. 문의처' : '4. Contact',
      content: language === 'KO'
        ? '개인정보와 관련된 문의사항은 [설정 > 1:1 문의하기]를 통해 연락 주시면 신속히 답변해 드리겠습니다.'
        : 'For inquiries regarding privacy, please contact us via [Settings > 1:1 Inquiry], and we will respond promptly.'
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
          {language === 'KO' ? '개인정보 처리방침' : 'Privacy Policy'}
        </h1>
        <div className="w-10" />
      </header>

      <main className="p-6 space-y-8 pb-32">
        <div className="space-y-4">
          <p className="text-sm text-slate-500 dark:text-slate-400 leading-relaxed font-medium">
            {language === 'KO' 
              ? '사용자의 프라이버시를 최우선으로 생각합니다. 본 처리방침은 2026년 5월 5일부터 적용됩니다.' 
              : 'We prioritize user privacy. This policy is effective from May 5, 2026.'}
          </p>
        </div>

        <div className="space-y-8">
          {sections.map((section, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.1 }}
              className="space-y-3"
            >
              <div className="flex items-center gap-3 text-primary">
                <section.icon size={18} />
                <h3 className="text-sm font-black uppercase tracking-wider">
                  {section.title}
                </h3>
              </div>
              <div className="p-6 bg-slate-50 dark:bg-slate-900 rounded-[28px] border border-slate-100 dark:border-slate-800">
                <p className="text-[14px] text-slate-600 dark:text-slate-300 leading-relaxed break-keep font-medium">
                  {section.content}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

        <footer className="pt-12 text-center border-t border-slate-50 dark:border-slate-900">
          <p className="text-[10px] font-black text-slate-200 dark:text-slate-800 tracking-[0.4em] uppercase">
            Safe & Healthy Word Life
          </p>
        </footer>
      </main>
    </div>
  );
}
