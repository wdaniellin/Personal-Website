"use client";

import Image from "next/image";
import { useState } from "react";
import type { ExperienceItem } from "@/data/experience";
import { experience } from "@/data/experience";
import type { ProjectItem } from "@/data/projects";
import { projects } from "@/data/projects";
import CenterContent from "@/components/CenterContent";
import DetailModal from "@/components/DetailModal";
import WaveHeader from "@/components/waveHeader";

export default function Home() {
  const [selectedItem, setSelectedItem] = useState<
    ExperienceItem | ProjectItem | null
  >(null);

  const experienceItems = experience.map((item) => (
    <button
      key={item.slug}
      type="button"
      onClick={() => setSelectedItem(item)}
      className="group w-full cursor-pointer rounded-md px-3 py-3 text-left transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-accent/50"
    >
      <span className="flex items-center gap-3">
        {item.image && (
          <Image
            src={item.image}
            alt=""
            width={40}
            height={40}
            className="h-10 w-10 shrink-0 rounded-md border border-ink/10 bg-surface object-contain p-1"
          />
        )}
        <span className="min-w-0 flex-1">
          <span className="flex items-baseline justify-between gap-4">
            <span className="text-ink">
              {item.role ? `${item.role} · ` : null}
              <span className="text-highlight transition-colors group-hover:text-accent">
                {item.title}
              </span>
            </span>
            <span className="shrink-0 text-[13px] uppercase tracking-wider text-muted">
              {item.date}
            </span>
          </span>
          <span className="mt-1 block text-muted">{item.summary}</span>
        </span>
      </span>
    </button>
  ));

  const projectItems = projects.map((item) => (
    <button
      key={item.slug}
      type="button"
      onClick={() => setSelectedItem(item)}
      className="group w-full cursor-pointer rounded-md px-3 py-3 text-left transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-accent/50"
    >
      <span className="flex items-baseline justify-between gap-4">
        <span className="text-highlight transition-colors group-hover:text-accent">
          {item.title}
        </span>
        <span className="shrink-0 text-[13px] uppercase tracking-wider text-muted">
          {item.date}
        </span>
      </span>
      <span className="mt-1 block text-muted">{item.summary}</span>
    </button>
  ));

  return (
    <>
      <WaveHeader />

      <CenterContent
        experienceItems={experienceItems}
        projectItems={projectItems}
      />
      <DetailModal
        item={selectedItem}
        onClose={() => setSelectedItem(null)}
      />

      {/* 4. Bottom Wave Footer with Peeking Cat Silhouette */}
      <div className="absolute bottom-0 left-1/2 w-screen -translate-x-1/2 overflow-hidden leading-none pointer-events-none select-none z-0">
        <svg
          className="w-full h-40 md:h-48 block"
          viewBox="0 0 1440 220"
          fill="none"
          preserveAspectRatio="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            fill="var(--color-surface)"
            d="M0,110 C280,170 480,60 760,120 C1020,175 1240,80 1440,125 L1440,220 L0,220 Z"
          />
          <path
            fill="var(--color-bg)"
            d="M0,145 C240,95 440,185 720,140 C980,100 1210,175 1440,135 L1440,220 L0,220 Z"
          />
          <g transform="translate(505, 132)">
            <path
              d="M0,45 L6,6 L24,24 Q38,20 52,24 L70,6 L76,45 Z"
              fill="var(--color-bg)"
            />
            <circle cx="24" cy="30" r="2.5" fill="var(--color-ink)" />
            <circle cx="52" cy="30" r="2.5" fill="var(--color-ink)" />
          </g>
        </svg>
      </div>
    </>
  );
}
