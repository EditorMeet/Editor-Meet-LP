import React from 'react';
import Section from './Section';
import { ShieldCheck } from 'lucide-react';

const ValueProp: React.FC = () => {
  return (
    <Section className="bg-gradient-to-b from-slate-800 to-slate-900">
      <div className="relative rounded-3xl p-8 md:p-16 overflow-hidden border border-slate-700 bg-slate-800/40 backdrop-blur-sm text-center shadow-2xl">
        {/* Background Glow */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full max-w-3xl bg-blue-500/10 blur-[100px] rounded-full pointer-events-none"></div>

        <div className="relative z-10">
          <div className="inline-flex items-center justify-center p-3 bg-blue-900/30 rounded-full mb-8 border border-blue-500/30 text-blue-300">
            <ShieldCheck className="w-6 h-6 mr-2" />
            <span className="font-semibold tracking-wider uppercase text-sm">Selected Community</span>
          </div>
          
          <h2 className="text-2xl md:text-5xl font-black mb-10 leading-tight break-keep text-balance">
            Editor Meetは、<br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-200 to-blue-500">「選ばれた編集者」</span>が<br />
            <span className="inline-block">「制作」に熱中できる</span><br className="hidden md:block" />
            クローズドな<br className="md:hidden" />プラットフォームです。
          </h2>

          <div className="max-w-3xl mx-auto text-slate-200 text-base md:text-lg leading-loose space-y-6 text-left md:text-center break-keep">
            <p>
              私たちは「誰でも登録できる」クラウドソーシングではありません。<br className="hidden md:block" />
              独自の審査を通過した優秀な動画編集者と、動画活用に本気な企業・個人をつなぐサービスです。
            </p>
            <p>
              面倒な営業はすべて運営が代行。<br />
              あなたは、あなたの強みが活きる動画を作るだけです。
            </p>
          </div>
        </div>
      </div>
    </Section>
  );
};

export default ValueProp;