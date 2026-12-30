"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

const NAV_ITEMS = [
  { id: "me", label: "experience" },
  { id: "projects", label: "projects" },
  //commented out bookshelf title and blog title for now
  // { id: "bookshelf", label: "bookshelf" },
  // { id: "blog", label: "blog" },
];

export default function LeftSidebar() {
  const [activeSection, setActiveSection] = useState<string>("me");

  useEffect(() => {
    const sections = NAV_ITEMS.map((item) =>
      document.getElementById(item.id)
    ).filter(Boolean) as HTMLElement[];
    let animationFrame = 0;

    const handleScroll = () => {
      cancelAnimationFrame(animationFrame);
      animationFrame = requestAnimationFrame(() => {
        if (window.scrollY <= 0) {
          setActiveSection(NAV_ITEMS[0].id);
          return;
        }

        const nearBottom =
          window.innerHeight + window.scrollY >=
          document.documentElement.scrollHeight - 60;
        if (nearBottom) {
          setActiveSection(NAV_ITEMS[NAV_ITEMS.length - 1].id);
          return;
        }

        const threshold = window.innerHeight * 0.35;
        let currentSection = sections[0];
        for (const section of sections) {
          if (section.getBoundingClientRect().top <= threshold) {
            currentSection = section;
          } else {
            break;
          }
        }

        setActiveSection(currentSection.id);
      });
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => {
      window.removeEventListener("scroll", handleScroll);
      cancelAnimationFrame(animationFrame);
    };
  }, []);

  return (
    <aside className="z-30 flex flex-col justify-between px-6 pt-10 pb-8 sm:px-8 md:sticky md:top-0 md:h-screen md:w-full md:px-[18px] md:pt-14 md:pb-12 lg:pt-16">
      <div className="space-y-8">
        {/* Identity Header */}
        <header className="space-y-1">
          <h1 className="font-[family-name:var(--font-handwriting)] text-[40px] leading-tight font-semibold tracking-tight whitespace-nowrap text-ink lg:text-[46px]">
            Daniel Lin
          </h1>
          <p className="mt-2 max-w-[165px] text-[15px] leading-snug font-normal text-ink">
            Mechatronics + AI Engineering
          </p>
          <p className="pt-0.5 font-sans text-[14px] font-normal text-muted">
            @ Western University
          </p>
        </header>

        {/* Sequential Scroll-Spy Navigation */}
        <nav aria-label="Main Navigation">
          <ul className="space-y-2 font-sans text-[15px] font-normal">
            {NAV_ITEMS.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <li key={item.id}>
                  <Link
                    href={`#${item.id}`}
                    className={`relative inline-flex items-center transition-colors duration-300 ${
                      isActive
                        ? "text-accent"
                        : "text-muted hover:text-ink"
                    }`}
                  >
                    <span
                      className={`absolute -left-3 top-1/2 h-1 w-1 -translate-y-1/2 rounded-full bg-accent transition-[opacity,transform] duration-300 ${
                        isActive ? "opacity-100 scale-100" : "opacity-0 scale-75"
                      }`}
                      aria-hidden="true"
                    />
                    {item.label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>
      </div>

      {/* Bottom Social Links */}
      <footer className="pt-8">
        <div className="flex items-center gap-2.5">
          <a
            href="https://www.linkedin.com/in/daniel-lin-6a57972a5/"
            target="_blank"
            rel="noreferrer"
            aria-label="LinkedIn Profile"
            className="w-11 h-11 rounded-full bg-surface text-ink/80 flex items-center justify-center hover:bg-accent/20 hover:text-ink transition-colors"
          >
            <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
              <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.46 10.9v8.37H9.25V10.9H6.46M7.86 6.78a1.62 1.62 0 1 0 0 3.24 1.62 1.62 0 0 0 0-3.24Z" />
            </svg>
          </a>

          <a
            href="https://github.com/wdaniellin"
            target="_blank"
            rel="noreferrer"
            aria-label="GitHub Profile"
            className="w-11 h-11 rounded-full bg-surface text-ink/80 flex items-center justify-center hover:bg-accent/20 hover:text-ink transition-colors"
          >
            <svg className="w-7 h-7 fill-current" viewBox="0 0 24 24">
              <path d="M12 2A10 10 0 0 0 2 12c0 4.42 2.87 8.17 6.84 9.5.5.08.66-.23.66-.5v-1.69c-2.77.6-3.36-1.34-3.36-1.34-.46-1.16-1.11-1.47-1.11-1.47-.91-.62.07-.6.07-.6 1 .07 1.53 1.03 1.53 1.03.87 1.52 2.34 1.07 2.91.83.1-.65.35-1.09.63-1.34-2.22-.25-4.55-1.11-4.55-4.92 0-1.11.38-2 1.03-2.71-.1-.25-.45-1.29.1-2.64 0 0 .84-.27 2.75 1.02.79-.22 1.65-.33 2.5-.33.85 0 1.71.11 2.5.33 1.91-1.29 2.75-1.02 2.75-1.02.55 1.35.2 2.39.1 2.64.65.71 1.03 1.6 1.03 2.71 0 3.82-2.34 4.66-4.57 4.91.36.31.69.92.69 1.85V21c0 .27.16.59.67.5C19.14 20.16 22 16.42 22 12A10 10 0 0 0 12 2Z" />
            </svg>
          </a>
        </div>
        <p className="mt-4 text-sm text-ink">Let&apos;s connect!</p>
        <a
          href="mailto:daniel.lin.eng@gmail.com"
          className="mt-1 inline-block text-[13px] text-muted transition-colors hover:text-accent"
        >
          daniel.lin.eng@gmail.com
        </a>
      </footer>
    </aside>
  );
}
