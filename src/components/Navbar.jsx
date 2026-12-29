import React, { useState } from 'react';
import { Menu, X } from 'lucide-react';

const NAV_LINKS = [
  { id: 'about', label: 'About' },
  { id: 'services', label: 'Services' },
  { id: 'jobs', label: 'Jobs' },
  { id: 'gallery', label: 'Gallery' },
  { id: 'approach', label: 'Our Approach' },
  { id: 'team', label: 'Our Team' },
  { id: 'career-info', label: 'Career Info' },
];

export default function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <>
      {/* Top Compliance Ribbon */}
      <div className="bg-slate-950 text-slate-300 text-xs py-2.5 px-4 border-b border-slate-800">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-2 text-center sm:text-left">
          <div className="flex items-center justify-center sm:justify-start gap-2">
            <span className="inline-block w-2 h-2 rounded-full bg-horizon-500 animate-pulse shrink-0" />
            <span className="font-semibold text-white tracking-wide uppercase">Consultancy Only</span>
            <span className="hidden md:inline text-slate-500">|</span>
            <span>Non-RPS Licensed Entity &bull; We do not recruit, employ, deploy, or place Indian seafarers.</span>
          </div>
          <a href="#career-info" className="text-horizon-500 hover:text-horizon-400 font-semibold underline underline-offset-2 shrink-0">
            Read Seafarer Protection Notice &rarr;
          </a>
        </div>
      </div>

      {/* Main Sticky Header */}
      <header className="sticky top-0 z-50 bg-slate-900/95 backdrop-blur-md border-b border-slate-800 shadow-lg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between h-20">
          <a href="#" className="flex items-center gap-3.5 group">
            <div className="w-11 h-11 rounded-lg overflow-hidden bg-white shadow-md shrink-0">
              <img src="/INS-logo.jpeg" alt="INS Marine logo" className="w-full h-full object-contain" />
            </div>
            <div>
              <span className="block text-white font-bold text-lg tracking-tight leading-none">INS MARINE</span>
              <span className="block text-horizon-500 text-[11px] font-semibold tracking-widest uppercase mt-1">
                Services &amp; Consultancy
              </span>
            </div>
          </a>

          <nav className="hidden lg:flex items-center gap-7 text-sm font-medium text-slate-300">
            {NAV_LINKS.map((link) => (
              <a key={link.id} href={`#${link.id}`} className="hover:text-white transition">
                {link.label}
              </a>
            ))}
            <a
              href="#contact"
              className="px-5 py-2.5 rounded-lg bg-horizon-600 hover:bg-horizon-500 text-white font-semibold transition"
            >
              Get in Touch
            </a>
          </nav>

          <button
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle Menu"
            className="lg:hidden p-2 rounded-lg text-slate-300 hover:text-white hover:bg-slate-800"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {mobileMenuOpen && (
          <div className="lg:hidden bg-slate-900 border-t border-slate-800 px-4 pt-3 pb-6 space-y-2">
            {NAV_LINKS.map((link) => (
              <a
                key={link.id}
                href={`#${link.id}`}
                onClick={() => setMobileMenuOpen(false)}
                className="block px-3 py-2.5 rounded-lg text-slate-300 hover:bg-slate-800 hover:text-white font-medium"
              >
                {link.label}
              </a>
            ))}
            <a
              href="#contact"
              onClick={() => setMobileMenuOpen(false)}
              className="block w-full text-center px-5 py-3 rounded-lg bg-horizon-600 text-white font-semibold"
            >
              Get in Touch
            </a>
          </div>
        )}
      </header>
    </>
  );
}
