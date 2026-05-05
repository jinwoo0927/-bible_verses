import { ArrowLeft, Bell, ChevronRight, Clock } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useState, useEffect } from 'react';
import { supabase } from '../lib/supabase';

interface NoticeItem {
  id: string;
  title: string;
  content: string;
  created_at: any;
}

export default function Notice() {
  const navigate = useNavigate();
  const [notices, setNotices] = useState<NoticeItem[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchNotices = async () => {
      try {
        const { data, error } = await supabase
          .from('notices')
          .select('*')
          .order('created_at', { ascending: false });
        if (error) throw error;
        setNotices(data || []);
      } catch (err) {
        console.error('Notice fetch error:', err);
      } finally {
        setLoading(false);
      }
    };
    fetchNotices();
  }, []);

  const formatDate = (isoStr: any) => {
    if (!isoStr) return '';
    return new Date(isoStr).toLocaleDateString('ko-KR');
  };

  return (
    <div className="flex flex-col min-h-screen bg-white dark:bg-slate-950 transition-colors duration-300">
      <header className="flex items-center p-6 bg-white dark:bg-slate-950 sticky top-0 z-40 border-b border-slate-50 dark:border-slate-900 transition-colors">
        <button onClick={() => navigate(-1)} className="p-2 hover:bg-slate-100 dark:hover:bg-slate-900 rounded-full transition-colors text-slate-800 dark:text-white">
          <ArrowLeft size={24} />
        </button>
        <h1 className="flex-1 text-center text-lg font-bold text-slate-900 dark:text-white pr-10">공지사항</h1>
      </header>

      <div className="p-6 space-y-4">
        {loading ? (
          <div className="flex justify-center py-20 opacity-20"><Clock className="animate-spin text-primary" size={24} /></div>
        ) : notices.length > 0 ? (
          notices.map((notice) => (
            <div key={notice.id} onClick={() => navigate(`/notice/${notice.id}`)} className="bg-white dark:bg-slate-900 p-5 rounded-3xl border border-slate-100 dark:border-slate-800 shadow-sm hover:shadow-md transition-all cursor-pointer group">
              <div className="flex items-center justify-between">
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 bg-primary rounded-full" />
                    <h3 className="text-base font-bold text-slate-800 dark:text-slate-100">{notice.title}</h3>
                  </div>
                  <p className="text-xs text-slate-400 dark:text-slate-500 ml-3.5 font-medium">{formatDate(notice.created_at)}</p>
                </div>
                <ChevronRight size={18} className="text-slate-300 dark:text-slate-600 group-hover:text-primary" />
              </div>
            </div>
          ))
        ) : (
          <div className="text-center py-20 text-slate-300 dark:text-slate-700">
             <Bell size={40} className="mx-auto mb-4 opacity-50" />
             <p className="text-sm font-bold">등록된 공지사항이 없습니다.</p>
          </div>
        )}
      </div>
    </div>
  );
}
