export default function WaveHeader() {
  return (
    <div
      className="pointer-events-none absolute top-0 left-1/2 z-0 h-[230px] w-screen -translate-x-1/2 overflow-hidden leading-none md:h-[265px] lg:h-[290px]"
      aria-hidden="true"
    >
      <div className="absolute -top-28 left-[36%] z-0 h-[260px] w-[640px] rounded-full bg-accent/10 blur-[95px]" />

      <svg
        className="relative -translate-y-6 z-10 block h-[230px] w-full md:h-[265px] lg:h-[290px]"
        viewBox="0 0 1440 290"
        fill="none"
        preserveAspectRatio="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <linearGradient
            id="top-wave-front"
            x1="0"
            y1="140"
            x2="0"
            y2="290"
            gradientUnits="userSpaceOnUse"
          >
            <stop offset="0" stopColor="var(--color-surface)" />
            <stop offset="1" stopColor="var(--color-bg)" />
          </linearGradient>
        </defs>
        <path
          fill="var(--color-surface)"
          d="M0,185 C220,225 430,90 700,132 C950,172 1160,82 1440,124 L1440,290 L0,290 Z"
        />
        <path
          fill="url(#top-wave-front)"
          d="M0,228 C240,168 440,253 720,203 C980,158 1210,238 1440,196 L1440,290 L0,290 Z"
        />
      </svg>
    </div>
  );
}
