import React from 'react';

const TEAM_MEMBERS = [
  { num: '01', initials: 'IB', name: 'Irfan Bhatkar' },
  { num: '02', initials: 'NS', name: 'Nisha Shinde' },
  { num: '03', initials: 'SB', name: 'Santosh Bangar' },
];

export default function Team() {
  return (
    <section id="team" className="py-20 lg:py-24 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto text-center mb-16">
          <span className="text-horizon-600 font-bold text-xs uppercase tracking-widest">The People Behind INS</span>
          <h2 className="font-serif text-3xl sm:text-4xl font-bold text-slate-900 mt-2">Meet Our Team</h2>
          <p className="text-slate-600 mt-4 text-base">
            Your dedicated points of contact for professional maritime consultancy and career-information enquiries.
          </p>
        </div>
        <div className="grid md:grid-cols-3 gap-6">
          {TEAM_MEMBERS.map((m) => (
            <div key={m.num} className="bg-white rounded-2xl p-8 border border-slate-200 shadow-sm flex items-center gap-5">
              <div className="w-14 h-14 rounded-xl bg-slate-900 text-horizon-500 font-serif font-bold text-xl flex items-center justify-center shrink-0">
                {m.initials}
              </div>
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-horizon-600">
                  {m.num} &bull; Consultancy
                </span>
                <h3 className="text-lg font-bold text-slate-900 mt-0.5">{m.name}</h3>
                <p className="text-xs text-slate-500 mt-1">INS Marine Services &amp; Consultancy</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
