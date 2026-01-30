import { useStore } from '../../store';

interface LegalPageProps {
  title: string;
  lastUpdated: string;
  children: React.ReactNode;
}

export function LegalPage({ title, lastUpdated, children }: LegalPageProps) {
  const { setView } = useStore();

  return (
    <div className="min-h-[80vh] py-12 px-4">
      <div className="max-w-3xl mx-auto">
        <button
          onClick={() => {
            setView('upload');
            window.scrollTo(0, 0);
          }}
          className="text-sm mb-6 flex items-center gap-1 transition-colors hover:opacity-80 bg-transparent border-none cursor-pointer"
          style={{ color: 'var(--color-primary)' }}
        >
          &larr; Back to Home
        </button>
        <h1 className="text-3xl font-bold mb-2" style={{ color: 'var(--color-text)' }}>
          {title}
        </h1>
        <p className="text-sm mb-8" style={{ color: 'var(--color-text-secondary)' }}>
          Last updated: {lastUpdated}
        </p>
        <div
          className="prose max-w-none space-y-6"
          style={{ color: 'var(--color-text)' }}
        >
          {children}
        </div>
      </div>
    </div>
  );
}
