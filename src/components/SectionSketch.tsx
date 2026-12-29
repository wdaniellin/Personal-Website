interface SectionSketchProps {
  src: string;
  alt: string;
  caption?: string;
  showSparkles?: boolean;
}

export default function SectionSketch({
  src,
  alt,
  caption,
  showSparkles = false,
}: SectionSketchProps) {
  return (
    <div className="relative w-52 shrink-0 select-none pointer-events-none flex flex-col items-center lg:w-48 lg:items-center">
      <div className="relative w-full">
        {/* Sketched illustration (transparent PNG/WebP/GIF in /public) */}
        <img
          src={src}
          alt={alt}
          className="w-full h-auto opacity-95"
        />

        {/* Optional twinkling amber sparkles */}
        {showSparkles && (
          <>
            <svg
              className="w-5 h-5 text-amber-400 absolute top-2 left-3 animate-pulse"
              style={{ animationDuration: "2.2s" }}
              viewBox="0 0 24 24"
              fill="currentColor"
            >
              <path d="M12 2L14.2 9.8L22 12L14.2 14.2L12 22L9.8 14.2L2 12L9.8 9.8L12 2Z" />
            </svg>
            <svg
              className="w-3.5 h-3.5 text-amber-300 absolute top-6 right-4 animate-pulse"
              style={{ animationDuration: "1.8s", animationDelay: "0.7s" }}
              viewBox="0 0 24 24"
              fill="currentColor"
            >
              <path d="M12 2L14.2 9.8L22 12L14.2 14.2L12 22L9.8 14.2L2 12L9.8 9.8L12 2Z" />
            </svg>
          </>
        )}
      </div>

      {caption && (
        <p className="mt-3 text-[11px] leading-relaxed text-[#aaa9b2]/80 font-light">
          {caption}
        </p>
      )}
    </div>
  );
}
