import React, { createContext, useContext, useState, ReactNode, useEffect } from 'react';

type Language = 'KO' | 'EN';

interface LanguageContextType {
  language: Language;
  toggleLanguage: () => void;
  t: (key: string) => string;
}

const translations: Record<Language, Record<string, string>> = {
  KO: {
    // Nav
    'nav.home': '홈',
    'nav.archive': '아카이브',
    'nav.likes': '좋아요',
    'nav.settings': '설정',

    // Home
    'home.today_grace': "TODAY'S GRACE",
    'home.share_title': '오늘의 말씀 공유',
    'home.share_error': '공유 기능을 지원하지 않는 환경입니다. 링크가 복사되었습니다.',
    'home.seed_button': '말씀 데이터 채우기 (Admin)',
    'home.recommend': '추천하기',
    'home.loading': '말씀을 불러오는 중...',
    'home.seeding': 'AI 말씀 생성 중 (약 15초)...',
    'home.seed_success': '성공! {count}개의 말씀이 추가되었습니다.',
    'home.seed_fail': '실패: {msg}',
    'home.no_verse': '오늘의 말씀을 찾을 수 없습니다.',
    'home.copy_success': '복사되었습니다!',
    'home.recommend_alert': '공유 기능은 모바일 환경에서 더 잘 작동합니다.',

    // Settings
    'settings.title': '설정',
    'settings.general': '일반 설정',
    'settings.notifications': '알림 설정',
    'settings.dark_mode': '다크 모드',
    'settings.language': '언어 설정',
    'settings.language_value': '한국어',
    'settings.support': '지원 및 문의',
    'settings.notice': '공지사항',
    'settings.inquiry': '1:1 문의하기',
    'settings.help': '도움말',
    'settings.footer_verse': '"주의 말씀은 내 발에 등이요 내 길에 빛이니이다" \n - 시편 119:105',

    // Inquiry
    'inquiry.title': '문의 및 제안',
    'inquiry.type': '문의 유형',
    'inquiry.type_general': '일반 문의',
    'inquiry.type_verse': '말씀 제안',
    'inquiry.type_bug': '불편 사항 접수',
    'inquiry.type_etc': '제휴 및 기타',
    'inquiry.content': '상세 내용',
    'inquiry.placeholder': '의견을 자유롭게 남겨주세요.',
    'inquiry.submit': '보내기',
    'inquiry.success_title': '제안이 접수되었습니다',
    'inquiry.success_msg': '소중한 의견 감사합니다.\n더 좋은 서비스를 위해 노력하겠습니다.',

    // Archive
    'archive.title': '아카이브',
    'archive.search_placeholder': '말씀 검색...',
    'archive.all': '전체',
    'archive.favorites': '즐겨찾기',

    // Splash
    'splash.title': '매일의 말씀',
    'splash.subtitle': '당신의 하루를 비추는 빛',
    'splash.start': '시작하기',
  },
  EN: {
    // Nav
    'nav.home': 'Home',
    'nav.archive': 'Archive',
    'nav.likes': 'Likes',
    'nav.settings': 'Settings',

    // Home
    'home.today_grace': "TODAY'S GRACE",
    'home.share_title': "Today's Scripture Share",
    'home.share_error': 'Sharing not supported. Link copied to clipboard.',
    'home.seed_button': 'Seed Data (Admin)',
    'home.recommend': 'Recommend App',
    'home.loading': 'Loading scripture...',
    'home.seeding': 'Generating AI verses (approx. 15s)...',
    'home.seed_success': 'Success! {count} verses added.',
    'home.seed_fail': 'Fail: {msg}',
    'home.no_verse': 'No verse found for today.',
    'home.copy_success': 'Copied!',
    'home.recommend_alert': 'Sharing works best on mobile devices.',

    // Settings
    'settings.title': 'Settings',
    'settings.general': 'General Settings',
    'settings.notifications': 'Notifications',
    'settings.dark_mode': 'Dark Mode',
    'settings.language': 'Language',
    'settings.language_value': 'English',
    'settings.support': 'Support & Inquiry',
    'settings.notice': 'Notice',
    'settings.inquiry': '1:1 Inquiry',
    'settings.help': 'Help',
    'settings.footer_verse': '"Your word is a lamp to my feet and a light to my path." \n - Psalm 119:105',

    // Inquiry
    'inquiry.title': 'Inquiry & Suggestions',
    'inquiry.type': 'Inquiry Type',
    'inquiry.type_general': 'General Inquiry',
    'inquiry.type_verse': 'Verse Suggestion',
    'inquiry.type_bug': 'Report an Issue',
    'inquiry.type_etc': 'Partnership & Etc',
    'inquiry.content': 'Content',
    'inquiry.placeholder': 'Please leave your comments freely.',
    'inquiry.submit': 'Send',
    'inquiry.success_title': 'Thank you!',
    'inquiry.success_msg': 'Suggestion received.\nWe will strive for better service.',

    // Archive
    'archive.title': 'Archive',
    'archive.search_placeholder': 'Search scripture...',
    'archive.all': 'All',
    'archive.favorites': 'Favorites',

    // Splash
    'splash.title': 'Daily Scripture',
    'splash.subtitle': 'A Light for Your Day',
    'splash.start': 'Start',
  }
};

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguage] = useState<Language>(() => {
    const saved = localStorage.getItem('app_language');
    return (saved as Language) || 'KO';
  });

  useEffect(() => {
    localStorage.setItem('app_language', language);
  }, [language]);

  const toggleLanguage = () => {
    setLanguage(prev => (prev === 'KO' ? 'EN' : 'KO'));
  };

  const t = (key: string) => {
    return translations[language][key] || key;
  };

  return (
    <LanguageContext.Provider value={{ language, toggleLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (context === undefined) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
}
