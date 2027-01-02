import SectionSketch from "@/components/SectionSketch";

export default function RightSidebar() {
  return (
    <aside
      aria-label="Section illustrations"
      className="relative z-10 px-6 pb-32 sm:px-8 md:col-span-2 md:px-0 md:pt-[220px] md:pb-40 lg:col-span-1 lg:px-[18px]"
    >
      <div className="grid gap-4 md:block md:space-y-24">
        <section className="flex justify-center">
          <div>
            <SectionSketch
              src="/images/illustrations/websiteAvatar.png"
              alt="Portrait of Daniel Lin"
              showSparkles
            />
          </div>
        </section>

        <section className="flex justify-center pt-6">
          <div className="flex h-56 w-48 items-center justify-center rounded-lg border border-dashed border-ink/10 text-xs text-muted/60 lg:w-full">
            projects sketch
          </div>
        </section>

        {/* Bookshelf image, blog image
        <section className="flex justify-center pt-6">
          <div className="flex h-56 w-48 items-center justify-center rounded-lg border border-dashed border-ink/10 text-xs text-muted/60 lg:w-full">
            bookshelf sketch
          </div>
        </section>

        <section className="flex justify-center pt-6">
          <div className="flex h-56 w-48 items-center justify-center rounded-lg border border-dashed border-ink/10 text-xs text-muted/60 lg:w-full">
            blog sketch
          </div>
        </section>
        */}
      </div>
    </aside>
  );
}
