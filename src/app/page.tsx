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

const chalkDividerImages = [
  "/images/styling/underline-1.png",
  "/images/styling/underline-2.png",
  "/images/styling/underline-3.png",
] as const;

const chalkFrameImages = [
  "/images/frames/frame-1.png",
  "/images/frames/frame-2.png",
  "/images/frames/frame-3.png",
] as const;

export default function Home() {
  const [selectedItem, setSelectedItem] = useState<
    ExperienceItem | ProjectItem | null
  >(null);

  const experienceItems = experience.map((item, index) => {
    const hasFilledFrame = item.slug === "genexis-design-qa";
    const rowContent = (
      <span className="flex items-center gap-3">
        <span className="relative flex h-12 w-12 shrink-0 items-center justify-center overflow-hidden bg-[var(--color-surface)]/40 transition-transform duration-300 group-hover/experience-row:-rotate-[3deg] group-focus-visible/experience-row:-rotate-[3deg]">
          {item.image ? (
            <Image
              src={item.image}
              alt=""
              width={48}
              height={48}
              className={`h-full w-full object-contain p-2 ${
                hasFilledFrame ? "relative z-10" : "relative z-0"
              }`}
            />
          ) : (
            <span className="text-sm font-semibold text-highlight">
              {item.title
                .split(/\s+/)
                .filter(Boolean)
                .slice(0, 2)
                .map((word) => word.charAt(0))
                .join("")
                .toUpperCase()}
            </span>
          )}
          <img
            src={
              hasFilledFrame
                ? "/images/frames/frame-1-veryfilled.png"
                : chalkFrameImages[index % chalkFrameImages.length]
            }
            alt=""
            aria-hidden="true"
            className={`absolute inset-0 ${
              hasFilledFrame ? "z-0" : "z-10"
            } w-full h-full object-fill opacity-100 pointer-events-none select-none`}
          />
        </span>
        <span className="min-w-0 flex-1">
          <span className="flex flex-col gap-1 sm:flex-row sm:items-center sm:justify-between sm:gap-4">
            <span className="min-w-0">
              {item.role && (
                <span className="block text-ink">{item.role}</span>
              )}
              <span className="block text-sm text-highlight transition-colors group-hover/experience-row:text-accent">
                {item.title}
              </span>
            </span>
            <span className="self-end text-right text-[13px] tracking-wider text-muted sm:self-center sm:shrink-0">
              {item.date}
            </span>
          </span>
        </span>
      </span>
    );
    const rowClassName =
      "group/experience-row -mx-3 block w-full cursor-pointer rounded-md px-3 py-3.5 text-left transition-transform duration-200 hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-accent/50";

    return (
      <div key={item.slug}>
        {item.link ? (
          <a
            href={item.link}
            target="_blank"
            rel="noreferrer"
            className={rowClassName}
          >
            {rowContent}
          </a>
        ) : (
          <button
            type="button"
            onClick={() => setSelectedItem(item)}
            className={rowClassName}
          >
            {rowContent}
          </button>
        )}
        {index < experience.length - 1 && (
          <img
            src={chalkDividerImages[index % chalkDividerImages.length]}
            alt=""
            aria-hidden="true"
            className="w-full h-3 object-fill opacity-70 pointer-events-none select-none"
          />
        )}
      </div>
    );
  });

  const projectItems = projects.map((item, index) => (
    <div key={item.slug}>
      <div
        tabIndex={0}
        className="group/project-row -mx-3 w-full cursor-default rounded-md px-3 py-3.5 text-left transition-transform duration-200 hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-accent/50"
      >
        <span className="flex items-center gap-3">
          <span className="relative flex h-12 w-12 shrink-0 items-center justify-center overflow-hidden bg-[var(--color-surface)]/40 transition-transform duration-300 group-hover/project-row:-rotate-[3deg] group-focus-visible/project-row:-rotate-[3deg]">
            {item.image ? (
              <Image
                src={item.image}
                alt=""
                width={48}
                height={48}
                className={`relative z-10 ${
                  item.slug === "custom-petg-betaflight-fpv-racing-drone"
                    ? "h-[72px] w-[72px] shrink-0 object-contain"
                    : "h-full w-full object-contain p-1"
                }`}
              />
            ) : (
              <span className="text-sm font-semibold text-highlight">
                {item.title
                  .split(/\s+/)
                  .filter(Boolean)
                  .slice(0, 2)
                  .map((word) => word.charAt(0))
                  .join("")
                  .toUpperCase()}
              </span>
            )}
            <img
              src={
                item.slug === "custom-petg-betaflight-fpv-racing-drone"
                    ? "/images/frames/frame-1-veryfilled.png"
                  : chalkFrameImages[index % chalkFrameImages.length]
              }
              alt=""
              aria-hidden="true"
              className={`absolute inset-0 ${
                item.slug === "custom-petg-betaflight-fpv-racing-drone"
                  ? "z-0 opacity-100"
                  : "z-10 opacity-75"
              } w-full h-full object-fill pointer-events-none select-none`}
            />
          </span>
          <span className="flex min-w-0 flex-1 flex-col gap-1 sm:flex-row sm:items-center sm:justify-between sm:gap-4">
            <span className="min-w-0 text-highlight transition-colors group-hover/project-row:text-accent">
              {item.title}
            </span>
            <span className="self-end text-right text-[13px] tracking-wider text-muted sm:self-center sm:shrink-0">
              {item.date}
            </span>
          </span>
        </span>
      </div>
      {index < projects.length - 1 && (
        <img
          src={chalkDividerImages[index % chalkDividerImages.length]}
          alt=""
          aria-hidden="true"
          className="w-full h-3 object-fill opacity-70 pointer-events-none select-none"
        />
      )}
    </div>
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
