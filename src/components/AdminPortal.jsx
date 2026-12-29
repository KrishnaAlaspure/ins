import  { useEffect, useState } from 'react';

const EMPTY_JOB = {
  title: '',
  category: '',
  vesselType: '',
  location: '',
  experience: '',
  description: '',
  photo: '',
  photoAlt: '',
};

export default function AdminPortal() {
  const [credentials, setCredentials] = useState({ email: '', password: '' });
  const [token, setToken] = useState(sessionStorage.getItem('adminToken') || '');
  const [jobs, setJobs] = useState([]);
  const [newJob, setNewJob] = useState(EMPTY_JOB);
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);

  const loadJobs = async (sessionToken = token) => {
    const response = await fetch('/api/admin/jobs', {
      headers: { Authorization: `Bearer ${sessionToken}` },
    });
    if (!response.ok) throw new Error('Unable to load jobs');
    setJobs(await response.json());
  };

  useEffect(() => {
    if (token) loadJobs(token).catch(() => setError('Your session is invalid. Please sign in again.'));
  }, [token]);

  const signIn = async (event) => {
    event.preventDefault();
    setError('');
    setBusy(true);
    try {
      const response = await fetch('/api/admin/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(credentials),
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error || 'Sign in failed');
      sessionStorage.setItem('adminToken', data.token);
      setToken(data.token);
      await loadJobs(data.token);
    } catch (loginError) {
      setError(loginError.message);
    } finally {
      setBusy(false);
    }
  };

  const updateJob = (event) => {
    setNewJob((current) => ({ ...current, [event.target.name]: event.target.value }));
  };

  const addJob = async (event) => {
    event.preventDefault();
    setError('');
    setBusy(true);
    try {
      const response = await fetch('/api/admin/jobs', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(newJob),
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error || 'Unable to add job');
      setJobs((current) => [...current, data]);
      setNewJob(EMPTY_JOB);
    } catch (saveError) {
      setError(saveError.message);
    } finally {
      setBusy(false);
    }
  };

  const deleteJob = async (jobId) => {
    if (!window.confirm('Delete this job from jobs.json?')) return;
    setError('');
    try {
      const response = await fetch(`/api/admin/jobs/${jobId}`, {
        method: 'DELETE',
        headers: { Authorization: `Bearer ${token}` },
      });
      if (!response.ok) throw new Error('Unable to delete job');
      setJobs((current) => current.filter((job) => String(job.id) !== String(jobId)));
    } catch (deleteError) {
      setError(deleteError.message);
    }
  };

  const signOut = () => {
    sessionStorage.removeItem('adminToken');
    setToken('');
    setJobs([]);
  };

  if (!token) {
    return (
      <main className="min-h-[70vh] flex items-center justify-center px-4 py-16">
        <form onSubmit={signIn} className="w-full max-w-md bg-white border border-slate-200 rounded-2xl shadow-sm p-7">
          <h1 className="font-serif text-3xl font-bold text-slate-900">Admin Sign In</h1>
          <p className="text-sm text-slate-600 mt-2">Use the credentials configured in the server .env file.</p>
          {error && <p className="mt-4 rounded-lg bg-red-50 text-red-700 px-3 py-2 text-sm">{error}</p>}
          <label className="block mt-6"><span className="block text-sm font-semibold mb-1.5">Email</span><input name="email" type="email" required value={credentials.email} onChange={(event) => setCredentials({ ...credentials, email: event.target.value })} className="w-full rounded-lg border border-slate-300 px-3 py-2.5" /></label>
          <label className="block mt-4"><span className="block text-sm font-semibold mb-1.5">Password</span><input name="password" type="password" required value={credentials.password} onChange={(event) => setCredentials({ ...credentials, password: event.target.value })} className="w-full rounded-lg border border-slate-300 px-3 py-2.5" /></label>
          <button disabled={busy} className="mt-6 w-full rounded-lg bg-horizon-600 hover:bg-horizon-500 disabled:opacity-60 text-white font-bold py-3">Sign In</button>
        </form>
      </main>
    );
  }

  return (
    <main className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="flex items-center justify-between gap-4 mb-8">
        <div><p className="text-xs font-bold uppercase tracking-widest text-horizon-600">Protected Portal</p><h1 className="font-serif text-3xl font-bold text-slate-900 mt-1">Manage Jobs</h1></div>
        <button onClick={signOut} className="rounded-lg border border-slate-300 px-4 py-2 font-bold text-slate-700">Sign Out</button>
      </div>
      {error && <p className="mb-6 rounded-lg bg-red-50 text-red-700 px-4 py-3 text-sm">{error}</p>}
      <form onSubmit={addJob} className="bg-white border border-slate-200 rounded-2xl p-6 grid md:grid-cols-2 gap-4 mb-10">
        <h2 className="md:col-span-2 text-xl font-bold text-slate-900">Add a Job</h2>
        {Object.entries(EMPTY_JOB).map(([field, value]) => (
          <label key={field} className={field === 'description' || field === 'photo' ? 'md:col-span-2 block' : 'block'}>
            <span className="block text-sm font-semibold text-slate-700 mb-1.5 capitalize">{field.replace(/([A-Z])/g, ' $1')}</span>
            {field === 'description' ? <textarea name={field} value={newJob[field]} onChange={updateJob} required rows="4" className="w-full rounded-lg border border-slate-300 px-3 py-2.5" /> : <input name={field} value={newJob[field]} onChange={updateJob} required className="w-full rounded-lg border border-slate-300 px-3 py-2.5" />}
          </label>
        ))}
        <button disabled={busy} className="md:col-span-2 rounded-lg bg-horizon-600 hover:bg-horizon-500 disabled:opacity-60 text-white font-bold py-3">Add Job to jobs.json</button>
      </form>
      <h2 className="text-xl font-bold text-slate-900 mb-4">Existing Jobs ({jobs.length})</h2>
      <div className="grid md:grid-cols-2 gap-4">
        {jobs.map((job) => (
          <article key={job.id} className="bg-white border border-slate-200 rounded-xl p-5 flex gap-4">
            <img src={job.photo} alt={job.photoAlt || job.title} className="w-28 h-28 rounded-lg object-cover shrink-0" />
            <div className="min-w-0 flex-1"><h3 className="font-bold text-slate-900">{job.title}</h3><p className="text-sm text-slate-600 mt-1">{job.category}</p><button onClick={() => deleteJob(job.id)} className="mt-4 text-sm font-bold text-red-700 hover:text-red-900">Delete Job</button></div>
          </article>
        ))}
      </div>
    </main>
  );
}
