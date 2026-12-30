"use client";

import Image from "next/image";
import { useEffect } from "react";
import type { ExperienceItem } from "@/data/experience";
import type { ProjectItem } from "@/data/projects";

type DetailModalProps = {
  item: ExperienceItem | ProjectItem | null;
  onClose: () => void;
};

export default function DetailModal({ item, onClose }: DetailModalProps) {
  useEffect(() => {
    if (!item) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [item, onClose]);

  if (!item) return null;

  const title =
    "role" in item && item.role ? `${item.role} — ${item.title}` : item.title;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-bg/80 px-4 py-8 backdrop-blur-sm"
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <section
        role="dialog"
        aria-modal="true"
        aria-labelledby="detail-modal-title"
        className="relative max-h-[85vh] w-full max-w-xl overflow-y-auto rounded-xl border border-ink/10 bg-surface p-6 font-sans shadow-2xl sm:p-8"
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close details"
          className="absolute right-5 top-5 rounded px-2 py-1 text-sm text-muted transition-colors hover:text-ink focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-accent"
        >
          Close
        </button>

        {"image" in item && item.image && (
          <Image
            src={item.image}
            alt=""
            width={80}
            height={80}
            className="mb-4 h-20 w-20 rounded-lg border border-ink/10 bg-surface object-contain p-2"
          />
        )}

        <h2
          id="detail-modal-title"
          className="pr-16 font-[family-name:var(--font-handwriting)] text-3xl text-ink"
        >
          {title}
        </h2>
        <p className="mt-2 text-sm text-muted">{item.date}</p>
        <p className="mt-5 text-ink">{item.summary}</p>

        <ul className="mt-5 list-disc space-y-2 pl-5 text-ink/85">
          {item.details.map((detail) => (
            <li key={detail}>{detail}</li>
          ))}
        </ul>

        <ul className="mt-6 flex flex-wrap gap-2">
          {item.tags.map((tag) => (
            <li
              key={tag}
              className="rounded-full border border-accent/30 bg-accent/10 px-3 py-1 text-sm text-accent"
            >
              {tag}
            </li>
          ))}
        </ul>

        {(item.github || item.link) && (
          <div className="mt-6 flex gap-4 text-sm">
            {item.github && (
              <a
                href={item.github}
                target="_blank"
                rel="noreferrer"
                className="text-accent underline decoration-accent/40 underline-offset-4 hover:text-ink"
              >
                GitHub
              </a>
            )}
            {item.link && (
              <a
                href={item.link}
                target="_blank"
                rel="noreferrer"
                className="text-accent underline decoration-accent/40 underline-offset-4 hover:text-ink"
              >
                Open link
              </a>
            )}
          </div>
        )}
      </section>
    </div>
  );
}
