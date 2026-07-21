// src/components/MountainHeader.tsx
//makes the wave/mountain effect in the background of the pages
export default function waveHeader() {
  return (
    <div className="relative w-full overflow-hidden bg-[#18181b] pt-12 pb-24">
      {/* Glow / Halo Effect behind the waves */}
      <div 
        className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[200px] bg-[#f59e0b]/10 blur-[120px] pointer-events-none rounded-full" 
      />

      {/* Embedded Vector Wave */}
      <svg
        className="relative w-full h-auto text-[#f59e0b]/20"
        viewBox="0 0 1440 320"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        {/* Layer 1: Back Wave */}
        <path
          fill="currentColor"
          fillOpacity="0.3"
          d="M0,160L48,176C96,192,192,224,288,213.3C384,203,480,149,576,149.3C672,150,768,203,864,218.7C960,235,1056,213,1152,186.7C1248,160,1344,128,1392,112L1440,96L1440,0L1392,0C1344,0,1248,0,1152,0C1056,0,960,0,864,0C768,0,672,0,576,0C480,0,384,0,288,0C192,0,96,0,48,0L0,0Z"
        />
        {/* Layer 2: Front Accent Wave */}
        <path
          fill="currentColor"
          fillOpacity="0.6"
          d="M0,128L60,138.7C120,149,240,171,360,165.3C480,160,600,128,720,128C840,128,960,160,1080,160C1200,160,1320,128,1380,112L1440,96L1440,0L1380,0C1320,0,1200,0,1080,0C960,0,840,0,720,0C600,0,480,0,360,0C240,0,120,0,60,0L0,0Z"
        />
      </svg>
    </div>
  );
}