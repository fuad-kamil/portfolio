import React, { useEffect, useState } from 'react';

export default function HeroCard() {
  const [time, setTime] = useState('');

  useEffect(() => {
    const updateTime = () => {
      const eatTime = new Date().toLocaleTimeString('en-US', {
        timeZone: 'Africa/Addis_Ababa',
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
        hour12: true,
      });
      setTime(eatTime);
    };

    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section className="bento-card col-span-1 md:col-span-2 group relative overflow-hidden" id="profile-card">
      <div className="flex flex-col md:flex-row md:items-center gap-6 z-10 relative">
        {/* Avatar Placeholder Container */}
        <div className="relative w-24 h-24 md:w-28 md:h-28 shrink-0">
          <div
            className="w-full h-full rounded-2xl bg-gradient-to-tr from-emerald-500 to-teal-500 flex items-center justify-center border border-emerald-500/30 group-hover:scale-105 transition-all duration-500 shadow-md text-white select-none font-outfit"
            id="profile-avatar-placeholder"
          >
            <span className="text-3xl md:text-4xl font-extrabold tracking-wider drop-shadow-md">
              FK
            </span>
          </div>
          {/* Pulsing Emerald Dot */}
          <span 
            className="absolute bottom-1 right-1 flex h-4 w-4 rounded-full bg-emerald-500 ring-2 ring-zinc-950" 
            title="Available for Opportunities"
          >
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
          </span>
        </div>

        {/* Title Meta */}
        <div className="flex-1 flex flex-col justify-center">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold bg-emerald-500/10 text-emerald-500 dark:text-emerald-400 border border-emerald-500/20 w-fit mb-3">
            <span className="status-pulse-ring"></span>
            Available for Opportunities
          </div>
          <h1 className="text-3xl md:text-4xl font-extrabold tracking-tight" id="profile-name">
            Fuad Kamil
          </h1>
          <p className="text-lg font-medium text-zinc-600 dark:text-zinc-400 mt-1" id="profile-title">
            Information Systems Student | Backend &amp; Full-Stack Developer
          </p>
        </div>
      </div>

      {/* Hero Bio */}
      <div className="mt-6 z-10 relative">
        <p className="text-zinc-600 dark:text-zinc-400 leading-relaxed text-[15px]">
          Fourth-year Information Systems student at <strong className="text-zinc-900 dark:text-white font-semibold">Addis Ababa University</strong> specializing in backend engineering and full-stack development. Experienced in building scalable, secure backend architectures with Node.js and Express.js, designing RESTful APIs, and implementing robust access controls.
        </p>

        {/* Live Clock & Location Widget */}
        <div className="flex flex-wrap items-center gap-3 text-xs text-zinc-500 dark:text-zinc-500 mt-5 pt-4 border-t border-zinc-100 dark:border-zinc-800/80" id="location-time-widget">
          <span className="flex items-center gap-1.5 font-medium text-zinc-700 dark:text-zinc-400">
            <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4 text-emerald-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
              <path strokeLinecap="round" strokeLinejoin="round" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
              <path strokeLinecap="round" strokeLinejoin="round" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
            </svg>
            Addis Ababa, Ethiopia
          </span>
          <span className="hidden md:inline text-zinc-300 dark:text-zinc-700">•</span>
          <span className="flex items-center gap-1.5 font-mono">
            <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4 text-zinc-400 animate-pulse" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            <span id="local-clock" className="text-zinc-700 dark:text-zinc-400">{time || '--:--:-- --'}</span>
            <span className="text-zinc-400 dark:text-zinc-600">(EAT)</span>
          </span>
        </div>
      </div>
    </section>
  );
}
