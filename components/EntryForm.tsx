import React from 'react';
import Section from './Section';

const EntryForm: React.FC = () => {
  return (
    <Section id="entry-form" className="bg-slate-900 border-t border-slate-800">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Contact</h2>
          <p className="text-slate-400">
            お問い合わせ・審査エントリー<br />
            <span className="text-sm mt-2 block text-slate-500">制作のご相談やご質問など、下記フォームよりお気軽にご相談ください。</span>
          </p>
        </div>

        <div className="bg-slate-800/50 p-2 md:p-4 rounded-3xl border border-slate-700 shadow-xl overflow-hidden">
          <iframe 
            src="https://docs.google.com/forms/d/e/1FAIpQLSdR7oruv9uU4YZHhHDE1OudyMm_T1kYgQdrMa_IlpptBS11LA/viewform?embedded=true" 
            width="100%" 
            height="1800" 
            frameBorder="0" 
            marginHeight={0} 
            marginWidth={0}
            title="Editor Meet Entry Form"
            className="rounded-xl bg-white"
          >
            読み込んでいます…
          </iframe>
        </div>
      </div>
    </Section>
  );
};

export default EntryForm;