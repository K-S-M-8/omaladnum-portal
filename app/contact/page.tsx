// app/contact/page.tsx
"use client";

import React, { useState } from 'react';

type InquiryType = 'general' | 'acquisition' | 'leasing' | 'underwriting' | 'partnership';

interface ContactFormState {
  fullName: string;
  email: string;
  phone: string;
  inquiryType: InquiryType;
  message: string;
}

export default function ContactPage() {
  const [form, setForm] = useState<ContactFormState>({
    fullName: '',
    email: '',
    phone: '',
    inquiryType: 'general',
    message: ''
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submissionStatus, setSubmissionStatus] = useState<'idle' | 'success' | 'error'>('idle');

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setForm(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmissionStatus('idle');

    // Simulate secure institutional validation / API transmission
    try {
      await new Promise(resolve => setTimeout(resolve, 1500));
      setSubmissionStatus('success');
      setForm({
        fullName: '',
        email: '',
        phone: '',
        inquiryType: 'general',
        message: ''
      });
    } catch (err) {
      setSubmissionStatus('error');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <main className="bg-obsidian min-h-screen text-zinc-100 pt-36 pb-20 px-6 font-mono">
      <div className="max-w-7xl mx-auto">
        
        {/* Page Header Matrix */}
        <div className="border-b border-neutral-900 pb-6 mb-12">
          <span className="text-[10px] tracking-[0.3em] text-gold-premium font-bold block mb-1 uppercase">
            Secure Communication Node
          </span>
          <h1 className="text-2xl md:text-4xl uppercase font-light tracking-wide text-zinc-100">
            Establish Connection Vector
          </h1>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Institutional Contact Information (5 Columns) */}
          <div className="lg:col-span-5 space-y-8">
            <div className="bg-neutral-950 border border-neutral-900 p-6 rounded space-y-6">
              <h2 className="text-sm font-bold uppercase tracking-wider text-gold-premium border-b border-neutral-900 pb-3">
                Corporate Headquarters
              </h2>
              
              <div className="space-y-4 text-xs">
                <div className="space-y-1">
                  <span className="text-zinc-500 block uppercase text-[10px] tracking-wider">Physical Address</span>
                  <p className="text-zinc-200 uppercase font-bold font-sans leading-relaxed">
                    Main Gatehouse, Steyn City Estate<br />
                    Midrand, Johannesburg<br />
                    South Africa
                  </p>
                </div>

                <div className="space-y-1">
                  <span className="text-zinc-500 block uppercase text-[10px] tracking-wider">Direct Comms Matrix</span>
                  <p className="text-zinc-200 font-bold">
                    TEL: +27 (0) 11 555 0190<br />
                    EML: secure@omaladnum.co.za
                  </p>
                </div>

                <div className="space-y-1">
                  <span className="text-zinc-500 block uppercase text-[10px] tracking-wider">Operational Hours</span>
                  <p className="text-zinc-300 uppercase font-sans">
                    Mon - Fri: 08:00 — 17:00 (SAST)<br />
                    Sat - Sun: Secure Node Monitoring Only
                  </p>
                </div>
              </div>
            </div>

            {/* Cryptographic Routing Alert Box */}
            <div className="border border-neutral-900 bg-neutral-900/20 p-5 rounded text-xs space-y-2">
              <span className="text-[10px] font-black tracking-widest text-zinc-400 uppercase block">
                [ Routing Protocol Notice ]
              </span>
              <p className="text-zinc-400 font-sans leading-relaxed">
                All transmissions routed through this interface are treated with institutional clearance rules. Asset acquisition schedules, corporate leases, and underwriting verification requests are automatically prioritized to the dedicated subsidiary desks.
              </p>
            </div>
          </div>

          {/* Secure Transmission Form Layout (7 Columns) */}
          <div className="lg:col-span-7 bg-neutral-950 border border-neutral-900 p-6 md:p-8 rounded">
            <form onSubmit={handleSubmit} className="space-y-6 text-xs">
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Full Name Input */}
                <div className="space-y-2">
                  <label htmlFor="fullName" className="text-zinc-400 uppercase tracking-widest block font-bold">
                    Identity Verification / Full Name
                  </label>
                  <input 
                    type="text"
                    id="fullName"
                    name="fullName"
                    required
                    value={form.fullName}
                    onChange={handleInputChange}
                    placeholder="Enter your full credential name"
                    className="w-full bg-neutral-900 border border-neutral-800 rounded p-3 text-zinc-100 text-[11px] font-bold focus:outline-none focus:border-gold-premium uppercase tracking-wider placeholder-zinc-500"
                  />
                </div>

                {/* Email Input */}
                <div className="space-y-2">
                  <label htmlFor="email" className="text-zinc-400 uppercase tracking-widest block font-bold">
                    Communication Terminal / Email
                  </label>
                  <input 
                    type="email"
                    id="email"
                    name="email"
                    required
                    value={form.email}
                    onChange={handleInputChange}
                    placeholder="name@terminal.com"
                    className="w-full bg-neutral-900 border border-neutral-800 rounded p-3 text-zinc-100 text-[11px] font-bold focus:outline-none focus:border-gold-premium tracking-wider placeholder-zinc-500"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Phone Input */}
                <div className="space-y-2">
                  <label htmlFor="phone" className="text-zinc-400 uppercase tracking-widest block font-bold">
                    Contact Node Vector / Phone
                  </label>
                  <input 
                    type="tel"
                    id="phone"
                    name="phone"
                    value={form.phone}
                    onChange={handleInputChange}
                    placeholder="+27 00 000 0000"
                    className="w-full bg-neutral-900 border border-neutral-800 rounded p-3 text-zinc-100 text-[11px] font-bold focus:outline-none focus:border-gold-premium tracking-wider placeholder-zinc-500"
                  />
                </div>

                {/* Inquiry Type Select Dropdown */}
                <div className="space-y-2">
                  <label htmlFor="inquiryType" className="text-zinc-400 uppercase tracking-widest block font-bold">
                    Matrix Priority Routing
                  </label>
                  <select
                    id="inquiryType"
                    name="inquiryType"
                    value={form.inquiryType}
                    onChange={handleInputChange}
                    className="w-full bg-neutral-900 border border-neutral-800 rounded p-3 text-zinc-100 text-[11px] font-bold focus:outline-none focus:border-gold-premium uppercase tracking-wider h-[42px]"
                  >
                    <option value="general" className="bg-neutral-900 text-zinc-100">General Corporate Comms</option>
                    <option value="acquisition" className="bg-neutral-900 text-zinc-100">Asset Portfolio Acquisition</option>
                    <option value="leasing" className="bg-neutral-900 text-zinc-100">Corporate Lease Architecture</option>
                    <option value="underwriting" className="bg-neutral-900 text-zinc-100">Institutional Underwriting</option>
                    <option value="partnership" className="bg-neutral-900 text-zinc-100">Strategic Venture Allocation</option>
                  </select>
                </div>
              </div>

              {/* Message Input Panel */}
              <div className="space-y-2">
                <label htmlFor="message" className="text-zinc-400 uppercase tracking-widest block font-bold">
                  Transmission Packet / Message Data
                </label>
                <textarea
                  id="message"
                  name="message"
                  required
                  rows={6}
                  value={form.message}
                  onChange={handleInputChange}
                  placeholder="Detail your corporate directive, timeline specs, or parameter scopes..."
                  className="w-full bg-neutral-900 border border-neutral-800 rounded p-3 text-zinc-100 text-[11px] font-bold focus:outline-none focus:border-gold-premium uppercase tracking-wider placeholder-zinc-500 font-mono leading-relaxed"
                />
              </div>

              {/* Submit Action Block */}
              <div className="pt-2">
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className={`w-full text-xs font-bold uppercase tracking-widest py-4 rounded transition-all flex justify-center items-center gap-2 ${
                    isSubmitting 
                      ? 'bg-neutral-800 text-neutral-500 cursor-not-allowed' 
                      : 'bg-gold-premium hover:bg-yellow-600 text-obsidian'
                  }`}
                >
                  {isSubmitting ? 'Transmitting Encryption Array...' : 'Deploy Secure Message Packet ➔'}
                </button>
              </div>

              {/* System Validation Layout Notifications */}
              {submissionStatus === 'success' && (
                <div className="mt-4 p-4 border border-emerald-900/50 bg-emerald-950/20 text-emerald-400 rounded text-center font-bold tracking-wide uppercase text-[10px]">
                  Connection Logged: Signal deployed successfully. Response pending clearance.
                </div>
              )}

              {submissionStatus === 'error' && (
                <div className="mt-4 p-4 border border-rose-900/50 bg-rose-950/20 text-rose-400 rounded text-center font-bold tracking-wide uppercase text-[10px]">
                  Transmission Dropped: Interface encountered a parsing mismatch. Verify inputs.
                </div>
              )}

            </form>
          </div>

        </div>

      </div>
    </main>
  );
}