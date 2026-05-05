import { ReactNode } from 'react';
import { Home, Bookmark, Heart, Settings as SettingsIcon } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';

interface LayoutProps {
  children: ReactNode;
}

import { useLanguage } from '../context/LanguageContext';

export default function Layout({ children }: LayoutProps) {
  const { t } = useLanguage();
  const location = useLocation();
  const showNav = location.pathname !== '/' && !location.pathname.startsWith('/verse/');

  const navItems = [
    { path: '/home', icon: Home, label: t('nav.home') },
    { path: '/archive', icon: Bookmark, label: t('nav.archive') },
    { path: '/favorites', icon: Heart, label: t('nav.likes') },
    { path: '/settings', icon: SettingsIcon, label: t('nav.settings') },
  ];

  return (
    <div className="min-h-screen bg-slate-100 dark:bg-slate-900 flex flex-col items-center transition-colors duration-300">
      <div className="w-full max-w-lg bg-white dark:bg-slate-950 min-h-screen shadow-2xl relative flex flex-col overflow-x-hidden transition-colors">
        <main className="flex-1 flex flex-col pt-0 pb-32">
          <AnimatePresence mode="wait">
            <motion.div
              key={location.pathname}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="flex-1 flex flex-col"
            >
              {children}
            </motion.div>
          </AnimatePresence>
        </main>

        {showNav && (
          <nav className="fixed bottom-0 left-1/2 -translate-x-1/2 w-full max-w-lg bg-white/95 dark:bg-slate-950/95 backdrop-blur-xl border-t border-slate-50 dark:border-slate-900 px-8 pb-8 pt-4 z-50 transition-colors">
            <div className="flex justify-between items-center px-4">
              {navItems.map((item) => {
                const isActive = location.pathname === item.path;
                return (
                  <Link
                    key={item.path}
                    to={item.path}
                    className={`flex flex-col items-center gap-1 transition-colors ${
                      isActive ? 'text-primary' : 'text-slate-400 dark:text-slate-500 hover:text-primary'
                    }`}
                  >
                    <item.icon size={24} fill={isActive ? 'currentColor' : 'none'} />
                    <span className={`text-[10px] font-bold ${isActive ? '' : 'font-medium'}`}>
                      {item.label}
                    </span>
                  </Link>
                );
              })}
            </div>
          </nav>
        )}
      </div>
    </div>
  );
}
