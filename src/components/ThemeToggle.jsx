import React, { useEffect, useState } from 'react';

export default function ThemeToggle() {
  const [isDark, setIsDark] = useState(true);

  useEffect(() => {
    // Check local storage or system preference
    const storedTheme = localStorage.getItem('portfolio-theme');
    if (storedTheme) {
      const darkState = storedTheme === 'dark';
      setIsDark(darkState);
      applyTheme(darkState);
    } else {
      const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
      setIsDark(prefersDark);
      applyTheme(prefersDark);
    }
  }, []);

  const applyTheme = (dark) => {
    if (dark) {
      document.documentElement.classList.add('dark');
      document.body.classList.remove('light');
      localStorage.setItem('portfolio-theme', 'dark');
    } else {
      document.documentElement.classList.remove('dark');
      document.body.classList.add('light');
      localStorage.setItem('portfolio-theme', 'light');
    }
  };

  const toggleTheme = () => {
    const nextDark = !isDark;
    setIsDark(nextDark);
    applyTheme(nextDark);
  };

  return (
    <button
      onClick={toggleTheme}
      id="theme-toggle-btn"
      className="p-2.5 rounded-full border border-zinc-200/80 bg-zinc-100/80 text-zinc-700 hover:text-zinc-900 hover:bg-zinc-200/80 dark:border-zinc-800/80 dark:bg-zinc-800/80 dark:text-zinc-300 dark:hover:text-white dark:hover:bg-zinc-700/80 backdrop-blur-md transition-all duration-300 hover:scale-105 active:scale-95 shadow-sm cursor-pointer"
      aria-label="Toggle Theme"
    >
      {isDark ? (
        // Sun Icon
        <svg className="w-5 h-5 transition-transform duration-500 rotate-0" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
          <circle cx="12" cy="12" r="4" />
          <path strokeLinecap="round" strokeLinejoin="round" d="M12 2v2m0 16v2M4.93 4.93l1.41 1.41m11.32 11.32l1.41 1.41M2 12h2m16 0h2M6.34 17.66l-1.41 1.41m12.72-12.72l-1.41 1.41" />
        </svg>
      ) : (
        // Moon Icon
        <svg className="w-5 h-5 transition-transform duration-500 rotate-12" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
          <path strokeLinecap="round" strokeLinejoin="round" d="M12 3a6 6 0 009 9 9 9 0 11-9-9z" />
        </svg>
      )}
    </button>
  );
}
