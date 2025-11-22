import React from 'react';
import Section from './Section';
import { Play } from 'lucide-react';

const ClientWorks: React.FC = () => {
  const works = [
    {
      category: "YouTube Channel",
      title: "Business Influencer",
      color: "bg-red-900/20",
      borderColor: "border-red-500/20"
    },
    {
      category: "Web CM",
      title: "SaaS Product Promotion",
      color: "bg-blue-900/20",
      borderColor: "border-blue-500/20"
    },
    {
      category: "Shorts / TikTok",
      title: "App Marketing Campaign",
      color: "bg-amber-900/20",
      borderColor: "border-amber-500/20"
    }
  ];

  return (
    <Section id="client-works" className="bg-slate-950">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4">
            <div>
                <h2 className="text-3xl md:text-5xl font-bold text-white mb-4">Works</h2>
                <p className="text-slate-400">制作実績イメージ</p>
            </div>
            <div className="text-slate-500 text-sm max-w-md text-right md:text-left">
                ※クライアント様との守秘義務契約により、一般公開できる実績には限りがございます。
                詳細なポートフォリオは面談時にご案内可能です。
            </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {works.map((work, i) => (
                <div key={i} className="group cursor-pointer">
                    <div className={`aspect-video rounded-2xl border ${work.borderColor} ${work.color} mb-6 relative overflow-hidden flex items-center justify-center transition-all duration-500 group-hover:border-opacity-50`}>
                        {/* Abstract Placeholder Art */}
                        <div className="absolute inset-0 opacity-30 group-hover:opacity-40 transition-opacity">
                            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-32 h-32 bg-white/10 rounded-full blur-3xl"></div>
                        </div>
                        
                        <div className="w-16 h-16 rounded-full bg-white/10 backdrop-blur-md flex items-center justify-center text-white opacity-0 group-hover:opacity-100 scale-90 group-hover:scale-100 transition-all duration-300">
                            <Play className="w-6 h-6 ml-1 fill-white" />
                        </div>
                    </div>
                    <div className="flex items-center justify-between border-b border-slate-800 pb-4 group-hover:border-slate-600 transition-colors">
                        <h3 className="text-xl font-bold text-white">{work.title}</h3>
                        <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">{work.category}</span>
                    </div>
                </div>
            ))}
        </div>
      </div>
    </Section>
  );
};

export default ClientWorks;