'use client'

import { useState } from 'react'
import Link from 'next/link'
import Image from 'next/image'

const navItems = [
  { number: '01', label: 'Home', href: '/' },
  { number: '02', label: 'About', href: '/about' },
  { number: '03', label: 'News', href: '/news' },
  { number: '04', label: 'Contact', href: '/contact' },
]

export function Header() {
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <>
      <div style={{ position: 'fixed', top: 0, left: 0, right: 0, zIndex: 100, padding: '20px 5%' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', maxWidth: 1200, margin: '0 auto' }}>
          <div className="hidden md:flex items-center gap-[5px]">
            {['X', 'In', 'Dr', 'Li'].map((s) => (
              <a key={s} href="#" className="social-icon sm">
                <span className="text-[11px] font-bold text-black/40">{s}</span>
              </a>
            ))}
          </div>

          <Link href="/">
            <Image src="/images/logo.png" alt="Platform" width={170} height={57} className="w-[120px] md:w-[170px]" priority />
          </Link>

          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="w-[50px] h-[50px] rounded-full bg-[#f5f5f7] flex flex-col items-center justify-center gap-[6px] transition-all hover:bg-black/10 relative z-[101]"
            aria-label="Menu"
          >
            <span className={`block w-[18px] h-[2px] bg-black transition-all duration-300 ${menuOpen ? 'rotate-45 translate-y-[4px]' : ''}`} />
            <span className={`block w-[18px] h-[2px] bg-black transition-all duration-300 ${menuOpen ? '-rotate-45 -translate-y-[4px]' : ''}`} />
          </button>
        </div>
      </div>

      <div
        className={`fixed inset-0 z-[99] bg-white transition-all duration-500 ${menuOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'}`}
      >
        <div className="flex flex-col justify-center items-start h-full px-[10%] max-w-[1200px] mx-auto">
          <nav className="flex flex-col gap-[30px]">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMenuOpen(false)}
                className="flex items-center gap-[20px] group"
              >
                <span className="text-[#777] text-[16px] font-medium">{item.number}</span>
                <span className="text-[48px] md:text-[72px] font-semibold text-black leading-none group-hover:opacity-50 transition-opacity">
                  {item.label}
                </span>
              </Link>
            ))}
          </nav>
        </div>
      </div>
    </>
  )
}
