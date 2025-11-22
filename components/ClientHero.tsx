import React from 'react';
import { motion } from 'framer-motion';
import Button from './Button';
import { ArrowRight, CheckCircle } from 'lucide-react';

const ClientHero: React.FC = () => {
  const scrollToContact = () => {
    document.getElementById('client-contact')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="relative min-h-screen flex items-center bg-white pt-20 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 w-full grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        
        {/* Left Content */}
        <div className="relative z-10 order-2 lg:order-1 pb-10 lg:pb-0">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <span className="inline-flex items-center py-1.5 px-4 rounded-full bg-slate-100 text-slate-600 text-xs font-bold tracking-widest mb-8 border border-slate-200">
              FOR ENTERPRISE
            </span>
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-black text-slate-900 leading-tight tracking-tight mb-8 break-keep">
              動画制作の<br />
              <span className="text-blue-600">「最適解」</span>を<br className="md:hidden" />
              ここから。
            </h1>
            <p className="text-base md:text-lg text-slate-600 font-medium leading-loose mb-10 max-w-lg break-keep">
              審査通過率5%のトップクリエイターチームが、<br className="hidden md:block" />
              貴社の事業課題を「動画」で解決します。<br className="hidden md:block" />
              チーム体制の構築から運用まで、<br className="md:hidden" />ワンストップでサポート。
            </p>
            
            <div className="flex flex-col space-y-4 mb-12">
                {[
                    "厳選されたプロフェッショナルのみ在籍",
                    "YouTube / 広告 / Shorts 全方位対応",
                    "最短3日でチーム体制を構築"
                ].map((item, i) => (
                    <div key={i} className="flex items-center text-slate-800 font-bold text-lg">
                        <CheckCircle className="w-6 h-6 text-blue-600 mr-4 shrink-0" />
                        {item}
                    </div>
                ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="flex flex-col sm:flex-row gap-5"
          >
            <Button size="lg" variant="secondary" className="h-16 px-10 text-lg font-bold shadow-xl shadow-blue-600/20" onClick={scrollToContact}>
              無料相談・資料請求
              <ArrowRight className="ml-2 w-5 h-5" />
            </Button>
            <Button 
                size="lg" 
                variant="outline" 
                className="h-16 px-10 text-lg font-bold border-slate-200 text-slate-600 hover:border-slate-400 hover:bg-slate-50 hover:text-slate-900"
                onClick={() => document.getElementById('client-features')?.scrollIntoView({ behavior: 'smooth' })}
            >
              詳細を見る
            </Button>
          </motion.div>
        </div>

        {/* Right Image - Positioned to the right of the text on Desktop */}
        <motion.div 
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1, delay: 0.3 }}
            className="relative order-1 lg:order-2 h-[300px] md:h-[400px] lg:h-[700px] w-full"
        >
            <div className="absolute inset-0 bg-gradient-to-tr from-blue-50 to-indigo-50 rounded-[3rem] rotate-3 opacity-50"></div>
            <div className="absolute inset-0 rounded-[2.5rem] overflow-hidden shadow-2xl z-10">
                <img 
                    src="https://images.unsplash.com/photo-1601506521937-0121a7fc2a6b?q=80&w=2070&auto=format&fit=crop" 
                    alt="Professional Cinema Camera" 
                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900/30 to-transparent opacity-20"></div>
            </div>
        </motion.div>

      </div>
    </div>
  );
};

export default ClientHero;