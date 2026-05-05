import { Search, Bell, Library, ArrowLeft, Heart } from 'lucide-react';
import React, { useState, useEffect } from 'react';
import { supabase } from '../lib/supabase';
import { useNavigate, useLocation } from 'react-router-dom';
import { useLanguage } from '../context/LanguageContext';
import { useFavorites } from '../hooks/useFavorites';
import { motion } from 'motion/react';

export default function Archive() {
  const navigate = useNavigate();
  const location = useLocation();
  const { language, t } = useLanguage();
  const { isFavorite, toggleFavorite } = useFavorites();
  
  const [activeTab, setActiveTab] = useState<0 | 1>(location.pathname === '/favorites' ? 0 : 1);
  const [verses, setVerses] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [visibleCount, setVisibleCount] = useState(7);

  const categories = [t('archive.favorites'), language === 'KO' ? '최근 말씀' : 'Recent'];

  useEffect(() => {
    setActiveTab(location.pathname === '/favorites' ? 0 : 1);
    setVisibleCount(7);
  }, [location.pathname]);

  useEffect(() => {
    const fetchAllVerses = async () => {
      setLoading(true);
      try {
        const { data, error } = await supabase
          .from('verses')
          .select('*')
          .order('order', { ascending: false });
        if (error) throw error;
        setVerses(data || []);
      } catch (err) {
        console.error("Error fetching verses for archive:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchAllVerses();
  }, []);

  const filteredVerses = verses
    .filter(v => {
      if (activeTab === 0 && !isFavorite(v.id)) return false;
      const mainText = language === 'KO' ? v.text : v.engText;
      const mainRef = language === 'KO' ? v.ref : v.engRef;
      return mainText?.toLowerCase().includes(searchQuery.toLowerCase()) || 
             mainRef?.toLowerCase().includes(searchQuery.toLowerCase());
    });

  const displayVerses = filteredVerses.slice(0, visibleCount);

  return (
    <div className="flex-1 flex flex-col bg-white dark:bg-slate-950 transition-colors duration-300">
      <header className="sticky top-0 z-40 bg-white/95 dark:bg-slate-950/95 backdrop-blur-xl border-b border-slate-50 dark:border-slate-900 transition-colors px-6 pt-5 pb-5 space-y-6">
          <div className="flex items-center justify-between">
            <button onClick={() => navigate('/home')} className="w-10 h-10 flex items-center justify-center bg-slate-50 dark:bg-slate-900 rounded-2xl text-slate-800 dark:text-white border border-slate-100 dark:border-slate-800 transition-all">
              <ArrowLeft size={20} strokeWidth={2.5} />
            </button>
            <div className="flex items-center gap-2">
              <div className="w-7 h-7 bg-primary rounded-lg flex items-center justify-center shadow-lg shadow-primary/20">
                <Library size={14} className="text-white" />
              </div>
              <span className="text-[10px] font-black text-slate-400 dark:text-slate-500 tracking-[0.3em] uppercase">Archive</span>
            </div>
            <button onClick={() => navigate('/notice')} className="w-10 h-10 flex items-center justify-center bg-slate-50 dark:bg-slate-900 rounded-2xl text-slate-800 dark:text-white border border-slate-100 dark:border-slate-800">
              <Bell size={20} />
            </button>
          </div>
          <div className="space-y-4">
            <div className="flex items-baseline gap-2">
              <h1 className="text-3xl font-black text-slate-900 dark:text-white tracking-tight">{activeTab === 0 ? t('archive.favorites') : (language === 'KO' ? '최근 말씀' : 'Recent')}</h1>
              <div className="w-1.5 h-1.5 rounded-full bg-primary" />
            </div>
            <div className="relative">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
              <input 
                type="text" 
                placeholder={t('archive.search_placeholder')}
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full h-14 pl-12 pr-6 bg-slate-50 dark:bg-slate-900 border border-slate-100 dark:border-slate-800 rounded-2xl focus:bg-white dark:focus:bg-slate-800 text-slate-900 dark:text-white font-bold transition-all text-sm outline-none"
              />
            </div>
          </div>
          <div className="flex gap-1.5 p-1 bg-slate-100/50 dark:bg-slate-900/50 rounded-[18px] border border-slate-100 dark:border-slate-800">
            {categories.map((cat, idx) => (
              <button
                key={cat}
                onClick={() => navigate(idx === 0 ? '/favorites' : '/archive')}
                className={`flex-1 py-3 px-4 rounded-[14px] text-xs font-black transition-all ${activeTab === idx ? 'bg-white dark:bg-slate-800 text-primary shadow-sm' : 'text-slate-400 dark:text-slate-600'}`}
              >
                {cat}
              </button>
            ))}
          </div>
      </header>

      <main className="flex-1 px-6 py-8 space-y-4">
        {loading ? (
          <div className="py-24 flex flex-col items-center gap-4">
            <div className="w-12 h-12 border-4 border-primary border-t-transparent rounded-full animate-spin" />
            <p className="text-slate-300 dark:text-slate-700 font-bold uppercase tracking-widest text-[10px]">{t('home.loading')}</p>
          </div>
        ) : displayVerses.length > 0 ? (
          <>
            {displayVerses.map((verse, index) => (
              <motion.div key={verse.id} initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: index * 0.03 }} onClick={() => navigate(`/verse/${verse.id}`)} className="group flex items-center gap-4 p-4 bg-white dark:bg-slate-900 rounded-[32px] border border-slate-50 dark:border-slate-800 shadow-sm hover:shadow-xl transition-all cursor-pointer">
                <div className="w-20 h-20 shrink-0 rounded-[22px] overflow-hidden bg-slate-50 border border-slate-100 relative">
                  <img src={verse.img} alt="" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                </div>
                <div className="flex-1 min-w-0 pt-0.5">
                  <p className="text-slate-900 dark:text-slate-100 font-bold leading-[1.5] line-clamp-2 text-base">{language === 'KO' ? verse.text : verse.engText}</p>
                  <p className="text-primary font-black text-[9px] tracking-[0.15em] uppercase opacity-80 mt-1.5">{language === 'KO' ? verse.ref : verse.engRef}</p>
                </div>
                <button 
                  onClick={(e) => { e.stopPropagation(); toggleFavorite(verse.id); }}
                  className={`p-3.5 rounded-2xl transition-all active:scale-90 ${isFavorite(verse.id) ? 'bg-red-50 text-red-500' : 'bg-slate-50 text-slate-300'}`}
                >
                  <Heart size={18} fill={isFavorite(verse.id) ? "currentColor" : "none"} strokeWidth={2.5} />
                </button>
              </motion.div>
            ))}
            {visibleCount < filteredVerses.length && (
              <button onClick={() => setVisibleCount(prev => prev + 7)} className="w-full py-5 bg-slate-50 dark:bg-slate-900 text-slate-500 dark:text-slate-400 font-black text-xs uppercase tracking-[0.2em] rounded-[24px] border border-slate-100 dark:border-slate-800">
                {language === 'KO' ? '말씀 더보기' : 'See More'}
              </button>
            )}
          </>
        ) : (
          <div className="py-32 text-center space-y-6">
            <div className="w-24 h-24 bg-slate-50 dark:bg-slate-900 rounded-[40px] flex items-center justify-center mx-auto border border-slate-100 dark:border-slate-800">
               <Library size={40} className="text-slate-200 dark:text-slate-700" />
            </div>
            <p className="text-slate-900 dark:text-white font-black text-xl">{language === 'KO' ? '말씀이 없습니다' : 'No Scriptures'}</p>
          </div>
        )}
      </main>
    </div>
  );
}
