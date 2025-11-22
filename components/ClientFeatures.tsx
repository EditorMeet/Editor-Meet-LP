import React from 'react';
import Section from './Section';
import { UserCheck, Zap, TrendingUp, ShieldCheck } from 'lucide-react';

const ClientFeatures: React.FC = () => {
  const features = [
    {
      id: 1,
      title: "Top 5% Talent Only",
      jaTitle: "厳選されたトップクリエイター",
      desc: "独自の審査基準をクリアした上位5%のクリエイターのみが在籍。技術力だけでなく、ビジネスコミュニケーション能力も重視しています。御社のブランドを理解し、自走して価値提供できるパートナーをアサインします。",
      icon: <UserCheck className="w-6 h-6" />,
      image: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?q=80&w=2070&auto=format&fit=crop"
    },
    {
      id: 2,
      title: "Speed Matching",
      jaTitle: "最短3日でチーム構築",
      desc: "要件ヒアリングから最短3日で最適なチーム体制を構築します。急な案件や大量制作が必要な場合でも、即座に対応可能なスケーラビリティを提供。機会損失を防ぎ、ビジネスのスピードを加速させます。",
      icon: <Zap className="w-6 h-6" />,
      image: "https://images.unsplash.com/photo-1552664730-d307ca884978?q=80&w=2070&auto=format&fit=crop"
    },
    {
      id: 3,
      title: "Cost Performance",
      jaTitle: "投資対効果の最大化",
      desc: "ご予算や納期に合わせて、最適なチーム体制と制作フローをご提案。仲介コストを最小限に抑えつつ、無駄な工数を省くことで、投資対効果の高い動画制作を実現します。",
      icon: <TrendingUp className="w-6 h-6" />,
      image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=2070&auto=format&fit=crop"
    },
    {
      id: 4,
      title: "Professional Direction",
      jaTitle: "品質管理もプロにお任せ",
      desc: "ディレクターによる品質管理体制もオプションで用意。納品物のクオリティ担保はもちろん、進行管理やクリエイターへのフィードバックなど、発注者様のディレクション工数を大幅に削減できます。",
      icon: <ShieldCheck className="w-6 h-6" />,
      image: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?q=80&w=2070&auto=format&fit=crop"
    }
  ];

  return (
    <Section id="client-features" className="bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        {/* Header */}
        <div className="mb-16 md:mb-24 text-center">
          <span className="text-blue-600 font-bold tracking-widest uppercase text-sm mb-4 block">Why Editor Meet?</span>
          <h2 className="text-xl sm:text-3xl md:text-5xl font-black text-slate-900 mb-6 leading-tight break-keep">
            従来の発注課題を解決する、<br />
            <span className="inline-block whitespace-nowrap">新しい動画制作のスタンダード。</span>
          </h2>
          <p className="text-base md:text-lg text-slate-600 leading-relaxed max-w-2xl mx-auto break-keep">
            品質、スピード、コスト。<br className="hidden md:block"/>
            ビジネスにおける動画活用で求められる<br className="md:hidden"/>
            すべての要素において、<br />
            妥協のないソリューションを提供します。
          </p>
        </div>

        {/* Features List */}
        <div className="flex flex-col gap-8 md:gap-12">
          {features.map((feature, index) => (
            <div 
              key={feature.id} 
              className="group relative bg-slate-50 rounded-[2.5rem] p-8 md:p-12 border border-slate-100 hover:shadow-2xl hover:shadow-slate-200/50 transition-all duration-500 overflow-hidden"
            >
              <div className={`flex flex-col ${index % 2 === 1 ? 'lg:flex-row-reverse' : 'lg:flex-row'} items-center gap-10 lg:gap-16 relative z-10`}>
                {/* Image Side */}
                <div className="w-full lg:w-1/2">
                  <div className="relative rounded-3xl overflow-hidden shadow-lg aspect-video group-hover:shadow-2xl transition-shadow duration-500">
                    <img 
                      src={feature.image} 
                      alt={feature.title} 
                      className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-700"
                    />
                    <div className="absolute inset-0 bg-blue-900/0 group-hover:bg-blue-900/10 transition-colors duration-500"></div>
                  </div>
                </div>

                {/* Text Side */}
                <div className="w-full lg:w-1/2">
                  <div className="flex items-center gap-4 mb-6">
                    <span className="flex items-center justify-center w-12 h-12 rounded-xl bg-white text-blue-600 border border-blue-100 shadow-sm group-hover:scale-110 transition-transform duration-300">
                      {feature.icon}
                    </span>
                    <span className="text-4xl font-black text-slate-200 tracking-tighter group-hover:text-slate-300 transition-colors">
                      0{index + 1}
                    </span>
                  </div>
                  
                  <h3 className="text-xl md:text-3xl font-bold text-slate-900 mb-2 break-keep text-balance whitespace-nowrap">
                    {feature.jaTitle}
                  </h3>
                  <p className="text-xs font-bold text-blue-600 tracking-wider uppercase mb-6">
                    {feature.title}
                  </p>
                  
                  <p className="text-slate-600 leading-loose text-sm md:text-lg text-left break-keep text-balance">
                    {feature.desc}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </Section>
  );
};

export default ClientFeatures;