import { useEffect } from 'react';
import { useStore } from './store';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { UploadZone } from './components/UploadZone';
import { Paywall } from './components/Paywall';
import { Dashboard } from './components/Dashboard';
import { SuccessPage } from './components/SuccessPage';
import { PrivacyPolicy } from './components/legal/PrivacyPolicy';
import { TermsOfService } from './components/legal/TermsOfService';
import { FinancialDisclaimer } from './components/legal/FinancialDisclaimer';
import { RefundPolicy } from './components/legal/RefundPolicy';
import { CookiePolicy } from './components/legal/CookiePolicy';

export default function App() {
  const { view, setView, setIsPaid, darkMode } = useStore();

  // Initialize dark mode class on mount
  useEffect(() => {
    document.documentElement.classList.toggle('dark', darkMode);
  }, [darkMode]);

  // Restore payment status from sessionStorage (survives page reloads within same tab)
  useEffect(() => {
    if (sessionStorage.getItem('cs_paid') === '1') {
      setIsPaid(true);
    }
  }, [setIsPaid]);

  // Handle Stripe success redirect
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    if (params.has('session_id')) {
      setView('success');
    }
  }, [setView]);

  return (
    <div className="min-h-screen flex flex-col" style={{ backgroundColor: 'var(--color-bg)' }}>
      <Header />
      <main className="flex-1">
        {view === 'upload' && <UploadZone />}
        {view === 'paywall' && <Paywall />}
        {view === 'dashboard' && <Dashboard />}
        {view === 'success' && <SuccessPage />}
        {view === 'privacy' && <PrivacyPolicy />}
        {view === 'terms' && <TermsOfService />}
        {view === 'disclaimer' && <FinancialDisclaimer />}
        {view === 'refund' && <RefundPolicy />}
        {view === 'cookies' && <CookiePolicy />}
      </main>
      <Footer />
    </div>
  );
}
