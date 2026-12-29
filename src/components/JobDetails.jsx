import React, { useEffect, useState } from 'react';
import { ArrowLeft, MapPin, Ship } from 'lucide-react';
import ApplyModal from './ApplyModal';

export default function JobDetails({ jobId }) {
  const [job, setJob] = useState(null);
  const [status, setStatus] = useState('loading');
  const [showApplication, setShowApplication] = useState(false);

  useEffect(() => {
    fetch('/jobs.json')
      .then((response) => {
        if (!response.ok) throw new Error('Unable to load job');
        return response.json();
      })
      .then((jobs) => {
        const selectedJob = Array.isArray(jobs)
          ? jobs.find((item) => String(item.id) === String(jobId))
          : null;
        setJob(selectedJob || null);
        setStatus('ready');
      })
      .catch(() => setStatus('error'));
  }, [jobId]);

  if (status === 'loading') {
    return <main className="min-h-screen flex items-center justify-center text-slate-600">Loading job details...</main>;
  }

  if (status === 'error' || !job) {
    return (
      <main className="min-h-screen flex flex-col items-center justify-center px-4 text-center">
        <h1 className="text-2xl font-bold text-slate-900">Job details unavailable</h1>
        <a href="#jobs" className="mt-5 inline-flex items-center gap-2 text-horizon-600 font-bold"><ArrowLeft className="w-4 h-4" />Back to jobs</a>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-slate-50 py-10 lg:py-16">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <a href="#jobs" className="inline-flex items-center gap-2 text-sm font-bold text-slate-600 hover:text-horizon-600 mb-8">
          <ArrowLeft className="w-4 h-4" />Back to all jobs
        </a>
        <article className="bg-white rounded-2xl overflow-hidden border border-slate-200 shadow-sm">
          <img src={job.photo} alt={job.photoAlt || job.title} className="w-full h-72 sm:h-96 object-cover" />
          <div className="p-6 sm:p-10">
            <p className="text-xs font-bold uppercase tracking-widest text-horizon-600">{job.category}</p>
            <h1 className="font-serif text-3xl sm:text-4xl font-bold text-slate-900 mt-2">{job.title}</h1>
            <div className="flex flex-wrap gap-5 mt-5 text-sm text-slate-600">
              <span className="flex items-center gap-2"><Ship className="w-4 h-4 text-horizon-600" />{job.vesselType}</span>
              <span className="flex items-center gap-2"><MapPin className="w-4 h-4 text-horizon-600" />{job.location}</span>
            </div>
            <div className="border-t border-slate-200 mt-8 pt-8">
              <h2 className="text-xl font-bold text-slate-900 mb-3">Job Description</h2>
              <p className="text-slate-600 leading-relaxed">{job.description}</p>
            </div>
            <button
              type="button"
              onClick={() => setShowApplication(true)}
              className="mt-8 w-full sm:w-auto rounded-lg bg-horizon-600 hover:bg-horizon-500 text-white font-bold px-8 py-3 transition"
            >
              Apply for this Job
            </button>
          </div>
        </article>
      </div>
      {showApplication && <ApplyModal job={job} onClose={() => setShowApplication(false)} />}
    </main>
  );
}
