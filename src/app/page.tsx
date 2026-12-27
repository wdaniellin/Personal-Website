export default function Home() {
  return (
    <>
      {/* 1. Large Warm Glow Orb */}
      <div
        className="absolute -top-24 left-[36%] w-[640px] h-[420px] bg-amber-200/20 rounded-full blur-[95px] pointer-events-none z-0"
        aria-hidden="true"
      />

      {/* 2. Top Three-Wave Mountain Silhouette */}
      <div className="absolute top-0 inset-x-0 w-full overflow-hidden leading-none pointer-events-none select-none z-0">
        <svg
          className="w-full h-[230px] md:h-[265px] lg:h-[290px] block"
          viewBox="0 0 1440 290"
          fill="none"
          preserveAspectRatio="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          {/* Wave 1: Furthest Back Ridge */}
          <path
            fill="#1f2d26"
            d="M0,195 C140,145 220,175 290,195 C380,105 475,95 575,145 C710,120 790,130 850,140 C925,75 1000,60 1065,115 C1150,135 1210,145 1245,130 C1310,45 1405,35 1440,85 L1440,0 L0,0 Z"
          />
          {/* Wave 2: Mid-Ground Ridge */}
          <path
            fill="#17221d"
            d="M0,210 C120,145 230,165 340,195 C470,115 620,105 760,125 C840,135 880,165 920,155 C1015,90 1135,85 1255,145 C1320,105 1395,110 1440,145 L1440,0 L0,0 Z"
          />
          {/* Wave 3: Foreground Wave */}
          <path
            fill="#121b17"
            d="M0,225 C110,185 215,245 305,235 C415,155 520,145 645,175 C765,205 895,175 1030,195 C1120,210 1185,220 1235,200 C1305,135 1390,135 1440,185 L1440,0 L0,0 Z"
          />
        </svg>
      </div>

      {/* 3. Scrollable Main Content */}
      <main className="relative z-10 px-8 md:pl-[285px] lg:pl-[315px] md:pr-16 pt-16 md:pt-[275px] pb-64">
        <div className="max-w-[540px] space-y-28">
          
          {/* Section 1: me (experience) */}
          <section id="me" className="scroll-mt-32 space-y-12 min-h-[75vh]">
            <div className="space-y-1.5 text-[13px] lg:text-[14px] leading-relaxed">
              <h2 className="font-normal text-[#f2f5f3]">
                About me:
              </h2>
              <p className="text-[#8ea196] font-normal">
                Helloo, the quick brown fox jumped<br />
                over the lazy log. lorem ipsum blah blah blah blah blah blah blah limit li
              </p>
              <div className="text-[#8ea196] font-normal space-y-0.5">
                <p>asd;sald&apos;sald</p>
                <p>sa</p>
              </div>
            </div>

            <div className="space-y-1.5 text-[13px] lg:text-[14px] leading-relaxed">
              <h3 className="font-normal text-[#f2f5f3]">
                Experience:
              </h3>
              <p className="text-[#8ea196] font-normal">
                Helloo, the quick brown fox jumped<br />
                over the lazy log. lorem ipsum blah blah blah blah blah blah blah limit li
              </p>
              <div className="pt-3 text-[#8ea196] font-normal space-y-0.5">
                <p>asd;sald&apos;sald</p>
                <p>sa</p>
              </div>
            </div>
          </section>

          {/* Section 2: projects */}
          <section id="projects" className="scroll-mt-24 space-y-6 min-h-[75vh] text-[13px] lg:text-[14px]">
            <h2 className="font-normal text-[#f2f5f3]">
              Projects:
            </h2>
            <div className="space-y-4 text-[#8ea196] font-normal">
              <div className="p-5 rounded-lg border border-[#1e2f27] bg-[#14201a]/50">
                Project placeholder 1
              </div>
              <div className="p-5 rounded-lg border border-[#1e2f27] bg-[#14201a]/50">
                Project placeholder 2
              </div>
            </div>
          </section>

          {/* Section 3: bookshelf */}
          <section id="bookshelf" className="scroll-mt-24 space-y-6 min-h-[75vh] text-[13px] lg:text-[14px]">
            <h2 className="font-normal text-[#f2f5f3]">
              Bookshelf:
            </h2>
            <div className="space-y-4 text-[#8ea196] font-normal">
              <div className="p-5 rounded-lg border border-[#1e2f27] bg-[#14201a]/50">
                Reading list placeholder
              </div>
            </div>
          </section>

          {/* Section 4: blog */}
          <section id="blog" className="scroll-mt-24 space-y-6 min-h-[65vh] text-[13px] lg:text-[14px]">
            <h2 className="font-normal text-[#f2f5f3]">
              Blog:
            </h2>
            <div className="space-y-4 text-[#8ea196] font-normal">
              <div className="p-5 rounded-lg border border-[#1e2f27] bg-[#14201a]/50">
                Blog post placeholder
              </div>
            </div>
          </section>

        </div>
      </main>

      {/* 4. Bottom Wave Footer with Peeking Cat Silhouette */}
      <div className="absolute bottom-0 inset-x-0 w-full overflow-hidden leading-none pointer-events-none select-none z-0">
        <svg
          className="w-full h-40 md:h-48 block"
          viewBox="0 0 1440 220"
          fill="none"
          preserveAspectRatio="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            fill="#18241e"
            d="M0,110 C280,170 480,60 760,120 C1020,175 1240,80 1440,125 L1440,220 L0,220 Z"
          />
          <path
            fill="#141e19"
            d="M0,145 C240,95 440,185 720,140 C980,100 1210,175 1440,135 L1440,220 L0,220 Z"
          />
          <g transform="translate(505, 132)">
            <path
              d="M0,45 L6,6 L24,24 Q38,20 52,24 L70,6 L76,45 Z"
              fill="#0d1411"
            />
            <circle cx="24" cy="30" r="2.5" fill="#dbe5df" />
            <circle cx="52" cy="30" r="2.5" fill="#dbe5df" />
          </g>
        </svg>
      </div>
    </>
  );
}