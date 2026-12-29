import React, { useEffect, useState } from 'react';
import { X } from 'lucide-react';
import { SITE_CONFIG } from '../config/siteConfig';

export default function ApplyModal({ job, onClose }) {
  const [form, setForm] = useState({ name: '', phone: '', email: '' });
  const [resume, setResume] = useState(null);

  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') onClose();
    };

    document.addEventListener('keydown', handleKeyDown);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = '';
    };
  }, [onClose]);

  const updateField = (event) => {
    setForm((current) => ({ ...current, [event.target.name]: event.target.value }));
  };

  const sendApplication = (event) => {
    event.preventDefault();
    const subject = `Job application: ${job.title}`;
    const body = [
      `Hello ${SITE_CONFIG.businessName} Team,`,
      '',
      `I am applying for the role: ${job.title}.`,
      '',
      `Name: ${form.name}`,
      `Phone: ${form.phone}`,
      `Email: ${form.email}`,
      `Resume file selected: ${resume?.name || 'Not provided'}`,
      '',
      'Please find my resume attached to this email.',
      '',
      'Regards,',
      form.name,
    ].join('\n');

    window.location.href = `mailto:${SITE_CONFIG.receiverEmail}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  };

  return (
    <div className="fixed inset-0 z-60 bg-slate-950/80 backdrop-blur-sm flex items-center justify-center p-4" onClick={onClose}>
      <div
        className="bg-white rounded-2xl w-full max-w-lg shadow-2xl overflow-hidden"
        onClick={(event) => event.stopPropagation()}
        role="dialog"
        aria-modal="true"
        aria-labelledby="application-title"
      >
        <div className="flex items-start justify-between gap-4 p-6 border-b border-slate-200">
          <div>
            <p className="text-xs font-bold uppercase tracking-widest text-horizon-600">Apply for</p>
            <h2 id="application-title" className="text-xl font-bold text-slate-900 mt-1">{job.title}</h2>
          </div>
          <button type="button" onClick={onClose} aria-label="Close application form" className="p-2 rounded-lg text-slate-500 hover:bg-slate-100">
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={sendApplication} className="p-6 space-y-4">
          <label className="block">
            <span className="block text-sm font-semibold text-slate-700 mb-1.5">Full name</span>
            <input name="name" value={form.name} onChange={updateField} required autoComplete="name" className="w-full rounded-lg border border-slate-300 px-3 py-2.5 focus:outline-none focus:ring-2 focus:ring-horizon-500" />
          </label>
          <label className="block">
            <span className="block text-sm font-semibold text-slate-700 mb-1.5">Phone number</span>
            <input name="phone" value={form.phone} onChange={updateField} required type="tel" autoComplete="tel" className="w-full rounded-lg border border-slate-300 px-3 py-2.5 focus:outline-none focus:ring-2 focus:ring-horizon-500" />
          </label>
          <label className="block">
            <span className="block text-sm font-semibold text-slate-700 mb-1.5">Email address</span>
            <input name="email" value={form.email} onChange={updateField} required type="email" autoComplete="email" className="w-full rounded-lg border border-slate-300 px-3 py-2.5 focus:outline-none focus:ring-2 focus:ring-horizon-500" />
          </label>
          <label className="block">
            <span className="block text-sm font-semibold text-slate-700 mb-1.5">Resume</span>
            <input name="resume" onChange={(event) => setResume(event.target.files?.[0] || null)} required type="file" accept=".pdf,.doc,.docx" className="w-full text-sm text-slate-600 file:mr-3 file:rounded-lg file:border-0 file:bg-slate-100 file:px-3 file:py-2 file:text-slate-700" />
            <span className="block text-xs text-slate-500 mt-1.5">PDF, DOC or DOCX. The email app will open and you must attach the selected resume.</span>
          </label>
          <button type="submit" className="w-full rounded-lg bg-horizon-600 hover:bg-horizon-500 text-white font-bold py-3 transition">Send Application Email</button>
        </form>
      </div>
    </div>
  );
}
