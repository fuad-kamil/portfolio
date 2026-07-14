import React, { useState } from 'react';

export default function ProjectCard({
  title,
  badge,
  tagline,
  stack = [],
  highlights = [],
  addressBar,
  liveLink,
  codeLink,
  screenshotPath,
  gradientClass,
  spanClass = "col-span-1",
  id,
}) {
  const [imageError, setImageError] = useState(false);

  return (
    <section className={`bento-card justify-between ${spanClass}`} id={id}>
      <div className="flex flex-col h-full">
        {/* Project Header */}
        <div className="mb-4">
          <span className="inline-block px-2.5 py-0.5 rounded-full text-[11px] font-bold tracking-wider uppercase bg-zinc-100 dark:bg-zinc-800 text-zinc-600 dark:text-zinc-400 mb-2">
            {badge}
          </span>
          <h3 className="text-2xl font-extrabold tracking-tight text-zinc-900 dark:text-white">
            {title}
          </h3>
          <p className="text-sm text-zinc-500 dark:text-zinc-400 mt-1 leading-normal font-jakarta">
            {tagline}
          </p>
          
          {/* Tech Tags */}
          <div className="flex flex-wrap gap-1.5 mt-3">
            {stack.map((tech) => (
              <span
                key={tech}
                className="px-2 py-0.5 rounded-md text-[11px] font-semibold bg-zinc-100 dark:bg-zinc-900 border border-zinc-200/50 dark:border-zinc-800/80 text-zinc-600 dark:text-zinc-400"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>

        {/* Project Highlights & Body */}
        <div className="flex-1 flex flex-col justify-between mt-1">
          <ul className="space-y-2 mb-5 text-sm text-zinc-600 dark:text-zinc-400 list-none pl-0">
            {highlights.map((highlight, index) => (
              <li key={index} className="relative pl-5 font-jakarta leading-relaxed">
                <span className="absolute left-0 top-1.5 w-1.5 h-1.5 rounded-full bg-emerald-500"></span>
                <span dangerouslySetInnerHTML={{ __html: highlight }} />
              </li>
            ))}
          </ul>

          {/* Browser Screenshot Mockup Frame */}
          <div className="w-full rounded-xl border border-zinc-100 dark:border-zinc-800/80 bg-zinc-50 dark:bg-zinc-950/20 overflow-hidden shadow-inner mb-4">
            {/* Header bar */}
            <div className="flex items-center px-4 py-2 border-b border-zinc-100 dark:border-zinc-800/80 bg-zinc-100/50 dark:bg-zinc-900/50">
              <div className="flex gap-1.5 mr-4">
                <span className="w-2.5 h-2.5 rounded-full bg-[#ff5f56]" />
                <span className="w-2.5 h-2.5 rounded-full bg-[#ffbd2e]" />
                <span className="w-2.5 h-2.5 rounded-full bg-[#27c93f]" />
              </div>
              <div className="flex-1 bg-zinc-200/60 dark:bg-zinc-800/60 text-[10px] text-center font-mono py-0.5 rounded text-zinc-500 dark:text-zinc-500 truncate max-w-xs mx-auto">
                {addressBar}
              </div>
            </div>
            
            {/* Image Area */}
            <div className={`screenshot-display-area ${gradientClass} relative overflow-hidden group`}>
              {!imageError && screenshotPath ? (
                <img
                  src={screenshotPath}
                  alt={`${title} Screen Mockup`}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  onError={() => setImageError(true)}
                />
              ) : null}

              {/* Falling back to visual mockup overlay when screenshot doesn't load */}
              {(imageError || !screenshotPath) && (
                <div className="absolute inset-0 flex flex-col items-center justify-center bg-zinc-900/10 dark:bg-black/20 backdrop-blur-xs text-zinc-500 dark:text-zinc-400 p-4 transition-all duration-300">
                  <svg className="w-9 h-9 text-zinc-400 dark:text-zinc-600 mb-2" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.5">
                    <rect width="18" height="18" x="3" y="3" rx="2" ry="2" />
                    <circle cx="9" cy="9" r="2" />
                    <path d="m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21" />
                  </svg>
                  <span className="text-xs font-bold uppercase tracking-wider text-zinc-700 dark:text-zinc-300">
                    Screenshot Proof
                  </span>
                  <span className="text-[10px] text-zinc-400 dark:text-zinc-500 mt-0.5 font-mono">
                    1280 × 800px
                  </span>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Project Footer Links */}
      {(liveLink || codeLink) && (
        <div className="flex gap-2.5 mt-2 pt-3 border-t border-zinc-100 dark:border-zinc-800/80">
          {liveLink && (
            <a
              href={liveLink}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 inline-flex items-center justify-center gap-1.5 py-2 px-4 rounded-xl text-xs font-bold text-white bg-zinc-900 dark:bg-white dark:text-zinc-900 transition-all duration-300 hover:scale-[1.02] active:scale-[0.98] cursor-pointer"
            >
              <span>Live Demo</span>
              <svg xmlns="http://www.w3.org/2000/svg" className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5">
                <path strokeLinecap="round" strokeLinejoin="round" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
              </svg>
            </a>
          )}
          {codeLink && (
            <a
              href={codeLink}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 inline-flex items-center justify-center gap-1.5 py-2 px-4 rounded-xl text-xs font-bold text-zinc-700 dark:text-zinc-300 bg-zinc-100/80 dark:bg-zinc-900/80 hover:bg-zinc-200/50 dark:hover:bg-zinc-800/50 border border-zinc-200/20 dark:border-zinc-800/20 transition-all duration-300 hover:scale-[1.02] active:scale-[0.98] cursor-pointer"
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5">
                <path strokeLinecap="round" strokeLinejoin="round" d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
              </svg>
              <span>Source Code</span>
            </a>
          )}
        </div>
      )}
    </section>
  );
}
