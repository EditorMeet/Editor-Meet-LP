import React from 'react';
import Section from './Section';

const ClientFlow: React.FC = () => {
  const steps = [
    {
      num: "01",
      title: "お問い合わせ",
      desc: "フォームより現状の課題やご依頼内容をお送りください。"
    },
    {
      num: "02",
      title: "ヒアリング・提案",
      desc: "担当者が詳細をヒアリングし、貴社に最適なプランとクリエイターをご提案します。"
    },
    {
      num: "03",
      title: "ご契約・開始",
      desc: "条件合意後、契約を締結。チャットツール等でチーム連携を開始します。"
    },
    {
      num: "04",
      title: "制作・納品",
      desc: "初稿提出、修正対応を経て納品。継続的な運用の場合は定例MTGなども実施します。"
    }
  ];

  return (
    <Section className="bg-slate-50">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">Process</h2>
          <p className="text-slate-500">導入までの流れ</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          {steps.map((step, index) => (
            <div key={index} className="relative group">
              {/* Connector Line */}
              {index < steps.length - 1 && (
                <div className="hidden md:block absolute top-8 right-[-50%] w-full h-[2px] bg-slate-200 z-0"></div>
              )}
              
              <div className="bg-white p-8 rounded-2xl border border-slate-200 h-full relative z-10 shadow-sm hover:shadow-md transition-all">
                <span className="text-4xl font-black text-blue-100 mb-4 block group-hover:text-blue-600 transition-colors">
                    {step.num}
                </span>
                <h3 className="text-lg font-bold text-slate-900 mb-4">{step.title}</h3>
                <p className="text-sm text-slate-600 leading-relaxed">
                  {step.desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </Section>
  );
};

export default ClientFlow;