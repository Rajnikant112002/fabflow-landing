'use client'

import { useEffect, useRef } from 'react'

const cards = [
  {
    num: '01',
    title: 'Slow Response',
    body: "You're welding when an enquiry comes in. You see it 4–6 hours later. The prospect already booked someone who replied in 20 minutes.",
    result: '→ Lost job. You never knew.',
  },
  {
    num: '02',
    title: 'No Follow-Up',
    body: 'You sent a rough number and never heard back. You meant to follow up but got busy on the floor. Lead went cold.',
    result: '→ Warm lead. Now gone.',
  },
  {
    num: '03',
    title: 'Zero Visibility',
    body: "You have no idea how many enquiries came in this month, how many got quotes, or what your win rate actually is.",
    result: "→ Can't fix what you can't see.",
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
          <h2 className="font-barlow font-black uppercase text-[52px] leading-[0.92] tracking-tight">
            <span className="text-[#111111]">Where You're </span>
            <span className="text-[#E8500A]">Losing Jobs</span>
            <br />
            <span className="text-[#111111]">Right Now</span>
          </h2>
          <p className="font-dm text-base text-[#555555] leading-relaxed max-w-[400px]">
            Most fab shop owners don't know how many jobs they're losing. Here's exactly where
            the money disappears — before FabFlow.
          </p>
        </div>

        {/* Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-px bg-[#E8E6E0]">
          {cards.map((card, i) => (
            <div
              key={i}
              className="fade-up bg-white px-8 py-10 relative hover:bg-[#FAFAFA] transition-colors duration-200"
              style={{ transitionDelay: `${i * 120}ms` }}
            >
              {/* Faded number */}
              <span
                className="absolute top-6 right-7 font-barlow font-black text-[72px] leading-none text-[#F0EFEA] select-none pointer-events-none"
                aria-hidden
              >
                {card.num}
              </span>

              <h3 className="font-barlow font-black uppercase text-[26px] tracking-tight text-[#111111] mb-4 relative">
                {card.title}
              </h3>
              <p className="font-dm text-sm text-[#555555] leading-relaxed mb-8 relative">
                {card.body}
              </p>
              <p className="font-dm text-sm font-semibold text-[#E8500A] relative">{card.result}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
