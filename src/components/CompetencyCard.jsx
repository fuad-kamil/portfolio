import React from 'react';

export default function CompetencyCard() {
  const competencies = [
    {
      icon: '⚙️',
      title: 'System Architecture',
      desc: 'Expertise in database design, OOP paradigms, modular routing architectures, and secure RESTful API builds.',
    },
    {
      icon: '🤝',
      title: 'Agile Collaboration',
      desc: 'Practiced in Git version control, postman-testing routines, structured code documentations, and agile team delivery.',
    },
    {
      icon: '🗣️',
      title: 'Bilingual Capacity',
      desc: 'English (Professional Proficiency) | Amharic (Native/Bilingual Proficiency) supporting global communication.',
    },
  ];

  return (
    <section className="bento-card justify-between" id="competencies-card">
      <div>
        <h2 className="text-zinc-400 dark:text-zinc-500 text-xs font-bold uppercase tracking-wider mb-6">
          Core Competencies
        </h2>
        <div className="space-y-4">
          {competencies.map((comp) => (
            <div key={comp.title} className="flex gap-4 items-start">
              <div className="p-2 bg-zinc-100 dark:bg-zinc-900 rounded-xl text-lg select-none">
                {comp.icon}
              </div>
              <div>
                <h3 className="text-sm font-extrabold text-zinc-900 dark:text-white">
                  {comp.title}
                </h3>
                <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-1 leading-relaxed font-jakarta">
                  {comp.desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
