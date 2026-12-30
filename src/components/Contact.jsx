import React, { useState } from 'react';
import {
  PhoneCall,
  Mail,
  MapPin,
  ExternalLink,
  AlertTriangle,
  Send,
  Loader2,
  CheckCircle,
} from 'lucide-react';
import { SITE_CONFIG } from '../config/siteConfig';

export default function Contact() {
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    mobileNumber: '',
    enquiryType: 'General consultancy enquiry',
    message: '',
  });
  const [status, setStatus] = useState({ submitting: false, submitted: false, error: '' });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus({ submitting: true, submitted: false, error: '' });

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          access_key: SITE_CONFIG.web3formsAccessKey,
          subject: `INS Marine Enquiry: ${formData.enquiryType} - ${formData.fullName}`,
          from_name: 'INS Marine Website',
          replyto: formData.email,
          'Full Name': formData.fullName,
          'Applicant Email': formData.email,
          'Mobile / WhatsApp': formData.mobileNumber,
          'Enquiry Type': formData.enquiryType,
          Message: formData.message,
        }),
      });

      const result = await response.json();

      if (response.ok && result.success) {
        setStatus({ submitting: false, submitted: true, error: '' });
        setFormData({
          fullName: '',
          email: '',
          mobileNumber: '',
          enquiryType: 'General consultancy enquiry',
          message: '',
        });
      } else {
        throw new Error(result.message || 'Unable to send email right now.');
      }
    } catch (error) {
      setStatus({
        submitting: false,
        submitted: false,
        error:
          error.message ||
          'Could not send email right now. Please verify your Web3Forms access key or message us directly on WhatsApp.',
      });
    }
  };

  return (
    <section id="contact" className="py-20 lg:py-24 bg-white border-t border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-12 gap-12">
        {/* Left Contact Info & Social Panel */}
        <div className="lg:col-span-5 space-y-6">
          <div>
            <span className="text-horizon-600 font-bold text-xs uppercase tracking-widest">Get In Touch</span>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-slate-900 mt-2">
              Let's start a conversation.
            </h2>
            <p className="text-slate-600 mt-4 text-base leading-relaxed">
              For consultancy enquiries, CV-format review requests, and general career-information queries, reach out via our email form, WhatsApp, or visit our Mumbai office.
            </p>
          </div>

          <div className="bg-slate-900 text-white rounded-2xl p-6 sm:p-8 space-y-5 shadow-lg">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-horizon-600 flex items-center justify-center text-white shrink-0">
                <PhoneCall className="w-5 h-5" />
              </div>
              <div>
                <h3 className="font-bold text-base">{SITE_CONFIG.businessName}</h3>
                <p className="text-xs text-slate-400">Mumbai, India &bull; Maritime Consultancy Desk</p>
              </div>
            </div>

            {/* Office Address & Email */}
            <div className="space-y-3 pt-3 border-t border-slate-800 text-xs text-slate-300">
              <div className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-horizon-500 shrink-0 mt-0.5" />
                <p className="leading-relaxed">{SITE_CONFIG.address}</p>
              </div>
              <div className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-horizon-500 shrink-0" />
                <a
                  href={`mailto:${SITE_CONFIG.receiverEmail}`}
                  className="hover:text-horizon-400 transition break-all"
                >
                  {SITE_CONFIG.receiverEmail}
                </a>
              </div>
            </div>

            {/* Phone Numbers */}
            <div className="space-y-2.5 pt-3 border-t border-slate-800 text-sm">
              <a
                href={`https://wa.me{SITE_CONFIG.primaryWhatsApp}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between p-3 rounded-xl bg-slate-800/80 hover:bg-slate-800 transition"
              >
                <span className="font-semibold text-white">{SITE_CONFIG.primaryPhoneDisplay}</span>
                <span className="text-xs font-semibold text-emerald-400 flex items-center gap-1">
                  Primary WhatsApp <ExternalLink className="w-3.5 h-3.5" />
                </span>
              </a>

              {SITE_CONFIG.alternatePhones.map((item) => (
                <a
                  key={item.number}
                  href={`tel:${item.tel}`}
                  className="flex items-center justify-between p-3 rounded-xl bg-slate-800/50 hover:bg-slate-800 transition"
                >
                  <span className="font-medium text-slate-200">{item.number}</span>
                  <span className="text-xs font-semibold text-horizon-400">{item.label}</span>
                </a>
              ))}
            </div>

            {/* WhatsApp, Facebook & Instagram Buttons */}
            <div className="pt-3 border-t border-slate-800">
              <p className="text-xs font-semibold uppercase tracking-wider text-slate-400 mb-3">Connect With Us</p>
              <div className="grid grid-cols-3 gap-2.5">
                <a
                  href={`https://wa.me{SITE_CONFIG.primaryWhatsApp}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-xl bg-emerald-600/20 hover:bg-emerald-600 border border-emerald-500/40 text-emerald-300 hover:text-white text-xs font-semibold transition"
                >
                  <span>WhatsApp</span>
                </a>
                <a
                  href={SITE_CONFIG.facebookUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-xl bg-blue-600/20 hover:bg-blue-600 border border-blue-500/40 text-blue-300 hover:text-white text-xs font-semibold transition"
                >
                  <span>Facebook</span>
                </a>
                <a
                  href={SITE_CONFIG.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-xl bg-pink-600/20 hover:bg-pink-600 border border-pink-500/40 text-pink-300 hover:text-white text-xs font-semibold transition"
                >
                  <span>Instagram</span>
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Right Email Form */}
        <div className="lg:col-span-7 bg-slate-50 border border-slate-200 rounded-2xl p-6 sm:p-10 shadow-sm">
          <h3 className="text-xl font-bold text-slate-900 mb-2">Send an Email Enquiry</h3>
          <p className="text-sm text-slate-600 mb-6">
            Fill in the form below and your enquiry will be sent directly to{' '}
            <span className="font-medium text-slate-800">{SITE_CONFIG.receiverEmail}</span>.
          </p>

          {status.submitted && (
            <div className="mb-6 p-4 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-sm flex items-start gap-3">
              <CheckCircle className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
              <div>
                <p className="font-bold">Enquiry Sent Successfully!</p>
                <p className="text-xs mt-1">
                  Thank you for contacting INS Marine Services &amp; Consultancy. Our team will review your message and get back to you.
                </p>
              </div>
            </div>
          )}

          {status.error && (
            <div className="mb-6 p-4 rounded-xl bg-red-50 border border-red-200 text-red-800 text-sm flex items-start gap-3">
              <AlertTriangle className="w-5 h-5 text-red-600 shrink-0 mt-0.5" />
              <p className="text-xs">{status.error}</p>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-5">
            <div className="grid sm:grid-cols-2 gap-5">
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-2">
                  Full Name *
                </label>
                <input
                  type="text"
                  name="fullName"
                  required
                  value={formData.fullName}
                  onChange={handleChange}
                  placeholder="e.g., Capt. Rohan Deshmukh"
                  className="w-full px-4 py-3 rounded-xl bg-white border border-slate-300 text-slate-900 text-sm focus:outline-none focus:ring-2 focus:ring-horizon-500"
                />
              </div>
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-2">
                  Email Address *
                </label>
                <input
                  type="email"
                  name="email"
                  required
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="e.g., rohan@example.com"
                  className="w-full px-4 py-3 rounded-xl bg-white border border-slate-300 text-slate-900 text-sm focus:outline-none focus:ring-2 focus:ring-horizon-500"
                />
              </div>
            </div>

            <div className="grid sm:grid-cols-2 gap-5">
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-2">
                  Mobile / WhatsApp Number *
                </label>
                <input
                  type="tel"
                  name="mobileNumber"
                  required
                  value={formData.mobileNumber}
                  onChange={handleChange}
                  placeholder="e.g., +91 98XXX XXXXX"
                  className="w-full px-4 py-3 rounded-xl bg-white border border-slate-300 text-slate-900 text-sm focus:outline-none focus:ring-2 focus:ring-horizon-500"
                />
              </div>
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-2">
                  Enquiry Type *
                </label>
                <select
                  name="enquiryType"
                  value={formData.enquiryType}
                  onChange={handleChange}
                  className="w-full px-4 py-3 rounded-xl bg-white border border-slate-300 text-slate-900 text-sm focus:outline-none focus:ring-2 focus:ring-horizon-500"
                >
                  <option value="General consultancy enquiry">General consultancy enquiry</option>
                  <option value="CV format / document review">CV format / document review</option>
                  <option value="Maritime career information">Maritime career information</option>
                  <option value="Overseas employment information">Overseas employment information</option>
                  <option value="Other">Other</option>
                </select>
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-2">
                Your Message *
              </label>
              <textarea
                name="message"
                rows="4"
                required
                value={formData.message}
                onChange={handleChange}
                placeholder="Briefly describe your rank/experience or the career information you are looking for..."
                className="w-full px-4 py-3 rounded-xl bg-white border border-slate-300 text-slate-900 text-sm focus:outline-none focus:ring-2 focus:ring-horizon-500"
              />
            </div>

            <div className="p-4 rounded-xl bg-amber-50 border border-amber-200 text-xs text-slate-700 leading-relaxed flex items-start gap-3">
              <AlertTriangle className="w-4 h-4 text-horizon-600 shrink-0 mt-0.5" />
              <p>
                <strong>Privacy &amp; Safety Notice:</strong> Do not send passport, CDC, medical, or other sensitive documents until you have verified the recipient and purpose. CV review is consultancy only, not recruitment or placement.
              </p>
            </div>

            <button
              type="submit"
              disabled={status.submitting}
              className="w-full py-4 px-6 rounded-xl bg-horizon-600 hover:bg-horizon-500 disabled:opacity-60 text-white font-bold text-sm uppercase tracking-wider shadow-lg transition flex items-center justify-center gap-2 cursor-pointer"
            >
              {status.submitting ? (
                <>
                  <Loader2 className="w-5 h-5 animate-spin" />
                  <span>Sending Enquiry...</span>
                </>
              ) : (
                <>
                  <Send className="w-5 h-5" />
                  <span>Send Enquiry via Email</span>
                </>
              )}
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
