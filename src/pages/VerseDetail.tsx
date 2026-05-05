import React, { useState, useEffect } from 'react';
import { ArrowLeft, Heart, Share2, Quote, Copy, Library } from 'lucide-react';
import { useNavigate, useParams } from 'react-router-dom';
import { supabase } from '../lib/supabase';
import { useLanguage } from '../context/LanguageContext';
import { useFavorites } from '../hooks/useFavorites';
import { motion, AnimatePresence } from 'motion/react';

export default function VerseDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { language, t } = useLanguage();
  const { isFavorite, toggleFavorite } = useFavorites();
  const [verse, setVerse] = useState<any | null>(null);
  const [loading, setLoading] = useState(true);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const fetchVerse = async () => {
      if (!id) return;
      try {
        const { data, error } = await supabase.from('verses').select('*').eq('id', id).single();
        if (error) throw error;
        setVerse(data);
      } catch (err) {
        console.error('Error fetching verse:', err);
      } finally {
        setLoading(false);
      }
    };
    fetchVerse();
  }, [id]);

  const handleCopy = async () => {
    if (!verse) return;
    const text = language === 'KO' ? verse.text : verse.engText;
    const ref = language === 'KO' ? verse.ref : verse.engRef;
    const shareText = `"${text}"\n- ${ref}\n\n${window.location.origin}`;
    try {
      await navigator.clipboard.writeText(shareText);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error('Failed to copy', err);
    }
  };

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center min-h-screen bg-white">
        <div className="w-12 h-12 border-4 border-primary border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  if (!verse) {
    return (
      <div className="flex flex-col items-center justify-center min-h-screen bg-white p-8 text-center max-w-lg mx-auto">
        <Library size={48} className="text-slate-100 mb-6" />
        <p className="text-slate-400 font-medium mb-8 leading-relaxed px-4">{t('home.no_verse')}</p>
        <button onClick={() => navigate(-1)} className="w-full h-16 bg-primary text-white font-bold rounded-3xl">돌아가기</button>
      </div>
    );
  }

  return (
    <div className="flex-1 flex flex-col bg-white dark:bg-slate-950 transition-colors duration-300">
      <header className="sticky top-0 z-50 bg-white/95 dark:bg-slate-950/95 backdrop-blur-xl px-4 py-4 flex items-center justify-between border-b border-slate-50 dark:border-slate-900 transition-colors">
        <button onClick={() => navigate(-1)} className="w-10 h-10 flex items-center justify-center bg-slate-50 dark:bg-slate-900 rounded-2xl text-slate-800 dark:text-white border border-slate-100 dark:border-slate-800 transition-all">
          <ArrowLeft size={20} strokeWidth={2.5} />
        </button>
        <div className="flex flex-col items-center pointer-events-none">
          <span className="text-[10px] font-black text-primary uppercase tracking-[0.2em]">{t('home.today_grace')}</span>
        </div>
        <button onClick={() => toggleFavorite(verse.id)} className={`w-10 h-10 flex items-center justify-center rounded-2xl transition-all ${isFavorite(verse.id) ? 'bg-red-50 text-red-500' : 'bg-slate-50 text-slate-300'}`}>
          <Heart size={18} fill={isFavorite(verse.id) ? "currentColor" : "none"} strokeWidth={2.5} />
        </button>
      </header>
      <main className="flex-1 px-5 pt-8 pb-32">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="space-y-8">
          <div className="bg-white dark:bg-slate-900 rounded-[40px] overflow-hidden shadow-lg border border-slate-50 relative">
            <div className="relative h-[40vh] min-h-[300px] overflow-hidden bg-slate-100">
              <img src={verse.img} className="w-full h-full object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
              <div className="absolute bottom-8 left-0 right-0 px-8 text-center">
                <p className="text-white/90 font-bold text-xs tracking-[0.4em] uppercase">{language === 'KO' ? verse.ref : verse.engRef}</p>
              </div>
            </div>
            <div className="px-8 pt-0 pb-12 text-center relative flex flex-col items-center">
              <div className="w-14 h-14 bg-white dark:bg-slate-900 rounded-2xl shadow-xl flex items-center justify-center text-primary border border-slate-50 -mt-7 shrink-0 z-10 transition-colors">
                <Quote size={24} />
              </div>
              <div className="mt-8 space-y-10 w-full">
                <h2 className="text-2xl font-bold text-slate-900 dark:text-white leading-[1.6] break-keep">{language === 'KO' ? verse.text : verse.engText}</h2>
                <div className="pt-8 border-t border-slate-50 dark:border-slate-800 transition-colors">
                  <p className="text-slate-400 dark:text-slate-500 italic text-sm">{language === 'KO' ? verse.engText : verse.text}</p>
                </div>
              </div>
            </div>
          </div>
          <div className="flex gap-4 px-1">
            <button onClick={handleCopy} className="flex-1 h-16 bg-white dark:bg-slate-900 font-black rounded-3xl flex items-center justify-center gap-3 border border-slate-50 shadow-sm relative">
              <Copy size={18} className="text-primary" />
              <span className="text-sm">{language === 'KO' ? '복사하기' : 'Copy'}</span>
              <AnimatePresence>{copied && <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: -50 }} className="absolute bg-slate-900 text-white text-[10px] px-4 py-2 rounded-full whitespace-nowrap font-black">Copied!</motion.div>}</AnimatePresence>
            </button>
            <button className="w-16 h-16 bg-primary text-white rounded-3xl flex items-center justify-center"><Share2 size={24} strokeWidth={2.5} /></button>
          </div>
        </motion.div>
      </main>
    </div>
  );
}
