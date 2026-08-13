'use client';

import React, { useState } from 'react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';

export default function TermsPage() {
  const [darkMode, setDarkMode] = useState(false);

  return (
    <div className={`min-h-screen font-sans ${darkMode ? 'bg-slate-950 text-slate-100' : 'bg-slate-50 text-slate-900'} transition-colors duration-200`}>
      <Navbar darkMode={darkMode} setDarkMode={setDarkMode} />

      <div className="max-w-4xl mx-auto px-4 py-16 space-y-6 text-xs text-slate-700 dark:text-slate-300 leading-relaxed">
        <h1 className="text-3xl font-extrabold text-slate-900 dark:text-white">Terms of Service</h1>
        <p className="text-slate-400">Effective Date: August 13, 2026</p>

        <section className="space-y-2">
          <h2 className="text-sm font-bold text-slate-900 dark:text-white">1. Scope of Work & Quotations</h2>
          <p>PartnerHub Agency delivers web design, full-stack software development, e-commerce builds, and digital consulting as outlined in approved client project quotations.</p>
        </section>

        <section className="space-y-2">
          <h2 className="text-sm font-bold text-slate-900 dark:text-white">2. Milestone Payments</h2>
          <p>Projects operate under milestone schedules (e.g., 50% Kickoff Deposit, 25% UI Design Approval, 25% Final Launch & Code Handoff). Invoices are due within 7 days of issuance.</p>
        </section>

        <section className="space-y-2">
          <h2 className="text-sm font-bold text-slate-900 dark:text-white">3. Intellectual Property Rights</h2>
          <p>Upon final milestone payment completion, 100% intellectual property, source code, database rights, and digital assets transfer exclusively to the client.</p>
        </section>
      </div>

      <Footer />
    </div>
  );
}
