import React from 'react';
import Section from './Section';
import { Handshake, Banknote, Repeat, Crosshair } from 'lucide-react';

const Features: React.FC = () => {
  const features = [
    {
      icon: <Handshake className="w-10 h-10 text-amber-400" />,
      title: "営業活動は一切不要",
      desc: "案件の獲得や条件のすり合わせはすべて運営が間に入り対応します。「どうすればもっとクオリティが上がるか」だけを考えてください。"
    },
    {
      icon: <Banknote className="w-10 h-10 text-amber-400" />,
      title: "スキルに見合った「適正単価」",
      desc: "極端な低単価案件は入口でフィルタリング。あなたのスキルと実績、稼働条件に見合った「プロとしての報酬」が得られる案件のみをご紹介します。"
    },
    {
      icon: <Repeat className="w-10 h-10 text-amber-400" />,
      title: "長期・継続案件が中心",
      desc: "YouTubeチャンネル運用など、継続的なパートナーシップを前提とした案件が中心です。もちろん、単発のスポット案件もございます。"
    },
    {
      icon: <Crosshair className="w-10 h-10 text-amber-400" />,
      title: "「得意」が活きるマッチング",
      desc: "ビジネス、エンタメ、Vlogなど、あなたの得意なジャンルや編集スタイルをヒアリング。ミスマッチを減らし、強みが最大限発揮される案件を紹介します。"
    }
  ];

  return (
    <Section className="bg-slate-900">
      <div className="mb-16 md:mb-24">
        <h2 className="text-3xl md:text-4xl font-bold mb-4">Why Editor Meet?</h2>
        <p className="text-slate-400">選ばれる4つの理由</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {features.map((feature, index) => (
          <div 
            key={index} 
            className="group p-8 rounded-3xl bg-slate-800 border border-slate-700 hover:bg-slate-700/50 hover:border-amber-500/30 transition-all duration-300 shadow-lg"
          >
            <div className="mb-6 p-4 bg-slate-900 rounded-2xl inline-block border border-slate-700 group-hover:border-amber-500/50 transition-colors">
              {feature.icon}
            </div>
            <h3 className="text-xl md:text-2xl font-bold text-white mb-4">
              <span className="text-amber-500 mr-2">{index + 1}.</span>
              {feature.title}
            </h3>
            <p className="text-slate-300 leading-relaxed">
              {feature.desc}
            </p>
          </div>
        ))}
      </div>
    </Section>
  );
};

export default Features;