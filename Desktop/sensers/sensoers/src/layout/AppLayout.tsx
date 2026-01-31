import React from 'react';
import Header from './Header';
import MobileNav from './MobileNav';
import { useSettings } from '../contexts/SettingsContext';

const AppLayout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { theme } = useSettings();
  
  return (
    <div className={`min-h-screen transition-colors duration-300 ${theme === 'dark' ? 'bg-[#1e2128] text-slate-200' : 'bg-white text-slate-800'}`}>
      <Header />
      <main className="pt-24 pb-24 px-4 max-w-6xl mx-auto min-h-screen">
        {children}
      </main>
      <MobileNav />
    </div>
  );
};

export default AppLayout;
