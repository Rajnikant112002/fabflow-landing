'use client'

import { useEffect, useRef } from 'react'

const before = [
  'Enquiry sits unread 4-6 hours',
  'Generic "thanks" auto-reply',
  'Quote takes days (if at all)',
  'Forgot to follow up',
  'No visibility on numbers',
  'Losing jobs without knowing',
]

const after = [
  'Telegram ping in 30 seconds',
  'Personalised reply in 2 minutes',
  'Professional quote in 60 seconds',
  'Day 3 and 7 follow-ups automatic',
  'Weekly report every Monday',
  'Always first to respond',
]

function XIcon() {
  return (
    <div className="w-5 h-5 rounded-full bg-red-100 flex items-center justify-center flex-shrink-0">
      <svg width="10" height="10" viewBox="0 0 10 10" fill="none">
        <path d="M2 2l6 6M8 2l-6 6" stroke="#ef4444" strokeWidth="1.5" strokeLinecap="round" />
      </svg>
    </div>
  )
}

function CheckIcon() {
  return (
    <div className="w-5 h-5 rounded-full bg-green-100 flex items-center justify-center flex-shrink-0">
      <svg width="10" height="10" viewBox="0 0 10 10" fill="none">
        <path d="M2 5l2.5 2.5L8 3" stroke="#16a34a" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </div>
  )
}

export default function BeforeAfter() {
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
    <section id="results" className="bg-[#E5E7EB] py-24" ref={ref}>
      <div className="max-w-[1200px] mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="font-barlow font-black uppercase text-[52px] leading-[0.92] tracking-tight text-[#0A2540]">
            <span className="block">What Changes When</span>
            <span className="block text-[#F97316]">You Use FabFlow</span>
          </h2>
        </div>

        {/* Three column layout */}
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_auto_1fr] gap-6 items-start">
          {/* Before card */}
          <div className="fade-up bg-white border border-[#E5E7EB] rounded-xl p-8">
            <p className="font-dm text-xs font-semibold uppercase tracking-widest text-[#6B7280] mb-6">
              Before
            </p>
            <div className="flex flex-col gap-4">
              {before.map((item, i) => (
                <div key={i} className="flex items-center gap-3">
                  <XIcon />
                  <span className="font-dm text-sm text-[#6B7280]">{item}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Arrow — orange circle */}
          <div className="hidden lg:flex items-center justify-center py-8">
            <div className="w-10 h-10 rounded-full bg-[#F97316] flex items-center justify-center">
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                <path
                  d="M3 8h10M9 4l4 4-4 4"
                  stroke="white"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </div>
          </div>

          {/* After card — light navy tint bg, navy border */}
          <div
            className="fade-up rounded-xl p-8 border border-[#0A2540]/20"
            style={{ backgroundColor: '#F0F4F8', transitionDelay: '120ms' }}
          >
            <p className="font-dm text-xs font-semibold uppercase tracking-widest text-[#F97316] mb-6">
              After FabFlow
            </p>
            <div className="flex flex-col gap-4">
              {after.map((item, i) => (
                <div key={i} className="flex items-center gap-3">
                  <CheckIcon />
                  <span className="font-dm text-sm text-[#0A2540] font-medium">{item}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
