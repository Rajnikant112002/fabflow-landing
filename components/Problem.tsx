'use client'

import { useEffect, useRef } from 'react'

const cards = [
  {
    num: '01',
    title: 'Slow Response',
    body: "You're on the floor when the enquiry lands. You see it 4-6 hours later. The prospect already booked whoever replied in 20 minutes.",
    result: '→ Lost job. You never even knew.',
  },
  {
    num: '02',
    title: 'No Follow-Up',
    body: "You sent a rough number and never heard back. You meant to follow up but got pulled back onto the floor. Lead went cold.",
    result: '→ Warm lead. Now gone.',
  },
  {
    num: '03',
    title: 'Zero Visibility',
    body: "You have no idea how many enquiries came in this month, how many you quoted, or what your actual win rate is.",
    result: "→ Can't improve what you can't see.",
  },
]

export default function Problem() {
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
    <section id="problem" className="bg-white py-24" ref={ref}>
      <div className="max-w-[1200px] mx-auto px-6">
        {/* Header */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 mb-16 items-end">
          <h2 className="font-barlow font-black uppercase text-[52px] leading-[0.92] tracking-tight text-[#0A2540]">
            <span className="block">Here's What's</span>
            <span className="block text-[#F97316]">Costing You Jobs</span>
          </h2>
          <p className="font-dm text-base text-[#6B7280] leading-relaxed max-w-[400px]">
            Most fab shop owners have no idea how much revenue walks out the door every month.
            Here is exactly where it happens.
          </p>
        </div>

        {/* Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-px bg-[#E5E7EB]">
          {cards.map((card, i) => (
            <div
              key={i}
              className="fade-up bg-white px-8 py-10 relative hover:bg-[#F8FAFC] transition-colors duration-200"
              style={{ transitionDelay: `${i * 120}ms` }}
            >
              {/* Faded background number */}
              <span
                className="absolute top-6 right-7 font-barlow font-black text-[72px] leading-none text-[#EFF2F7] select-none pointer-events-none"
                aria-hidden
              >
                {card.num}
              </span>

              <h3 className="font-barlow font-black uppercase text-[26px] tracking-tight text-[#0A2540] mb-4 relative">
                {card.title}
              </h3>
              <p className="font-dm text-sm text-[#6B7280] leading-relaxed mb-8 relative">
                {card.body}
              </p>
              <p className="font-dm text-sm font-semibold text-[#F97316] relative">{card.result}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
