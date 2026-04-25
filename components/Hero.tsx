'use client'

export default function Hero() {
  return (
    <section className="pt-[148px] pb-20 bg-white">
      <div className="max-w-[1200px] mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* LEFT */}
          <div>
            {/* Pill tag */}
            <div className="inline-flex items-center gap-2 bg-[#FFF7ED] border border-[#F97316]/20 rounded-full px-4 py-1.5 mb-8">
              <span className="w-1.5 h-1.5 rounded-full bg-[#F97316]" />
              <span className="font-dm text-sm text-[#F97316] font-medium">
                For Metal Fabrication Shops
              </span>
            </div>

            {/* H1 */}
            <h1 className="font-barlow font-black uppercase leading-[0.92] text-[68px] lg:text-[78px] tracking-tight mb-7 text-[#0A2540]">
              <span className="block">You're Losing Jobs</span>
              <span className="block">While You're</span>
              <span className="block text-[#F97316]">On The Floor</span>
            </h1>

            {/* Subheading */}
            <p className="font-dm text-[17px] text-[#6B7280] leading-relaxed mb-10 max-w-[500px]">
              FabFlow automatically replies to every enquiry, follows up for you, and lets you
              send a professional quote in one click — so you win more jobs without changing
              how you work.
            </p>

            {/* Buttons */}
            <div className="flex flex-wrap gap-4 mb-12">
              <a
                href="#how"
                className="font-dm font-semibold text-base bg-[#F97316] text-white px-7 py-3.5 rounded-lg hover:bg-[#EA6C0A] transition-all duration-200 hover:-translate-y-px"
              >
                See How It Works →
              </a>
              <a
                href="#contact"
                className="font-dm font-semibold text-base border border-[#0A2540] text-[#0A2540] px-7 py-3.5 rounded-lg hover:bg-[#E5E7EB] transition-all duration-200 hover:-translate-y-px"
              >
                Book a Free Demo
              </a>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-4 border border-[#E5E7EB] rounded-xl overflow-hidden">
              {[
                { value: '30 sec', label: 'Alert time' },
                { value: '2 min', label: 'Auto reply' },
                { value: '1 click', label: 'Send quote' },
                { value: '7 days', label: 'Full setup' },
              ].map((stat, i) => (
                <div
                  key={i}
                  className={`flex flex-col items-center py-5 px-2 ${
                    i < 3 ? 'border-r border-[#E5E7EB]' : ''
                  }`}
                >
                  <span className="font-barlow font-black text-2xl text-[#F97316] uppercase leading-tight">
                    {stat.value}
                  </span>
                  <span className="font-dm text-xs text-[#6B7280] mt-1 text-center">
                    {stat.label}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* RIGHT — UI Mockup */}
          <div className="hidden lg:flex flex-col gap-4">
            {/* Pipeline card */}
            <div className="bg-white border border-[#E5E7EB] rounded-2xl overflow-hidden">
              {/* Card header */}
              <div className="flex items-center justify-between px-6 py-4 border-b border-[#E5E7EB] bg-[#F8FAFC]">
                <span className="font-dm font-semibold text-sm text-[#0A2540]">Live Pipeline</span>
                <div className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
                  <span className="font-dm text-xs text-[#6B7280]">Live</span>
                </div>
              </div>

              {/* Lead rows */}
              <div className="divide-y divide-[#E5E7EB]">
                {/* Row 1 */}
                <div className="flex items-center gap-4 px-6 py-4 hover:bg-[#F8FAFC] transition-colors">
                  <div className="w-9 h-9 rounded-full bg-orange-100 flex items-center justify-center flex-shrink-0">
                    <span className="font-dm font-semibold text-xs text-[#F97316]">JM</span>
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="font-dm font-semibold text-sm text-[#0A2540]">Jake Morrison</p>
                    <p className="font-dm text-xs text-[#6B7280] truncate">
                      Structural steel — commercial shed
                    </p>
                  </div>
                  <span className="font-dm text-xs font-semibold bg-[#FFF7ED] text-[#F97316] px-2.5 py-1 rounded-full flex-shrink-0">
                    New
                  </span>
                </div>

                {/* Row 2 */}
                <div className="flex items-center gap-4 px-6 py-4 hover:bg-[#F8FAFC] transition-colors">
                  <div className="w-9 h-9 rounded-full bg-blue-100 flex items-center justify-center flex-shrink-0">
                    <span className="font-dm font-semibold text-xs text-blue-600">SC</span>
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="font-dm font-semibold text-sm text-[#0A2540]">Sarah Chen</p>
                    <p className="font-dm text-xs text-[#6B7280] truncate">
                      Sheet metal fabrication
                    </p>
                  </div>
                  <span className="font-dm text-xs font-semibold bg-blue-50 text-blue-600 px-2.5 py-1 rounded-full flex-shrink-0">
                    Quoted
                  </span>
                </div>

                {/* Row 3 */}
                <div className="flex items-center gap-4 px-6 py-4 hover:bg-[#F8FAFC] transition-colors">
                  <div className="w-9 h-9 rounded-full bg-green-100 flex items-center justify-center flex-shrink-0">
                    <span className="font-dm font-semibold text-xs text-green-600">RP</span>
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="font-dm font-semibold text-sm text-[#0A2540]">Rob Patterson</p>
                    <p className="font-dm text-xs text-[#6B7280] truncate">
                      CNC machining — 200 parts
                    </p>
                  </div>
                  <span className="font-dm text-xs font-semibold bg-green-50 text-green-600 px-2.5 py-1 rounded-full flex-shrink-0">
                    Won
                  </span>
                </div>
              </div>
            </div>

            {/* Telegram notification card */}
            <div className="bg-[#0A2540] border border-[#1a3a5c] rounded-2xl px-5 py-4 flex items-center gap-4">
              <div className="w-10 h-10 rounded-full bg-[#229ED9] flex items-center justify-center flex-shrink-0">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                  <path
                    d="M21.94 4.43a1 1 0 0 0-1.02-.14L2.5 11.57a1 1 0 0 0 .06 1.86l4.12 1.37 1.62 5.09a1 1 0 0 0 1.68.4l2.3-2.18 4.26 3.14a1 1 0 0 0 1.56-.6l3-14.5a1 1 0 0 0-.16-.72Z"
                    fill="white"
                  />
                </svg>
              </div>
              <div>
                <p className="font-dm font-semibold text-sm text-white leading-snug">
                  New lead — Jake Morrison
                </p>
                <p className="font-dm text-xs text-white/50 mt-0.5">
                  Structural steel shed · Score 9/10 · Just now
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
