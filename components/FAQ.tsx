import React, { useState } from 'react';
import Section from './Section';
import { Plus } from 'lucide-react';
import { FAQItem } from '../types';
import { motion, AnimatePresence } from 'framer-motion';

const FAQ: React.FC = () => {
  const faqs: FAQItem[] = [
    {
      question: "登録するのに費用はかかりますか？",
      answer: "編集者の登録・審査費用は無料です。報酬のお支払い方法や手数料の仕組みについては、面談時に個別にご説明します。"
    },
    {
      question: "副業・フリーランスでも登録できますか？",
      answer: "可能です。会社員として働きながら副業として受けたい方、フリーランスの方、どちらも歓迎しています。"
    },
    {
      question: "登録審査の合否は、申込からどのくらいで通知されますか？",
      answer: "通常は、お申し込みから3〜5営業日程度を目安に合否をご連絡いたします。応募状況が混み合っているタイミングや、追加で確認が必要な場合は、最大で1〜2週間ほどお時間をいただくことがあります。"
    },
    {
      question: "登録審査ではどのような点を評価しており、合否の理由を教えてもらうことはできますか？",
      answer: "登録審査は、提出いただいた情報やポートフォリオ、面談内容などをもとに、Editor Meet 独自の基準に沿って総合的に判断しています。\n\nただし、個別の評価基準・評価方法や、合格／不合格となった具体的な理由については、選考運営上の都合により開示しておりません。\nお問い合わせをいただいても、個別の評価内容にはお答えできませんので、あらかじめご了承ください。"
    },
    {
      question: "一度登録審査に落ちた場合でも、再度審査を受けることはできますか？",
      answer: "お申し込み回数に上限は設けていないため、実績が追加された際には、ぜひ再度ご応募ください。"
    }
  ];

  return (
    <Section className="bg-slate-800">
      <div className="max-w-3xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-3">FAQ</h2>
          <p className="text-slate-400 text-sm">よくある質問</p>
        </div>
        
        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <Accordion key={index} item={faq} />
          ))}
        </div>
      </div>
    </Section>
  );
};

const Accordion: React.FC<{ item: FAQItem }> = ({ item }) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div 
      className={`border rounded-xl overflow-hidden transition-colors duration-300 ${
        isOpen 
          ? 'bg-slate-800 border-amber-500/30' 
          : 'bg-slate-900 border-slate-700 hover:border-slate-600'
      }`}
    >
      <button 
        className="w-full flex items-center justify-between p-5 text-left focus:outline-none group"
        onClick={() => setIsOpen(!isOpen)}
        aria-expanded={isOpen}
      >
        <span 
          className={`font-bold text-lg pr-4 transition-colors duration-300 ${
            isOpen ? 'text-amber-100' : 'text-slate-200 group-hover:text-white'
          }`}
        >
          {item.question}
        </span>
        <div className="relative flex items-center justify-center w-6 h-6">
          <motion.div
            animate={{ rotate: isOpen ? 45 : 0 }}
            transition={{ duration: 0.3, ease: "backOut" }}
            className="flex items-center justify-center"
          >
             <Plus 
              className={`w-6 h-6 transition-colors duration-300 ${
                isOpen ? 'text-amber-400' : 'text-slate-400 group-hover:text-white'
              }`} 
            />
          </motion.div>
        </div>
      </button>
      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div 
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.4, ease: [0.04, 0.62, 0.23, 0.98] }}
          >
            <div className="p-5 pt-0 text-slate-300 leading-relaxed border-t border-slate-700/50 whitespace-pre-wrap">
              {item.answer}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default FAQ;