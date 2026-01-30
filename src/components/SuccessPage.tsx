import { useEffect } from 'react';
import { useStore } from '../store';

export function SuccessPage() {
  const { setIsPaid, setView, transactions } = useStore();

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const sessionId = params.get('session_id');

    if (sessionId) {
      // Mark as paid and persist in sessionStorage so it survives within the tab
      setIsPaid(true);
      sessionStorage.setItem('cs_paid', '1');
      sessionStorage.setItem('cs_session', sessionId);
    }

    // Redirect after brief confirmation
    const timer = setTimeout(() => {
      if (transactions.length > 0) {
        setView('dashboard');
      } else {
        setView('upload');
      }
      // Clean URL params
      window.history.replaceState({}, '', window.location.pathname);
    }, 2500);

    return () => clearTimeout(timer);
  }, [setIsPaid, setView, transactions.length]);

  return (
    <div className="min-h-[80vh] flex items-center justify-center">
      <div className="text-center animate-fade-in">
        <div
          className="w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 text-2xl"
          style={{ backgroundColor: 'color-mix(in srgb, var(--color-success) 15%, transparent)', color: 'var(--color-success)' }}
        >
          &#10003;
        </div>
        <h2 className="text-2xl font-bold mb-2" style={{ color: 'var(--color-text)' }}>
          Payment Successful!
        </h2>
        <p style={{ color: 'var(--color-text-secondary)' }}>
          {transactions.length > 0
            ? 'Your full dashboard is now unlocked. Redirecting...'
            : 'You\'re all set! Upload your CSV to get started. Redirecting...'}
        </p>
      </div>
    </div>
  );
}
