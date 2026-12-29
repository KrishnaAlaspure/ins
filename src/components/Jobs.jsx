import React, { useEffect, useState } from 'react';
import { BriefcaseBusiness } from 'lucide-react';
import ApplyModal from './ApplyModal';

export default function Jobs() {
  const [jobs, setJobs] = useState([]);
  const [status, setStatus] = useState('loading');
  const [selectedJob, setSelectedJob] = useState(null);

  useEffect(() => {
    fetch('/jobs.json')
      .then((response) => {
        if (!response.ok) throw new Error('Unable to load jobs');
        return response.json();
      })
      .then((data) => {
        setJobs(Array.isArray(data) ? data : []);
        setStatus('ready');
      })
      .catch(() => setStatus('error'));
  }, []);

  return (
    <section id="jobs" className="py-20 lg:py-24 bg-slate-50 border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto text-center mb-14">
          <span className="text-horizon-600 font-bold text-xs uppercase tracking-widest">Maritime Roles</span>
          <h2 className="font-serif text-3xl sm:text-4xl font-bold text-slate-900 mt-2">Available Job Information</h2>
          <p className="text-slate-600 mt-4 text-base sm:text-lg">
            General role descriptions for maritime career research. Listings must be independently verified before any action.
          </p>
        </div>

        {status === 'loading' && <p className="text-center text-slate-600">Loading job listings...</p>}
        {status === 'error' && <p className="text-center text-red-700">Job listings could not be loaded.</p>}

        {status === 'ready' && (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {jobs.map((job) => (
              <article
                key={job.id}
                className="bg-white rounded-xl overflow-hidden border border-slate-200 shadow-sm hover:shadow-lg transition"
              >
                <img
                  src={job.photo}
                  alt={job.photoAlt || job.title}
                  className="w-full h-44 object-cover"
                  loading="lazy"
                />
                <div className="p-5">
                  <h3 className="text-lg font-bold text-slate-900">{job.title}</h3>
                  <div className="grid grid-cols-2 gap-2 mt-5">
                    <a
                      href={`#job/${job.id}`}
                      className="text-center rounded-lg border border-slate-300 px-3 py-2.5 text-sm font-bold text-slate-700 hover:border-horizon-600 hover:text-horizon-600 transition"
                    >
                      Details
                    </a>
                    <button
                      type="button"
                      onClick={() => setSelectedJob(job)}
                      className="rounded-lg bg-horizon-600 hover:bg-horizon-500 text-white px-3 py-2.5 text-sm font-bold transition"
                    >
                      Apply
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}

        {status === 'ready' && jobs.length === 0 && (
          <div className="text-center py-12 border border-dashed border-slate-300 rounded-2xl">
            <BriefcaseBusiness className="w-8 h-8 text-slate-400 mx-auto mb-3" />
            <p className="text-slate-600">No job listings are currently available.</p>
          </div>
        )}
      </div>
      {selectedJob && <ApplyModal job={selectedJob} onClose={() => setSelectedJob(null)} />}
    </section>
  );
}
