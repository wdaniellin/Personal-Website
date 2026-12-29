import CenterContent from "@/components/CenterContent";
import WaveHeader from "@/components/waveHeader";

export default function Home() {
  return (
    <>
      <WaveHeader />

      <CenterContent />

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
            fill="#242429"
            d="M0,110 C280,170 480,60 760,120 C1020,175 1240,80 1440,125 L1440,220 L0,220 Z"
          />
          <path
            fill="#1b1b20"
            d="M0,145 C240,95 440,185 720,140 C980,100 1210,175 1440,135 L1440,220 L0,220 Z"
          />
          <g transform="translate(505, 132)">
            <path
              d="M0,45 L6,6 L24,24 Q38,20 52,24 L70,6 L76,45 Z"
              fill="#111113"
            />
            <circle cx="24" cy="30" r="2.5" fill="#e5e4e9" />
            <circle cx="52" cy="30" r="2.5" fill="#e5e4e9" />
          </g>
        </svg>
      </div>
    </>
  );
}
