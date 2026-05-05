import { ArrowLeft, Clock } from 'lucide-react';
import { useNavigate, useParams } from 'react-router-dom';
import { useState, useEffect } from 'react';
import { supabase } from '../lib/supabase';

export default function NoticeDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [notice, setNotice] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchNotice = async () => {
      if (!id) return;
      try {
        const { data, error } = await supabase.from('notices').select('*').eq('id', id).single();
        if (error) throw error;
        setNotice(data);
      } catch (err) {
        console.error('NoticeDetail fetch error:', err);
      } finally {
        setLoading(false);
      }
    };
    fetchNotice();
  }, [id]);

  const formatDate = (isoStr: any) => {
    if (!isoStr) return '';
    return new Date(isoStr).toLocaleDateString('ko-KR', { year: 'numeric', month: 'long', day: 'numeric' });
  };

  return (
    <div className="flex flex-col min-h-screen bg-white dark:bg-slate-950">
      <header className="flex items-center p-6 border-b border-slate-50 dark:border-slate-900 sticky top-0 z-40 bg-white/95 dark:bg-slate-950/95 backdrop-blur-xl">
        <button onClick={() => navigate(-1)} className="p-2 text-slate-800 dark:text-white"><ArrowLeft size={24} /></button>
        <h1 className="flex-1 text-center text-lg font-bold text-slate-900 dark:text-white pr-10">공지사항</h1>
      </header>

      <main className="p-8">
        {loading ? (
          <div className="py-20 flex justify-center"><Clock className="animate-spin text-primary" size={24} /></div>
        ) : notice ? (
          <div className="max-w-2xl mx-auto space-y-8">
            <div className="space-y-3">
              <h1 className="text-2xl font-bold text-slate-900 dark:text-white leading-tight">{notice.title}</h1>
              <p className="text-xs text-slate-400 font-bold tracking-widest uppercase">{formatDate(notice.created_at)}</p>
            </div>
            <div className="h-px bg-slate-100 dark:bg-slate-900" />
            <div className="text-slate-600 dark:text-slate-400 leading-relaxed whitespace-pre-wrap text-base">{notice.content}</div>
          </div>
        ) : (
          <div className="text-center py-20 text-slate-300">공지사항을 찾을 수 없습니다.</div>
        )}
      </main>
    </div>
  );
}
