'use client'

export default function Hero() {
  return (
    <section className="pt-[148px] pb-20 bg-white">
      <div className="max-w-[1200px] mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* LEFT */}
          <div>
            {/* Pill tag */}
            <div className="inline-flex items-center gap-2 bg-[#FEF0E9] border border-[#E8500A]/20 rounded-full px-4 py-1.5 mb-8">
              <span className="w-1.5 h-1.5 rounded-full bg-[#E8500A]" />
              <span className="font-dm text-sm text-[#E8500A] font-medium">
                Done-for-you lead automation
              </span>
            </div>

            {/* H1 */}
            <h1 className="font-barlow font-black uppercase leading-[0.9] text-[72px] lg:text-[82px] tracking-tight mb-7">
              <span className="text-[#111111] block">Stop Losing Jobs</span>
              <span className="text-[#111111] block">Because You Were</span>
              <span className="text-[#E8500A] block">On The Floor</span>
            </h1>

            {/* Subheading */}
            <p className="font-dm text-[17px] text-[#555555] leading-relaxed mb-10 max-w-[480px]">
              We build a complete lead-to-quote automation system for metal fab shops. Instant
              alerts, AI replies, one-click quotes. Set up in 7 days. Runs itself.
            </p>

            {/* Buttons */}
            <div className="flex flex-wrap gap-4 mb-12">
              <a
                href="#contact"
                className="font-dm font-semibold text-base bg-[#E8500A] text-white px-7 py-3.5 rounded-lg hover:bg-[#c94208] transition-all duration-200 hover:-translate-y-px"
              >
                Book a Free Demo →
              </a>
              <a
                href="#how"
                className="font-dm font-semibold text-base border border-[#E8E6E0] text-[#111111] px-7 py-3.5 rounded-lg hover:bg-[#F5F4F0] transition-all duration-200 hover:-translate-y-px"
              >
                See How It Works
              </a>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-4 border border-[#E8E6E0] rounded-xl overflow-hidden">
              {[
                { value: '30s', label: 'Alert time' },
                { value: '2min', label: 'Auto reply' },
                { value: '1 click', label: 'Send quote' },
                { value: '7 days', label: 'Setup time' },
              ].map((stat, i) => (
                <div
                  key={i}
                  className={`flex flex-col items-center py-5 px-2 ${
                    i < 3 ? 'border-r border-[#E8E6E0]' : ''
                  }`}
                >
                  <span className="font-barlow font-black text-2xl text-[#E8500A] uppercase leading-tight">
                    {stat.value}
                  </span>
                  <span className="font-dm text-xs text-[#999999] mt-1 text-center">
                    {stat.label}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* RIGHT — UI Mockup */}
          <div className="hidden lg:flex flex-col gap-4">
            {/* Pipeline card */}
            <div className="bg-white border border-[#E8E6E0] rounded-2xl shadow-[0_4px_24px_rgba(0,0,0,0.07)] overflow-hidden">
              {/* Card header */}
              <div className="flex items-center justify-between px-6 py-4 border-b border-[#E8E6E0]">
                <span className="font-dm font-semibold text-sm text-[#111111]">Live Pipeline</span>
                <div className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
                  <span className="font-dm text-xs text-[#555555]">Live</span>
                </div>
              </div>

              {/* Lead rows */}
              <div className="divide-y divide-[#E8E6E0]">
                {/* Row 1 */}
                <div className="flex items-center gap-4 px-6 py-4 hover:bg-[#F5F4F0] transition-colors">
                  <div className="w-9 h-9 rounded-full bg-orange-100 flex items-center justify-center flex-shrink-0">
                    <span className="font-dm font-semibold text-xs text-[#E8500A]">JM</span>
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="font-dm font-semibold text-sm text-[#111111]">Jake Morrison</p>
                    <p className="font-dm text-xs text-[#999999] truncate">
                      Structural steel — commercial shed
                    </p>
                  </div>
                  <span className="font-dm text-xs font-semibold bg-[#FEF0E9] text-[#E8500A] px-2.5 py-1 rounded-full flex-shrink-0">
                    New
                  </span>
                </div>

                {/* Row 2 */}
                <div className="flex items-center gap-4 px-6 py-4 hover:bg-[#F5F4F0] transition-colors">
                  <div className="w-9 h-9 rounded-full bg-blue-100 flex items-center justify-center flex-shrink-0">
                    <span className="font-dm font-semibold text-xs text-blue-600">SC</span>
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="font-dm font-semibold text-sm text-[#111111]">Sarah Chen</p>
                    <p className="font-dm text-xs text-[#999999] truncate">
                      Sheet metal fabrication
                    </p>
                  </div>
                  <span className="font-dm text-xs font-semibold bg-blue-50 text-blue-600 px-2.5 py-1 rounded-full flex-shrink-0">
                    Quoted
                  </span>
                </div>

                {/* Row 3 */}
                <div className="flex items-center gap-4 px-6 py-4 hover:bg-[#F5F4F0] transition-colors">
                  <div className="w-9 h-9 rounded-full bg-green-100 flex items-center justify-center flex-shrink-0">
                    <span className="font-dm font-semibold text-xs text-green-600">RP</span>
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="font-dm font-semibold text-sm text-[#111111]">Rob Patterson</p>
                    <p className="font-dm text-xs text-[#999999] truncate">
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
            <div className="bg-[#111111] border border-[#222] rounded-2xl px-5 py-4 flex items-center gap-4 shadow-[0_4px_24px_rgba(0,0,0,0.18)]">
              {/* Telegram icon */}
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
                <p className="font-dm text-xs text-[#999999] mt-0.5">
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
