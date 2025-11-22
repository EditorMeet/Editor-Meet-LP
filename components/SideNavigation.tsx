import React from 'react';
import { Users, Briefcase } from 'lucide-react';

interface SideNavigationProps {
  currentPage: 'home' | 'client' | 'privacy' | 'admin';
  onNavigate: (page: string) => void;
}

const SideNavigation: React.FC<SideNavigationProps> = ({ currentPage, onNavigate }) => {
  // Don't show on admin or privacy pages
  if (currentPage === 'admin' || currentPage === 'privacy') return null;

  const isHome = currentPage === 'home';

  return (
    <div className="fixed right-0 top-1/2 transform -translate-y-1/2 z-40 hidden lg:flex flex-col shadow-[0_0_30px_rgba(0,0,0,0.2)] rounded-l-xl overflow-hidden bg-slate-900/90 backdrop-blur-md border-y border-l border-slate-700/50">
      {/* Creator Tab */}
      <button 
        onClick={() => onNavigate('home')}
        className={`
          group relative flex flex-col items-center justify-center py-6 px-3 transition-all duration-500
          ${isHome 
            ? 'bg-slate-900 text-amber-400 cursor-default' 
            : 'bg-slate-800 text-slate-400 hover:bg-slate-700 hover:text-white cursor-pointer'
          }
        `}
      >
        <div className={`p-2 rounded-lg mb-3 transition-colors ${isHome ? 'bg-amber-400/10' : 'bg-slate-700 group-hover:bg-slate-600'}`}>
          <Users className="w-5 h-5" />
        </div>
        <span className="writing-vertical-rl font-bold text-sm tracking-widest h-24 flex items-center justify-center">
          編集者の方はこちら
        </span>
        
        {/* Active Indicator */}
        {isHome && (
          <div className="absolute left-0 top-1/2 -translate-y-1/2 w-1 h-full bg-amber-400" />
        )}
      </button>

      <div className="w-full h-px bg-slate-700"></div>

      {/* Client Tab */}
      <button 
        onClick={() => onNavigate('client')}
        className={`
          group relative flex flex-col items-center justify-center py-6 px-3 transition-all duration-500
          ${!isHome 
            ? 'bg-white text-blue-600 cursor-default' 
            : 'bg-slate-800 text-slate-400 hover:bg-slate-50 hover:text-blue-600 cursor-pointer'
          }
        `}
      >
        <div className={`p-2 rounded-lg mb-3 transition-colors ${!isHome ? 'bg-blue-50' : 'bg-slate-700 group-hover:bg-white shadow-sm'}`}>
          <Briefcase className="w-5 h-5" />
        </div>
        <span className="writing-vertical-rl font-bold text-sm tracking-widest h-32 flex items-center justify-center">
          企業・発注者の方はこちら
        </span>

        {/* Active Indicator */}
        {!isHome && (
          <div className="absolute left-0 top-1/2 -translate-y-1/2 w-1 h-full bg-blue-600" />
        )}
      </button>
    </div>
  );
};

export default SideNavigation;