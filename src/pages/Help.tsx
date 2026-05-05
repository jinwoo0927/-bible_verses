import { ArrowLeft, BookOpen, Heart, Copy, Moon, Globe, ChevronRight } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'motion/react';
import { useLanguage } from '../context/LanguageContext';

export default function Help() {
  const navigate = useNavigate();
  const { language } = useLanguage();

  const helpItems = [
    {
      icon: BookOpen,
      title: language === 'KO' ? '오늘의 말씀' : 'Daily Scripture',
      description: language === 'KO' 
        ? '매일 새로운 말씀이 전달됩니다. 메인 화면에서 오늘 나에게 주시는 힘이 되는 말씀을 확인해 보세요.' 
        : 'New scripture arrives every day. Check out the words of strength given to you today on the main screen.'
    },
    {
      icon: Heart,
      title: language === 'KO' ? '말씀 저장하기' : 'Save Scripture',
      description: language === 'KO'
        ? '마음에 와닿는 말씀은 하트 아이콘을 눌러 보관함에 저장할 수 있습니다. 언제든 다시 꺼내 보세요.'
        : 'Save the words that touch your heart by clicking the heart icon. Revisit them anytime in your favorites.'
    },
    {
      icon: Copy,
      title: language === 'KO' ? '말씀 공유 및 복사' : 'Share & Copy',
      description: language === 'KO'
        ? '복사하기 버튼을 눌러 말씀 텍스트를 클립보드에 저장할 수 있습니다. 친구나 가족에게 희망을 공유해 보세요.'
        : 'Click the copy button to save the scripture text to your clipboard. Share hope with your friends and family.'
    },
    {
      icon: Moon,
      title: language === 'KO' ? '다크 모드' : 'Dark Mode',
      description: language === 'KO'
        ? '설정에서 다크 모드를 켜고 끌 수 있습니다. 밤에도 눈이 편안하게 말씀을 묵상해 보세요.'
        : 'You can toggle dark mode in settings. Meditate on the word comfortably even at night.'
    },
    {
      icon: Globe,
      title: language === 'KO' ? '다국어 지원' : 'Multilingual Support',
      description: language === 'KO'
        ? '한국어와 영어 두 가지 언어를 지원합니다. 설정에서 원하는 언어로 변경해 보세요.'
        : 'Supporting both Korean and English. Change to your preferred language in settings.'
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
          {language === 'KO' ? '도움말' : 'Help'}
        </h1>
        <div className="w-10" />
      </header>

      <main className="p-6 space-y-8 pb-32">
        <div className="space-y-2 text-center">
          <h2 className="text-2xl font-black text-slate-900 dark:text-white tracking-tight">
            {language === 'KO' ? '사용 설명서' : 'User Guide'}
          </h2>
          <p className="text-sm text-slate-400 dark:text-slate-500 font-medium whitespace-pre-line">
            {language === 'KO' 
              ? '힘이되는 말씀 앱을 더 잘 활용하기 위한\n몇 가지 팁을 알려드립니다.' 
              : 'Here are some tips to help you make the most\nof the Scripture of Strength app.'}
          </p>
        </div>

        <div className="grid gap-4">
          {helpItems.map((item, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.1 }}
              className="p-6 bg-slate-50 dark:bg-slate-900 rounded-[32px] border border-slate-100 dark:border-slate-800 space-y-4"
            >
              <div className="w-12 h-12 bg-white dark:bg-slate-800 rounded-2xl flex items-center justify-center text-primary shadow-sm border border-slate-50 dark:border-slate-700">
                <item.icon size={24} />
              </div>
              <div className="space-y-1.5">
                <h3 className="text-lg font-bold text-slate-900 dark:text-white tracking-tight">
                  {item.title}
                </h3>
                <p className="text-sm text-slate-500 dark:text-slate-400 leading-relaxed break-keep font-medium">
                  {item.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="pt-12 text-center">
          <p className="text-[10px] font-black text-slate-200 dark:text-slate-800 tracking-[0.4em] uppercase">
            Stay Strong with the Word
          </p>
        </div>
      </main>
    </div>
  );
}
