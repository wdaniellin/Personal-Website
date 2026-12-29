export default function CenterContent() {
  return (
    <main className="relative z-10 px-6 pt-12 pb-44 sm:px-8 md:px-4 md:pt-[220px] md:pb-56">
      <div className="space-y-20 md:space-y-24">
        <section
          id="me"
          className="scroll-mt-24 max-w-[600px] md:min-h-[58vh]"
        >
          <div className="max-w-[600px] space-y-7">
            <div className="space-y-2 text-[15px] leading-relaxed lg:text-[16px]">
              <h2 className="font-[family-name:var(--font-handwriting)] text-[28px] font-medium text-[#f2f5f3] lg:text-[32px]">
                About me
              </h2>
              <p className="text-[#aaa9b2]">
                I&apos;m a Mechatronics and AI Engineering student at Western
                University, interested in the space where software meets the
                physical world. I enjoy exploring robotics, intelligent systems,
                and hands-on projects that turn ideas into practical tools.
              </p>
            </div>

            <article className="group border-t border-[#34343a]/70 pt-5 text-[15px] leading-relaxed lg:text-[16px]">
              <div className="mb-2 flex items-baseline justify-between gap-4">
                <h3 className="font-[family-name:var(--font-handwriting)] text-[28px] font-medium text-[#f2f5f3] lg:text-[32px]">
                  Experience
                </h3>
              </div>
              <p className="text-[#aaa9b2]">
                Helloo, the quick brown fox jumped<br />
                over the lazy log. lorem ipsum blah blah blah blah blah blah blah limit li
              </p>
              <div className="space-y-0.5 pt-3 text-[#aaa9b2]">
                <p>asd;sald&apos;sald</p>
                <p>sa</p>
              </div>
            </article>
          </div>
        </section>

        <section
          id="projects"
          className="scroll-mt-24 max-w-[600px] md:min-h-[58vh]"
        >
          <div className="max-w-[600px] text-[15px] leading-relaxed lg:text-[16px]">
            <h2 className="font-[family-name:var(--font-handwriting)] text-[28px] font-medium text-[#f2f5f3] lg:text-[32px]">
              Projects
            </h2>
            <div className="mt-4">
              {[1, 2].map((project) => (
                <article
                  key={project}
                  className="group border-t border-[#34343a]/70 py-5"
                >
                  <div className="flex items-baseline justify-between gap-4">
                    <h3 className="font-sans text-lg text-[#e8e6e1] transition-colors group-hover:text-amber-300">
                      Project placeholder {project}
                    </h3>
                    <span className="text-[13px] uppercase tracking-wider text-[#a2a1aa]">
                      PROJECT / {String(project).padStart(2, "0")}
                    </span>
                  </div>
                  <p className="mt-2 text-[#aaa9b2]">Details and tech tags TBD.</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section
          id="bookshelf"
          className="scroll-mt-24 max-w-[600px] md:min-h-[58vh]"
        >
          <div className="max-w-[600px] text-[15px] leading-relaxed lg:text-[16px]">
            <h2 className="font-[family-name:var(--font-handwriting)] text-[28px] font-medium text-[#f2f5f3] lg:text-[32px]">
              Bookshelf
            </h2>
            <article className="group mt-4 border-t border-[#34343a]/70 py-5">
              <div className="flex items-baseline justify-between gap-4">
                <h3 className="font-sans text-lg text-[#e8e6e1] transition-colors group-hover:text-amber-300">
                  Reading list placeholder
                </h3>
                <span className="text-[13px] uppercase tracking-wider text-[#a2a1aa]">
                  READING / TBD
                </span>
              </div>
            </article>
          </div>
        </section>

        <section
          id="blog"
          className="scroll-mt-24 max-w-[600px] md:min-h-[48vh]"
        >
          <div className="max-w-[600px] text-[15px] leading-relaxed lg:text-[16px]">
            <h2 className="font-[family-name:var(--font-handwriting)] text-[28px] font-medium text-[#f2f5f3] lg:text-[32px]">
              Blog
            </h2>
            <article className="group mt-4 border-t border-[#34343a]/70 py-5">
              <div className="flex items-baseline justify-between gap-4">
                <h3 className="font-sans text-lg text-[#e8e6e1] transition-colors group-hover:text-amber-300">
                  Blog post placeholder
                </h3>
                <span className="text-[13px] uppercase tracking-wider text-[#a2a1aa]">
                  NOTE / TBD
                </span>
              </div>
            </article>
          </div>
        </section>
      </div>
    </main>
  );
}
