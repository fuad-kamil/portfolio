import React from 'react';

export default function JourneyCard() {
  const items = [
    {
      date: '2023 — Present',
      title: 'B.Sc. in Information Systems',
      school: 'Addis Ababa University',
      desc: 'Fourth-year honors student specializing in backend architecture, Object-Oriented Programming (OOP), systems analysis, and enterprise database design.',
    },
    {
      date: 'Expected Graduation',
      title: 'Bachelor of Science',
      school: 'Class of 2027',
      desc: 'Advancing full-stack integrations and systems engineering.',
    },
  ];

  return (
    <section className="bento-card justify-between" id="journey-card">
      <div>
        <h2 className="text-zinc-400 dark:text-zinc-500 text-xs font-bold uppercase tracking-wider mb-6">
          Education
        </h2>
        <div className="relative border-l border-zinc-150 dark:border-zinc-800/80 pl-6 ml-2 space-y-8">
          {items.map((item, idx) => (
            <div key={idx} className="relative group">
              {/* Marker Dot */}
              <span className="absolute -left-[31px] top-1.5 flex h-3.5 w-3.5 items-center justify-center rounded-full bg-zinc-200 dark:bg-zinc-800 border border-zinc-50 dark:border-zinc-950 group-hover:bg-emerald-500 transition-colors duration-300">
                <span className="h-1.5 w-1.5 rounded-full bg-zinc-400 dark:bg-zinc-600 group-hover:bg-white transition-colors duration-300" />
              </span>
              
              <span className="text-[11px] font-bold text-zinc-400 dark:text-zinc-500 font-mono uppercase tracking-wider">
                {item.date}
              </span>
              <h3 className="text-md font-extrabold text-zinc-900 dark:text-white mt-1">
                {item.title}
              </h3>
              <p className="text-xs font-semibold text-emerald-500 dark:text-emerald-400 mt-0.5">
                {item.school}
              </p>
              {item.desc && (
                <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-2 leading-relaxed font-jakarta">
                  {item.desc}
                </p>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
