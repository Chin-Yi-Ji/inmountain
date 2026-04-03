'use client'

import { useState } from 'react'

const navLinks = [
  { label: '服務', href: '#services' },
  { label: '作品集', href: '#works' },
  { label: '關於', href: '#about' },
  { label: 'FAQ', href: '#faq' },
  { label: '聯絡', href: '#contact' },
]

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-white border-b border-gray-200">
      <div className="max-w-6xl mx-auto px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <a href="#" className="flex items-center gap-3 group">
            <span className="text-2xl font-light text-black tracking-widest select-none">山</span>
            <div className="leading-tight">
              <span className="block text-black text-sm font-medium tracking-wider">InMountain</span>
              <span className="block text-gray-400 text-xs tracking-widest">尹山國際</span>
            </div>
          </a>

          {/* Desktop nav */}
          <nav className="hidden md:flex items-center gap-8" aria-label="主導覽">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-gray-500 hover:text-black text-sm tracking-wide transition-colors"
              >
                {link.label}
              </a>
            ))}
            <a
              href="#contact"
              className="ml-2 px-5 py-2 border border-black text-black text-sm tracking-wide hover:bg-black hover:text-white transition-colors"
            >
              免費諮詢
            </a>
          </nav>

          {/* Mobile menu button */}
          <button
            className="md:hidden p-2 text-gray-600 hover:text-black"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="開啟選單"
            aria-expanded={menuOpen}
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              {menuOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>

        {/* Mobile nav */}
        {menuOpen && (
          <nav className="md:hidden py-4 border-t border-gray-100" aria-label="行動裝置導覽">
            <div className="flex flex-col gap-1">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className="px-2 py-3 text-gray-600 hover:text-black text-sm tracking-wide border-b border-gray-100 last:border-0"
                  onClick={() => setMenuOpen(false)}
                >
                  {link.label}
                </a>
              ))}
              <a
                href="#contact"
                className="mt-3 py-2.5 border border-black text-black text-center text-sm tracking-wide hover:bg-black hover:text-white transition-colors"
                onClick={() => setMenuOpen(false)}
              >
                免費諮詢
              </a>
            </div>
          </nav>
        )}
      </div>
    </header>
  )
}
