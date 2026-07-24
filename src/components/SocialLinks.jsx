import React from 'react';

export default function SocialLinks() {
  const links = [
    {
      id: 'linkedin-link',
      name: 'LinkedIn',
      url: 'https://linkedin.com/in/fuad-kamil',
      icon: (
        <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
          <rect width="4" height="12" x="2" y="9" />
          <circle cx="4" cy="4" r="2" />
        </svg>
      ),
      hoverClass: 'hover:border-[#0a66c2]/40 hover:bg-[#0a66c2]/5 hover:text-[#0a66c2] dark:hover:text-[#378fe9]',
    },
    {
      id: 'github-link',
      name: 'GitHub',
      url: 'https://github.com/fuad-kamil',
      icon: (
        <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
          <path d="M9 18c-4.51 2-5-2-7-2" />
        </svg>
      ),
      hoverClass: 'hover:border-zinc-500/40 hover:bg-zinc-500/5 hover:text-zinc-900 dark:hover:text-zinc-100',
    },
    {
      id: 'email-link',
      name: 'Email',
      url: 'mailto:fuadkamilmohammedl@gmail.com',
      icon: (
        <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <rect width="20" height="16" x="2" y="4" rx="2" />
          <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
        </svg>
      ),
      hoverClass: 'hover:border-emerald-500/40 hover:bg-emerald-500/5 hover:text-emerald-500 dark:hover:text-emerald-400',
    },
    {
      id: 'phone-link',
      name: 'Call Me',
      url: 'tel:+251952669175',
      icon: (
        <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
        </svg>
      ),
      hoverClass: 'hover:border-violet-500/40 hover:bg-violet-500/5 hover:text-violet-500 dark:hover:text-violet-400',
    },
  ];

  return (
    <section className="bento-card justify-between" id="social-links-card">
      <h2 className="text-zinc-400 dark:text-zinc-500 text-xs font-bold uppercase tracking-wider mb-4">
        Connect
      </h2>
      <div className="grid grid-cols-2 gap-3 h-full">
        {links.map((link) => (
          <a
            key={link.id}
            href={link.url}
            id={link.id}
            target={link.url.startsWith('http') ? '_blank' : undefined}
            rel={link.url.startsWith('http') ? 'noopener noreferrer' : undefined}
            className={`flex flex-col justify-between p-4 rounded-2xl border border-zinc-200/80 dark:border-zinc-800/80 bg-white/80 dark:bg-zinc-950/40 text-zinc-800 dark:text-zinc-300 transition-all duration-300 hover:scale-[1.03] active:scale-[0.97] group cursor-pointer shadow-xs ${link.hoverClass}`}
          >
            <div className="flex justify-between items-start w-full">
              <div className="p-2 rounded-xl bg-zinc-100 dark:bg-zinc-900 group-hover:bg-transparent text-zinc-800 dark:text-zinc-200 transition-colors duration-300">
                {link.icon}
              </div>
              <svg
                className="w-4 h-4 opacity-0 group-hover:opacity-100 transition-all duration-300 transform translate-x-1 -translate-y-1"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth="2.5"
              >
                <path strokeLinecap="round" strokeLinejoin="round" d="M7 17L17 7M7 7h10v10" />
              </svg>
            </div>
            <span className="text-sm font-bold tracking-tight mt-6 block text-zinc-900 dark:text-zinc-100">
              {link.name}
            </span>
          </a>
        ))}
      </div>
    </section>
  );
}
