import React from 'react';
import { motion } from 'framer-motion';
import Button from './Button';

const Hero: React.FC = () => {
  const scrollToForm = () => {
    document.getElementById('entry-form')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <img 
          src="https://images.unsplash.com/photo-1535016120720-40c6879c3ac2?q=80&w=2070&auto=format&fit=crop" 
          alt="Video Editing Workspace" 
          className="w-full h-full object-cover opacity-60" 
        />
        <div className="absolute inset-0 bg-gradient-to-b from-slate-900/70 via-slate-900/80 to-slate-900"></div>
      </div>

      {/* Content */}
      <div className="relative z-10 px-6 max-w-5xl mx-auto text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <h2 className="text-blue-400 font-bold tracking-widest uppercase text-sm md:text-base mb-6">
            NO MORE SALES. JUST CREATE.
          </h2>
          <h1 className="text-2xl sm:text-3xl md:text-6xl lg:text-7xl font-black leading-tight md:leading-tight mb-8 text-white drop-shadow-2xl break-keep">
            営業は、もう終わり。<br />
            あなたの<span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-300 to-amber-500">「編集スキル」</span>を、<br />
            正当な対価に変える場所へ。
          </h1>
          <p className="text-slate-200 text-base md:text-xl mb-10 max-w-2xl mx-auto leading-relaxed drop-shadow-md break-keep">
            審査通過率<span className="text-white font-bold">5%</span>。クリエイターファーストの<br />
            完全審査制動画編集者マッチングサービス<br />
            <span className="text-white font-bold text-xl md:text-2xl mt-2 block">Editor Meet</span>
          </p>
          
          <div className="flex flex-col md:flex-row items-center justify-center gap-4">
            <Button size="lg" withIcon onClick={scrollToForm}>審査にエントリーする（無料）</Button>
          </div>
          <p className="mt-4 text-slate-400 text-xs md:text-sm font-medium">※まずはポートフォリオ登録から</p>
        </motion.div>
      </div>

      {/* Decorative Elements */}
      <div className="absolute bottom-0 left-0 w-full h-32 bg-gradient-to-t from-slate-900 to-transparent z-10"></div>
    </div>
  );
};

export default Hero;