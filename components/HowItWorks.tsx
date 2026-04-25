'use client'

import { useEffect, useRef } from 'react'

const steps = [
  {
    num: '01',
    icon: '📋',
    title: 'Enquiry Comes In',
    what: 'Prospect fills your form — from Google, Facebook, or your website',
    get: 'Lead instantly saved to your dashboard with all their details',
    helps: 'Nothing slips through the cracks',
  },
  {
    num: '02',
    icon: '📱',
    title: "You're Notified Instantly",
    what: 'Telegram sends you a ping in 30 seconds — name, service needed, job summary',
    get: "Full lead details on your phone before you've even put down the grinder",
    helps: 'You know about every job the moment it comes in',
  },
  {
    num: '03',
    icon: '✉️',
    title: 'Prospect Gets a Reply',
    what: "AI sends a personalised email reply within 2 minutes — in your shop's voice",
    get: 'Prospect thinks you personally replied — builds trust immediately',
    helps: "You're always the first to respond",
  },
  {
    num: '04',
    icon: '📄',
    title: 'You Send the Quote',
    what: 'Open the dashboard, click Generate Quote, set your price, hit Send',
    get: "Professional branded quote in the prospect's inbox in under 60 seconds",
    helps: 'Win the job before they shop around',
  },
]

export default function HowItWorks() {
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const els = ref.current?.querySelectorAll('.fade-up')
    if (!els) return
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add('visible')
            obs.unobserve(e.target)
          }
        })
      },
      { threshold: 0.1 }
    )
    els.forEach((el) => obs.observe(el))
    return () => obs.disconnect()
  }, [])

  return (
    <section id="how" className="bg-[#E5E7EB] py-24" ref={ref}>
      <div className="max-w-[1200px] mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="font-barlow font-black uppercase text-[52px] leading-[0.92] tracking-tight mb-5 text-[#0A2540]">
            How FabFlow Works
          </h2>
          <p className="font-dm text-base text-[#6B7280] leading-relaxed max-w-[440px] mx-auto">
            Set up once. Runs automatically from that point forward.
          </p>
        </div>

        {/* Flow diagram */}
        <div className="flex flex-col lg:flex-row items-stretch gap-0">
          {steps.map((step, i) => (
            <div key={i} className="flex flex-col lg:flex-row items-stretch flex-1">
              {/* Step card */}
              <div
                className="fade-up bg-white border border-[#E5E7EB] rounded-xl p-6 flex flex-col flex-1"
                style={{ transitionDelay: `${i * 120}ms` }}
              >
                {/* Number + icon row */}
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-8 h-8 rounded-full bg-[#0A2540] flex items-center justify-center flex-shrink-0">
                    <span className="font-barlow font-black text-sm text-white">{step.num}</span>
                  </div>
                  <span className="text-2xl">{step.icon}</span>
                </div>

                {/* Title */}
                <h3 className="font-barlow font-black uppercase text-[20px] tracking-tight text-[#0A2540] mb-3">
                  {step.title}
                </h3>

                {/* What happens */}
                <p className="font-dm text-sm text-[#6B7280] leading-relaxed mb-4">
                  {step.what}
                </p>

                {/* What they get — highlighted box */}
                <div className="bg-[#E5E7EB] rounded-lg px-4 py-3 mb-4 flex-1">
                  <p className="font-dm text-sm text-[#0A2540] font-medium leading-relaxed">
                    {step.get}
                  </p>
                </div>

                {/* How it helps */}
                <p className="font-dm text-xs font-semibold text-[#F97316]">
                  {step.helps}
                </p>
              </div>

              {/* Arrow between steps */}
              {i < steps.length - 1 && (
                <>
                  {/* Desktop: right arrow */}
                  <div className="hidden lg:flex items-center justify-center w-10 flex-shrink-0">
                    <span className="animate-arrow text-[#F97316] font-bold text-2xl select-none">
                      →
                    </span>
                  </div>
                  {/* Mobile: down arrow */}
                  <div className="flex lg:hidden items-center justify-center h-8">
                    <span className="animate-arrow text-[#F97316] font-bold text-2xl select-none">
                      ↓
                    </span>
                  </div>
                </>
              )}
            </div>
          ))}
        </div>

        {/* Follow-up callout */}
        <div className="fade-up mt-10 bg-[#0A2540] rounded-xl px-8 py-7" style={{ transitionDelay: '500ms' }}>
          <p className="font-dm text-base text-white leading-relaxed text-center max-w-[720px] mx-auto">
            <span className="font-semibold text-white">If the prospect goes quiet after your quote</span>
            {' '}—{' '}
            <span className="text-white/80">
              FabFlow automatically sends a Day 3 and Day 7 follow-up email. You do nothing.
              It handles it.
            </span>
          </p>
        </div>
      </div>
    </section>
  )
}
