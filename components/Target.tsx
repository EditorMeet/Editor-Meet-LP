import React from 'react';
import Section from './Section';
import { CheckCircle2 } from 'lucide-react';

const Target: React.FC = () => {
  const requirements = [
    {
      key: "Professional",
      text: "動画編集をビジネスとして捉え、納期とクオリティに責任を持てる方"
    },
    {
      key: "Communication",
      text: "報告・連絡・相談がスムーズで、テキストコミュニケーションに長けている方"
    },
    {
      key: "Speciality",
      text: "特定のジャンルや表現において、他者より秀でた強みをお持ちの方"
    },
    {
      key: "Tool",
      text: "Premiere Pro / After Effects 等のプロユースツールを使用している方"
    }
  ];

  return (
    <Section className="bg-slate-800">
      <div className="flex flex-col md:flex-row gap-12 md:gap-20 items-center">
        <div className="md:w-1/2">
          <h2 className="text-3xl md:text-5xl font-bold mb-8 leading-tight text-balance break-keep">
            Editor Meetが求める<br className="hidden md:block" />
            <span className="text-blue-400">パートナー</span>
          </h2>
          <p className="text-slate-300 leading-relaxed mb-6 break-keep text-sm md:text-base">
            私たちは「審査制」を設けています。それはクライアントへの品質保証であると同時に、編集者の皆様の報酬水準を守るためでもあります。
          </p>
          <p className="text-slate-300 leading-relaxed break-keep text-sm md:text-base">
            以下のような方のエントリーをお待ちしています。
          </p>
        </div>

        <div className="md:w-1/2 w-full">
          <div className="bg-slate-900 p-8 rounded-3xl border border-slate-700 shadow-2xl">
            <ul className="space-y-6">
              {requirements.map((req, index) => (
                <li key={index} className="flex items-start">
                  <CheckCircle2 className="w-6 h-6 text-blue-500 mr-4 shrink-0 mt-1" />
                  <div>
                    <span className="block text-blue-200 font-bold text-sm tracking-wider uppercase mb-1">
                      {req.key}
                    </span>
                    <p className="text-slate-200 font-medium break-keep text-sm md:text-base">
                      {req.text}
                    </p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </Section>
  );
};

export default Target;