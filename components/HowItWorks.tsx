'use client'

import { useEffect, useRef } from 'react'

const steps = [
  {
    num: '01',
    title: 'Enquiry Lands',
    body: 'Prospect fills your form. Takes 90 seconds.',
    time: 'Day 0',
  },
  {
    num: '02',
    title: 'You Get Pinged',
    body: 'Telegram hits your phone in 30 seconds.',
    time: '30 seconds later',
  },
  {
    num: '03',
    title: 'Auto Reply Sent',
    body: "Personalised email in the prospect's inbox within 2 minutes.",
    time: '2 minutes later',
  },
  {
    num: '04',
    title: 'Quote In One Click',
    body: 'Open dashboard, set price, send. Done in 60 seconds.',
    time: 'When you\'re ready',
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
      { threshold: 0.15 }
    )
    els.forEach((el) => obs.observe(el))
    return () => obs.disconnect()
  }, [])

  return (
    <section id="how" className="bg-[#F5F4F0] py-24" ref={ref}>
      <div className="max-w-[1200px] mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-20">
          <h2 className="font-barlow font-black uppercase text-[52px] leading-[0.92] tracking-tight mb-5">
            <span className="text-[#111111]">From Enquiry To </span>
            <span className="text-[#E8500A]">Won Job.</span>
            <br />
            <span className="text-[#111111]">Automatically.</span>
          </h2>
          <p className="font-dm text-base text-[#555555] leading-relaxed max-w-[480px] mx-auto">
            Four steps. Zero effort from you. The whole thing runs while you're on the floor.
          </p>
        </div>

        {/* Steps */}
        <div className="relative">
          {/* Dashed connector line */}
          <div
            className="hidden lg:block absolute top-10 left-0 right-0 h-px"
            style={{
              backgroundImage:
                'repeating-linear-gradient(to right, #E8E6E0 0, #E8E6E0 8px, transparent 8px, transparent 16px)',
            }}
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
            {steps.map((step, i) => (
              <div
                key={i}
                className="fade-up flex flex-col items-center text-center relative"
                style={{ transitionDelay: `${i * 120}ms` }}
              >
                {/* Circle */}
                <div className="w-20 h-20 rounded-full border-2 border-[#E8E6E0] bg-[#F5F4F0] flex items-center justify-center mb-6 relative z-10 group hover:border-[#E8500A] hover:bg-[#FEF0E9] transition-all duration-300 cursor-default">
                  <span className="font-barlow font-black text-2xl text-[#111111] group-hover:text-[#E8500A] transition-colors duration-300">
                    {step.num}
                  </span>
                </div>

                <h3 className="font-barlow font-black uppercase text-[22px] tracking-tight text-[#111111] mb-3">
                  {step.title}
                </h3>
                <p className="font-dm text-sm text-[#555555] leading-relaxed mb-4">{step.body}</p>
                <span className="font-dm text-xs font-semibold text-[#E8500A] bg-[#FEF0E9] px-3 py-1.5 rounded-full">
                  {step.time}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
