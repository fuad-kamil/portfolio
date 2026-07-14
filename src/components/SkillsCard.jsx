import React, { useState } from 'react';

export default function SkillsCard() {
  const [activeFilter, setActiveFilter] = useState('all');

  const skills = [
    { name: 'Node.js', category: 'backend', badge: 'Backend' },
    { name: 'Express.js', category: 'backend', badge: 'Backend' },
    { name: 'RESTful APIs', category: 'backend', badge: 'Backend' },
    { name: 'JWT Security', category: 'backend', badge: 'Auth' },
    { name: 'Java & C++', category: 'backend', badge: 'Languages' },
    { name: 'MongoDB & MySQL', category: 'backend', badge: 'Databases' },
    { name: 'React.js', category: 'frontend', badge: 'Frontend' },
    { name: 'Tailwind CSS', category: 'frontend', badge: 'Frontend' },
    { name: 'HTML5 & CSS3', category: 'frontend', badge: 'Frontend' },
    { name: 'Vite & Tooling', category: 'frontend', badge: 'Tools' },
  ];

  return (
    <section className="bento-card justify-between" id="skills-widget-card">
      <div>
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-zinc-400 dark:text-zinc-500 text-xs font-bold uppercase tracking-wider">
            Skills
          </h2>
          {/* Filters */}
          <div className="flex gap-1.5 p-1 bg-zinc-100 dark:bg-zinc-900 rounded-xl" id="skills-filters">
            {['all', 'backend', 'frontend'].map((filter) => (
              <button
                key={filter}
                onClick={() => setActiveFilter(filter)}
                className={`px-3 py-1 text-xs font-bold capitalize rounded-lg transition-all duration-300 cursor-pointer ${
                  activeFilter === filter
                    ? 'bg-zinc-900 dark:bg-white text-white dark:text-zinc-900 shadow-sm'
                    : 'text-zinc-500 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-200'
                }`}
              >
                {filter}
              </button>
            ))}
          </div>
        </div>

        {/* Skills Grid */}
        <div className="grid grid-cols-2 gap-2" id="skills-grid">
          {skills.map((skill) => {
            const isVisible = activeFilter === 'all' || skill.category === activeFilter;
            return (
              <div
                key={skill.name}
                className={`p-3 rounded-xl border border-zinc-100 dark:border-zinc-800/80 bg-zinc-50/50 dark:bg-zinc-950/20 flex flex-col justify-between transition-all duration-500 transform ${
                  isVisible
                    ? 'opacity-100 scale-100'
                    : 'opacity-20 scale-95 pointer-events-none'
                }`}
                style={{ contentVisibility: 'auto' }}
              >
                <span className="text-[14px] font-bold text-zinc-800 dark:text-zinc-200">
                  {skill.name}
                </span>
                <span
                  className={`inline-block mt-2 px-2 py-0.5 rounded text-[10px] font-semibold w-fit ${
                    skill.category === 'backend'
                      ? 'bg-emerald-500/10 text-emerald-500 dark:text-emerald-400 border border-emerald-500/10'
                      : 'bg-violet-500/10 text-violet-500 dark:text-violet-400 border border-violet-500/10'
                  }`}
                >
                  {skill.badge}
                </span>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
