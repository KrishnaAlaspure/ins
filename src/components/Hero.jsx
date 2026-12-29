import React from 'react';
import { Anchor, ArrowRight, ShieldAlert, CheckCircle2, XCircle } from 'lucide-react';

export default function Hero() {
  return (
    <section className="relative bg-slate-900 text-white overflow-hidden">
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-1518527989017-5baca7a58d3c?auto=format&fit=crop&w=1920&q=80"
          alt="Commercial cargo vessel navigating deep ocean waters"
          className="w-full h-full object-cover opacity-20"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-slate-950 via-slate-900/95 to-slate-900/80" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-28 grid lg:grid-cols-12 gap-12 items-center">
        <div className="lg:col-span-7 space-y-6">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-slate-800/90 border border-slate-700 text-horizon-500 text-xs font-bold tracking-wider uppercase">
            <Anchor className="w-3.5 h-3.5" />
            <span>Maritime Knowledge &bull; Professional Guidance &bull; Mumbai, India</span>
          </div>
          <h1 className="font-serif text-4xl sm:text-5xl lg:text-[52px] font-black tracking-tight leading-[1.15]">
            Maritime Expertise. <br className="hidden sm:block" />
            <span className="text-horizon-500">Global Perspective.</span>
          </h1>
          <p className="text-lg sm:text-xl text-slate-300 leading-relaxed max-w-2xl">
            Practical marine consultancy and career-information support for seafarers, maritime professionals, and individuals exploring opportunities in the global shipping sector.
          </p>
          <div className="flex flex-wrap items-center gap-4 pt-2">
            <a
              href="#services"
              className="px-7 py-3.5 rounded-lg bg-horizon-600 hover:bg-horizon-500 text-white font-semibold shadow-lg transition flex items-center gap-2"
            >
              <span>Explore Our Services</span>
              <ArrowRight className="w-4 h-4" />
            </a>
            <a
              href="#contact"
              className="px-7 py-3.5 rounded-lg bg-slate-800 hover:bg-slate-700 border border-slate-700 text-white font-semibold transition"
            >
              Contact Our Team
            </a>
          </div>
        </div>

        <div className="lg:col-span-5 bg-slate-850/90 backdrop-blur-md border border-slate-700/80 rounded-2xl p-6 sm:p-8 shadow-2xl">
          <div className="flex items-center gap-3 pb-4 mb-5 border-b border-slate-700/80">
            <div className="w-10 h-10 rounded-lg bg-horizon-600/15 border border-horizon-500/30 flex items-center justify-center text-horizon-500 shrink-0">
              <ShieldAlert className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-white font-bold text-base">Regulatory &amp; Scope Disclosure</h2>
              <p className="text-xs text-slate-400">Important notice for all applicants</p>
            </div>
          </div>
          <p className="text-sm text-slate-300 leading-relaxed mb-5">
            <strong className="text-white">INS Marine Services &amp; Consultancy</strong> operates strictly as an advisory and information consultancy. We are{' '}
            <strong className="text-horizon-500">not an RPS-licensed</strong> recruitment and placement service.
          </p>
          <ul className="space-y-3 text-sm text-slate-300 mb-6">
            <li className="flex items-start gap-2.5">
              <CheckCircle2 className="w-4 h-4 text-horizon-500 shrink-0 mt-0.5" />
              <span>We provide CV formatting, interview prep &amp; general industry guidance.</span>
            </li>
            <li className="flex items-start gap-2.5">
              <XCircle className="w-4 h-4 text-slate-400 shrink-0 mt-0.5" />
              <span>We do <strong>not</strong> recruit, employ, deploy, or place Indian seafarers.</span>
            </li>
            <li className="flex items-start gap-2.5">
              <XCircle className="w-4 h-4 text-slate-400 shrink-0 mt-0.5" />
              <span>We do <strong>not</strong> issue job offers, employment contracts, or visa guarantees.</span>
            </li>
          </ul>
          <a
            href="#career-info"
            className="block w-full text-center py-2.5 px-4 rounded-lg bg-slate-800 hover:bg-slate-700 border border-slate-600 text-xs font-semibold text-white uppercase tracking-wider transition"
          >
            How to Verify Official RPS Agencies
          </a>
        </div>
      </div>
    </section>
  );
}
