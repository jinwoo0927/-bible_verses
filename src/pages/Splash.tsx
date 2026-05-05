import { motion, AnimatePresence } from 'motion/react';
import { useNavigate } from 'react-router-dom';
import { ArrowRight, RefreshCw, Quote } from 'lucide-react';
import { useState, useEffect } from 'react';
import { useLanguage } from '../context/LanguageContext';

export default function Splash() {
  const navigate = useNavigate();
  const { language, t } = useLanguage();
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setProgress((oldProgress) => {
        if (oldProgress === 100) {
          clearInterval(timer);
          return 100;
        }
        const diff = Math.random() * 25;
        return Math.min(oldProgress + diff, 100);
      });
    }, 250);

    return () => clearInterval(timer);
  }, []);

  return (
    <div className="flex-1 flex flex-col bg-white overflow-hidden">
      {/* Decorative Brand Background */}
      <div className="absolute inset-0 bg-slate-50/30 pointer-events-none" />
      <div className="absolute -top-32 -right-32 w-80 h-80 bg-primary/5 rounded-full blur-[100px]" />
      <div className="absolute -bottom-32 -left-32 w-80 h-80 bg-primary/5 rounded-full blur-[100px]" />

      <main className="flex-1 flex flex-col items-center justify-center px-8 pt-12 relative z-10">
        {/* Visual Content */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.2 }}
          className="w-full max-w-[280px] aspect-[1/1] rounded-[60px] overflow-hidden shadow-2xl border-4 border-white mb-12 relative"
        >
          <img 
            src="https://images.unsplash.com/photo-1441974231531-c6227db76b6e?auto=format&fit=crop&q=80&w=800" 
            alt="Forest Tranquility" 
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-primary/20 via-transparent to-transparent" />
        </motion.div>

        {/* Text Content */}
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
          className="text-center space-y-4"
        >
          <h1 className="text-4xl font-black font-display text-slate-900 tracking-tight">{t('splash.title')}</h1>
          <p className="text-slate-500 font-medium leading-relaxed text-base px-4">
            {language === 'KO' ? <>평온과 빛으로 가득한<br />하루를 시작하세요</> : t('splash.subtitle')}
          </p>
        </motion.div>
      </main>

      {/* Loading & Action Area */}
      <footer className="px-8 pb-16 pt-8 space-y-8 relative z-10">
        {/* Loading Bar */}
        <div className="space-y-4 w-full max-w-sm mx-auto">
          <div className="flex justify-between items-center px-1">
            <div className="flex items-center gap-2 text-primary font-black text-[10px] uppercase tracking-widest">
              <RefreshCw size={12} className="animate-spin" />
              <span>{t('home.loading')}</span>
            </div>
            <span className="text-slate-300 text-[10px] font-black">{Math.floor(progress)}%</span>
          </div>
          <div className="w-full h-1.5 bg-slate-100 rounded-full overflow-hidden">
            <motion.div 
              className="h-full bg-primary"
              initial={{ width: 0 }}
              animate={{ width: `${progress}%` }}
              transition={{ ease: "circOut" }}
            />
          </div>
        </div>

        {/* Action Button */}
        <div className="w-full max-w-sm mx-auto">
          <AnimatePresence>
            {progress === 100 && (
              <motion.button
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => navigate('/home')}
                className="w-full h-16 bg-slate-900 text-white font-black rounded-3xl shadow-2xl flex items-center justify-center gap-3 group transition-all"
              >
                <span className="tracking-wide text-sm">{t('splash.start')}</span>
                <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" strokeWidth={3} />
              </motion.button>
            )}
          </AnimatePresence>
        </div>
      </footer>
    </div>
  );
}
