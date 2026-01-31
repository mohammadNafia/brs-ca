import React from 'react';
import { useSettings } from '../contexts/SettingsContext';
import { Moon, Sun } from 'lucide-react';
import { Link } from 'react-router-dom';

const Header: React.FC = () => {
  const { theme, toggleTheme, language, setLanguage } = useSettings();

  return (
    <header className="fixed top-0 left-0 right-0 z-50 h-16 bg-white dark:bg-[#1e2128] flex items-center justify-between px-8 border-b border-slate-50 dark:border-white/5">
      <Link to="/" className="flex items-center gap-2">
        <h1 className="text-xl font-bold text-slate-800 dark:text-white tracking-tight">
          weather App
        </h1>
      </Link>

      <div className="flex items-center gap-6">
        <button
          onClick={() => setLanguage(language === 'en' ? 'ar' : 'en')}
          className="text-sm font-bold text-slate-600 dark:text-slate-300 hover:text-brand transition-colors"
        >
          {language === 'en' ? 'العربية' : 'English'}
        </button>

        <button
          onClick={toggleTheme}
          className="text-slate-600 dark:text-slate-300 hover:text-brand transition-all"
        >
          {theme === 'dark' ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
        </button>
      </div>
    </header>
  );
};

export default Header;
