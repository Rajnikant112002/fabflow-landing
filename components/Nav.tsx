'use client'

import { useState, useEffect } from 'react'

const links = [
  { label: "Who it's for", href: '#who' },
  { label: 'How it works', href: '#how' },
  { label: 'Features', href: '#features' },
  { label: 'FAQ', href: '#faq' },
]

export default function Nav() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [activeSection, setActiveSection] = useState('')
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 10)
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => {
    const sectionIds = ['who', 'problem', 'how', 'features', 'results', 'faq', 'contact']
    const observers: IntersectionObserver[] = []
    sectionIds.forEach((id) => {
      const el = document.getElementById(id)
      if (!el) return
      const obs = new IntersectionObserver(
        ([entry]) => { if (entry.isIntersecting) setActiveSection(id) },
        { threshold: 0.4 }
      )
      obs.observe(el)
      observers.push(obs)
    })
    return () => observers.forEach((o) => o.disconnect())
  }, [])

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? 'bg-white/95 backdrop-blur-md border-b border-[#E5E7EB]' : 'bg-white'
      }`}
    >
      <div className="max-w-[1200px] mx-auto px-6 h-[68px] flex items-center justify-between">
        {/* Logo */}
        <a href="/" className="font-barlow font-black text-2xl tracking-tight select-none">
          <span className="text-[#0A2540]">Fab</span>
          <span className="text-[#F97316]">Flow</span>
        </a>

        {/* Desktop links */}
        <div className="hidden md:flex items-center gap-8">
          {links.map((l) => {
            const sectionId = l.href.replace('#', '')
            return (
              <a
                key={l.href}
                href={l.href}
                className={`font-dm text-sm transition-colors duration-200 ${
                  activeSection === sectionId
                    ? 'text-[#0A2540] font-semibold'
                    : 'text-[#6B7280] hover:text-[#0A2540]'
                }`}
              >
                {l.label}
              </a>
            )
          })}
        </div>

        {/* CTA */}
        <div className="hidden md:flex">
          <a
            href="#contact"
            className="font-dm text-sm font-semibold bg-[#F97316] text-white px-5 py-2.5 rounded-lg hover:bg-[#EA6C0A] transition-all duration-200 hover:-translate-y-px"
          >
            Book a Demo
          </a>
        </div>

        {/* Hamburger */}
        <button
          className="md:hidden flex flex-col gap-1.5 p-2"
          onClick={() => setMenuOpen((v) => !v)}
          aria-label="Toggle menu"
        >
          <span className={`block w-6 h-0.5 bg-[#0A2540] transition-all duration-300 ${menuOpen ? 'rotate-45 translate-y-2' : ''}`} />
          <span className={`block w-6 h-0.5 bg-[#0A2540] transition-all duration-300 ${menuOpen ? 'opacity-0' : ''}`} />
          <span className={`block w-6 h-0.5 bg-[#0A2540] transition-all duration-300 ${menuOpen ? '-rotate-45 -translate-y-2' : ''}`} />
        </button>
      </div>

      {/* Mobile dropdown */}
      <div
        className={`md:hidden overflow-hidden transition-all duration-300 bg-white border-b border-[#E5E7EB] ${
          menuOpen ? 'max-h-80' : 'max-h-0'
        }`}
      >
        <div className="px-6 pb-5 pt-2 flex flex-col gap-4">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              onClick={() => setMenuOpen(false)}
              className="font-dm text-sm text-[#6B7280] hover:text-[#0A2540] transition-colors"
            >
              {l.label}
            </a>
          ))}
          <a
            href="#contact"
            onClick={() => setMenuOpen(false)}
            className="font-dm text-sm font-semibold bg-[#F97316] text-white px-5 py-2.5 rounded-lg text-center hover:bg-[#EA6C0A] transition-all"
          >
            Book a Demo
          </a>
        </div>
      </div>
    </nav>
  )
}
