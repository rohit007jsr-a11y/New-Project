'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import PricingCalculator from '@/components/PricingCalculator';
import { INITIAL_WEBSITE_PACKAGES } from '@/lib/data/initialData';
import { Check, ArrowRight, AlertCircle, ShieldCheck } from 'lucide-react';
import { useLanguage } from '@/lib/language-context';

export default function PricingPage() {
  const [darkMode, setDarkMode] = useState(false);
  const { language, t } = useLanguage();
  const isBn = language === 'bn';

  const starterPkg = INITIAL_WEBSITE_PACKAGES[0]; // Online shop starter
  const proPkg = INITIAL_WEBSITE_PACKAGES[1]; // Online shop pro
  const customPkg = INITIAL_WEBSITE_PACKAGES[13]; // Custom Web App

  const comparisonFeatures = [
    '১ বছর ফ্রি ডোমেইন (.com) ও এসএসডি হোস্টিং',
    'মোবাইল-ফ্রেন্ডলি ও রেসপন্সিভ ডিজাইন',
    'বিকাশ, নগদ, রকেট ও ব্যাংক পেমেন্ট সাপোর্ট',
    'ক্যাশ অন ডেলিভারি (COD) পেমেন্ট অপশন',
    'বাংলা কাস্টমার ও এডমিন সাপোর্ট প্যানেল',
    'সার্চ ইঞ্জিন এসইও (Technical SEO Setup)',
    'পণ্য / সার্ভিস আপলোড ও ট্রেইনিং ভিডিও',
    'হোয়াটসঅ্যাপ কাস্টমার চ্যাট বাটন',
    '১০০% ওয়েবসাইট কোড ও ডেটা মালিকানা'
  ];

  return (
    <div className={`min-h-screen font-sans ${darkMode ? 'bg-slate-950 text-slate-100' : 'bg-slate-50 text-slate-900'} transition-colors duration-200`}>
      <Navbar darkMode={darkMode} setDarkMode={setDarkMode} />

      {/* Header Banner */}
      <section className="py-12 bg-gradient-to-b from-emerald-950 via-teal-950 to-slate-900 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-3">
          <span className="text-xs font-bold uppercase tracking-wider text-emerald-400 bg-emerald-950/80 px-3 py-1 rounded-full border border-emerald-800">
            স্বচ্ছ মূল্যমান ও কোনো গোপন চার্জ নেই
          </span>
          <h1 className="text-3xl sm:text-5xl font-black tracking-tight">
            সহজ ও সাশ্রয়ী মূল্য তালিকা (BDT)
          </h1>
          <p className="text-xs sm:text-sm text-slate-300 max-w-2xl mx-auto">
            আপনার ব্যবসার বাজেট অনুযায়ী রেডি প্যাকেজ সিলেক্ট করুন। প্রতিটি প্যাকেজে ডোমেইন, হোস্টিং ও বিকাশ পেমেন্ট সুবিধা অন্তর্ভুক্ত।
          </p>
        </div>
      </section>

      {/* Pricing Disclaimer Note */}
      <section className="py-4 bg-amber-500/10 border-b border-amber-500/20 text-amber-800 dark:text-amber-200 text-xs text-center px-4">
        <div className="max-w-7xl mx-auto flex items-center justify-center gap-2 font-medium">
          <AlertCircle className="w-4 h-4 text-amber-500 shrink-0" />
          <span>
            {t('pricing_calculator_disclaimer', 'এই মূল্য তালিকা আনুমানিক। অতিরিক্ত কাস্টম ফিচার, তৃতীয় পক্ষের সার্ভিস ফি বা কনটেন্ট সার্ভিসের ক্ষেত্রে মূল্য পরিবর্তিত হতে পারে।')}
          </span>
        </div>
      </section>

      {/* STANDARD WEBSITE PACKAGE CARDS */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center max-w-xl mx-auto mb-10">
            <h2 className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white">
              জনপ্রিয় ওয়েবসাইট প্ল্যান সমূহ
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
              সবগুলো প্ল্যানে ১ বছরের ডোমেইন ও হোস্টিং একদম ফ্রি দেওয়া হয়।
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            
            {/* Starter Tier */}
            <div className="bg-white dark:bg-slate-900 rounded-3xl p-8 border border-slate-200 dark:border-slate-800 shadow-sm flex flex-col justify-between hover:border-emerald-500/50 transition-all">
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                  ছোট ব্যবসা ও স্টার্টআপ
                </span>
                <h3 className="text-2xl font-black text-slate-900 dark:text-white mt-1 mb-2">স্টার্টার ই-কমার্স</h3>
                <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed mb-6">
                  নতুন এফ-কমার্স বা অনলাইন শপের জন্য সহজ সমাধান।
                </p>
                <div className="text-3xl font-black text-emerald-600 dark:text-emerald-400 mb-6">
                  ৳৮,৫০-৳১২,০০০ <span className="text-xs font-normal text-slate-400">BDT এককালীন</span>
                </div>

                <ul className="space-y-3 mb-8 border-t border-slate-100 dark:border-slate-800 pt-6 text-xs text-slate-700 dark:text-slate-300 font-medium">
                  <li className="flex items-center gap-2">
                    <Check className="w-4 h-4 text-emerald-500 shrink-0" />
                    <span>১ বছর ফ্রি ডোমেইন ও এসএসডি হোস্টিং</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <Check className="w-4 h-4 text-emerald-500 shrink-0" />
                    <span>৫০টি পর্যন্ত প্রোডাক্ট আপলোড</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <Check className="w-4 h-4 text-emerald-500 shrink-0" />
                    <span>বিকাশ/নগদ ম্যানুয়াল ও সিওডি সিস্টেম</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <Check className="w-4 h-4 text-emerald-500 shrink-0" />
                    <span>১ মাস ফ্রি টেকনিক্যাল সাপোর্ট</span>
                  </li>
                </ul>
              </div>

              <Link
                href="/contact?package=online-shop-website"
                className="w-full py-3 rounded-2xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-900 dark:text-white font-extrabold text-xs text-center transition-colors block"
              >
                স্টার্টার প্ল্যান বুক করুন
              </Link>
            </div>

            {/* Professional Tier (Highlighted) */}
            <div className="bg-gradient-to-b from-emerald-950 to-teal-950 text-white rounded-3xl p-8 border-2 border-emerald-500 shadow-xl flex flex-col justify-between relative transform lg:-translate-y-2">
              <div className="absolute top-4 right-4 bg-amber-400 text-slate-950 font-black text-[10px] uppercase px-2.5 py-1 rounded-full shadow">
                সর্বাধিক জনপ্রিয়
              </div>
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-emerald-300">
                  গ্রোয়িং ব্র্যান্ড
                </span>
                <h3 className="text-2xl font-black text-white mt-1 mb-2">প্রো বিজনেস & ই-কমার্স</h3>
                <p className="text-xs text-slate-300 leading-relaxed mb-6">
                  অটোমেটিক বিকাশ পেমেন্ট গেটওয়ে, কাস্টমার একাউন্ট ও অ্যাডভান্সড ড্যাশবোর্ড সহ।
                </p>
                <div className="text-3xl font-black text-white mb-6">
                  ৳১৮,০০০ <span className="text-xs font-normal text-slate-300">BDT এককালীন</span>
                </div>

                <ul className="space-y-3 mb-8 border-t border-emerald-800/80 pt-6 text-xs text-slate-200 font-medium">
                  <li className="flex items-center gap-2">
                    <Check className="w-4 h-4 text-amber-400 shrink-0" />
                    <span>১ বছর ফ্রি হাই-স্পিড হোস্টিং</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <Check className="w-4 h-4 text-amber-400 shrink-0" />
                    <span>অটোমেটিক বিকাশ, নগদ, রকেট API মার্চেন্ট</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <Check className="w-4 h-4 text-amber-400 shrink-0" />
                    <span>ইনভেন্টরি ও স্টক ম্যানেজমেন্ট ড্যাশবোর্ড</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <Check className="w-4 h-4 text-amber-400 shrink-0" />
                    <span>গুগল অ্যানালিটিক্স ও মেটা পিক্সেল সেটআপ</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <Check className="w-4 h-4 text-amber-400 shrink-0" />
                    <span>৩ মাস ফ্রি টেকনিক্যাল মেইনটেন্যান্স</span>
                  </li>
                </ul>
              </div>

              <Link
                href="/contact?package=online-shop-website"
                className="w-full py-3 rounded-2xl bg-emerald-500 hover:bg-emerald-400 text-white font-black text-xs text-center shadow-lg transition-all block"
              >
                প্রো প্ল্যান সিলেক্ট করুন
              </Link>
            </div>

            {/* Custom / Enterprise Tier */}
            <div className="bg-white dark:bg-slate-900 rounded-3xl p-8 border border-slate-200 dark:border-slate-800 shadow-sm flex flex-col justify-between hover:border-emerald-500/50 transition-all">
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                  কাস্টমার ড্যাশবোর্ড & অ্যাপ
                </span>
                <h3 className="text-2xl font-black text-slate-900 dark:text-white mt-1 mb-2">কাস্টম ওয়েব অ্যাপ্লিকেশন</h3>
                <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed mb-6">
                  মাল্টি-ভেন্ডর মার্কেটপ্লেস, পোর্টাল বা কাস্টম বিজনেস সফটওয়্যার।
                </p>
                <div className="text-3xl font-black text-emerald-600 dark:text-emerald-400 mb-6">
                  ৳৩৫,০০০+ <span className="text-xs font-normal text-slate-400">BDT আলোচনা সাপেক্ষে</span>
                </div>

                <ul className="space-y-3 mb-8 border-t border-slate-100 dark:border-slate-800 pt-6 text-xs text-slate-700 dark:text-slate-300 font-medium">
                  <li className="flex items-center gap-2">
                    <Check className="w-4 h-4 text-emerald-500 shrink-0" />
                    <span>আনলিমিটেড কাস্টম পেজ ও ডেটাবেস</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <Check className="w-4 h-4 text-emerald-500 shrink-0" />
                    <span>কাস্টমার ও এডমিন রোল রোল-ভিত্তিক এক্সেস</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <Check className="w-4 h-4 text-emerald-500 shrink-0" />
                    <span>ডেডিকেটেড ডেভেলপমেন্ট ও সাপোর্ট টিম</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <Check className="w-4 h-4 text-emerald-500 shrink-0" />
                    <span>৬ মাস ফ্রি গ্যারান্টি মেইনটেন্যান্স</span>
                  </li>
                </ul>
              </div>

              <Link
                href="/contact?package=custom-web-application"
                className="w-full py-3 rounded-2xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-900 dark:text-white font-extrabold text-xs text-center transition-colors block"
              >
                কাস্টম কোটেশন চান
              </Link>
            </div>

          </div>

        </div>
      </section>

      {/* FEATURE COMPARISON MATRIX TABLE */}
      <section className="py-16 bg-white dark:bg-slate-900 border-t border-slate-200 dark:border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center max-w-xl mx-auto mb-12">
            <h2 className="text-2xl font-black text-slate-900 dark:text-white">
              ফিচার তুলনা তালিকা
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
              একনজরে আমাদের প্রতিটি প্যাকেজের সুবিধা ও ফিচারসমূহ।
            </p>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs border-collapse">
              <thead>
                <tr className="border-b border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/50">
                  <th className="p-4 font-bold text-slate-900 dark:text-white">ফিচারের বিবরণ</th>
                  <th className="p-4 font-bold text-slate-900 dark:text-white text-center">স্টার্টার (৳৮,৫০)</th>
                  <th className="p-4 font-bold text-emerald-600 dark:text-emerald-400 text-center">প্রো (৳১৮,০০০)</th>
                  <th className="p-4 font-bold text-slate-900 dark:text-white text-center">কাস্টম (৳৩৫,০০০+)</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                {comparisonFeatures.map((feat, idx) => (
                  <tr key={idx} className="hover:bg-slate-50/50 dark:hover:bg-slate-800/30">
                    <td className="p-4 font-medium text-slate-800 dark:text-slate-200">{feat}</td>
                    <td className="p-4 text-center">
                      {idx < 6 ? <Check className="w-4 h-4 text-emerald-500 mx-auto" /> : <span className="text-slate-300">—</span>}
                    </td>
                    <td className="p-4 text-center bg-emerald-50/20 dark:bg-emerald-950/20">
                      <Check className="w-4 h-4 text-emerald-500 mx-auto" />
                    </td>
                    <td className="p-4 text-center">
                      <Check className="w-4 h-4 text-emerald-500 mx-auto" />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

        </div>
      </section>

      {/* CALCULATOR EMBED */}
      <section className="py-16 bg-slate-50 dark:bg-slate-950">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <PricingCalculator />
        </div>
      </section>

      <Footer />
    </div>
  );
}
