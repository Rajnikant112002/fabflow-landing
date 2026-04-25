'use client'

import { useEffect, useRef } from 'react'

const features = [
  {
    icon: '⚡',
    title: 'Telegram Alerts',
    body: "Every enquiry pings your phone instantly. Never miss a lead while you're on the floor.",
    label: 'Real-time',
  },
  {
    icon: '✉',
    title: 'AI Auto Reply',
    body: "AI writes a personalised reply in your shop's voice within 2 minutes. Prospect thinks you personally replied.",
    label: 'AI-powered',
  },
  {
    icon: '📊',
    title: 'Lead Dashboard',
    body: 'Every enquiry tracked. Filter by service, date, status. See pipeline value and win rate in one view.',
    label: 'Full visibility',
  },
  {
    icon: '📄',
    title: 'One-Click Quotes',
    body: 'Click Generate Quote. AI pre-fills the scope. You set the price. Send. Under 60 seconds.',
    label: 'Saves hours',
  },
  {
    icon: '🔄',
    title: 'Auto Follow-Ups',
    body: 'Day 3 and Day 7 follow-ups fire automatically if the prospect goes quiet. Stops when they respond.',
    label: 'Zero effort',
  },
  {
    icon: '📈',
    title: 'Weekly Report',
    body: 'Every Monday — leads in, quotes sent, jobs won, pipeline value. Emailed to you automatically.',
    label: 'Every Monday',
  },
]

export default function Features() {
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
    <section id="features" className="bg-white py-24" ref={ref}>
      <div className="max-w-[1200px] mx-auto px-6">
        {/* Header */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 mb-16 items-end">
          <h2 className="font-barlow font-black uppercase text-[52px] leading-[0.92] tracking-tight text-[#0A2540]">
            <span className="block">Everything Included.</span>
            <span className="block text-[#F97316]">One System.</span>
          </h2>
          <p className="font-dm text-base text-[#6B7280] leading-relaxed max-w-[400px]">
            Six features. All working together. No bloated CRM, no steep learning curve — just
            everything you need to stop losing jobs.
          </p>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-px bg-[#E5E7EB]">
          {features.map((feat, i) => (
            <div
              key={i}
              className="fade-up bg-white p-8 flex flex-col hover:bg-[#F8FAFC] transition-colors duration-200"
              style={{ transitionDelay: `${i * 80}ms` }}
            >
              {/* Icon box — navy bg on light grey */}
              <div className="w-11 h-11 rounded-lg bg-[#E5E7EB] flex items-center justify-center text-xl mb-5">
                <span className="text-[#0A2540]">{feat.icon}</span>
              </div>

              <h3 className="font-barlow font-black uppercase text-[22px] tracking-tight text-[#0A2540] mb-3">
                {feat.title}
              </h3>
              <p className="font-dm text-sm text-[#6B7280] leading-relaxed flex-1 mb-5">
                {feat.body}
              </p>
              <span className="self-start font-dm text-xs font-semibold text-[#F97316] bg-[#FFF7ED] px-3 py-1 rounded-full">
                {feat.label}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
