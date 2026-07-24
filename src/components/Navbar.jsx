import React from "react";
import ThemeToggle from "./ThemeToggle";

/**
 * Navbar Component
 * 
 * Theme-aware background logic:
 * - Light Mode: A subtle gradient fading from the page background (zinc-50/90) down to transparent,
 *   eliminating any harsh dark bar or visible hard edges on white/light pages.
 * - Dark Mode (`dark:`): Dynamically overrides to a dark gradient (zinc-950/90) that blends naturally
 *   with the dark theme page background.
 * - Transition: `transition-colors duration-300` provides a smooth, gradual transition between themes.
 */
export default function Navbar() {
  return (
    <header
      className="fixed top-0 inset-x-0 z-50 px-4 pt-4 pb-2 backdrop-blur-md transition-colors duration-300 bg-gradient-to-b from-zinc-50/95 via-zinc-50/65 to-transparent dark:from-zinc-950/90 dark:via-zinc-950/60 dark:to-transparent"
      id="main-header"
    >
      <div className="max-w-6xl mx-auto flex justify-between items-center px-6 py-3 rounded-full border border-zinc-200/80 bg-white/85 shadow-sm dark:border-zinc-800/80 dark:bg-zinc-900/80 transition-colors duration-300">
        {/* Brand Logo Link */}
        <a
          href="#"
          className="flex items-center gap-2 group"
          id="nav-logo-link"
        >
          <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 shadow-[0_0_8px_#10b981]" />
          <span className="font-outfit font-extrabold text-md tracking-tight text-zinc-900 dark:text-white group-hover:text-emerald-500 transition-colors duration-300">
            fuad.kamil
          </span>
        </a>

        {/* Action Controls: Theme Toggle & CTA */}
        <div className="flex items-center gap-3">
          <ThemeToggle />
          
          {/* 
            "Hire Me" Button:
            - Solid high-contrast background: bg-emerald-600 with white text in light mode.
            - Proper padding: px-5 py-2 rounded-full font-semibold.
            - Interactive feedback: hover:bg-emerald-700 shadow-sm hover:shadow-md transition-colors duration-200.
            - Dark mode contrast: dark:bg-emerald-500 dark:hover:bg-emerald-400 dark:text-zinc-950 for vibrant contrast.
          */}
          <a
            href="#contact-section"
            className="px-5 py-2 text-xs font-semibold text-white bg-emerald-600 hover:bg-emerald-700 dark:bg-emerald-500 dark:hover:bg-emerald-400 dark:text-zinc-950 rounded-full shadow-sm hover:shadow-md transition-colors duration-200 flex items-center justify-center cursor-pointer"
            id="nav-hire-btn"
          >
            Hire Me
          </a>
        </div>
      </div>
    </header>
  );
}
