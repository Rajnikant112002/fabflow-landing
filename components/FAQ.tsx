'use client'

import { useState, useRef, useEffect } from 'react'

const faqs = [
  {
    q: 'Do I need a website for this to work?',
    a: 'No. We build a standalone landing page on our platform. One link — paste it in Google My Business or Facebook bio. No website access needed.',
  },
  {
    q: 'How long does setup actually take?',
    a: 'Seven days. We build everything, configure all automation, test end-to-end, and walk you through it. You build nothing.',
  },
  {
    q: 'What if I already have a website built by someone else?',
    a: "Doesn't matter. Your site stays as is. We give you a one-line embed code or a button link. No developer needed.",
  },
  {
    q: 'Do I need any technical knowledge to use this?',
    a: 'Zero. You need to know how to open Telegram and click a link. Everything else is automatic.',
  },
  {
    q: 'What happens to my data if I cancel?',
    a: 'Your data is yours. Full export on cancellation. Dashboard stays live 30 days. No lock-in. 30 days notice to cancel.',
  },
  {
    q: 'What countries do you work with?',
    a: 'Currently serving shops in USA, Australia, Canada and India. Set up with local business details — ABN for Australia, tax ID for USA.',
  },
]

function FAQItem({ q, a }: { q: string; a: string }) {
  const [open, setOpen] = useState(false)

  return (
    <div className="border-t border-[#E8E6E0]">
      <button
        onClick={() => setOpen((v) => !v)}
        className="w-full flex items-center justify-between py-5 text-left group"
        aria-expanded={open}
      >
        <span className="font-dm font-semibold text-base text-[#111111] pr-6">{q}</span>
        <span
          className={`w-7 h-7 rounded-full border flex items-center justify-center flex-shrink-0 transition-all duration-300 ${
            open
              ? 'border-[#E8500A] bg-[#FEF0E9] rotate-45'
              : 'border-[#E8E6E0] group-hover:border-[#111111]'
          }`}
        >
          <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
            <path
              d="M6 1v10M1 6h10"
              stroke={open ? '#E8500A' : '#111111'}
              strokeWidth="1.5"
              strokeLinecap="round"
            />
          </svg>
        </span>
      </button>
      <div className={`faq-answer ${open ? 'open' : ''}`}>
        <p className="font-dm text-sm text-[#555555] leading-relaxed pb-5">{a}</p>
      </div>
    </div>
  )
}

export default function FAQ() {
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
    <section id="faq" className="bg-white py-24" ref={ref}>
      <div className="max-w-[1200px] mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
          {/* LEFT */}
          <div>
            <p className="font-dm text-sm font-semibold text-[#E8500A] uppercase tracking-widest mb-4">
              FAQ
            </p>
            <h2 className="font-barlow font-black uppercase text-[52px] leading-[0.92] tracking-tight mb-5">
              <span className="text-[#111111]">Questions </span>
              <span className="text-[#E8500A]">Answered</span>
            </h2>
            <p className="font-dm text-base text-[#555555] leading-relaxed mb-10">
              Everything you need to know before booking a demo. No fluff.
            </p>

            <div className="fade-up">
              {faqs.map((faq, i) => (
                <FAQItem key={i} q={faq.q} a={faq.a} />
              ))}
              <div className="border-t border-[#E8E6E0]" />
            </div>
          </div>

          {/* RIGHT — Sticky CTA card */}
          <div className="lg:sticky lg:top-28">
            <div className="fade-up bg-white border border-[#E8E6E0] rounded-xl p-9 shadow-[0_2px_16px_rgba(0,0,0,0.05)]">
              <h3 className="font-barlow font-black uppercase text-[28px] tracking-tight text-[#111111] mb-4">
                Still have questions?
              </h3>
              <p className="font-dm text-base text-[#555555] leading-relaxed mb-8">
                Book a free 20-minute demo call. We'll show you the live system and answer
                everything. No sales pressure.
              </p>
              <a
                href="#contact"
                className="block w-full text-center font-dm font-semibold text-base bg-[#E8500A] text-white px-6 py-3.5 rounded-lg hover:bg-[#c94208] transition-all duration-200 hover:-translate-y-px mb-4"
              >
                Book a Free Demo →
              </a>
              <p className="font-dm text-xs text-[#999999] text-center">No commitment required.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
