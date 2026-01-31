import React from 'react';
import { Home } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';

const MobileNav: React.FC = () => {
  const location = useLocation();
  const isActive = (path: string) => location.pathname === path;

  return (
    <nav className="fixed bottom-0 left-0 right-0 h-16 bg-white dark:bg-[#1e2128] border-t border-slate-100 dark:border-white/5 flex items-center justify-center z-50">
      <Link 
        to="/" 
        className={`flex flex-col items-center justify-center transition-colors ${isActive('/') ? 'text-brand' : 'text-slate-300'}`}
      >
        <div className="p-1">
          <Home className="w-6 h-6" />
        </div>
      </Link>
    </nav>
  );
};

export default MobileNav;
