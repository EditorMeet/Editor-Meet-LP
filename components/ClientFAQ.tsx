import React, { useState } from 'react';
import Section from './Section';
import { Plus } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const ClientFAQ: React.FC = () => {
  const faqs = [
    {
      question: "費用はどのくらいかかりますか？",
      answer: "ご依頼内容（本数、尺、編集の複雑さ）や、アサインするクリエイターのランクにより変動します。\n予算感をお伺いした上で、最適なプラン（単価制／月額固定制など）をご提案させていただきますので、まずはお気軽にご相談ください。"
    },
    {
      question: "トライアル（お試し）発注は可能ですか？",
      answer: "はい、可能です。初回は1本単位でのトライアル発注を承っております。\nクオリティやコミュニケーションを確認いただいた上で、継続的なご契約へ移行されるケースが多くございます。"
    },
    {
      question: "編集者の指名はできますか？",
      answer: "可能です。ポートフォリオをご確認いただき、特定のクリエイターを指名していただくことができます。（※クリエイターの稼働状況によりご希望に添えない場合もございます）"
    },
    {
      question: "使用ソフトの指定は可能ですか？",
      answer: "はい。Premiere Pro、After Effectsなど、指定のプロジェクトファイル形式での納品に対応できるクリエイターをアサインします。"
    },
    {
      question: "急ぎの案件でも対応できますか？",
      answer: "リソース状況によりますが、最短で即日のアサイン、数日以内の納品が可能な場合もございます。特急料金が発生する場合がありますが、まずはご相談ください。"
    }
  ];

  return (
    <Section className="bg-white">
      <div className="max-w-3xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">FAQ</h2>
          <p className="text-slate-500">よくあるご質問</p>
        </div>
        
        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <Accordion key={index} question={faq.question} answer={faq.answer} />
          ))}
        </div>
      </div>
    </Section>
  );
};

const Accordion: React.FC<{ question: string, answer: string }> = ({ question, answer }) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div 
      className={`border rounded-2xl overflow-hidden transition-all duration-300 ${
        isOpen 
          ? 'bg-slate-50 border-blue-200' 
          : 'bg-white border-slate-200 hover:border-blue-300'
      }`}
    >
      <button 
        className="w-full flex items-center justify-between p-6 text-left focus:outline-none group"
        onClick={() => setIsOpen(!isOpen)}
      >
        <span 
          className={`font-bold text-lg pr-6 transition-colors duration-300 ${
            isOpen ? 'text-blue-600' : 'text-slate-800 group-hover:text-blue-600'
          }`}
        >
          {question}
        </span>
        <div className="relative flex items-center justify-center w-6 h-6 shrink-0">
          <motion.div
            animate={{ rotate: isOpen ? 45 : 0 }}
            transition={{ duration: 0.3 }}
            className="flex items-center justify-center"
          >
             <Plus 
              className={`w-6 h-6 transition-colors duration-300 ${
                isOpen ? 'text-blue-600' : 'text-slate-400 group-hover:text-blue-600'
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
            transition={{ duration: 0.3 }}
          >
            <div className="p-6 pt-0 text-slate-600 leading-relaxed whitespace-pre-wrap border-t border-slate-200/50 mt-2">
              {answer}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default ClientFAQ;