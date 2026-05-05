import { supabase } from '../lib/supabase';

// 로컬 폴백 데이터
export const BIBLE_VERSES = [
  { 
    id: 'v1',
    text: "여호와는 나의 목자시니 내게 부족함이 없으리로다", 
    ref: "시편 23:1", 
    engText: "The Lord is my shepherd; I shall not want.",
    engRef: "Psalm 23:1",
    img: "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?auto=format&fit=crop&q=80&w=800"
  },
  { 
    id: 'v2',
    text: "내게 능력 주시는 자 안에서 내가 모든 것을 할 수 있느니라", 
    ref: "빌립보서 4:13", 
    engText: "I can do all things through Christ who strengthens me.",
    engRef: "Philippians 4:13",
    img: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&q=80&w=800"
  }
];

export async function getDailyVerseFromSupabase() {
  const now = new Date();
  const dayOfYear = Math.floor((now.getTime() - new Date(now.getFullYear(), 0, 0).getTime()) / (1000 * 60 * 60 * 24));
  const order = (dayOfYear % 365) + 1;

  try {
    const { data, error } = await supabase
      .from('verses')
      .select('*')
      .eq('order', order)
      .single();
    
    if (data) return data;
    
    // Fallback: Get latest
    const { data: latest } = await supabase
      .from('verses')
      .select('*')
      .order('order', { ascending: false })
      .limit(1)
      .single();
      
    return latest || BIBLE_VERSES[0];
  } catch (error) {
    console.error("Fetch Daily Verse Error:", error);
    return BIBLE_VERSES[0];
  }
}
