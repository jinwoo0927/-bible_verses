import { Menu, Bell, Library, Share2, Copy, Check, Heart, Quote, ChevronRight, ExternalLink, ThumbsUp, MessageCircle, Download } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { useState, useEffect, useRef } from 'react';
import { toPng } from 'html-to-image';
import { getDailyVerseFromSupabase } from '../services/verseService';
import { supabase } from '../lib/supabase';
import { useNavigate } from 'react-router-dom';
import { useLanguage } from '../context/LanguageContext';
import { useFavorites } from '../hooks/useFavorites';

export default function Home() {
  const navigate = useNavigate();
  const { language, t } = useLanguage();
  const { isFavorite, toggleFavorite } = useFavorites();
  const [page, setPage] = useState(0); 
  const [dailyVerse, setDailyVerse] = useState<any>(null);
  const [latestNotice, setLatestNotice] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [copied, setCopied] = useState(false);
  const [imgError, setImgError] = useState(false);
  const [recentVerses, setRecentVerses] = useState<any[]>([]);
  const [recentVisibleCount, setRecentVisibleCount] = useState(7);
  const [loadingRecent, setLoadingRecent] = useState(false);
  const [activeAds, setActiveAds] = useState<any[]>([]);
  const [viewedAds, setViewedAds] = useState<Set<string>>(new Set());
  const verseCardRef = useRef<HTMLDivElement>(null);
  const [isSaving, setIsSaving] = useState(false);

  const fetchAds = async () => {
    try {
      const { data, error } = await supabase
        .from('ads')
        .select('*')
        .eq('active', true)
        .order('created_at', { ascending: false });
      if (data) setActiveAds(data);
    } catch (err) {
      console.error("Ads fetch failed:", err);
    }
  };

  const handleAdView = async (adId: string) => {
    if (viewedAds.has(adId)) return;
    try {
      // Direct call to RPC or increment logic if possible, 
      // or just local state if DB doesn't support simple increment easily without RPC
      await supabase.rpc('increment_ad_views', { ad_id: adId });
      setViewedAds(prev => new Set(prev).add(adId));
    } catch (err) {
      // Silent error for view tracking
    }
  };

  const handleAdClick = async (adId: string, linkUrl: string) => {
    try {
      await supabase.rpc('increment_ad_clicks', { ad_id: adId });
      window.open(linkUrl, '_blank');
    } catch (err) {
      window.open(linkUrl, '_blank');
    }
  };

  const fetchRecentVerses = async () => {
    setLoadingRecent(true);
    try {
      const { data } = await supabase
        .from('verses')
        .select('*')
        .order('order', { ascending: false })
        .limit(20);
      if (data) setRecentVerses(data);
    } catch (err) {
      console.error("Recent verses fetch failed:", err);
    } finally {
      setLoadingRecent(false);
    }
  };

  const fetchNotice = async () => {
    try {
      const { data } = await supabase
        .from('notices')
        .select('*')
        .order('created_at', { ascending: false })
        .limit(1)
        .single();
      if (data) setLatestNotice(data);
    } catch (err) {
      console.error("Notice fetch failed:", err);
    }
  };

  const fetchVerse = async () => {
    setLoading(true);
    setImgError(false);
    try {
      const verse = await getDailyVerseFromSupabase();
      setDailyVerse(verse);
      await fetchRecentVerses();
      await fetchAds();
      await fetchNotice();
    } catch (error) {
      console.error("Error fetching verse:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchVerse();
  }, []);

  const handleCopy = async () => {
    if (!dailyVerse) return;
    const text = language === 'KO' ? dailyVerse.text : dailyVerse.engText;
    const ref = language === 'KO' ? dailyVerse.ref : dailyVerse.engRef;
    const shareText = `"${text}"\n- ${ref}\n\n${window.location.origin}`;
    try {
      await navigator.clipboard.writeText(shareText);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error('Failed to copy: ', err);
    }
  };

  const handleSaveImage = async () => {
    if (!verseCardRef.current) return;
    setIsSaving(true);
    try {
      const dataUrl = await toPng(verseCardRef.current, { 
        cacheBust: true, 
        backgroundColor: '#ffffff',
        filter: (node) => {
           return !(node instanceof HTMLElement && node.classList.contains('no-export'));
        }
      });
      const link = document.createElement('a');
      link.download = `verse.png`;
      link.href = dataUrl;
      link.click();
    } catch (err) {
      console.error('Failed to save image:', err);
      alert('이미지 저장에 실패했습니다.');
    } finally {
      setIsSaving(false);
    }
  };

  const menuItems = [
    { icon: Library, label: t('archive.title'), onClick: () => navigate('/archive') },
    { icon: Bell, label: t('settings.notice'), onClick: () => navigate('/notice') },
    { icon: MessageCircle, label: t('settings.inquiry'), onClick: () => navigate('/inquiry') },
    { icon: ThumbsUp, label: t('home.recommend'), onClick: () => alert(t('home.recommend_alert')) },
    { icon: Quote, label: '관리자 센터', onClick: () => navigate('/login') },
  ];

  return (
    <div className="flex-1 flex flex-col bg-white dark:bg-slate-950 transition-colors duration-300">
      <AnimatePresence>
        {isSidebarOpen && (
          <>
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setIsSidebarOpen(false)} className="fixed inset-0 bg-black/50 backdrop-blur-sm z-[100]" />
            <motion.div initial={{ x: '-100%' }} animate={{ x: 0 }} exit={{ x: '-100%' }} className="fixed inset-y-0 left-0 w-4/5 max-w-[300px] bg-white dark:bg-slate-900 z-[101] shadow-2xl flex flex-col pt-12 overflow-x-hidden transition-colors">
              <div className="px-6 pb-12">
                <div className="w-12 h-12 bg-primary/10 rounded-2xl flex items-center justify-center text-primary mb-6">
                  <Quote size={24} />
                </div>
                <h3 className="text-2xl font-bold text-slate-900 dark:text-white leading-tight">
                  {language === 'KO' ? <>힘이 되는 말씀과<br />함께하세요</> : <>Stay with the<br />words of strength</>}
                </h3>
              </div>
              <nav className="flex-1 px-3">
                <div className="space-y-1">
                  {menuItems.map((item, idx) => (
                    <button key={idx} className="w-full flex items-center gap-4 px-4 py-4 hover:bg-slate-50 dark:hover:bg-slate-800 rounded-2xl transition-all group" onClick={() => { item.onClick(); setIsSidebarOpen(false); }}>
                      <item.icon size={20} className="text-slate-400 group-hover:text-primary transition-colors" />
                      <span className="text-base font-bold text-slate-700 dark:text-slate-200">{item.label}</span>
                    </button>
                  ))}
                </div>
              </nav>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      <header className="sticky top-0 z-40 bg-white/95 dark:bg-slate-950/95 backdrop-blur-xl px-6 py-5 flex items-center justify-between border-b border-slate-50 dark:border-slate-900 transition-colors">
        <button onClick={() => setIsSidebarOpen(true)} className="w-10 h-10 flex items-center justify-center bg-slate-50 dark:bg-slate-900 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-2xl transition-all text-slate-800 dark:text-white">
          <Menu size={22} />
        </button>
        <div className="absolute left-1/2 -translate-x-1/2 flex flex-col items-center text-center pointer-events-none">
          <h1 className="text-[13px] font-black text-slate-800 dark:text-white uppercase tracking-[0.1em]">
            {language === 'KO' ? '힘이되는 말씀' : 'Scripture of Strength'}
          </h1>
          <div className="text-[11px] text-primary font-black uppercase tracking-widest mt-0.5">
            {new Date().toLocaleDateString(language === 'KO' ? 'ko-KR' : 'en-US', { month: 'long', day: 'numeric' })}
          </div>
        </div>
        <button onClick={() => navigate('/notice')} className="w-10 h-10 flex items-center justify-center bg-primary/10 text-primary rounded-2xl relative">
          <Bell size={18} />
          <span className="absolute top-2.5 right-2.5 w-1.5 h-1.5 bg-red-500 rounded-full border border-white"></span>
        </button>
      </header>

      <main className="flex-1 flex flex-col pt-8 pb-32">
        {loading ? (
          <div className="flex-1 flex flex-col items-center justify-center gap-4">
            <div className="w-10 h-10 border-4 border-primary/20 border-t-primary rounded-full animate-spin" />
          </div>
        ) : dailyVerse && (
          <AnimatePresence mode="wait">
            {page === 0 ? (
              <motion.div key="verse" initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: 20 }} className="flex-1 flex flex-col px-6 space-y-8">
                <div ref={verseCardRef} className="bg-white dark:bg-slate-950 pb-8 pt-4 rounded-[40px] flex flex-col items-center">
                  <div className="relative aspect-[4/5] w-full rounded-[40px] overflow-hidden shadow-lg border-4 border-white dark:border-slate-800 bg-slate-50">
                    <img 
                      src={(!dailyVerse.img || imgError) ? "https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?auto=format&fit=crop&w=1200&q=80" : dailyVerse.img} 
                      alt="" 
                      className="w-full h-full object-cover" 
                      crossOrigin="anonymous"
                      onError={() => setImgError(true)} 
                    />
                    <div className="no-export absolute inset-y-0 right-0 flex items-center px-4">
                      <button onClick={() => setPage(1)} className="w-12 h-12 bg-white/30 backdrop-blur-md rounded-full flex items-center justify-center text-white border border-white/20">
                        <ChevronRight size={28} strokeWidth={3} />
                      </button>
                    </div>
                    <button onClick={() => toggleFavorite(dailyVerse.id)} className={`no-export absolute top-6 right-6 w-12 h-12 rounded-2xl flex items-center justify-center backdrop-blur-md ${isFavorite(dailyVerse.id) ? 'bg-red-500 text-white' : 'bg-white/20 text-white border border-white/20'}`}>
                      <Heart size={24} fill={isFavorite(dailyVerse.id) ? "currentColor" : "none"} strokeWidth={2.5} />
                    </button>
                  </div>

                  <div className="px-2 pt-8 space-y-8 text-center flex flex-col items-center w-full">
                    <Quote size={32} className="text-primary/20" />
                    <div className="space-y-6">
                      <h2 className="text-2xl font-bold text-slate-900 dark:text-white leading-[1.6] break-keep">{dailyVerse.text}</h2>
                      <div className="pt-6 border-t border-slate-100 dark:border-slate-800 space-y-3">
                        <p className="text-slate-500 dark:text-slate-400 italic text-[15px]">{dailyVerse.engText}</p>
                        <p className="text-slate-400 text-[10px] uppercase font-black tracking-widest">{dailyVerse.engRef}</p>
                      </div>
                    </div>
                    <p className="text-primary font-black text-xs tracking-[0.3em] uppercase">{dailyVerse.ref}</p>
                  </div>
                </div>
                  
                <div className="flex w-full gap-3 pt-2">
                  <button onClick={handleCopy} className={`flex-1 h-14 rounded-2xl flex items-center justify-center gap-2 border ${copied ? 'bg-green-50 text-green-600 border-green-100' : 'bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-300 border-slate-200 dark:border-slate-800'}`}>
                    {copied ? <Check size={18} /> : <Copy size={18} />}
                    <span className="text-[13px] font-bold">{copied ? t('home.copy_success') : '복사하기'}</span>
                  </button>
                  <button onClick={handleSaveImage} disabled={isSaving} className="w-14 h-14 bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-800 rounded-2xl flex items-center justify-center">
                    {isSaving ? <div className="w-5 h-5 border-2 border-slate-300 border-t-slate-700 rounded-full animate-spin" /> : <Download size={20} />}
                  </button>
                  <button onClick={() => {/* Simple Share Logic */}} className="w-14 h-14 bg-primary text-white rounded-2xl flex items-center justify-center"><Share2 size={20} /></button>
                </div>
              </motion.div>
            ) : (
              <div className="flex-1 px-6">
                <div className="h-full bg-slate-50 dark:bg-slate-900 rounded-[40px] flex flex-col items-center justify-center p-10 text-center gap-6 border-4 border-white dark:border-slate-800 transition-colors">
                  {latestNotice ? (
                    <>
                      <div className="space-y-4">
                        <div className="inline-block px-4 py-1.5 bg-primary/10 text-primary rounded-full text-[10px] font-black uppercase tracking-widest">Notice</div>
                        <h3 className="text-2xl font-bold text-slate-900 dark:text-white leading-tight break-keep">{latestNotice.title}</h3>
                        <p className="text-slate-500 line-clamp-3 text-sm">{latestNotice.content}</p>
                      </div>
                      <button onClick={() => navigate(`/notice/${latestNotice.id}`)} className="px-8 py-4 bg-primary text-white rounded-2xl font-bold shadow-lg shadow-primary/20">자세히 보기</button>
                    </>
                  ) : (
                    <>
                      <h3 className="text-2xl font-bold text-slate-900 dark:text-white">새로운 소식을<br/>준비 중입니다</h3>
                      <button onClick={() => setPage(0)} className="px-8 py-4 bg-slate-900 dark:bg-slate-800 text-white rounded-2xl font-bold">돌아가기</button>
                    </>
                  )}
                </div>
              </div>
            )}
          </AnimatePresence>
        )}
        
        {page === 0 && (
          <div className="mt-16 px-6 space-y-8">
            {activeAds.length > 0 && (
              <div onClick={() => handleAdClick(activeAds[0].id, activeAds[0].link_url)} onMouseEnter={() => handleAdView(activeAds[0].id)} className="w-full aspect-[21/9] rounded-[32px] overflow-hidden border-2 border-primary/10 shadow-sm cursor-pointer relative group">
                <img src={activeAds[0].image_url} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent flex flex-col justify-end p-6">
                   <div className="flex justify-between items-center">
                     <p className="text-white font-bold text-sm">{activeAds[0].title}</p>
                     <span className="text-[9px] text-white/80 font-black border border-white/30 px-2 py-0.5 rounded-full uppercase">AD</span>
                   </div>
                </div>
              </div>
            )}
            
            <div className="flex items-center justify-between">
              <h3 className="text-xl font-bold">최근 말씀</h3>
              <button onClick={() => navigate('/archive')} className="text-xs font-bold text-primary">전체보기</button>
            </div>
            
            <div className="space-y-4">
              {recentVerses.slice(0, recentVisibleCount).map((v) => (
                <div key={v.id} onClick={() => navigate(`/verse/${v.id}`)} className="flex items-center gap-4 p-4 bg-white rounded-[30px] border border-slate-50 shadow-sm">
                  <img src={v.img} className="w-16 h-16 rounded-2xl object-cover" />
                  <div className="flex-1 min-w-0">
                    <p className="font-bold truncate">{language === 'KO' ? v.text : v.engText}</p>
                    <p className="text-[10px] text-primary font-black">{language === 'KO' ? v.ref : v.engRef}</p>
                  </div>
                  <ChevronRight size={18} className="text-slate-200" />
                </div>
              ))}
              {recentVisibleCount < recentVerses.length && (
                <button onClick={() => setRecentVisibleCount(c => c + 7)} className="w-full py-5 text-[11px] font-black uppercase tracking-widest text-slate-400 border border-slate-100 rounded-3xl">More</button>
              )}
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
