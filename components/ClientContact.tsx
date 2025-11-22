import React, { useState } from 'react';
import Section from './Section';
import Button from './Button';
import { ArrowRight } from 'lucide-react';

interface ClientContactProps {
  onNavigate?: (page: string) => void;
}

const ClientContact: React.FC<ClientContactProps> = ({ onNavigate }) => {
  const [formState, setFormState] = useState({
    inquiryType: 'service',
    company: '',
    department: '',
    name: '',
    email: '',
    phone: '',
    message: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // In a real application, this would connect to a backend or form service.
    alert('お問い合わせを受け付けました。担当者よりご連絡いたします。');
    setFormState({
      inquiryType: 'service',
      company: '',
      department: '',
      name: '',
      email: '',
      phone: '',
      message: ''
    });
  };

  const handlePrivacyClick = (e: React.MouseEvent) => {
    e.preventDefault();
    if (onNavigate) {
      onNavigate('privacy');
    }
  };

  return (
    <Section id="client-contact" className="py-24 md:py-32 bg-white relative">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col lg:flex-row gap-16 lg:gap-24">
          
          {/* Left: Heading & Info */}
          <div className="lg:w-1/3">
            <h2 className="text-4xl md:text-5xl font-black text-slate-900 mb-8 leading-tight">
              Contact
            </h2>
            <p className="text-lg font-bold text-slate-900 mb-6">
              まずは無料相談から
            </p>
            <p className="text-slate-600 leading-relaxed mb-10">
              動画制作の課題や、依頼したい案件の概要をお聞かせください。
              貴社に最適なプランと、厳選されたクリエイターをご提案いたします。
              <br /><br />
              ※通常1営業日以内に担当者よりご返信いたします。
            </p>

            <div className="hidden lg:block p-6 bg-slate-50 rounded-2xl border border-slate-100">
               <p className="text-xs text-slate-400 mb-2">DIRECT MAIL</p>
               <a href="mailto:editormeet@gmail.com" className="text-lg font-bold text-slate-900 hover:text-blue-600 transition-colors">
                 editormeet@gmail.com
               </a>
            </div>
          </div>

          {/* Right: Form */}
          <div className="lg:w-2/3">
            <form onSubmit={handleSubmit} className="space-y-8">
              
              {/* Inquiry Type */}
              <div className="group">
                <label className="block text-xs font-bold text-slate-500 mb-4 uppercase tracking-wider group-focus-within:text-blue-600 transition-colors">
                  お問い合わせ項目 <span className="text-red-500">*</span>
                </label>
                <div className="flex flex-col sm:flex-row flex-wrap gap-4">
                  {[
                    { id: 'service', label: 'サービス導入のご相談' },
                    { id: 'document', label: '資料請求' },
                    { id: 'partner', label: '協業・パートナーについて' },
                    { id: 'other', label: 'その他' }
                  ].map((type) => (
                    <label key={type.id} className="flex items-center cursor-pointer">
                      <input 
                        type="radio" 
                        name="inquiryType" 
                        value={type.id}
                        checked={formState.inquiryType === type.id}
                        onChange={(e) => setFormState({...formState, inquiryType: e.target.value})}
                        className="w-4 h-4 text-blue-600 border-slate-300 focus:ring-blue-500 cursor-pointer"
                      />
                      <span className="ml-2 text-slate-700 font-medium">{type.label}</span>
                    </label>
                  ))}
                </div>
              </div>

              {/* Company Name & Department */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="group">
                  <label className="block text-xs font-bold text-slate-500 mb-2 uppercase tracking-wider group-focus-within:text-blue-600 transition-colors">
                    貴社名 <span className="text-red-500">*</span>
                  </label>
                  <input 
                    type="text" 
                    required
                    className="w-full bg-transparent border-b border-slate-300 py-3 text-lg text-slate-900 focus:outline-none focus:border-blue-600 transition-colors placeholder:text-slate-300"
                    placeholder="株式会社Editor Meet"
                    value={formState.company}
                    onChange={(e) => setFormState({...formState, company: e.target.value})}
                  />
                </div>
                <div className="group">
                  <label className="block text-xs font-bold text-slate-500 mb-2 uppercase tracking-wider group-focus-within:text-blue-600 transition-colors">
                    部署・役職
                  </label>
                  <input 
                    type="text" 
                    className="w-full bg-transparent border-b border-slate-300 py-3 text-lg text-slate-900 focus:outline-none focus:border-blue-600 transition-colors placeholder:text-slate-300"
                    placeholder="マーケティング部 マネージャー"
                    value={formState.department}
                    onChange={(e) => setFormState({...formState, department: e.target.value})}
                  />
                </div>
              </div>

              {/* Name */}
              <div className="group">
                <label className="block text-xs font-bold text-slate-500 mb-2 uppercase tracking-wider group-focus-within:text-blue-600 transition-colors">
                  お名前 <span className="text-red-500">*</span>
                </label>
                <input 
                  type="text" 
                  required
                  className="w-full bg-transparent border-b border-slate-300 py-3 text-lg text-slate-900 focus:outline-none focus:border-blue-600 transition-colors placeholder:text-slate-300"
                  placeholder="山田 太郎"
                  value={formState.name}
                  onChange={(e) => setFormState({...formState, name: e.target.value})}
                />
              </div>

              {/* Email & Phone Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="group">
                    <label className="block text-xs font-bold text-slate-500 mb-2 uppercase tracking-wider group-focus-within:text-blue-600 transition-colors">
                    メールアドレス <span className="text-red-500">*</span>
                    </label>
                    <input 
                    type="email" 
                    required
                    className="w-full bg-transparent border-b border-slate-300 py-3 text-lg text-slate-900 focus:outline-none focus:border-blue-600 transition-colors placeholder:text-slate-300"
                    placeholder="name@company.com"
                    value={formState.email}
                    onChange={(e) => setFormState({...formState, email: e.target.value})}
                    />
                </div>
                <div className="group">
                    <label className="block text-xs font-bold text-slate-500 mb-2 uppercase tracking-wider group-focus-within:text-blue-600 transition-colors">
                    電話番号 <span className="text-red-500">*</span>
                    </label>
                    <input 
                    type="tel" 
                    required
                    className="w-full bg-transparent border-b border-slate-300 py-3 text-lg text-slate-900 focus:outline-none focus:border-blue-600 transition-colors placeholder:text-slate-300"
                    placeholder="03-1234-5678"
                    value={formState.phone}
                    onChange={(e) => setFormState({...formState, phone: e.target.value})}
                    />
                </div>
              </div>

              {/* Message */}
              <div className="group">
                <label className="block text-xs font-bold text-slate-500 mb-2 uppercase tracking-wider group-focus-within:text-blue-600 transition-colors">
                  お問い合わせ内容 <span className="text-red-500">*</span>
                </label>
                <textarea 
                  required
                  rows={4}
                  className="w-full bg-transparent border-b border-slate-300 py-3 text-lg text-slate-900 focus:outline-none focus:border-blue-600 transition-colors placeholder:text-slate-300 resize-none"
                  placeholder="依頼したい動画の種類、本数、予算感などをご記入ください。"
                  value={formState.message}
                  onChange={(e) => setFormState({...formState, message: e.target.value})}
                ></textarea>
              </div>

              {/* Submit Area */}
              <div className="pt-4 flex flex-col md:flex-row items-center justify-between gap-6">
                <p className="text-xs text-slate-400">
                   <button type="button" onClick={handlePrivacyClick} className="underline hover:text-slate-600 font-medium">プライバシーポリシー</button>に同意の上、送信してください。
                </p>
                <Button 
                    type="submit" 
                    size="lg" 
                    variant="secondary"
                    className="px-12 shadow-xl shadow-blue-600/20 w-full md:w-auto"
                >
                  送信する
                  <ArrowRight className="ml-2 w-5 h-5" />
                </Button>
              </div>
            </form>
          </div>

        </div>
      </div>
    </Section>
  );
};

export default ClientContact;