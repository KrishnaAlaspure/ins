import React from 'react';
import { Compass, FileText, Globe, Ship, UserCheck, Info } from 'lucide-react';

const SERVICES = [
  {
    num: '01',
    title: 'Maritime Career Guidance',
    description: 'General information on maritime roles, vessel types, sea-time experience expectations, and long-term career pathways.',
    icon: Compass,
  },
  {
    num: '02',
    title: 'CV & Document Review',
    description: 'Formatting and presentation guidance for maritime CVs and professional profiles.',
    note: 'Review does not constitute job application or placement.',
    icon: FileText,
  },
  {
    num: '03',
    title: 'Overseas Opportunity Information',
    description: 'General information about international shipping markets, eligibility considerations, and key due-diligence questions to ask prospective employers.',
    icon: Globe,
  },
  {
    num: '04',
    title: 'Marine Industry Consultancy',
    description: 'General maritime-sector insights and practical consultancy discussions, subject to applicable Indian and international maritime laws.',
    icon: Ship,
  },
  {
    num: '05',
    title: 'Interview Preparation',
    description: 'Guidance on presenting technical and sea-going experience, structuring responses, and understanding role-related interview expectations.',
    icon: UserCheck,
  },
  {
    num: '06',
    title: 'Vacancy Information',
    description: 'General vacancy-awareness information. Applicants must verify every opportunity directly with the employer or its duly licensed/authorised representative.',
    icon: Info,
  },
];

export default function Services() {
  return (
    <section id="services" className="py-20 lg:py-24 bg-slate-50 border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto text-center mb-16">
          <span className="text-horizon-600 font-bold text-xs uppercase tracking-widest">What We Do</span>
          <h2 className="font-serif text-3xl sm:text-4xl font-bold text-slate-900 mt-2">
            Consultancy &amp; Information Services
          </h2>
          <p className="text-slate-600 mt-4 text-base sm:text-lg">
            Structured advisory support designed to help you navigate maritime career information and professional preparation responsibly.
          </p>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {SERVICES.map((s) => {
            const Icon = s.icon;
            return (
              <div
                key={s.num}
                className="bg-white rounded-2xl p-8 border border-slate-200 shadow-sm hover:shadow-md hover:border-horizon-500/50 transition group"
              >
                <div className="flex items-center justify-between mb-6">
                  <span className="text-xs font-extrabold tracking-widest text-horizon-600 bg-horizon-500/10 px-3 py-1 rounded-full">
                    {s.num}
                  </span>
                  <Icon className="w-6 h-6 text-slate-400 group-hover:text-horizon-600 transition" />
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-3">{s.title}</h3>
                <p className="text-sm text-slate-600 leading-relaxed">
                  {s.description} {s.note && <span className="text-slate-500 italic">{s.note}</span>}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
