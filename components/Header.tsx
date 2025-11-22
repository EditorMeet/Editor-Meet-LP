import React, { useState, useEffect } from 'react';
import Button from './Button';
import { Briefcase, Users } from 'lucide-react';

interface HeaderProps {
  onNavigate: (page: string) => void;
  currentPage: string;
}

const Header: React.FC<HeaderProps> = ({ onNavigate, currentPage }) => {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleLogoClick = () => {
    onNavigate('home');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const scrollToForm = () => {
    const formId = currentPage === 'client' ? 'client-contact' : 'entry-form';
    if (document.getElementById(formId)) {
        document.getElementById(formId)?.scrollIntoView({ behavior: 'smooth' });
    } else {
        onNavigate(currentPage);
        setTimeout(() => {
            document.getElementById(formId)?.scrollIntoView({ behavior: 'smooth' });
        }, 100);
    }
  };

  // Dynamic styles based on page and scroll state
  const isClientPage = currentPage === 'client';
  
  // Header Background
  const headerBgClass = isScrolled
    ? (isClientPage ? 'bg-white/90 border-slate-200 shadow-sm' : 'bg-slate-900/90 border-slate-800 shadow-md')
    : 'bg-transparent border-transparent';

  // Text Colors
  const textColorClass = (isClientPage && !isScrolled) 
    ? 'text-slate-900' // Client Top (Transparent bg, assumes light hero bg needs dark text) -> Actually Client Hero has white bg, so dark text is good
    : (isClientPage ? 'text-slate-900' : 'text-white');

  // Button Variant
  const ctaVariant = isClientPage ? 'secondary' : 'primary';

  return (
    <header 
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 border-b backdrop-blur-md ${headerBgClass} py-4`}
    >
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        {/* Logo */}
        <div className="flex items-center gap-2 cursor-pointer" onClick={handleLogoClick}>
            <div className={`w-8 h-8 rounded-md flex items-center justify-center shadow-sm transition-colors ${isClientPage ? 'bg-blue-600' : 'bg-white'}`}>
                <div className={`w-4 h-4 rounded-full ${isClientPage ? 'bg-white' : 'bg-slate-900'}`}></div>
            </div>
            <span className={`font-black text-xl tracking-tight transition-colors ${textColorClass}`}>
                Editor Meet <span className={`hidden md:inline font-normal text-sm ml-1 ${isClientPage ? 'text-slate-500' : 'text-slate-400'}`}>{isClientPage ? 'for Business' : ''}</span>
            </span>
        </div>

        {/* Navigation & CTA */}
        <div className="flex items-center gap-3 md:gap-6">
            {/* Switcher */}
            <button 
              onClick={() => onNavigate(isClientPage ? 'home' : 'client')}
              className={`hidden md:flex items-center gap-2 text-sm font-medium transition-all px-4 py-2 rounded-full border ${
                isClientPage 
                  ? 'text-slate-600 border-slate-200 hover:border-blue-500 hover:text-blue-600 bg-slate-50' 
                  : 'text-slate-300 border-slate-700 hover:border-slate-500 hover:text-white bg-slate-800/50'
              }`}
            >
              {isClientPage ? (
                <>
                  <Users className="w-4 h-4" />
                  クリエイターの方はこちら
                </>
              ) : (
                <>
                  <Briefcase className="w-4 h-4" />
                  企業・発注者の方はこちら
                </>
              )}
            </button>

            <Button size="sm" variant={ctaVariant} className="hidden md:flex" onClick={scrollToForm}>
                {isClientPage ? 'お問い合わせ' : 'エントリー'}
            </Button>
            
            {/* Mobile Menu Button (Simplified) */}
            <div className="flex md:hidden gap-2">
               <button 
                  onClick={() => onNavigate(isClientPage ? 'home' : 'client')}
                  className={`flex items-center justify-center w-10 h-10 rounded-full border transition-colors ${
                    isClientPage
                      ? 'bg-slate-100 text-slate-600 border-slate-200'
                      : 'bg-slate-800 text-slate-300 border-slate-700'
                  }`}
                >
                  {isClientPage ? <Users className="w-5 h-5" /> : <Briefcase className="w-5 h-5" />}
               </button>
               <Button size="sm" variant={ctaVariant} className="px-3 text-xs" onClick={scrollToForm}>
                  {isClientPage ? '相談' : '登録'}
              </Button>
            </div>
        </div>
      </div>
    </header>
  );
};

export default Header;