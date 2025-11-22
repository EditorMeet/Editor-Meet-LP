import React from 'react';
import Section from './Section';

const Flow: React.FC = () => {
  const steps = [
    {
      num: "01",
      title: "エントリー・書類審査",
      desc: "フォームより基本情報、実績ポートフォリオをご提出ください。運営事務局にてスキルチェックを行います。"
    },
    {
      num: "02",
      title: "オンライン面談（審査）",
      desc: "書類通過者のみ、オンラインにて面談を行います。得意ジャンルや希望単価、稼働可能時間などをヒアリングします。"
    },
    {
      num: "03",
      title: "登録・マッチング",
      desc: "審査合格後、3回のトライアル期間（有償）を経て正式にパートナー登録。あなたの条件に合う案件が発生次第、運営よりオファーをご連絡します。"
    },
    {
      num: "04",
      title: "案件開始・報酬支払",
      desc: "クライアントとの条件合意後、編集業務スタート。報酬は運営経由で支払われるため、未払いのトラブルもありません。"
    }
  ];

  return (
    <Section className="bg-slate-900 relative">
      <div className="text-center mb-16">
        <h2 className="text-3xl md:text-4xl font-bold text-white">Flow</h2>
        <p className="text-slate-400 mt-2">ご利用の流れ</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 relative">
        {/* Connector Line (Desktop) */}
        <div className="hidden md:block absolute top-8 left-0 w-full h-0.5 bg-slate-800 -z-10"></div>

        {steps.map((step, index) => (
          <div key={index} className="relative bg-slate-900 p-6 rounded-xl border border-slate-800 md:border-none">
             <div className="w-16 h-16 bg-slate-800 rounded-2xl border border-slate-700 flex items-center justify-center text-xl font-bold text-white mb-6 mx-auto relative z-10 shadow-lg">
               {step.num}
             </div>
             <h3 className="text-lg font-bold text-center mb-4 h-14 flex items-center justify-center">{step.title}</h3>
             <p className="text-slate-400 text-sm text-center leading-relaxed">
               {step.desc}
             </p>
          </div>
        ))}
      </div>
    </Section>
  );
};

export default Flow;