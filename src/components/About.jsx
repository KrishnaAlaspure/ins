import React from 'react';

export default function About() {
  return (
    <section id="about" className="py-20 lg:py-24 bg-white border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-12 gap-12 items-center">
        <div className="lg:col-span-5 relative rounded-2xl overflow-hidden shadow-xl border border-slate-200">
          <img
            src="https://images.unsplash.com/photo-1580674285054-bed31e145f59?auto=format&fit=crop&w=1000&q=80"
            alt="Maritime port logistics and shipping operations"
            className="w-full h-[380px] object-cover"
          />
          <div className="absolute bottom-0 inset-x-0 bg-gradient-to-t from-slate-950/90 via-slate-900/60 to-transparent p-6 text-white">
            <p className="text-xs font-bold uppercase tracking-widest text-horizon-500">Transparent Communication</p>
            <p className="text-sm text-slate-200 mt-1">Built on respect for maritime standards that protect seafarers.</p>
          </div>
        </div>

        <div className="lg:col-span-7 space-y-6">
          <div>
            <span className="text-horizon-600 font-bold text-xs uppercase tracking-widest">Who We Are</span>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-slate-900 mt-2">
              A professional approach to the maritime world.
            </h2>
          </div>
          <p className="text-slate-600 text-base sm:text-lg leading-relaxed">
            INS Marine Services &amp; Consultancy is focused on providing clear, practical information and consultancy support across the maritime sector. We help individuals understand industry expectations, structure professional documentation, and make informed career decisions.
          </p>
          <p className="text-slate-600 text-base leading-relaxed">
            Our approach is built on maritime awareness, transparent communication, and strict respect for the regulatory standards that safeguard seafarers and the wider shipping community.
          </p>
          <div className="grid sm:grid-cols-3 gap-4 pt-4">
            <div className="p-4 rounded-xl bg-slate-50 border border-slate-200">
              <p className="font-bold text-slate-900 text-sm">Clarity First</p>
              <p className="text-xs text-slate-600 mt-1">Practical guidance on vessel types, ranks, and career pathways.</p>
            </div>
            <div className="p-4 rounded-xl bg-slate-50 border border-slate-200">
              <p className="font-bold text-slate-900 text-sm">Document Ready</p>
              <p className="text-xs text-slate-600 mt-1">Structured CV presentation tailored for maritime standards.</p>
            </div>
            <div className="p-4 rounded-xl bg-slate-50 border border-slate-200">
              <p className="font-bold text-slate-900 text-sm">Safety &amp; Compliance</p>
              <p className="text-xs text-slate-600 mt-1">Encouraging independent employer &amp; RPS verification.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
