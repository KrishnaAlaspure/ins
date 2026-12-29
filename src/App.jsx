import React, { useEffect, useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Services from './components/Services';
import Jobs from './components/Jobs';
import JobDetails from './components/JobDetails';
import AdminPortal from './components/AdminPortal';
import Gallery from './components/Gallery';
import ProtectionBanner from './components/ProtectionBanner';
import Approach from './components/Approach';
import Team from './components/Team';
import Contact from './components/Contact';
import Footer from './components/Footer';

export default function App() {
  const [hash, setHash] = useState(window.location.hash);

  useEffect(() => {
    const handleHashChange = () => setHash(window.location.hash);
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  const jobRoute = hash.match(/^#job\/([^/?#]+)$/);

  if (hash === '#admin') {
    return (
      <div className="min-h-screen bg-slate-50 text-slate-800 font-sans selection:bg-horizon-600 selection:text-white">
        <Navbar />
        <AdminPortal />
        <Footer />
      </div>
    );
  }

  if (jobRoute) {
    return (
      <div className="min-h-screen bg-slate-50 text-slate-800 font-sans selection:bg-horizon-600 selection:text-white">
        <Navbar />
        <JobDetails jobId={jobRoute[1]} />
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800 font-sans selection:bg-horizon-600 selection:text-white">
      <Navbar />
      <main>
        <Hero />
        <About />
        <Services />
        <Jobs />
        <Gallery />
        <ProtectionBanner />
        <Approach />
        <Team />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
