export default function CTAFinal() {
  return (
    <section
      id="contact"
      className="bg-[#111111] py-28 relative overflow-hidden"
    >
      {/* Radial glow */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'radial-gradient(ellipse 60% 50% at 50% 50%, rgba(232,80,10,0.08) 0%, transparent 70%)',
        }}
      />

      <div className="max-w-[1200px] mx-auto px-6 relative z-10 text-center">
        {/* Eyebrow */}
        <p className="font-dm text-sm font-semibold text-[#E8500A] uppercase tracking-widest mb-6">
          Get started
        </p>

        {/* H2 */}
        <h2 className="font-barlow font-black uppercase text-[56px] md:text-[68px] leading-[0.9] tracking-tight mb-7 max-w-[800px] mx-auto">
          <span className="text-white">Ready To Stop </span>
          <span className="text-[#E8500A]">Losing Jobs</span>
          <br />
          <span className="text-white">To Slower Competitors?</span>
        </h2>

        {/* Subparagraph */}
        <p className="font-dm text-base text-[#999999] leading-relaxed mb-10 max-w-[440px] mx-auto">
          Book a free 20-minute demo. We'll show you the live system, no slides, no fluff.
          Set up in 7 days or you don't pay.
        </p>

        {/* Buttons */}
        <div className="flex flex-wrap gap-4 justify-center">
          <a
            href="#contact"
            className="font-dm font-semibold text-base bg-[#E8500A] text-white px-8 py-3.5 rounded-lg hover:bg-[#c94208] transition-all duration-200 hover:-translate-y-px"
          >
            Book Free Demo →
          </a>
          <a
            href="#how"
            className="font-dm font-semibold text-base border border-white/20 text-white px-8 py-3.5 rounded-lg hover:bg-white/5 transition-all duration-200 hover:-translate-y-px"
          >
            See How It Works
          </a>
        </div>
      </div>
    </section>
  )
}
