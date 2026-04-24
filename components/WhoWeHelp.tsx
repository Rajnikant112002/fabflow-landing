'use client'

import { useEffect, useRef } from 'react'

const items = [
  {
    num: '01',
    title: 'Small shops - 2 to 30 employees',
    desc: 'Too busy on the floor to have someone dedicated to chasing leads. Every enquiry matters.',
  },
  {
    num: '02',
    title: 'Getting enquiries but not converting them',
    desc: 'Leads come in but slip through the cracks. No system to catch, track, or follow them up.',
  },
  {
    num: '03',
    title: 'No system - just emails and memory',
    desc: "Quoting lives in your head or a spreadsheet. Responses depend on who's free to check the inbox.",
  },
  {
    num: '04',
    title: 'Good at the work, not the admin',
    desc: "You're a fabricator, not a sales manager. But missed leads cost you real money every month.",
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
    <section id="who" className="bg-[#F5F4F0] py-24" ref={ref}>
      <div className="max-w-[1200px] mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
          {/* LEFT */}
          <div>
            <p className="font-dm text-sm font-semibold text-[#E8500A] uppercase tracking-widest mb-4">
              Who we help
            </p>
            <h2 className="font-barlow font-black uppercase text-[52px] leading-[0.92] tracking-tight mb-6">
              <span className="text-[#111111]">Built For Metal Fab</span>
              <br />
              <span className="text-[#E8500A]">Shop Owners</span>
            </h2>
            <p className="font-dm text-base text-[#555555] leading-relaxed mb-12 max-w-[420px]">
              If you run a metal fab shop and you're losing leads because you were welding when
              the enquiry came in — this was built for you.
            </p>

            <div className="flex flex-col">
              {items.map((item, i) => (
                <div
                  key={i}
                  className={`fade-up flex gap-5 py-7 ${
                    i < items.length - 1 ? 'border-b border-[#E8E6E0]' : ''
                  }`}
                  style={{ transitionDelay: `${i * 100}ms` }}
                >
                  <span className="font-barlow font-black text-2xl text-[#E8500A] leading-none mt-0.5 w-8 flex-shrink-0">
                    {item.num}
                  </span>
                  <div>
                    <p className="font-dm font-semibold text-base text-[#111111] mb-1">
                      {item.title}
                    </p>
                    <p className="font-dm text-sm text-[#555555] leading-relaxed">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* RIGHT — Sticky card */}
          <div className="lg:sticky lg:top-28">
            <div className="bg-white border border-[#E8E6E0] rounded-xl p-9 shadow-[0_2px_16px_rgba(0,0,0,0.05)]">
              <blockquote className="font-barlow font-black uppercase text-[34px] leading-[1.0] tracking-tight text-[#111111] mb-6">
                "The shop that replies in{' '}
                <span className="text-[#E8500A]">2 minutes</span> wins the job. Every time."
              </blockquote>
              <p className="font-dm text-sm text-[#555555] leading-relaxed mb-8">
                Speed is the only differentiator that matters in the first hour. FabFlow makes
                your shop the fastest — automatically, every time, even when you're on the floor.
              </p>

              <div className="flex flex-wrap gap-2">
                {tags.map((tag) => (
                  <span
                    key={tag}
                    className="font-dm text-xs text-[#555555] border border-[#E8E6E0] rounded-full px-3 py-1.5"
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
