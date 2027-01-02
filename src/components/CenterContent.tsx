import type { ReactNode } from "react";

type CenterContentProps = {
  experienceItems: ReactNode;
  projectItems: ReactNode;
};

function SketchDivider() {
  return (
    <svg
      className="pointer-events-none absolute inset-x-0 top-0 h-2 w-full overflow-visible transition-transform duration-300 group-hover:translate-y-px"
      viewBox="0 0 600 8"
      preserveAspectRatio="none"
      aria-hidden="true"
    >
      <path
        d="M1 4C45 2.2 79 5.8 124 3.7S205 2.5 249 4.8 326 5.7 371 3.4 455 2.3 499 4.6 564 5.5 599 3.2"
        fill="none"
        stroke="var(--color-ink)"
        strokeOpacity="0.1"
        strokeWidth="1.25"
        strokeLinecap="round"
      />
    </svg>
  );
}

export default function CenterContent({
  experienceItems,
  projectItems,
}: CenterContentProps) {
  return (
    <main className="relative z-10 px-6 pt-12 pb-32 sm:px-8 md:px-4 md:pt-[220px] md:pb-40">
      <div className="space-y-10 md:space-y-12">
        <section
          id="me"
          className="scroll-mt-24 max-w-[600px]"
        >
          <div className="max-w-[600px] space-y-7">
            <div className="space-y-0 text-[15px] leading-relaxed lg:text-[16px]">
              <div className="inline-flex flex-col">
                <h2 className="font-[family-name:var(--font-handwriting)] text-[28px] font-medium text-ink lg:text-[32px]">
                  About me
                </h2>
                <img
                  src="/images/styling/underline-1.png"
                  alt=""
                  aria-hidden="true"
                  className="w-full h-3.5 object-fill -mt-1 opacity-100 brightness-125 pointer-events-none select-none"
                />
              </div>
              <p className="text-muted">
                Heya! I’m a student studying Mechatronics and AI Systems Engineering at Western University.
        
              </p>
              <p className="text-muted">
                This website is a work in progress, thanks for checking it out!
              </p>
            </div>

            <article className="group relative pt-5 text-[15px] leading-relaxed lg:text-[16px]">
            
              <div className="mb-0 flex items-baseline justify-between gap-4">
                <div className="inline-flex flex-col">
                  <h3 className="font-[family-name:var(--font-handwriting)] text-[28px] font-medium text-ink lg:text-[32px]">
                    Experience
                  </h3>
                  <img
                    src="/images/styling/underline-2.png"
                    alt=""
                    aria-hidden="true"
                    className="w-full h-3.5 object-fill -mt-1 opacity-100 brightness-125 pointer-events-none select-none"
                  />
                </div>
              </div>
              <div className="space-y-1">{experienceItems}</div>
              <section aria-labelledby="design-teams-heading" className="mt-7">
                <div className="inline-flex flex-col">
                  <h4
                    id="design-teams-heading"
                    className="font-[family-name:var(--font-handwriting)] text-[24px] font-medium text-ink lg:text-[28px]"
                  >
                    Design Teams
                  </h4>
                  <img
                    src="/images/styling/underline-2.png"
                    alt=""
                    aria-hidden="true"
                    className="w-full h-3.5 object-fill -mt-1 opacity-100 brightness-125 pointer-events-none select-none"
                  />
                </div>
              </section>
            </article>
          </div>
        </section>

        <section
          id="projects"
          className="scroll-mt-24 max-w-[600px]"
        >
          <div className="max-w-[600px] text-[15px] leading-relaxed lg:text-[16px]">
            <div className="inline-flex flex-col">
              <h2 className="font-[family-name:var(--font-handwriting)] text-[28px] font-medium text-ink lg:text-[32px]">
                Projects
              </h2>
              <img
                src="/images/styling/underline-3.png"
                alt=""
                aria-hidden="true"
                className="w-full h-3.5 object-fill -mt-1 opacity-100 brightness-125 pointer-events-none select-none"
              />
            </div>
            <div className="mt-1 space-y-1">{projectItems}</div>
          </div>
        </section>

        {/*
        <section
          id="bookshelf"
          className="scroll-mt-24 max-w-[600px]"
        >
          <div className="max-w-[600px] text-[15px] leading-relaxed lg:text-[16px]">
            <h2 className="font-[family-name:var(--font-handwriting)] text-[28px] font-medium text-ink lg:text-[32px]">
              Bookshelf
            </h2>
            <article className="group relative mt-1 py-5">
              <SketchDivider />
              <div className="flex items-baseline justify-between gap-4">
                <h3 className="font-sans text-lg text-ink transition-colors group-hover:text-accent">
                  Reading list placeholder
                </h3>
                <span className="text-[13px] uppercase tracking-wider text-muted">
                  READING / TBD
                </span>
              </div>
            </article>
          </div>
        </section>
        */}

        {/*
        <section
          id="blog"
          className="scroll-mt-24 max-w-[600px]"
        >
          <div className="max-w-[600px] text-[15px] leading-relaxed lg:text-[16px]">
            <h2 className="font-[family-name:var(--font-handwriting)] text-[28px] font-medium text-ink lg:text-[32px]">
              Blog
            </h2>
            <article className="group relative mt-1 py-5">
              <SketchDivider />
              <div className="flex items-baseline justify-between gap-4">
                <h3 className="font-sans text-lg text-ink transition-colors group-hover:text-accent">
                  Blog post placeholder
                </h3>
                <span className="text-[13px] uppercase tracking-wider text-muted">
                  NOTE / TBD
                </span>
              </div>
            </article>
          </div>
        </section>
        */}
      </div>
    </main>
  );
}
