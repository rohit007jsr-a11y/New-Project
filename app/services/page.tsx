'use client';

import React, { useState } from 'react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import ServiceCard from '@/components/ServiceCard';
import ServiceDetailModal from '@/components/ServiceDetailModal';
import { INITIAL_WEBSITE_PACKAGES, ADDITIONAL_AGENCY_SERVICES } from '@/lib/data/initialData';
import { WebsitePackage } from '@/types';
import { useLanguage } from '@/lib/language-context';
import { 
  CreditCard, 
  Server, 
  Palette, 
  Search, 
  Zap, 
  Smartphone, 
  LayoutDashboard, 
  Link as LinkIcon, 
  ShieldCheck, 
  Lock, 
  Headphones, 
  FileText, 
  BarChart3,
  CheckCircle2,
  Filter
} from 'lucide-react';

const ADDITIONAL_ICONS: Record<string, React.ReactNode> = {
  CreditCard: <CreditCard className="w-5 h-5 text-emerald-500" />,
  Server: <Server className="w-5 h-5 text-teal-500" />,
  Palette: <Palette className="w-5 h-5 text-purple-500" />,
  Search: <Search className="w-5 h-5 text-emerald-500" />,
  Zap: <Zap className="w-5 h-5 text-amber-500" />,
  Smartphone: <Smartphone className="w-5 h-5 text-cyan-500" />,
  LayoutDashboard: <LayoutDashboard className="w-5 h-5 text-emerald-600" />,
  Link: <LinkIcon className="w-5 h-5 text-rose-500" />,
  ShieldCheck: <ShieldCheck className="w-5 h-5 text-emerald-600" />,
  Lock: <Lock className="w-5 h-5 text-indigo-600" />,
  Headphones: <Headphones className="w-5 h-5 text-violet-500" />,
  FileText: <FileText className="w-5 h-5 text-teal-500" />,
  BarChart3: <BarChart3 className="w-5 h-5 text-amber-600" />,
};

