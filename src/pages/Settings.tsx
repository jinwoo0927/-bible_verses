import { ArrowLeft, Bell, Moon, Globe, MessageSquare, HelpCircle, ChevronRight, ExternalLink } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useLanguage } from '../context/LanguageContext';
import { useTheme } from '../context/ThemeContext';

export default function Settings() {
  const navigate = useNavigate();
  const { language, toggleLanguage, t } = useLanguage();
  const { isDarkMode, toggleDarkMode } = useTheme();

  const sections = [
    {
      title: t('settings.general'),
      items: [
        { icon: Bell, label: t('settings.notifications'), action: <Toggle checked /> },
        { icon: Moon, label: t('settings.dark_mode'), action: <Toggle checked={isDarkMode} />, onClick: toggleDarkMode },
        { 
          icon: Globe, 
          label: t('settings.language'), 
          value: t('settings.language_value'),
          onClick: toggleLanguage
        },
      ]
    },
    {
      title: t('settings.support'),
      items: [
        { icon: MessageSquare, label: t('settings.inquiry'), onClick: () => navigate('/inquiry') },
        { icon: HelpCircle, label: t('settings.help'), onClick: () => navigate('/help') },
      ]
    },
    {
      title: '앱 정보',
      items: [
        { label: '버전 정보', value: '2.4.1 (Stable)', noChevron: true },
        { label: '서비스 이용약관', onClick: () => navigate('/terms') },
        { label: '개인정보 처리방침', onClick: () => navigate('/privacy') },
      ]
    }
  ];

  return (
    <div className="flex-1 flex flex-col bg-white dark:bg-slate-950 transition-colors duration-300">
      {/* Page Integrated Header */}
      <header className="sticky top-0 z-50 bg-white/95 dark:bg-slate-950/95 backdrop-blur-xl px-4 py-4 flex items-center justify-between border-b border-slate-50 dark:border-slate-900 transition-colors">
        <button 
          onClick={() => navigate('/home')} 
          className="w-10 h-10 flex items-center justify-center bg-slate-50 dark:bg-slate-900 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-2xl transition-all active:scale-95 text-slate-800 dark:text-white border border-slate-100 dark:border-slate-800"
        >
          <ArrowLeft size={20} strokeWidth={2.5} />
        </button>
        
        <div className="flex flex-col items-center pointer-events-none">
          <span className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em]">{t('settings.title')}</span>
          <div className="w-4 h-0.5 bg-primary/20 rounded-full mt-0.5" />
        </div>

        <div className="w-10" />
      </header>

      {/* Menu Sections */}
      <main className="px-6 space-y-8 pb-32 pt-8">
        {sections.map((section, idx) => (
          <div key={idx} className="space-y-4">
            <h3 className="px-2 text-xs font-black text-slate-300 dark:text-slate-600 uppercase tracking-widest transition-colors">{section.title}</h3>
            <div className="bg-slate-50/50 dark:bg-slate-900/50 rounded-[2.5rem] p-3 space-y-1 border border-slate-50/50 dark:border-slate-900/50 transition-colors">
              {section.items.map((item, iIdx) => (
                <div 
                  key={iIdx} 
                  onClick={() => {
                    if (item.onClick) {
                      item.onClick();
                    }
                  }}
                  className="flex items-center justify-between p-4 hover:bg-white dark:hover:bg-slate-800 rounded-[1.8rem] transition-all group cursor-pointer active:scale-[0.98]"
                >
                  <div className="flex items-center gap-4">
                    {item.icon && (
                      <div className="w-11 h-11 bg-white dark:bg-slate-800 shadow-sm text-primary rounded-2xl flex items-center justify-center transition-colors group-hover:bg-primary group-hover:text-white border border-slate-100 dark:border-slate-700">
                        <item.icon size={20} />
                      </div>
                    )}
                    <span className="text-base font-bold text-slate-700 dark:text-slate-200 transition-colors">{item.label}</span>
                  </div>
                  <div className="flex items-center gap-3">
                    {item.value && <span className="text-sm font-black text-slate-300 dark:text-slate-600 uppercase tracking-tighter transition-colors">{item.value}</span>}
                    {item.action ? item.action : (!item.noChevron && (item.iconAfter ? <item.iconAfter size={16} className="text-slate-300 dark:text-slate-600" /> : <ChevronRight size={18} strokeWidth={2.5} className="text-slate-200 group-hover:text-primary transition-colors" />))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}

        {/* Footer */}
        <div className="pt-8 text-center space-y-4 opacity-50">
          <p className="text-[10px] text-slate-400 font-bold px-8 leading-relaxed italic">
            {t('settings.footer_verse')}
          </p>
          <div className="w-8 h-1 bg-slate-100 rounded-full mx-auto" />
        </div>
      </main>
    </div>
  );
}

function Toggle({ checked = false }: { checked?: boolean }) {
  return (
    <div className={`w-12 h-6.5 rounded-full p-1 transition-all duration-300 relative border border-white/20 dark:border-slate-700/50 ${checked ? 'bg-primary shadow-lg shadow-primary/20' : 'bg-slate-200 dark:bg-slate-800'}`}>
      <div className={`w-4.5 h-4.5 bg-white dark:bg-slate-200 rounded-full shadow-md transition-all duration-300 ${checked ? 'translate-x-[22px]' : 'translate-x-0'}`} />
    </div>
  );
}
