import SectionSketch from "@/components/SectionSketch";

export default function RightSidebar() {
  return (
    <aside
      aria-label="Section illustrations"
      className="relative z-10 px-6 pb-44 sm:px-8 md:col-span-2 md:px-0 md:pt-[220px] md:pb-56 lg:col-span-1 lg:px-[18px]"
    >
      <div className="grid gap-4 md:block md:space-y-24">
        <section className="flex min-h-[180px] justify-center md:min-h-[58vh]">
          <div className="md:-translate-y-10">
            <SectionSketch
              src="/websiteAvatar.png"
              alt="Portrait of Daniel Lin"
              showSparkles
            />
          </div>
        </section>

        <section className="flex min-h-[180px] justify-center pt-6 md:min-h-[58vh]">
          <div className="flex h-56 w-48 items-center justify-center rounded-lg border border-dashed border-[#3a3a40] text-xs text-[#a2a1aa]/60 lg:w-full">
            projects sketch
          </div>
        </section>

        <section className="flex min-h-[180px] justify-center pt-6 md:min-h-[58vh]">
          <div className="flex h-56 w-48 items-center justify-center rounded-lg border border-dashed border-[#3a3a40] text-xs text-[#a2a1aa]/60 lg:w-full">
            bookshelf sketch
          </div>
        </section>

        <section className="flex min-h-[180px] justify-center pt-6 md:min-h-[48vh]">
          <div className="flex h-56 w-48 items-center justify-center rounded-lg border border-dashed border-[#3a3a40] text-xs text-[#a2a1aa]/60 lg:w-full">
            blog sketch
          </div>
        </section>
      </div>
    </aside>
  );
}
