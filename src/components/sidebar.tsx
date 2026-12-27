"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

const NAV_ITEMS = [
  { id: "me", label: "me (experience)" },
  { id: "projects", label: "projects" },
  { id: "bookshelf", label: "bookshelf" },
  { id: "blog", label: "blog" },
];

export default function Sidebar() {
  const [activeSection, setActiveSection] = useState<string>("me");

  useEffect(() => {
    const sections = NAV_ITEMS.map((item) =>
      document.getElementById(item.id)
    ).filter(Boolean) as HTMLElement[];

    const handleScroll = () => {
      const nearBottom =
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 60;
      if (nearBottom) {
        setActiveSection(NAV_ITEMS[NAV_ITEMS.length - 1].id);
        return;
      }

      const scrollPosition = window.scrollY + window.innerHeight * 0.35;
      for (let i = sections.length - 1; i >= 0; i--) {
        if (scrollPosition >= sections[i].offsetTop) {
          setActiveSection(sections[i].id);
          break;
        }
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <aside className="md:fixed md:top-0 md:left-0 md:h-screen md:w-[270px] lg:w-[300px] px-8 md:pl-14 lg:pl-16 pt-16 pb-12 flex flex-col justify-between z-30">
      <div className="space-y-12">
        {/* Identity Header */}
        <header className="space-y-1">
          <h1 className="text-[28px] lg:text-[32px] leading-tight font-bold tracking-tight text-[#f2f5f3]">
            Daniel Lin
          </h1>
          <p className="text-[13px] lg:text-[14px] leading-snug text-[#dbe5df] font-normal max-w-[165px]">
            Mechatronics + AI Engineering
          </p>
          <p className="text-[12px] lg:text-[13px] text-[#8ea196] font-normal pt-0.5">
            @ Western University
          </p>
        </header>

        {/* Sequential Scroll-Spy Navigation */}
        <nav aria-label="Main Navigation">
          <ul className="space-y-2.5 text-[13px] lg:text-[14px] font-normal">
            {NAV_ITEMS.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <li key={item.id}>
                  <Link
                    href={`#${item.id}`}
                    onClick={() => setActiveSection(item.id)}
                    className={`inline-flex items-center gap-2 transition-colors ${
                      isActive
                        ? "text-amber-400 font-normal"
                        : "text-[#8ea196] hover:text-[#f2f5f3] pl-3.5"
                    }`}
                  >
                    {isActive && (
                      <span
                        className="h-1 w-1 rounded-full bg-amber-400 shrink-0"
                        aria-hidden="true"
                      />
                    )}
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
        <div className="flex items-center gap-2.5 pl-2">
          <a
            href="https://linkedin.com"
            target="_blank"
            rel="noreferrer"
            aria-label="LinkedIn Profile"
            className="w-11 h-11 rounded-full bg-[#f2f5f3] text-[#0d1411] flex items-center justify-center hover:bg-amber-200 transition-colors"
          >
            <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
              <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.46 10.9v8.37H9.25V10.9H6.46M7.86 6.78a1.62 1.62 0 1 0 0 3.24 1.62 1.62 0 0 0 0-3.24Z" />
            </svg>
          </a>

          <a
            href="https://github.com"
            target="_blank"
            rel="noreferrer"
            aria-label="GitHub Profile"
            className="w-11 h-11 rounded-xl bg-[#070b09] text-[#f2f5f3] flex items-center justify-center hover:opacity-80 transition-opacity"
          >
            <svg className="w-7 h-7 fill-current" viewBox="0 0 24 24">
              <path d="M12 2A10 10 0 0 0 2 12c0 4.42 2.87 8.17 6.84 9.5.5.08.66-.23.66-.5v-1.69c-2.77.6-3.36-1.34-3.36-1.34-.46-1.16-1.11-1.47-1.11-1.47-.91-.62.07-.6.07-.6 1 .07 1.53 1.03 1.53 1.03.87 1.52 2.34 1.07 2.91.83.1-.65.35-1.09.63-1.34-2.22-.25-4.55-1.11-4.55-4.92 0-1.11.38-2 1.03-2.71-.1-.25-.45-1.29.1-2.64 0 0 .84-.27 2.75 1.02.79-.22 1.65-.33 2.5-.33.85 0 1.71.11 2.5.33 1.91-1.29 2.75-1.02 2.75-1.02.55 1.35.2 2.39.1 2.64.65.71 1.03 1.6 1.03 2.71 0 3.82-2.34 4.66-4.57 4.91.36.31.69.92.69 1.85V21c0 .27.16.59.67.5C19.14 20.16 22 16.42 22 12A10 10 0 0 0 12 2Z" />
            </svg>
          </a>
        </div>
      </footer>
    </aside>
  );
}