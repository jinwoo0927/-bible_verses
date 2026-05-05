import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  ArrowLeft, 
  Plus, 
  Bell, 
  MessageCircle, 
  Trash2, 
  Clock,
  User,
  Shield,
  Layout,
  Link as LinkIcon,
  Image as ImageIcon,
  Upload,
  Eye,
  MousePointerClick,
  BarChart3,
  X,
  LogOut
} from 'lucide-react';
import { supabase } from '../lib/supabase';
import { motion, AnimatePresence } from 'motion/react';
import { useLanguage } from '../context/LanguageContext';
import { Notice, Inquiry, Ad } from '../types';

export default function Admin() {
  const navigate = useNavigate();
  const { t } = useLanguage();
  const [session, setSession] = useState<any>(null);
  const [activeTab, setActiveTab] = useState<'notices' | 'inquiries' | 'ads'>('notices');
  
  const [notices, setNotices] = useState<Notice[]>([]);
  const [inquiries, setInquiries] = useState<Inquiry[]>([]);
  const [ads, setAds] = useState<Ad[]>([]);
  const [loading, setLoading] = useState(true);

  // Form states
  const [showAddNotice, setShowAddNotice] = useState(false);
  const [newNotice, setNewNotice] = useState({ title: '', content: '' });

  const [showAddAd, setShowAddAd] = useState(false);
  const [newAd, setNewAd] = useState({ title: '', image_url: '', link_url: '', active: true });
  const [adImage, setAdImage] = useState<File | null>(null);
  const [adImagePreview, setAdImagePreview] = useState<string | null>(null);

  // Inquiry detail
  const [selectedInquiry, setSelectedInquiry] = useState<Inquiry | null>(null);
  const [adminNote, setAdminNote] = useState('');

  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    supabase.auth.getSession().then(({ data: { session } }) => {
      setSession(session);
      if (!session) navigate('/login');
    });

    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      setSession(session);
      if (!session) navigate('/login');
    });

    return () => subscription.unsubscribe();
  }, [navigate]);

  useEffect(() => {
    if (session) {
      fetchData();
    }
  }, [session, activeTab]);

  async function fetchData() {
    setLoading(true);
    try {
      if (activeTab === 'notices') {
        const { data, error } = await supabase.from('notices').select('*').order('created_at', { ascending: false });
        if (error) throw error;
        setNotices(data || []);
      } else if (activeTab === 'inquiries') {
        const { data, error } = await supabase.from('inquiries').select('*').order('created_at', { ascending: false });
        if (error) throw error;
        setInquiries(data || []);
      } else if (activeTab === 'ads') {
        const { data, error } = await supabase.from('ads').select('*').order('created_at', { ascending: false });
        if (error) throw error;
        setAds(data || []);
      }
    } catch (err: any) {
      console.error('Fetch error:', err.message);
    } finally {
      setLoading(false);
    }
  }

  const handleLogout = async () => {
    await supabase.auth.signOut();
    navigate('/login');
  };

  const handleAddNotice = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newNotice.title || !newNotice.content) return;
    
    setSubmitting(true);
    try {
      const { error } = await supabase.from('notices').insert([{
        title: newNotice.title,
        content: newNotice.content
      }]);
      if (error) throw error;
      setNewNotice({ title: '', content: '' });
      setShowAddNotice(false);
      alert('공지가 성공적으로 등록되었습니다.');
      await fetchData();
    } catch (err: any) {
      alert(`공지 등록 실패: ${err.message}`);
    } finally {
      setSubmitting(false);
    }
  };

  const handleDeleteNotice = async (id: string) => {
    if (!confirm('정말 삭제하시겠습니까?')) return;
    try {
      const { error } = await supabase.from('notices').delete().eq('id', id);
      if (error) throw error;
      fetchData();
    } catch (err: any) {
      alert(`삭제 실패: ${err.message}`);
    }
  };

  const handleAddAd = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newAd.link_url || (!newAd.image_url && !adImage)) {
      alert('광고 이미지와 링크 주소를 입력해 주세요.');
      return;
    }

    setSubmitting(true);
    try {
      let finalImageUrl = newAd.image_url;

      if (adImage) {
        const fileName = `ads/${Date.now()}_${adImage.name.replace(/\s+/g, '_')}`;
        
        const { data: uploadData, error: uploadError } = await supabase.storage
          .from('images')
          .upload(fileName, adImage);

        if (uploadError) throw uploadError;

        const { data: { publicUrl } } = supabase.storage
          .from('images')
          .getPublicUrl(fileName);

        finalImageUrl = publicUrl;
      }

      const { error } = await supabase.from('ads').insert([{
        title: newAd.title,
        image_url: finalImageUrl,
        link_url: newAd.link_url,
        active: newAd.active,
        click_count: 0,
        view_count: 0
      }]);

      if (error) throw error;
      
      setNewAd({ title: '', image_url: '', link_url: '', active: true });
      setAdImage(null);
      setAdImagePreview(null);
      setShowAddAd(false);
      alert('광고가 성공적으로 등록되었습니다.');
      await fetchData();
    } catch (err: any) {
      alert(`광고 등록 실패: ${err.message}`);
    } finally {
      setSubmitting(false);
    }
  };

  const toggleAdActive = async (id: string, currentStatus: boolean) => {
    try {
      const { error } = await supabase.from('ads').update({ active: !currentStatus }).eq('id', id);
      if (error) throw error;
      fetchData();
    } catch (err: any) {
      alert(`상태 변경 실패: ${err.message}`);
    }
  };

  const handleDeleteAd = async (id: string) => {
    if (!confirm('정말 삭제하시겠습니까?')) return;
    try {
      const { error } = await supabase.from('ads').delete().eq('id', id);
      if (error) throw error;
      fetchData();
    } catch (err: any) {
      alert(`광고 삭제 실패: ${err.message}`);
    }
  };

  const formatDate = (isoStr: any) => {
    if (!isoStr) return '-';
    const date = new Date(isoStr);
    return date.toLocaleDateString('ko-KR', { month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' });
  };

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setAdImage(file);
      const reader = new FileReader();
      reader.onloadend = () => {
        setAdImagePreview(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  if (!session) return null;

  return (
    <div className="flex flex-col min-h-screen bg-slate-50 pb-20">
      <header className="sticky top-0 z-40 bg-white border-b border-slate-100 px-6 py-5 flex items-center justify-between">
        <div className="flex items-center gap-4">
          <button onClick={() => navigate(-1)} className="p-2 hover:bg-slate-50 rounded-full transition-colors text-slate-400">
            <ArrowLeft size={24} />
          </button>
          <div>
            <h1 className="text-lg font-bold text-slate-900">관리자 센터</h1>
            <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest">Admin Dashboard</p>
          </div>
        </div>
        <button 
          onClick={handleLogout}
          className="p-2 text-slate-400 hover:text-red-500 transition-colors"
          title="로그아웃"
        >
          <LogOut size={20} />
        </button>
      </header>

      {/* Tabs */}
      <div className="flex px-6 pt-6 gap-2">
        <button 
          onClick={() => setActiveTab('notices')}
          className={`flex-1 flex items-center justify-center gap-2 py-4 rounded-2xl font-bold transition-all ${activeTab === 'notices' ? 'bg-primary text-white shadow-lg shadow-primary/20' : 'bg-white text-slate-400 border border-slate-100'}`}
        >
          <Bell size={18} />
          <span>공지</span>
        </button>
        <button 
          onClick={() => setActiveTab('inquiries')}
          className={`flex-1 flex items-center justify-center gap-2 py-4 rounded-2xl font-bold transition-all ${activeTab === 'inquiries' ? 'bg-primary text-white shadow-lg shadow-primary/20' : 'bg-white text-slate-400 border border-slate-100'}`}
        >
          <MessageCircle size={18} />
          <span>문의</span>
        </button>
        <button 
          onClick={() => setActiveTab('ads')}
          className={`flex-1 flex items-center justify-center gap-2 py-4 rounded-2xl font-bold transition-all ${activeTab === 'ads' ? 'bg-primary text-white shadow-lg shadow-primary/20' : 'bg-white text-slate-400 border border-slate-100'}`}
        >
          <Layout size={18} />
          <span>광고</span>
        </button>
      </div>

      <main className="p-6">
        {loading ? (
          <div className="flex flex-col items-center justify-center py-20 opacity-20">
            <Clock className="animate-spin mb-4" size={32} />
            <p className="text-sm font-bold">데이터를 불러오는 중...</p>
          </div>
        ) : activeTab === 'notices' ? (
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <p className="text-xs font-bold text-slate-400 uppercase tracking-widest">목록 ({notices.length})</p>
              <button 
                onClick={() => setShowAddNotice(true)}
                className="flex items-center gap-1.5 px-4 py-2 bg-slate-900 text-white rounded-xl text-xs font-bold active:scale-95 transition-all"
              >
                <Plus size={14} />
                <span>새 공지</span>
              </button>
            </div>
            <div className="space-y-4">
              {notices.map(notice => (
                <div key={notice.id} className="bg-white p-5 rounded-3xl border border-slate-100 shadow-sm">
                   <div className="flex justify-between items-start mb-3">
                     <h3 className="font-bold text-slate-800">{notice.title}</h3>
                     <button onClick={() => handleDeleteNotice(notice.id)} className="p-2 text-slate-300 hover:text-red-500">
                        <Trash2 size={16} />
                     </button>
                   </div>
                   <p className="text-sm text-slate-500 whitespace-pre-wrap mb-4">{notice.content}</p>
                   <p className="text-[10px] text-slate-300">{(notice as any).created_at ? formatDate((notice as any).created_at) : '-'}</p>
                </div>
              ))}
            </div>
          </div>
        ) : activeTab === 'ads' ? (
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <p className="text-xs font-bold text-slate-400 uppercase tracking-widest">광고 목록 ({ads.length})</p>
              <button 
                onClick={() => setShowAddAd(true)}
                className="flex items-center gap-1.5 px-4 py-2 bg-slate-900 text-white rounded-xl text-xs font-bold active:scale-95 transition-all"
              >
                <Plus size={14} />
                <span>광고 추가</span>
              </button>
            </div>
            <div className="space-y-4">
              {ads.map(ad => (
                <div key={ad.id} className="bg-white p-5 rounded-3xl border border-slate-100 shadow-sm flex flex-col gap-4">
                  <div className="flex gap-4">
                    <img src={ad.image_url} className="w-20 h-20 object-cover rounded-xl bg-slate-100" />
                    <div className="flex-1 min-w-0">
                      <div className="flex justify-between items-start">
                        <h3 className="font-bold text-slate-800 truncate">{ad.title || '배너'}</h3>
                        <button onClick={() => handleDeleteAd(ad.id)} className="p-1 text-slate-300 hover:text-red-500">
                          <Trash2 size={14} />
                        </button>
                      </div>
                      <p className="text-[10px] text-slate-400 truncate mb-2">{ad.link_url}</p>
                      <button 
                        onClick={() => toggleAdActive(ad.id, ad.active)}
                        className={`text-[10px] px-2 py-0.5 rounded-full font-black uppercase tracking-widest ${ad.active ? 'bg-green-100 text-green-600' : 'bg-slate-100 text-slate-400'}`}
                      >
                        {ad.active ? 'Active' : 'Paused'}
                      </button>
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-2 pt-4 border-t border-slate-50">
                    <div className="bg-slate-50 p-2 rounded-xl text-center">
                      <span className="text-[10px] font-bold text-slate-400">노출: {(ad as any).view_count || 0}</span>
                    </div>
                    <div className="bg-slate-50 p-2 rounded-xl text-center">
                      <span className="text-[10px] font-bold text-slate-400">클릭: {(ad as any).click_count || 0}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ) : (
          <div className="space-y-4">
            {inquiries.map(inquiry => (
              <div key={inquiry.id} className="bg-white p-5 rounded-3xl border border-slate-100 shadow-sm">
                <div className="flex justify-between items-center mb-2">
                  <span className={`text-[10px] px-2 py-0.5 rounded-full font-black uppercase ${inquiry.status === 'replied' ? 'bg-green-100 text-green-600' : 'bg-amber-100 text-amber-600'}`}>
                    {inquiry.status}
                  </span>
                  <span className="text-[10px] text-slate-300">{formatDate((inquiry as any).created_at)}</span>
                </div>
                <p className="font-bold text-slate-800 mb-1">{inquiry.content}</p>
                <p className="text-xs text-slate-400">{inquiry.user_email || '익명 사용자'}</p>
              </div>
            ))}
          </div>
        )}
      </main>

      {/* Add Notice Modal */}
      <AnimatePresence>
        {showAddNotice && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm">
            <motion.div initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} className="w-full max-w-lg bg-white rounded-[40px] p-8 space-y-6">
              <div className="flex items-center justify-between">
                <h2 className="text-2xl font-bold">공지 작성</h2>
                <button onClick={() => setShowAddNotice(false)} className="p-2 bg-slate-50 rounded-full"><X size={20} /></button>
              </div>
              <div className="space-y-4">
                <input 
                  placeholder="제목"
                  value={newNotice.title}
                  onChange={e => setNewNotice(p => ({ ...p, title: e.target.value }))}
                  className="w-full h-14 px-6 bg-slate-50 rounded-2xl outline-none font-bold"
                />
                <textarea 
                  placeholder="내용"
                  value={newNotice.content}
                  onChange={e => setNewNotice(p => ({ ...p, content: e.target.value }))}
                  className="w-full h-40 p-6 bg-slate-50 rounded-2xl outline-none font-medium resize-none"
                />
              </div>
              <button 
                onClick={handleAddNotice}
                disabled={submitting}
                className="w-full h-16 bg-primary text-white font-bold rounded-3xl"
              >
                {submitting ? '등록 중...' : '등록하기'}
              </button>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Add Ad Modal */}
      <AnimatePresence>
        {showAddAd && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm">
            <motion.div initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} className="w-full max-w-lg bg-white rounded-[40px] p-8 space-y-6 overflow-y-auto max-h-[90vh]">
              <div className="flex items-center justify-between">
                <h2 className="text-2xl font-bold">광고 추가</h2>
                <button onClick={() => setShowAddAd(false)} className="p-2 bg-slate-50 rounded-full"><X size={20} /></button>
              </div>
              <div className="space-y-4">
                <input 
                  placeholder="광고 제목"
                  value={newAd.title}
                  onChange={e => setNewAd(p => ({ ...p, title: e.target.value }))}
                  className="w-full h-14 px-6 bg-slate-50 rounded-2xl font-bold outline-none"
                />
                <div className="relative h-32 border-2 border-dashed border-slate-100 rounded-2xl flex flex-col items-center justify-center bg-slate-50 group">
                  <input type="file" accept="image/*" onChange={handleImageChange} className="absolute inset-0 opacity-0 cursor-pointer z-10" />
                  {adImagePreview ? (
                    <img src={adImagePreview} className="w-full h-full object-cover rounded-xl" />
                  ) : (
                    <>
                      <Upload className="text-slate-300 mb-2" />
                      <p className="text-xs text-slate-400 font-bold">이미지 업로드</p>
                    </>
                  )}
                </div>
                <div className="space-y-2">
                  <p className="text-[10px] text-slate-400 font-bold ml-2">또는 이미지 URL</p>
                  <input 
                    placeholder="https://..."
                    value={newAd.image_url}
                    onChange={e => {
                      setNewAd(p => ({ ...p, image_url: e.target.value }));
                      setAdImage(null);
                      setAdImagePreview(null);
                    }}
                    className="w-full h-12 px-6 bg-slate-50 rounded-2xl outline-none text-xs"
                  />
                </div>
                <input 
                  placeholder="링크 URL"
                  value={newAd.link_url}
                  onChange={e => setNewAd(p => ({ ...p, link_url: e.target.value }))}
                  className="w-full h-14 px-6 bg-slate-50 rounded-2xl outline-none font-medium"
                />
              </div>
              <button 
                onClick={handleAddAd}
                disabled={submitting}
                className="w-full h-16 bg-primary text-white font-bold rounded-3xl"
              >
                {submitting ? '등록 중...' : '광고 등록하기'}
              </button>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
