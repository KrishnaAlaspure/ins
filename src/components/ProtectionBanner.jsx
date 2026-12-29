import React from 'react';
import { ShieldCheck } from 'lucide-react';

export default function ProtectionBanner() {
  return (
    <section id="career-info" className="py-16 bg-slate-900 text-white border-y border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-slate-850 border border-slate-700 rounded-2xl p-8 sm:p-10 lg:p-12 shadow-xl grid lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-8 space-y-4">
            <div className="inline-flex items-center gap-2 text-horizon-500 font-bold text-xs uppercase tracking-widest">
              <ShieldCheck className="w-4 h-4" />
              <span>Seafarer Protection &amp; Due Diligence</span>
            </div>
            <h2 className="font-serif text-2xl sm:text-3xl font-bold">Explore opportunities with care.</h2>
            <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
              We can discuss general maritime and overseas career information and help you understand the right questions to ask before proceeding with any opportunity. Any recruitment, selection, offer, contract, or placement must be handled directly by the employer or an appropriately licensed/authorised agency.
            </p>
            <div className="p-4 rounded-xl bg-slate-900/90 border-l-4 border-horizon-500 text-xs sm:text-sm text-slate-300">
              <strong className="text-white block mb-1">Mandatory Verification Advisory:</strong>
              Verify the RPS (Recruitment and Placement Service) licence status of any agency offering placement of Indian seafarers through the official Directorate General of Shipping / Maritime Administration website. Never rely on forwarded WhatsApp messages or unverified job advertisements.
            </div>
          </div>
          <div className="lg:col-span-4 flex flex-col gap-3">
            <a
              href="#contact"
              className="w-full text-center px-6 py-4 rounded-xl bg-horizon-600 hover:bg-horizon-500 text-white font-semibold shadow-lg transition"
            >
              Make a Career Info Enquiry
            </a>
            <a
              href="#approach"
              className="w-full text-center px-6 py-3.5 rounded-xl bg-slate-800 hover:bg-slate-700 border border-slate-700 text-slate-200 text-sm font-medium transition"
            >
              See Our 3-Step Process
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
