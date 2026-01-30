import { useStore } from '../store';

export function DarkModeToggle() {
  const { darkMode, toggleDarkMode } = useStore();

  return (
    <button
      onClick={toggleDarkMode}
      className="relative w-12 h-6 rounded-full transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-[var(--color-primary)] focus:ring-offset-2"
      style={{ backgroundColor: darkMode ? 'var(--color-primary)' : 'var(--color-border)' }}
      aria-label="Toggle dark mode"
    >
      <span
        className="absolute top-0.5 left-0.5 w-5 h-5 rounded-full bg-white shadow transition-transform duration-200"
        style={{ transform: darkMode ? 'translateX(24px)' : 'translateX(0)' }}
      />
      <span className="sr-only">{darkMode ? 'Light mode' : 'Dark mode'}</span>
    </button>
  );
}
