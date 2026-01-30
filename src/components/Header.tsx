import { DarkModeToggle } from './DarkModeToggle';
import { useStore } from '../store';

export function Header() {
  const { view, setView, reset, fileName } = useStore();

  const goHome = () => {
    reset();
    setView('upload');
    window.scrollTo(0, 0);
  };

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <header
      className="sticky top-0 z-50 border-b backdrop-blur-sm"
      style={{
        backgroundColor: 'color-mix(in srgb, var(--color-surface) 85%, transparent)',
        borderColor: 'var(--color-border)',
      }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <button
            onClick={goHome}
            className="text-lg font-semibold bg-transparent border-none cursor-pointer hover:opacity-80 transition-opacity"
            style={{ color: 'var(--color-text)' }}
          >
            Clean-Slate
          </button>
          {view === 'dashboard' && fileName && (
            <span className="hidden sm:inline text-sm px-2 py-0.5 rounded-full" style={{ backgroundColor: 'var(--color-surface-alt)', color: 'var(--color-text-secondary)' }}>
              {fileName}
            </span>
          )}
        </div>
        <div className="flex items-center gap-4">
          {view === 'upload' && (
            <nav className="hidden sm:flex items-center gap-4">
              <button
                onClick={() => scrollTo('how-it-works')}
                className="text-sm font-medium transition-opacity hover:opacity-70 bg-transparent border-none cursor-pointer"
                style={{ color: 'var(--color-text-secondary)' }}
              >
                How it Works
              </button>
              <button
                onClick={() => scrollTo('privacy-guarantee')}
                className="text-sm font-medium transition-opacity hover:opacity-70 bg-transparent border-none cursor-pointer"
                style={{ color: 'var(--color-text-secondary)' }}
              >
                Privacy
              </button>
              <button
                onClick={() => scrollTo('sample-report')}
                className="text-sm font-medium transition-opacity hover:opacity-70 bg-transparent border-none cursor-pointer"
                style={{ color: 'var(--color-text-secondary)' }}
              >
                Sample Report
              </button>
            </nav>
          )}
          {view === 'dashboard' && (
            <button
              onClick={reset}
              className="text-sm font-medium px-3 py-1.5 rounded-lg transition-colors hover:opacity-80"
              style={{ backgroundColor: 'var(--color-surface-alt)', color: 'var(--color-text-secondary)' }}
            >
              New File
            </button>
          )}
          <DarkModeToggle />
        </div>
      </div>
    </header>
  );
}
