import { ArrowLeft, Send } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useState, FormEvent } from 'react';
import { motion } from 'motion/react';
import { useLanguage } from '../context/LanguageContext';
import { supabase } from '../lib/supabase';

export default function Inquiry() {
  const navigate = useNavigate();
  const { t } = useLanguage();
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [inquiryData, setInquiryData] = useState({
    type: 'General Inquiry',
    content: '',
    user_email: ''
  });

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      const { error } = await supabase.from('inquiries').insert([{
        type: inquiryData.type,
        content: inquiryData.content,
        user_email: inquiryData.user_email,
        status: 'pending'
      }]);
      if (error) throw error;
      setSubmitted(true);
      setTimeout(() => navigate('/home'), 2000);
    } catch (err: any) {
      alert(`문의 등록 실패: ${err.message}`);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex flex-col min-h-screen bg-white dark:bg-slate-950 transition-colors duration-300">
      <header className="flex items-center p-6 bg-white dark:bg-slate-950 sticky top-0 z-40 border-b border-slate-50 dark:border-slate-900 transition-colors">
        <button onClick={() => navigate(-1)} className="p-2 hover:bg-slate-100 rounded-full text-slate-800 dark:text-white">
          <ArrowLeft size={24} />
        </button>
        <h1 className="flex-1 text-center text-lg font-bold text-slate-900 dark:text-white pr-10">{t('inquiry.title')}</h1>
      </header>

      <div className="p-8 flex-1">
        {submitted ? (
          <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} className="h-full flex flex-col items-center justify-center text-center space-y-6">
            <div className="w-20 h-20 bg-primary/10 text-primary rounded-[2.5rem] flex items-center justify-center"><Send size={40} /></div>
            <div className="space-y-2">
              <h2 className="text-2xl font-bold">{t('inquiry.success_title')}</h2>
              <p className="text-slate-500">{t('inquiry.success_msg')}</p>
            </div>
          </motion.div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-8">
            <div className="space-y-6">
              <div className="space-y-2">
                <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest ml-4">{t('inquiry.type')}</label>
                <select value={inquiryData.type} onChange={e => setInquiryData(prev => ({ ...prev, type: e.target.value }))} className="w-full h-16 px-6 bg-slate-50 rounded-3xl border border-slate-100 font-bold outline-none">
                  <option value="General Inquiry">{t('inquiry.type_general')}</option>
                  <option value="Verse Request">{t('inquiry.type_verse')}</option>
                  <option value="Bug Report">{t('inquiry.type_bug')}</option>
                  <option value="Others">{t('inquiry.type_etc')}</option>
                </select>
              </div>
              <div className="space-y-2">
                <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest ml-4">이메일 (답변용)</label>
                <input type="email" placeholder="name@example.com" value={inquiryData.user_email} onChange={e => setInquiryData(prev => ({ ...prev, user_email: e.target.value }))} className="w-full h-16 px-6 bg-slate-50 rounded-3xl border border-slate-100 font-bold outline-none" />
              </div>
              <div className="space-y-2">
                <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest ml-4">{t('inquiry.content')}</label>
                <textarea required placeholder={t('inquiry.placeholder')} value={inquiryData.content} onChange={e => setInquiryData(prev => ({ ...prev, content: e.target.value }))} className="w-full h-64 p-6 bg-slate-50 rounded-3xl border border-slate-100 font-medium resize-none outline-none" />
              </div>
            </div>
            <button type="submit" disabled={loading} className="w-full h-18 bg-primary text-white font-bold rounded-3xl shadow-xl flex items-center justify-center gap-2">
              {loading ? '...' : <Send size={20} />} {t('inquiry.submit')}
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
