import React from 'react';
import Section from './Section';
import { Youtube, MonitorPlay, Smartphone, Layers, PieChart, Video } from 'lucide-react';

const ClientService: React.FC = () => {
  const services = [
    {
      title: "YouTube Contents",
      jaTitle: "YouTube運用動画",
      desc: "エンタメ、ビジネス、Vlogなど、チャンネルのトーン＆マナーに合わせた編集。",
      icon: <Youtube className="w-6 h-6" />
    },
    {
      title: "Web Advertising",
      jaTitle: "Web広告動画",
      desc: "YouTube広告、Meta広告など、CPA改善・獲得効率を重視したクリエイティブ。",
      icon: <PieChart className="w-6 h-6" />
    },
    {
      title: "Short Movie",
      jaTitle: "ショート動画",
      desc: "TikTok, Shorts, Reels向けの縦型動画。冒頭離脱を防ぐテンポの良い編集。",
      icon: <Smartphone className="w-6 h-6" />
    },
    {
      title: "Corporate PV",
      jaTitle: "会社・サービス紹介",
      desc: "ブランディングを意識した高品質な実写映像編集やモーショングラフィックス。",
      icon: <Video className="w-6 h-6" />
    },
    {
      title: "Interview",
      jaTitle: "インタビュー・対談",
      desc: "採用動画や導入事例など、話者の想いを届ける構成とテロップワーク。",
      icon: <MonitorPlay className="w-6 h-6" />
    },
    {
      title: "Instruction",
      jaTitle: "マニュアル・教材",
      desc: "分かりやすさを第一に、スクリーンキャストや図解を用いた解説動画。",
      icon: <Layers className="w-6 h-6" />
    }
  ];

  return (
    <Section className="bg-white">
      <div className="max-w-7xl mx-auto">
        <div className="mb-16 text-center">
            <h2 className="text-3xl md:text-5xl font-bold text-slate-900 mb-4">Service Lineup</h2>
            <p className="text-slate-500">対応可能な領域</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, i) => (
            <div key={i} className="group p-8 rounded-2xl bg-slate-50 border border-slate-100 hover:bg-white hover:shadow-xl hover:shadow-slate-200/50 transition-all duration-300 hover:-translate-y-1">
              <div className="flex items-center justify-between mb-6">
                 <div className="w-12 h-12 rounded-full bg-white border border-slate-100 flex items-center justify-center text-blue-600 shadow-sm group-hover:bg-blue-600 group-hover:text-white transition-colors">
                    {service.icon}
                 </div>
                 <span className="text-xs font-bold text-slate-400 tracking-wider uppercase">{service.title}</span>
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-3">{service.jaTitle}</h3>
              <p className="text-slate-600 text-sm leading-relaxed">
                {service.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </Section>
  );
};

export default ClientService;