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
  },
  {
    id: 'v3',
    text: "두려워하지 말라 내가 너와 함께 함이라 놀라지 말라 나는 네 하나님이 됨이라",
    ref: "이사야 41:10",
    engText: "Fear not, for I am with you; be not dismayed, for I am your God.",
    engRef: "Isaiah 41:10",
    img: "https://images.unsplash.com/photo-1518173946687-a4c8a9b749f4?auto=format&fit=crop&q=80&w=800"
  },
  {
    id: 'v4',
    text: "너희 염려를 다 주께 맡기라 이는 그가 너희를 돌보심이라",
    ref: "베드로전서 5:7",
    engText: "Cast all your anxiety on him because he cares for you.",
    engRef: "1 Peter 5:7",
    img: "https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&q=80&w=800"
  },
  {
    id: 'v5',
    text: "항상 기뻐하라 쉬지 말고 기도하라 범사에 감사하라",
    ref: "데살로니가전서 5:16-18",
    engText: "Rejoice always, pray continually, give thanks in all circumstances.",
    engRef: "1 Thessalonians 5:16-18",
    img: "https://images.unsplash.com/photo-1499209974431-9dac3dc5c27d?auto=format&fit=crop&q=80&w=800"
  }
];

export async function getDailyVerseFromSupabase() {
  try {
    const today = new Date().toISOString().split('T')[0];
    
    // 0. Check cache first for day consistency
    const cachedData = localStorage.getItem('daily_verse_data');
    const cachedDate = localStorage.getItem('daily_verse_date');
    if (cachedData && cachedDate === today) {
      try {
        return JSON.parse(cachedData);
      } catch (e) {
        localStorage.removeItem('daily_verse_data');
      }
    }

    // 1. Get total count
    const { count, error: countError } = await supabase
      .from('verses')
      .select('*', { count: 'exact', head: true });
    
    if (countError || !count || count === 0) {
      console.warn("No verses in DB, using fallback");
      const randomIndex = Math.floor(Math.random() * BIBLE_VERSES.length);
      return BIBLE_VERSES[randomIndex];
    }

    // 2. Personalized Indexing
    let visitorId = localStorage.getItem('visitor_id');
    if (!visitorId) {
      visitorId = Math.random().toString(36).substring(2, 15);
      localStorage.setItem('visitor_id', visitorId);
    }

    const seedStr = `${visitorId}-${today}`;
    
    // Hash for seeding
    let hash = 0;
    for (let i = 0; i < seedStr.length; i++) {
        hash = ((hash << 5) - hash) + seedStr.charCodeAt(i);
        hash |= 0;
    }
    const seed = Math.abs(hash);
    const dailyIndex = seed % count;

    const { data, error } = await supabase
      .from('verses')
      .select('*')
      .order('id', { ascending: true })
      .range(dailyIndex, dailyIndex)
      .single();
    
    if (data) {
      localStorage.setItem('daily_verse_data', JSON.stringify(data));
      localStorage.setItem('daily_verse_date', today);
      return data;
    }
    return BIBLE_VERSES[0];
  } catch (error) {
    console.error("Fetch Daily Verse Error:", error);
    const randomIndex = Math.floor(Math.random() * BIBLE_VERSES.length);
    return BIBLE_VERSES[randomIndex];
  }
}
