import React from 'react';
import Section from './Section';
import { XCircle, AlertTriangle, Clock, Wallet } from 'lucide-react';

const PainPoints: React.FC = () => {
  const pains = [
    {
      icon: <Clock className="w-8 h-8 text-red-400" />,
      title: "終わりのないDM営業",
      text: "100件送って返信は数件。制作時間よりも営業時間が長い現実。"
    },
    {
      icon: <Wallet className="w-8 h-8 text-red-400" />,
      title: "疲弊する価格競争",
      text: "「10分動画1本〇〇円」のような、スキルに見合わない低単価案件。"
    },
    {
      icon: <AlertTriangle className="w-8 h-8 text-red-400" />,
      title: "不安定な単発案件",
      text: "毎月、来月の収入が読めない不安との戦い。"
    },
    {
      icon: <XCircle className="w-8 h-8 text-red-400" />,
      title: "理不尽な修正対応",
      text: "クライアントのリテラシー不足による、終わらない修正指示。"
    }
  ];

  return (
    <Section className="bg-slate-900 border-t border-slate-800">
      <div className="text-center mb-16">
        <h2 className="text-3xl md:text-5xl font-bold mb-6 text-balance break-keep">
          こんな<span className="text-red-400">「消耗」</span>を、<br className="md:hidden"/>まだ続けますか？
        </h2>
        <div className="w-24 h-1 bg-red-500 mx-auto rounded-full"></div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-10">
        {pains.map((pain, index) => (
          <div 
            key={index} 
            className="flex items-start p-6 md:p-8 rounded-2xl bg-slate-800 border border-slate-700 hover:border-red-500/30 transition-colors shadow-lg"
          >
            <div className="bg-slate-900 p-3 rounded-xl border border-slate-700 mr-5 shrink-0">
              {pain.icon}
            </div>
            <div>
              <h3 className="text-xl font-bold text-white mb-2">{pain.title}</h3>
              <p className="text-slate-300 leading-relaxed text-sm md:text-base">{pain.text}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-20 text-center">
        <p className="text-lg md:text-3xl font-medium text-slate-200 leading-normal break-keep">
          もし、これらの雑務から解放され、<br />
          <span className="text-blue-400 font-bold">「編集」だけに集中できる環境</span>が<br className="md:hidden"/>あるとしたら？
        </p>
      </div>
    </Section>
  );
};

export default PainPoints;