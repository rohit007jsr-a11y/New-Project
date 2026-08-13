'use client';

import React, { useState } from 'react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';

export default function RefundPage() {
  const [darkMode, setDarkMode] = useState(false);

  return (
    <div className={`min-h-screen font-sans ${darkMode ? 'bg-slate-950 text-slate-100' : 'bg-slate-50 text-slate-900'} transition-colors duration-200`}>
      <Navbar darkMode={darkMode} setDarkMode={setDarkMode} />

      <div className="max-w-4xl mx-auto px-4 py-16 space-y-6 text-xs text-slate-700 dark:text-slate-300 leading-relaxed">
        <h1 className="text-3xl font-extrabold text-slate-900 dark:text-white">Refund & Guarantee Policy</h1>
        <p className="text-slate-400">Effective Date: August 13, 2026</p>

        <section className="space-y-2">
          <h2 className="text-sm font-bold text-slate-900 dark:text-white">1. Deposit & Kickoff Refunds</h2>
          <p>Initial project deposits are eligible for a 100% full refund within 3 business days of payment, provided no discovery workshops or UI/UX design wireframes have commenced.</p>
        </section>

        <section className="space-y-2">
          <h2 className="text-sm font-bold text-slate-900 dark:text-white">2. In-Progress Milestone Phase</h2>
          <p>Once a project milestone phase is approved by the client in writing or through the PartnerHub portal, the corresponding milestone payment becomes non-refundable to cover technical resource allocations.</p>
        </section>

        <section className="space-y-2">
          <h2 className="text-sm font-bold text-slate-900 dark:text-white">3. Bug Fix & Support SLA Guarantee</h2>
          <p>All completed projects include up to 6 months of complimentary bug fixes and technical SLA support to ensure smooth operation on live domains.</p>
        </section>
      </div>

      <Footer />
    </div>
  );
}
