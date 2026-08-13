'use client';

import React, { useState } from 'react';
import { 
  X, 
  Sparkles, 
  Loader2, 
  CheckCircle2, 
  Layers, 
  HelpCircle, 
  AlertTriangle
} from 'lucide-react';
import { AIBriefResponse } from '@/types';
import { useLanguage } from '@/lib/language-context';

interface AIBriefModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function AIBriefModal({ isOpen, onClose }: AIBriefModalProps) {
  const { language } = useLanguage();
  const isBn = language === 'bn';

  const [description, setDescription] = useState('');
  const [serviceName, setServiceName] = useState('অনলাইন শপ / ই-কমার্স ওয়েবসাইট');
  const [company, setCompany] = useState('');
  const [loading, setLoading] = useState(false);
  const [brief, setBrief] = useState<AIBriefResponse | null>(null);
  const [error, setError] = useState<string | null>(null);

  if (!isOpen) return null;

  const handleGenerateBrief = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!description.trim()) return;

    setLoading(true);
    setError(null);

    try {
      const res = await fetch('/api/gemini/brief', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          clientDescription: description,
          serviceName,
          company,
        }),
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Failed to generate brief');

      setBrief(data);
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : 'Error generating brief';
      setError(message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/80 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto">
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl max-w-3xl w-full max-h-[90vh] overflow-y-auto shadow-2xl relative p-6 sm:p-8">
        
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-500 hover:text-slate-900 dark:hover:text-white transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Header */}
        <div className="flex items-center gap-3 mb-6">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-emerald-500 to-teal-600 flex items-center justify-center text-white shadow-md shadow-emerald-500/20">
            <Sparkles className="w-5 h-5" />
          </div>
          <div>
            <h2 className="text-xl font-black text-slate-900 dark:text-white flex items-center gap-2">
              <span>AI কোটেশন ও ব্রিফ হেলপার</span>
              <span className="text-[10px] uppercase font-extrabold bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300 px-2 py-0.5 rounded-full border border-emerald-200 dark:border-emerald-800">
                Gemini 3.5 Flash
              </span>
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              আপনার ব্যবসার সংক্ষিপ্ত বর্ণনা দিন, AI মুহূর্তের মধ্যে উপযোগী সলিউশন, সাইটম্যাপ ও BDT বাজেট সাজেশন দেবে।
            </p>
          </div>
        </div>

        {/* Input Form */}
        {!brief && (
          <form onSubmit={handleGenerateBrief} className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold uppercase text-slate-700 dark:text-slate-300 mb-1">
                  ব্যবসা বা প্রজেক্টের নাম
                </label>
                <input
                  type="text"
                  placeholder="যেমন: ঢাকা ক্লথিং / বেঙ্গল অয়েল"
                  value={company}
                  onChange={(e) => setCompany(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white text-xs focus:ring-2 focus:ring-emerald-500 outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-bold uppercase text-slate-700 dark:text-slate-300 mb-1">
                  ওয়েবসাইটের প্রধান ক্যাটাগরি
                </label>
                <select
                  value={serviceName}
                  onChange={(e) => setServiceName(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white text-xs focus:ring-2 focus:ring-emerald-500 outline-none"
                >
                  <option value="অনলাইন শপ / ই-কমার্স ওয়েবসাইট">অনলাইন শপ / ই-কমার্স (bKash Checkout)</option>
                  <option value="রেস্টুরেন্ট ও ক্যাফে ওয়েবসাইট">রেস্টুরেন্ট ও ক্যাফে (QR Menu)</option>
                  <option value="কোচিং সেন্টার ও অনলাইন লার্নিং">কোচিং সেন্টার ও শিক্ষা প্রতিষ্ঠান</option>
                  <option value="ডাক্তার ও ক্লিনিক চেম্বার">ডাক্তার ও ক্লিনিক চেম্বার</option>
                  <option value="ফ্রিল্যান্সার পোর্টফোলিও">ফ্রিল্যান্সার পোর্টফোলিও</option>
                  <option value="ট্রাভেল ও উমরাহ এজেন্সি">ট্রাভেল ও উমরাহ এজেন্সি</option>
                  <option value="রিয়েল এস্টেট প্রপার্টি">রিয়েল এস্টেট প্রপার্টি</option>
                </select>
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold uppercase text-slate-700 dark:text-slate-300 mb-1">
                ব্যবসার লক্ষ ও প্রয়োজনীয় ফিচারের বর্ণনা দিন *
              </label>
              <textarea
                rows={4}
                required
                placeholder="উদাহরণ: আমরা একটি পোশাকের ব্র্যান্ড। আমাদের প্রতিদিন ৫০+ অর্ডার আসে। বিকাশ/নগদে অ্যাডভান্স নিয়ে ক্যাশ অন ডেলিভারিতে প্রোডাক্ট ডেলিভারি দিতে চাই। সুন্দর প্রোডাক্ট ক্যাটালগ ও কাস্টমার ড্যাশবোর্ড দরকার..."
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white text-xs focus:ring-2 focus:ring-emerald-500 outline-none"
              />
            </div>

            {error && (
              <div className="p-3 rounded-xl bg-rose-50 dark:bg-rose-950/50 border border-rose-200 dark:border-rose-800 text-xs text-rose-700 dark:text-rose-300 flex items-center gap-2">
                <AlertTriangle className="w-4 h-4 shrink-0" />
                <span>{error}</span>
              </div>
            )}

            <button
              type="submit"
              disabled={loading || !description.trim()}
              className="w-full py-3 rounded-xl bg-gradient-to-r from-emerald-600 to-teal-600 text-white font-extrabold text-xs shadow-lg shadow-emerald-500/20 hover:from-emerald-500 hover:to-teal-500 disabled:opacity-50 transition-all flex items-center justify-center gap-2"
            >
              {loading ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  <span>Gemini AI রিকোয়ারমেন্ট বিশ্লেষণ করছে...</span>
                </>
              ) : (
                <>
                  <Sparkles className="w-4 h-4" />
                  <span>Gemini AI দিয়ে ফ্রি প্রজেক্ট ব্রিফ ও BDT বাজেট তৈরি করুন</span>
                </>
              )}
            </button>
          </form>
        )}

        {/* Render Brief Result */}
        {brief && (
          <div className="space-y-6">
            
            {/* Notice Disclaimer */}
            <div className="p-3.5 rounded-xl bg-amber-50 dark:bg-amber-950/60 border border-amber-200 dark:border-amber-800 text-xs text-amber-800 dark:text-amber-200 font-bold flex items-center justify-between">
              <span className="flex items-center gap-2">
                <AlertTriangle className="w-4 h-4 text-amber-500 shrink-0" />
                <span>{brief.notice}</span>
              </span>
              <button
                onClick={() => setBrief(null)}
                className="text-[11px] underline hover:text-amber-900 shrink-0"
              >
                পুনরায় চেষ্টা করুন
              </button>
            </div>

            {/* Executive Summary */}
            <div className="bg-slate-50 dark:bg-slate-800/50 p-4 rounded-xl border border-slate-200 dark:border-slate-800">
              <h3 className="text-xs font-bold uppercase tracking-wider text-emerald-600 dark:text-emerald-400 mb-1">
                প্রজেক্ট সামারি ও বিডিটি সলিউশন
              </h3>
              <p className="text-xs text-slate-800 dark:text-slate-200 leading-relaxed font-medium">
                {brief.summary}
              </p>
            </div>

            {/* Sitemap & Key Features */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="p-4 rounded-xl border border-slate-200 dark:border-slate-800">
                <h4 className="text-xs font-bold uppercase text-slate-800 dark:text-slate-200 mb-2 flex items-center gap-1.5">
                  <Layers className="w-4 h-4 text-emerald-500" />
                  প্রস্তাবিত সাইটম্যাপ (Sitemap)
                </h4>
                <ul className="space-y-1">
                  {brief.suggested_sitemap.map((page, i) => (
                    <li key={i} className="text-xs text-slate-600 dark:text-slate-300 flex items-center gap-1.5">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                      <span>{page}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="p-4 rounded-xl border border-slate-200 dark:border-slate-800">
                <h4 className="text-xs font-bold uppercase text-slate-800 dark:text-slate-200 mb-2 flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-teal-500" />
                  প্রয়োজনীয় টেকনিক্যাল ফিচার
                </h4>
                <ul className="space-y-1">
                  {brief.suggested_features.map((feat, i) => (
                    <li key={i} className="text-xs text-slate-600 dark:text-slate-300 flex items-center gap-1.5">
                      <span className="w-1.5 h-1.5 rounded-full bg-teal-500" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Timeline & Price */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div className="p-3 bg-slate-50 dark:bg-slate-800/40 rounded-xl border border-slate-200 dark:border-slate-800 text-center">
                <div className="text-[10px] text-slate-400 uppercase font-bold mb-1">প্রস্তাবিত টেকনোলজি</div>
                <div className="text-xs font-bold text-slate-900 dark:text-white">
                  {brief.tech_stack.slice(0, 3).join(', ')}
                </div>
              </div>

              <div className="p-3 bg-slate-50 dark:bg-slate-800/40 rounded-xl border border-slate-200 dark:border-slate-800 text-center">
                <div className="text-[10px] text-slate-400 uppercase font-bold mb-1">আনুষঙ্গিক সময়</div>
                <div className="text-xs font-bold text-slate-900 dark:text-white">
                  {brief.estimated_timeline}
                </div>
              </div>

              <div className="p-3 bg-slate-50 dark:bg-slate-800/40 rounded-xl border border-slate-200 dark:border-slate-800 text-center">
                <div className="text-[10px] text-slate-400 uppercase font-bold mb-1">আনুমানিক BDT বাজেট</div>
                <div className="text-xs font-black text-emerald-600 dark:text-emerald-400">
                  {brief.estimated_cost_range}
                </div>
              </div>
            </div>

            {/* Discovery Questions */}
            <div className="p-4 rounded-xl border border-slate-200 dark:border-slate-800">
              <h4 className="text-xs font-bold uppercase text-slate-800 dark:text-slate-200 mb-2 flex items-center gap-1.5">
                <HelpCircle className="w-4 h-4 text-emerald-500" />
                পরবর্তী ধাপের জন্য গুরুত্বপূর্ণ প্রশ্নাবলী
              </h4>
              <ul className="space-y-1.5">
                {brief.discovery_questions.map((q, i) => (
                  <li key={i} className="text-xs text-slate-600 dark:text-slate-300 italic">
                    &quot;{q}&quot;
                  </li>
                ))}
              </ul>
            </div>

            <div className="pt-2 flex justify-end gap-3">
              <button
                onClick={onClose}
                className="px-5 py-2.5 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 text-xs font-bold"
              >
                উইন্ডো বন্ধ করুন
              </button>
            </div>

          </div>
        )}

      </div>
    </div>
  );
}