export default function ServicesPage() {
  const [darkMode, setDarkMode] = useState(false);
  const [activeFilter, setActiveFilter] = useState<string>('all');
  const [selectedPackage, setSelectedPackage] = useState<WebsitePackage | null>(null);
  const { language, t } = useLanguage();
  const isBn = language === 'bn';

  const handleRequestQuote = (pkg: WebsitePackage) => {
    window.location.href = `/contact?package=${encodeURIComponent(pkg.slug)}`;
  };

  const filteredPackages = activeFilter === 'all'
    ? INITIAL_WEBSITE_PACKAGES
    : INITIAL_WEBSITE_PACKAGES.filter(s => s.category === activeFilter);

  const filters = [
    { label: isBn ? 'সকল প্যাকেজ' : 'All Packages', value: 'all' },
    { label: isBn ? 'ই-কমার্স' : 'E-commerce', value: 'ecommerce' },
    { label: isBn ? 'সার্ভিস ও বিজনেস' : 'Business', value: 'business' },
    { label: isBn ? 'শিক্ষা' : 'Education', value: 'education' },
    { label: isBn ? 'স্বাস্থ্য ও ডাক্তার' : 'Healthcare', value: 'healthcare' },
    { label: isBn ? 'পোর্টফোলিও' : 'Portfolio', value: 'portfolio' },
    { label: isBn ? 'রিয়েল এস্টেট' : 'Real Estate', value: 'realestate' },
    { label: isBn ? 'ট্রাভেল' : 'Travel', value: 'travel' },
    { label: isBn ? 'কাস্টম অ্যাপ' : 'Custom App', value: 'custom' },
  ];

  return (
    <div className={`min-h-screen font-sans ${darkMode ? 'bg-slate-950 text-slate-100' : 'bg-slate-50 text-slate-900'} transition-colors duration-200`}>
      <Navbar darkMode={darkMode} setDarkMode={setDarkMode} />

      {/* Header Banner */}
      <section className="py-12 bg-gradient-to-b from-emerald-950 via-teal-950 to-slate-900 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-3">
          <span className="text-xs font-bold uppercase tracking-wider text-emerald-400 bg-emerald-950/80 px-3 py-1 rounded-full border border-emerald-800">
            বাংলাদেশে ১ নম্বর রেডি ওয়েবসাইট প্যাকেজ ক্যাটালগ
          </span>
          <h1 className="text-3xl sm:text-5xl font-black tracking-tight">
            ওয়েবসাইট প্যাকেজ ও ক্যাটাগরি সমূহ (BDT)
          </h1>
          <p className="text-xs sm:text-sm text-slate-300 max-w-2xl mx-auto">
            অনলাইন শপ, রেস্টুরেন্ট, কোচিং সেন্টার, ডাক্তার চেম্বার, ট্রাভেল এজেন্সি, রিয়েল এস্টেট ও লোকাল ব্যবসার জন্য সম্পূর্ণ রেডি প্যাকেজ।
          </p>
        </div>
      </section>

      {/* Category Filter Bar */}
      <section className="py-4 bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800 sticky top-16 z-30 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none">
            <span className="text-xs font-extrabold text-slate-400 uppercase mr-2 flex items-center gap-1 shrink-0">
              <Filter className="w-3.5 h-3.5 text-emerald-500" />
              ফিল্টার:
            </span>
            {filters.map((f) => (
              <button
                key={f.value}
                onClick={() => setActiveFilter(f.value)}
                className={`px-3.5 py-1.5 rounded-xl text-xs font-extrabold shrink-0 transition-all ${
                  activeFilter === f.value
                    ? 'bg-emerald-600 text-white shadow-sm'
                    : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700'
                }`}
              >
                {f.label}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* WEBSITE PACKAGES GRID */}
      <section className="py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredPackages.map((pkg) => (
              <div id={pkg.slug} key={pkg.id}>
                <ServiceCard
                  packageData={pkg}
                  onViewDetails={(p) => setSelectedPackage(p)}
                  onRequestQuote={(p) => handleRequestQuote(p)}
                />
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* ADDITIONAL TECHNICAL SERVICES */}
      <section className="py-16 bg-white dark:bg-slate-900 border-t border-slate-200 dark:border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="text-xs font-black uppercase tracking-wider text-emerald-600 dark:text-emerald-400 block mb-1">
              অতিরিক্ত টেকনিক্যাল সার্ভিস
            </span>
            <h2 className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white">
              প্রয়োজনীয় অতিরিক্ত সেবা ও ব্যাকআপ সাপোর্ট
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-2">
              আপনার ওয়েবসাইটের সাথে বিকাশ পেমেন্ট ইন্টিগ্রেশন, কাস্টম ব্যাকআপ, স্পিড অপটিমাইজেশন ও অ্যাপ ডেভেলপমেন্ট সাপোর্ট নিন।
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {ADDITIONAL_AGENCY_SERVICES.map((add, idx) => (
              <div
                key={idx}
                className="p-4 rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/40 space-y-2 hover:border-emerald-500/50 transition-colors"
              >
                <div className="w-9 h-9 rounded-xl bg-white dark:bg-slate-800 flex items-center justify-center border border-slate-200/50 dark:border-slate-700">
                  {ADDITIONAL_ICONS[add.icon] || <CheckCircle2 className="w-5 h-5 text-emerald-500" />}
                </div>
                <h4 className="text-xs font-bold text-slate-900 dark:text-white">
                  {isBn ? add.name_bn : add.name}
                </h4>
                <p className="text-[11px] text-slate-600 dark:text-slate-400 leading-relaxed">
                  {isBn ? add.description_bn : add.description}
                </p>
              </div>
            ))}
          </div>

        </div>
      </section>

      <Footer />

      {selectedPackage && (
        <ServiceDetailModal
          packageData={selectedPackage}
          onClose={() => setSelectedPackage(null)}
          onRequestQuoteWithPackage={handleRequestQuote}
        />
      )}
    </div>
  );
}
