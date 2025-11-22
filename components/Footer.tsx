import React from 'react';
import Button from './Button';

interface FooterProps {
  onNavigate: (page: string) => void;
}

const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  const scrollToForm = () => {
    if (document.getElementById('entry-form')) {
      document.getElementById('entry-form')?.scrollIntoView({ behavior: 'smooth' });
    } else {
      onNavigate('home');
      setTimeout(() => {
          document.getElementById('entry-form')?.scrollIntoView({ behavior: 'smooth' });
      }, 100);
    }
  };

  return (
    <footer className="bg-slate-900 pt-20 pb-10 border-t border-slate-800 relative">
      <div className="max-w-4xl mx-auto px-6 text-center mb-20">
        <h2 className="text-2xl sm:text-3xl md:text-5xl font-bold text-white mb-8 leading-tight break-keep">
          あなたのクリエイティブには、<br />
          もっと価値がある。
        </h2>
        <p className="text-slate-300 text-base md:text-lg mb-10 break-keep">
          一流のクライアントと出会い、<br className="md:hidden"/>編集者としてのキャリアを次のステージへ。
        </p>
        
        <div className="flex justify-center">
          <Button size="lg" variant="primary" className="w-full md:w-auto shadow-2xl" onClick={scrollToForm}>
            Editor Meetに審査エントリーする
          </Button>
        </div>
        <p className="mt-4 text-slate-500 text-sm">（所要時間：約3分）</p>
      </div>

      <div className="border-t border-slate-800 pt-8 text-center">
        <div className="flex items-center justify-center space-x-2 mb-4">
             <div className="w-6 h-6 bg-white rounded-sm flex items-center justify-center">
                <div className="w-3 h-3 bg-slate-900 rounded-full"></div>
             </div>
             <span className="text-white font-bold text-lg tracking-tight">Editor Meet</span>
        </div>
        
        <div className="flex items-center justify-center gap-6 mb-6 text-sm text-slate-400">
          <button onClick={() => onNavigate('privacy')} className="hover:text-white transition-colors">
            プライバシーポリシー
          </button>
        </div>

        <p className="text-slate-500 text-sm">© Editor Meet All Rights Reserved.</p>

        {/* Hidden Admin Link for demo purposes */}
        <div className="absolute bottom-2 right-2">
          <button onClick={() => onNavigate('admin')} className="text-slate-800 text-xs hover:text-slate-600 transition-colors">Admin (Dev)</button>
        </div>
      </div>
    </footer>
  );
};

export default Footer;