'use client';

import React, { useState } from 'react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';

export default function PrivacyPage() {
  const [darkMode, setDarkMode] = useState(false);

  return (
    <div className={`min-h-screen font-sans ${darkMode ? 'bg-slate-950 text-slate-100' : 'bg-slate-50 text-slate-900'} transition-colors duration-200`}>
      <Navbar darkMode={darkMode} setDarkMode={setDarkMode} />

      <div className="max-w-4xl mx-auto px-4 py-16 space-y-6 text-xs text-slate-700 dark:text-slate-300 leading-relaxed">
        <h1 className="text-3xl font-extrabold text-slate-900 dark:text-white">Privacy Policy</h1>
        <p className="text-slate-400">Effective Date: August 13, 2026</p>

        <section className="space-y-2">
          <h2 className="text-sm font-bold text-slate-900 dark:text-white">1. Information Collection</h2>
          <p>PartnerHub Agency collects contact information, project briefs, company assets, and payment transaction details required to deliver website development services and process milestone payments via Stripe and local payment gateways.</p>
        </section>

        <section className="space-y-2">
          <h2 className="text-sm font-bold text-slate-900 dark:text-white">2. Confidentiality & Non-Disclosure</h2>
          <p>All project specifications, databases, branding assets, wireframes, and proprietary customer details submitted to PartnerHub Agency are kept strictly confidential and protected under mutual NDA agreements.</p>
        </section>

        <section className="space-y-2">
          <h2 className="text-sm font-bold text-slate-900 dark:text-white">3. Data Security & Storage</h2>
          <p>We utilize encrypted database storage (Supabase PostgreSQL / Cloud SQL) and PCI-DSS compliant payment gateways (Stripe / bKash). We never sell or distribute client data to third parties.</p>
        </section>

        <section className="space-y-2">
          <h2 className="text-sm font-bold text-slate-900 dark:text-white">4. Contact Us</h2>
          <p>For questions regarding our privacy practices, contact privacy@partnerhub.agency.</p>
        </section>
      </div>

      <Footer />
    </div>
  );
}
