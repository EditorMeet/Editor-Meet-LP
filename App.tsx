import React, { useState, useEffect } from 'react';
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

type Page = 'home' | 'client' | 'privacy' | 'admin';

const App: React.FC = () => {
  const [page, setPage] = useState<Page>('home');
  const [applicants, setApplicants] = useState<Applicant[]>([]);

  // ✅ 初回ロード & 戻る/進むで URL の # からページを決める
  useEffect(() => {
    const applyHash = () => {
      const hash = window.location.hash.replace('#', '') as Page | '';

      if (hash === 'home' || hash === 'client' || hash === 'privacy' || hash === 'admin') {
        setPage(hash);
      } else {
        setPage('home');
      }
    };

    applyHash(); // 初回
    window.addEventListener('hashchange', applyHash);

    return () => {
      window.removeEventListener('hashchange', applyHash);
    };
  }, []);

  // ✅ ナビゲーション時に URL の # も更新する
  const handleNavigate = (targetPage: string) => {
    const p: Page = (targetPage as Page) || 'home';
    setPage(p);

    if (p === 'home') {
      // home のときは # を消す
      window.history.replaceState(null, '', window.location.pathname);
    } else {
      window.location.hash = p;
    }

    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div
      className={`min-h-screen selection:bg-blue-500/30 selection:text-blue-900 ${
        page === 'client' ? 'bg-white text-slate-900' : 'bg-slate-900 text-slate-200'
      }`}
    >
      {page !== 'admin' && <Header onNavigate={handleNavigate} currentPage={page} />}
      {page !== 'admin' && page !== 'privacy' && (
        <SideNavigation currentPage={page} onNavigate={handleNavigate} />
      )}

      <main>
        {/* Creator (Home) Page */}
        {page === 'home' && (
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
        )}

        {/* Client (Enterprise) Page */}
        {page === 'client' && (
          <>
            <ClientHero />
            <ClientFeatures />
            <ClientService />
            <ClientFlow />
            <ClientFAQ />
            <ClientContact onNavigate={handleNavigate} />
          </>
        )}

        {/* Static Pages */}
        {page === 'privacy' && <PrivacyPolicy onBack={() => handleNavigate('home')} />}

        {page === 'admin' && (
          <AdminDashboard applicants={applicants} onBack={() => handleNavigate('home')} />
        )}
      </main>

      {page !== 'admin' && <Footer onNavigate={handleNavigate} />}
    </div>
  );
};

export default App;
