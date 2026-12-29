import React from 'react';
import { MapPin, Mail, Phone } from 'lucide-react';
import { SITE_CONFIG } from '../config/siteConfig';

export default function Footer() {
  return (
    <footer className="bg-slate-950 text-slate-400 border-t border-slate-800 py-14">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="grid md:grid-cols-12 gap-8 pb-10 border-b border-slate-800">
          <div className="md:col-span-5 space-y-3">
            <div className="flex items-center gap-3 text-white">
              <img src="/INS-logo.jpeg" alt="INS Marine logo" className="w-10 h-10 rounded-lg bg-white object-contain shrink-0" />
              <span className="font-bold tracking-tight text-base">INS MARINE SERVICES &amp; CONSULTANCY</span>
            </div>
            <p className="text-xs text-slate-400 leading-relaxed max-w-sm">
              Maritime knowledge. Professional guidance. Practical consultancy and career-information support across India and the global maritime sector.
            </p>
          </div>

          <div className="md:col-span-3 text-xs space-y-2">
            <p className="font-bold text-white uppercase tracking-wider mb-3">Quick Navigation</p>
            <a href="#about" className="block hover:text-horizon-500">Who We Are</a>
            <a href="#services" className="block hover:text-horizon-500">Consultancy Services</a>
            <a href="#gallery" className="block hover:text-horizon-500">Gallery</a>
            <a href="#approach" className="block hover:text-horizon-500">Our 3-Step Approach</a>
            <a href="#team" className="block hover:text-horizon-500">Meet Our Team</a>
            <a href="#contact" className="block hover:text-horizon-500">Contact &amp; Enquiry</a>
          </div>

          <div className="md:col-span-4 text-xs space-y-2.5">
            <p className="font-bold text-white uppercase tracking-wider mb-3">Office &amp; Contacts</p>
            <div className="flex items-start gap-2">
              <MapPin className="w-4 h-4 text-horizon-500 shrink-0 mt-0.5" />
              <p className="leading-relaxed">{SITE_CONFIG.address}</p>
            </div>
            <div className="flex items-center gap-2">
              <Mail className="w-4 h-4 text-horizon-500 shrink-0" />
              <a href={`mailto:${SITE_CONFIG.receiverEmail}`} className="hover:text-horizon-400 break-all">
                {SITE_CONFIG.receiverEmail}
              </a>
            </div>
            <div className="flex items-center gap-2">
              <Phone className="w-4 h-4 text-horizon-500 shrink-0" />
              <p>
                Primary: <span className="text-white font-medium">{SITE_CONFIG.primaryPhoneDisplay}</span>
              </p>
            </div>
            <p className="text-slate-500 pl-6">Alt: +91 98209 12757 / +91 70207 05369 / +91 98672 28717</p>
          </div>
        </div>

        <p className="text-xs text-slate-500 leading-relaxed">
          INS Marine Services &amp; Consultancy is a consultancy-only business and is{' '}
          <strong className="text-slate-300">not an RPS-licensed recruitment and placement service</strong>. It does not recruit, employ, deploy, or place Indian seafarers. Information on this website is general in nature and is not a job offer, visa guarantee, or promise of employment. All employment opportunities, employers, agencies, contracts, and legal authorisations must be independently verified by the applicant. Services are subject to applicable Indian and international laws and regulations.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-between text-xs text-slate-500 gap-2">
          <p>&copy; {new Date().getFullYear()} INS Marine Services &amp; Consultancy. All rights reserved.</p>
          <p>Maritime Expertise &bull; Global Perspective</p>
        </div>
      </div>
    </footer>
  );
}
