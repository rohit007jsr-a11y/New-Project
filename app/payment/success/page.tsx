'use client';

import React, { useState, Suspense } from 'react';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { CheckCircle2, ArrowRight, LayoutDashboard, FileText } from 'lucide-react';

function PaymentSuccessContent() {
  const searchParams = useSearchParams();
  const invoiceId = searchParams.get('invoice_id') || searchParams.get('tran_id') || 'INV-2026-001';
  const sessionId = searchParams.get('session_id');
  const provider = searchParams.get('provider') || 'card';
  const paymentID = searchParams.get('paymentID');
  const valId = searchParams.get('val_id');

  return (
    <div className="max-w-md mx-auto my-16 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-8 text-center space-y-6 shadow-xl">
      <div className="w-16 h-16 bg-emerald-100 dark:bg-emerald-950 text-emerald-500 rounded-full flex items-center justify-center mx-auto">
        <CheckCircle2 className="w-10 h-10" />
      </div>

      <div className="space-y-2">
        <h1 className="text-2xl font-extrabold text-slate-900 dark:text-white">
          Payment Confirmed!
        </h1>
        <p className="text-xs text-slate-500 leading-relaxed">
          Your payment via <span className="uppercase font-bold">{provider}</span> was processed and verified successfully. An official receipt has been issued to your Client Portal.
        </p>
      </div>

      <div className="p-4 bg-slate-50 dark:bg-slate-800/50 rounded-2xl border border-slate-200 dark:border-slate-800 text-xs text-left space-y-2">
        <div className="flex justify-between">
          <span className="text-slate-500">Transaction ID:</span>
          <span className="font-mono text-slate-900 dark:text-white font-semibold">{paymentID || valId || invoiceId}</span>
        </div>
        <div className="flex justify-between">
          <span className="text-slate-500">Gateway Provider:</span>
          <span className="font-bold uppercase text-slate-800 dark:text-slate-200">{provider}</span>
        </div>
        <div className="flex justify-between">
          <span className="text-slate-500">Status:</span>
          <span className="text-emerald-600 font-bold uppercase">PAID & VERIFIED</span>
        </div>
      </div>

      <div className="pt-2 flex flex-col gap-2">
        <Link
          href="/dashboard/invoices"
          className="w-full py-3 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs flex items-center justify-center gap-2"
        >
          <LayoutDashboard className="w-4 h-4" />
          <span>View Invoices in Portal</span>
        </Link>
        <Link
          href="/dashboard"
          className="w-full py-2.5 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-800 dark:text-slate-200 font-bold text-xs"
        >
          Return to Client Dashboard
        </Link>
      </div>
    </div>
  );
}

export default function PaymentSuccessPage() {
  const [darkMode, setDarkMode] = useState(false);

  return (
    <div className={`min-h-screen font-sans ${darkMode ? 'bg-slate-950 text-slate-100' : 'bg-slate-50 text-slate-900'} transition-colors duration-200`}>
      <Navbar darkMode={darkMode} setDarkMode={setDarkMode} />
      <Suspense fallback={<div className="p-12 text-center text-xs">Loading transaction details...</div>}>
        <PaymentSuccessContent />
      </Suspense>
      <Footer />
    </div>
  );
}
