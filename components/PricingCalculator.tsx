'use client';

import React, { useState } from 'react';
import { INITIAL_WEBSITE_PACKAGES, INITIAL_PACKAGE_ADDONS, BANGLADESH_DIVISIONS, BANGLADESH_DISTRICTS } from '@/lib/data/initialData';
import { useAgencyStore } from '@/lib/store';
import { useLanguage } from '@/lib/language-context';
import { Calculator, CheckCircle2, ArrowRight, Sparkles, AlertCircle, PhoneCall, MessageCircle } from 'lucide-react';

export default function PricingCalculator() {
  const { addLead } = useAgencyStore();
  const { language } = useLanguage();
  const isBn = language === 'bn';

  const [selectedPkgId, setSelectedPkgId] = useState(INITIAL_WEBSITE_PACKAGES[0].id);
  const [selectedBusinessCat, setSelectedBusinessCat] = useState('online_shop');
  const [pageCount, setPageCount] = useState(5);
  const [selectedAddonIds, setSelectedAddonIds] = useState<string[]>(['addon-1', 'addon-2', 'addon-3', 'addon-4']);
  
  const [clientName, setClientName] = useState('');
  const [clientPhone, setClientPhone] = useState('');
  const [clientWhatsapp, setClientWhatsapp] = useState('');
  const [businessName, setBusinessName] = useState('');
  const [division, setDivision] = useState(BANGLADESH_DIVISIONS[0]);
  const [district, setDistrict] = useState(BANGLADESH_DISTRICTS[0]);
  const [submitted, setSubmitted] = useState(false);

  const activePackage = INITIAL_WEBSITE_PACKAGES.find(p => p.id === selectedPkgId) || INITIAL_WEBSITE_PACKAGES[0];

  const toggleAddon = (addonId: string) => {
    setSelectedAddonIds(prev => 
      prev.includes(addonId) ? prev.filter(id => id !== addonId) : [...prev, addonId]
    );
  };

  // Calculations
  const basePriceBDT = activePackage.one_time_price_bdt;
  const extraPagesCostBDT = Math.max(0, pageCount - activePackage.pages_count) * 500;
  
  const addonsCostBDT = INITIAL_PACKAGE_ADDONS
    .filter(a => selectedAddonIds.includes(a.id) && a.billing_type === 'one_time')
    .reduce((sum, a) => sum + a.price_bdt, 0);

  const totalEstimateBDT = basePriceBDT + extraPagesCostBDT + addonsCostBDT;
  const monthlyMaintenanceBDT = activePackage.monthly_price_bdt;

  const handleSubmitQuote = (e: React.FormEvent) => {
    e.preventDefault();
    if (!clientName || !clientPhone) return;

    addLead({
      name: clientName,
      email: `${clientPhone}@client.bd`,
      phone: clientPhone,
      whatsapp: clientWhatsapp || clientPhone,
      business_name: businessName,
      business_type: selectedBusinessCat,
      division: division,
      district: district,
      package_id: activePackage.id,
      budget_range_bdt: `৳${totalEstimateBDT.toLocaleString('en-US')}`,
      description: `ক্যালকুলেটর কোটেশন — প্যাকেজ: ${activePackage.name_bn}. পেজ সংখ্যা: ${pageCount}. জেলা: ${district}, বিভাগ: ${division}. এককালীন আনুমানিক মূল্য: ৳${totalEstimateBDT}. মাসিক: ৳${monthlyMaintenanceBDT}.`
    });

    setSubmitted(true);
  };

  return (
    <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 sm:p-10 shadow-xl">
      <div className="flex items-center gap-3 mb-6">
        <div className="w-12 h-12 rounded-2xl bg-emerald-600/10 text-emerald-600 dark:text-emerald-400 flex items-center justify-center">
          <Calculator className="w-6 h-6" />
        </div>
        <div>
          <h2 className="text-xl sm:text-2xl font-black text-slate-900 dark:text-white">
            {isBn ? 'ওয়েবসাইট খরচ হিসাব ক্যালকুলেটর (BDT)' : 'Website Pricing Calculator (BDT)'}
          </h2>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            {isBn ? 'আপনার ব্যবসার প্রয়োজন অনুযায়ী অপশন সিলেক্ট করে এককালীন এবং মাসিক আনুমানিক খরচ দেখুন।' : 'Select scope options to calculate instant dynamic website pricing.'}
          </p>
        </div>
      </div>

      {/* Prominent Notice Disclaimer */}
      <div className="mb-6 p-3.5 rounded-2xl bg-amber-50 dark:bg-amber-950/60 border border-amber-200 dark:border-amber-800/80 text-amber-800 dark:text-amber-300 text-xs flex items-center gap-2 font-semibold">
        <AlertCircle className="w-4 h-4 text-amber-600 dark:text-amber-400 shrink-0" />
        <span>এই ক্যালকুলেটর আনুমানিক মূল্য দেখায়। চূড়ান্ত মূল্য ফিচার ও কনটент যাচাই করার পর নিশ্চিত করা হবে।</span>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Step Controls */}
        <div className="lg:col-span-7 space-y-6">
          
          {/* Step 1: Package Selector */}
          <div>
            <label className="block text-xs font-black uppercase tracking-wider text-slate-700 dark:text-slate-300 mb-2">
              ১. ওয়েবসাইট প্যাকেজ নির্বাচন করুন
            </label>
            <select
              value={selectedPkgId}
              onChange={(e) => setSelectedPkgId(e.target.value)}
              className="w-full px-4 py-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white text-xs sm:text-sm font-bold focus:ring-2 focus:ring-emerald-500 outline-none"
            >
              {INITIAL_WEBSITE_PACKAGES.map((p) => (
                <option key={p.id} value={p.id}>
                  {isBn ? p.name_bn : p.name_en} — (এককালীন ৳{p.one_time_price_bdt.toLocaleString('en-US')})
                </option>
              ))}
            </select>
          </div>

          {/* Step 2: Total Page Count Slider */}
          <div>
            <div className="flex justify-between items-center mb-2">
              <label className="text-xs font-black uppercase tracking-wider text-slate-700 dark:text-slate-300">
                ২. প্রয়োজনীয় পেজ সংখ্যা
              </label>
              <span className="text-xs font-black text-emerald-600 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-950 px-3 py-1 rounded-full border border-emerald-200 dark:border-emerald-800">
                {pageCount} টি পেজ
              </span>
            </div>
            <input
              type="range"
              min="1"
              max="25"
              value={pageCount}
              onChange={(e) => setPageCount(Number(e.target.value))}
              className="w-full accent-emerald-600 h-2 bg-slate-200 dark:bg-slate-700 rounded-lg cursor-pointer"
            />
            <div className="flex justify-between text-[10px] text-slate-400 mt-1">
              <span>১ পেজ (ল্যান্ডিং)</span>
              <span>৫ পেজ (স্ট্যান্ডার্ড)</span>
              <span>১২ পেজ (ই-কমার্স)</span>
              <span>২৫+ পেজ</span>
            </div>
          </div>

          {/* Step 3: Add-ons & Extra Features */}
          <div>
            <label className="block text-xs font-black uppercase tracking-wider text-slate-700 dark:text-slate-300 mb-3">
              ৩. অতিরিক্ত ফিচার ও অ্যাড-অন সিলেক্ট করুন
            </label>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {INITIAL_PACKAGE_ADDONS.map((addon) => {
                const isChecked = selectedAddonIds.includes(addon.id);
                return (
                  <label
                    key={addon.id}
                    onClick={() => toggleAddon(addon.id)}
                    className={`flex items-start gap-2.5 p-3 rounded-xl border text-xs cursor-pointer transition-all ${
                      isChecked
                        ? 'bg-emerald-50/80 dark:bg-emerald-950/60 border-emerald-500 font-bold text-slate-900 dark:text-white'
                        : 'bg-slate-50 dark:bg-slate-800/40 border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-300'
                    }`}
                  >
                    <input
                      type="checkbox"
                      checked={isChecked}
                      onChange={() => {}}
                      className="mt-0.5 rounded text-emerald-600 w-4 h-4 accent-emerald-600"
                    />
                    <div className="space-y-0.5">
                      <div>{isBn ? addon.name_bn : addon.name_en}</div>
                      <div className="text-[10px] text-emerald-600 dark:text-emerald-400 font-extrabold">
                        +৳{addon.price_bdt.toLocaleString('en-US')} ({addon.billing_type === 'one_time' ? 'এককালীন' : 'মাসিক'})
                      </div>
                    </div>
                  </label>
                );
              })}
            </div>
          </div>

        </div>

        {/* Pricing Summary Card */}
        <div className="lg:col-span-5 bg-gradient-to-b from-slate-950 via-teal-950 to-slate-900 text-white rounded-2xl p-6 flex flex-col justify-between shadow-2xl border border-teal-800/40">
          <div>
            <div className="text-xs font-extrabold uppercase tracking-wider text-emerald-400 mb-1">
              এককালীন প্রাক্কলিত বাজেট
            </div>
            <div className="text-3xl sm:text-4xl font-black text-white mb-2">
              ৳{totalEstimateBDT.toLocaleString('en-US')} <span className="text-xs font-medium text-emerald-200">BDT</span>
            </div>
            <div className="text-xs text-emerald-300 font-semibold mb-5 bg-emerald-950/80 border border-emerald-800 px-3 py-1.5 rounded-lg w-fit">
              + ৳{monthlyMaintenanceBDT.toLocaleString('en-US')}/মাসিক মেইনটেন্যান্স
            </div>

            <div className="border-t border-slate-800/80 pt-4 space-y-2 text-xs text-slate-300 mb-6">
              <div className="flex justify-between">
                <span>মূল প্যাকেজ ({isBn ? activePackage.name_bn : activePackage.name_en}):</span>
                <span className="font-bold text-white">৳{basePriceBDT.toLocaleString('en-US')}</span>
              </div>
              {extraPagesCostBDT > 0 && (
                <div className="flex justify-between text-emerald-300">
                  <span>অতিরিক্ত পেজ ({pageCount - activePackage.pages_count} টি):</span>
                  <span className="font-bold">+৳{extraPagesCostBDT.toLocaleString('en-US')}</span>
                </div>
              )}
              {addonsCostBDT > 0 && (
                <div className="flex justify-between text-emerald-300">
                  <span>সিলেক্ট করা অ্যাড-অন সমুহ:</span>
                  <span className="font-bold">+৳{addonsCostBDT.toLocaleString('en-US')}</span>
                </div>
              )}
            </div>
          </div>

          {/* Inquiry Form */}
          {submitted ? (
            <div className="bg-emerald-950/90 border border-emerald-700 rounded-2xl p-5 text-center text-xs text-emerald-200 space-y-2">
              <CheckCircle2 className="w-10 h-10 text-emerald-400 mx-auto" />
              <div className="font-black text-sm text-white">কোটেশন রিকোয়েস্ট সফল হয়েছে!</div>
              <div>ধন্যবাদ {clientName}! আমাদের প্রতিনিধি আপনাকে বিনামূল্যে কনসালটেশন দেওয়ার জন্য ১ ঘন্টার মধ্যে যোগাযোগ করবে।</div>
            </div>
          ) : (
            <form onSubmit={handleSubmitQuote} className="space-y-2.5 pt-4 border-t border-slate-800">
              <div className="text-xs font-bold text-slate-300 mb-1">
                কল বা কোটেশন পাওয়ার জন্য তথ্য দিন:
              </div>
              <input
                type="text"
                placeholder="আপনার নাম *"
                required
                value={clientName}
                onChange={(e) => setClientName(e.target.value)}
                className="w-full px-3 py-2 rounded-xl bg-slate-900 border border-slate-700 text-white text-xs placeholder:text-slate-500 focus:outline-none focus:border-emerald-500"
              />
              <input
                type="tel"
                placeholder="মোবাইল নম্বর (bKash/Phone) *"
                required
                value={clientPhone}
                onChange={(e) => setClientPhone(e.target.value)}
                className="w-full px-3 py-2 rounded-xl bg-slate-900 border border-slate-700 text-white text-xs placeholder:text-slate-500 focus:outline-none focus:border-emerald-500"
              />
              <div className="grid grid-cols-2 gap-2">
                <select
                  value={division}
                  onChange={(e) => setDivision(e.target.value)}
                  className="w-full px-2.5 py-2 rounded-xl bg-slate-900 border border-slate-700 text-white text-[11px] focus:outline-none"
                >
                  {BANGLADESH_DIVISIONS.map(d => <option key={d} value={d}>{d}</option>)}
                </select>
                <select
                  value={district}
                  onChange={(e) => setDistrict(e.target.value)}
                  className="w-full px-2.5 py-2 rounded-xl bg-slate-900 border border-slate-700 text-white text-[11px] focus:outline-none"
                >
                  {BANGLADESH_DISTRICTS.map(d => <option key={d} value={d}>{d}</option>)}
                </select>
              </div>
              <button
                type="submit"
                className="w-full py-3 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-black text-xs shadow-lg transition-all flex items-center justify-center gap-2"
              >
                <span>ফ্রি কোটেশন ও কাস্টম বাজেট জমা দিন</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </form>
          )}

        </div>

      </div>
    </div>
  );
}
