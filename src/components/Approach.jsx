import React from 'react';

const APPROACH_STEPS = [
  {
    num: '01',
    title: 'Connect',
    description: 'Tell us what maritime career information, interview preparation, or CV formatting guidance you are looking for.',
    highlight: false,
  },
  {
    num: '02',
    title: 'Understand',
    description: 'We discuss your query, clarify industry role expectations, and outline practical preparation steps tailored to your background.',
    highlight: false,
  },
  {
    num: '03',
    title: 'Verify',
    description: 'Before accepting any employment offer, independently verify the employer, contract terms, and official RPS authorisations.',
    highlight: true,
  },
];

export default function Approach() {
  return (
    <section id="approach" className="py-20 lg:py-24 bg-white border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto text-center mb-16">
          <span className="text-horizon-600 font-bold text-xs uppercase tracking-widest">Our Approach</span>
          <h2 className="font-serif text-3xl sm:text-4xl font-bold text-slate-900 mt-2">
            Clear guidance. Responsible decisions.
          </h2>
          <p className="text-slate-600 mt-4 text-base">
            A transparent three-stage framework designed to keep you informed and protected at every step.
          </p>
        </div>
        <div className="grid md:grid-cols-3 gap-8">
          {APPROACH_STEPS.map((step) => (
            <div key={step.num} className="p-8 rounded-2xl bg-slate-50 border border-slate-200">
              <div
                className={`w-12 h-12 rounded-xl font-bold text-lg flex items-center justify-center mb-6 shadow-sm ${
                  step.highlight ? 'bg-horizon-600 text-white' : 'bg-slate-900 text-horizon-500'
                }`}
              >
                {step.num}
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-2">{step.title}</h3>
              <p className="text-sm text-slate-600 leading-relaxed">{step.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
