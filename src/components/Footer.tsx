import { useStore } from '../store';
import type { AppView } from '../types';

export function Footer() {
  const { setView } = useStore();

  const links: { label: string; view: AppView }[] = [
    { label: 'Privacy Policy', view: 'privacy' },
    { label: 'Terms of Service', view: 'terms' },
    { label: 'Disclaimer', view: 'disclaimer' },
    { label: 'Refund Policy', view: 'refund' },
    { label: 'Cookie Policy', view: 'cookies' },
  ];

  return (
    <footer
      className="border-t mt-auto py-6"
      style={{
        backgroundColor: 'var(--color-surface)',
        borderColor: 'var(--color-border)',
      }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-wrap justify-center gap-4 sm:gap-6 mb-4">
          {links.map((link) => (
            <button
              key={link.view}
              onClick={() => {
                setView(link.view);
                window.scrollTo(0, 0);
              }}
              className="text-sm transition-colors hover:opacity-80 cursor-pointer bg-transparent border-none"
              style={{ color: 'var(--color-text-secondary)' }}
            >
              {link.label}
            </button>
          ))}
        </div>
        <p className="text-center text-xs" style={{ color: 'var(--color-text-secondary)', opacity: 0.6 }}>
          &copy; {new Date().getFullYear()} Clean-Slate. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
