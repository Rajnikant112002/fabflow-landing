'use client'

import { useEffect, useRef } from 'react'

const items = [
  {
    num: '01',
    title: "You're the owner and the welder",
    desc: "There's no one watching the inbox while you work — so enquiries sit unanswered for hours.",
  },
  {
    num: '02',
    title: 'Enquiries come in but prospects go quiet',
    desc: 'Before you get a chance to follow up, they go cold — or book someone who replied faster.',
  },
  {
    num: '03',
    title: 'You reply late or forget entirely',
    desc: 'And lose the job to whoever replied first. Not because your price was wrong. Because you were busy.',
  },
  {
    num: '04',
    title: 'No idea how many jobs you have quoted',
    desc: "Won or lost this month. No numbers. No visibility. Nothing to act on.",
  },
]

const tags = [
  'Structural Steel',
  'Sheet Metal',
  'CNC Machining',
  'Welding',
  'Custom Fabrication',
  'Laser Cutting',
  'Aluminium Fab',
  'Stainless Work',
]

export default function WhoWeHelp() {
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
      { threshold: 0.15 }
    )
    els.forEach((el) => obs.observe(el))
    return () => obs.disconnect()
  }, [])

  return (
    <section id="who" className="bg-[#E5E7EB] py-24" ref={ref}>
      <div className="max-w-[1200px] mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
          {/* LEFT */}
          <div>
            <p className="font-dm text-sm font-semibold text-[#F97316] uppercase tracking-widest mb-4">
              Who we help
            </p>
            <h2 className="font-barlow font-black uppercase text-[52px] leading-[0.92] tracking-tight mb-6 text-[#0A2540]">
              Is This You?
            </h2>
            <p className="font-dm text-base text-[#6B7280] leading-relaxed mb-12 max-w-[420px]">
              FabFlow was built for one type of business: a metal fab shop where the owner is
              also on the tools — and leads keep slipping through the cracks.
            </p>

            <div className="flex flex-col">
              {items.map((item, i) => (
                <div
                  key={i}
                  className={`fade-up flex gap-5 py-7 ${
                    i < items.length - 1 ? 'border-b border-[#E5E7EB]' : ''
                  }`}
                  style={{ transitionDelay: `${i * 100}ms` }}
                >
                  <span className="font-barlow font-black text-2xl text-[#F97316] leading-none mt-0.5 w-8 flex-shrink-0">
                    {item.num}
                  </span>
                  <div>
                    <p className="font-dm font-semibold text-base text-[#0A2540] mb-1">
                      {item.title}
                    </p>
                    <p className="font-dm text-sm text-[#6B7280] leading-relaxed">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* RIGHT — Sticky card */}
          <div className="lg:sticky lg:top-28">
            <div className="bg-white border border-[#E5E7EB] rounded-xl p-9">
              <blockquote className="font-barlow font-black uppercase text-[34px] leading-[1.0] tracking-tight text-[#0A2540] mb-6">
                "The shop that replies in{' '}
                <span className="text-[#F97316]">2 minutes</span> wins the job. Every time."
              </blockquote>
              <p className="font-dm text-sm text-[#6B7280] leading-relaxed mb-8">
                Speed is the only differentiator that matters in the first hour. FabFlow makes
                your shop the fastest to respond — automatically, every time, even when you are
                on the floor.
              </p>

              <div className="flex flex-wrap gap-2">
                {tags.map((tag) => (
                  <span
                    key={tag}
                    className="font-dm text-xs text-[#6B7280] border border-[#E5E7EB] rounded-full px-3 py-1.5 bg-white"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
