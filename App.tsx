import React from 'react';
import { BrowserRouter, Routes, Route, useNavigate, useLocation } from 'react-router-dom';

// Components
import Header from './components/Header';
import Hero from './components/Hero';
import PainPoints from './components/PainPoints';
import ValueProp from './components/ValueProp';
import Features from './components/Features';
import Target from './components/Target';
import Flow from './components/Flow';
import FAQ from './components/FAQ';
import EntryForm from './components/EntryForm';
import Footer from './components/Footer';
import PrivacyPolicy from './components/PrivacyPolicy';
import AdminDashboard from './components/AdminDashboard';
import SideNavigation from './components/SideNavigation';

// Client (Enterprise) Components
import ClientHero from './components/ClientHero';
import ClientFeatures from './components/ClientFeatures';
import ClientService from './components/ClientService';
import ClientFlow from './components/ClientFlow';
import ClientFAQ from './components/ClientFAQ';
import ClientContact from './components/ClientContact';

import { Applicant } from './types';

// ページごとの中身を管理するコンポーネント
const MainContent: React.FC = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const [applicants] = React.useState<Applicant[]>([]); // Admin用（必要ならロジック追加）

  // URLから現在のページを判定
  const isClientPage = location.pathname === '/company';
  const isAdminPage = location.pathname === '/admin';
  const isPrivacyPage = location.pathname === '/privacy';

  // 既存コンポーネントへの互換性を持たせるためのナビゲーション関数
  const handleNavigate = (targetPage: string) => {
    if (targetPage === 'home') navigate('/');
    else if (targetPage === 'client') navigate('/company');
    else navigate(`/${targetPage}`);
    
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // 現在のページIDを算出（Header等に渡すため）
  const getCurrentPageId = () => {
    if (location.pathname === '/company') return 'client';
    if (location.pathname === '/admin') return 'admin';
    if (location.pathname === '/privacy') return 'privacy';
    return 'home';
  };

  const currentPage = getCurrentPageId();

  return (
    <div
      className={`min-h-screen selection:bg-blue-500/30 selection:text-blue-900 ${
        isClientPage ? 'bg-white text-slate-900' : 'bg-slate-900 text-slate-200'
      }`}
    >
      {/* Admin以外でHeader表示 */}
      {!isAdminPage && (
        <Header onNavigate={handleNavigate} currentPage={currentPage} />
      )}

      {/* AdminとPrivacy以外でサイドナビ表示 */}
      {!isAdminPage && !isPrivacyPage && (
        <SideNavigation currentPage={currentPage} onNavigate={handleNavigate} />
      )}

      <main>
        <Routes>
          {/* 編集者向け（トップページ） */}
          <Route path="/" element={
            <>
              <Hero />
              <PainPoints />
              <ValueProp />
              <Features />
              <Target />
              <Flow />
              <FAQ />
              <EntryForm />
            </>
          } />

          {/* 企業向けページ */}
          <Route path="/company" element={
            <>
              <ClientHero />
              <ClientFeatures />
              <ClientService />
              <ClientFlow />
              <ClientFAQ />
              <ClientContact onNavigate={handleNavigate} />
            </>
          } />

          {/* 固定ページ */}
          <Route path="/privacy" element={
            <PrivacyPolicy onBack={() => handleNavigate('home')} />
          } />

          <Route path="/admin" element={
            <AdminDashboard applicants={applicants} onBack={() => handleNavigate('home')} />
          } />
        </Routes>
      </main>

      {/* Admin以外でFooter表示 */}
      {!isAdminPage && <Footer onNavigate={handleNavigate} />}
    </div>
  );
};

// アプリ全体のラッパー
const App: React.FC = () => {
  return (
    <BrowserRouter>
      <MainContent />
    </BrowserRouter>
  );
};

export default App;