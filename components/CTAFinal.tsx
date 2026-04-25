export default function CTAFinal() {
  return (
    <section id="contact" className="bg-[#0A2540] py-28">
      <div className="max-w-[1200px] mx-auto px-6 text-center">
        {/* Eyebrow */}
        <p className="font-dm text-sm font-semibold text-[#F97316] uppercase tracking-widest mb-6">
          Get started
        </p>

        {/* H2 */}
        <h2 className="font-barlow font-black uppercase text-[56px] md:text-[68px] leading-[0.9] tracking-tight mb-7 max-w-[820px] mx-auto">
          <span className="text-white block">Stop Losing Jobs to</span>
          <span className="text-white block">Shops That</span>
          <span className="text-[#F97316] block">Reply Faster</span>
        </h2>

        {/* Subparagraph */}
        <p className="font-dm text-base text-white/60 leading-relaxed mb-10 max-w-[460px] mx-auto">
          FabFlow is set up in 7 days and runs itself. Book a free demo — we will show you
          the live system in 20 minutes.
        </p>

        {/* Buttons */}
        <div className="flex flex-wrap gap-4 justify-center">
          <a
            href="#contact"
            className="font-dm font-semibold text-base bg-[#F97316] text-white px-8 py-3.5 rounded-lg hover:bg-[#EA6C0A] transition-all duration-200 hover:-translate-y-px"
          >
            Book Free Demo →
          </a>
          <a
            href="#how"
            className="font-dm font-semibold text-base border border-white/25 text-white px-8 py-3.5 rounded-lg hover:bg-white/8 hover:border-white/40 transition-all duration-200 hover:-translate-y-px"
          >
            See How It Works
          </a>
        </div>
      </div>
    </section>
  )
}
