'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import ServiceCard from '@/components/ServiceCard';
import ServiceDetailModal from '@/components/ServiceDetailModal';
import AIBriefModal from '@/components/AIBriefModal';
import PricingCalculator from '@/components/PricingCalculator';
import BusinessCategorySelector from '@/components/BusinessCategorySelector';
import { INITIAL_WEBSITE_PACKAGES, INITIAL_FAQS } from '@/lib/data/initialData';
import { WebsitePackage } from '@/types';
import { useLanguage } from '@/lib/language-context';
import { 
  Building2, 
  ArrowRight, 
  CheckCircle2, 
  Sparkles, 
  ShieldCheck, 
  Clock, 
  ChevronDown, 
  PhoneCall,
  MessageCircle,
  HelpCircle
} from 'lucide-react';

export default function HomePage() {
  const [darkMode, setDarkMode] = useState(false);
  const [selectedPackage, setSelectedPackage] = useState<WebsitePackage | null>(null);
  const [aiBriefOpen, setAiBriefOpen] = useState(false);
  const [selectedFaq, setSelectedFaq] = useState<string | null>(null);
  const [selectedCategory, setSelectedCategory] = useState('online_shop');
  const { language, t } = useLanguage();
  const isBn = language === 'bn';

  const handleRequestQuote = (pkg: WebsitePackage) => {
    window.location.href = `/contact?package=${encodeURIComponent(pkg.slug)}`;
  };

  // Filter packages based on selected Business Category slug
  const categoryMap: Record<string, string> = {
    'online_shop': 'online-shop-website',
    'restaurant': 'restaurant-website',
    'coaching': 'coaching-center-website',
    'doctor': 'doctor-clinic-website',
    'freelancer': 'freelancer-portfolio-website',
    'travel': 'travel-agency-website',
    'realestate': 'real-estate-website',
    'local_service': 'local-service-website',
    'ngo': 'ngo-community-website',
    'custom': 'custom-web-application',
  };

  const targetSlug = categoryMap[selectedCategory] || 'online-shop-website';
  const filteredPackages = INITIAL_WEBSITE_PACKAGES.filter(p => p.slug === targetSlug);
  const displayedPackages = filteredPackages.length > 0 ? filteredPackages : INITIAL_WEBSITE_PACKAGES.slice(0, 3);

  return (
    <div className={`min-h-screen font-sans ${darkMode ? 'bg-slate-950 text-slate-100' : 'bg-slate-50 text-slate-900'} transition-colors duration-200`}>
      {/* Navigation Header */}
      <Navbar 
        darkMode={darkMode} 
        setDarkMode={setDarkMode} 
        onOpenAIBrief={() => setAiBriefOpen(true)}
      />

      {/* HERO SECTION */}
      <section className="relative overflow-hidden pt-12 pb-16 lg:pt-20 lg:pb-24 border-b border-slate-200 dark:border-slate-800">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-7xl h-full bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-emerald-500/10 via-teal-500/5 to-transparent pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <div className="text-center max-w-3xl mx-auto space-y-6">
            
            {/* Tagline Badge */}
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-emerald-50 dark:bg-emerald-950/80 border border-emerald-200 dark:border-emerald-800 text-emerald-700 dark:text-emerald-400 text-xs font-bold uppercase tracking-wider shadow-sm">
              <Sparkles className="w-3.5 h-3.5 text-emerald-500" />
              <span>{t('hero_badge', 'বাংলাদেশি ব্যবসার জন্য ১ নম্বর রেডি ওয়েবসাইট প্ল্যাটফর্ম')}</span>
            </div>

            {/* Headline */}
            <h1 className="text-3xl sm:text-5xl lg:text-6xl font-black tracking-tight text-slate-900 dark:text-white leading-[1.2]">
              {isBn ? 'বাংলাদেশের ব্যবসার জন্য ' : 'Professional websites for '}
              <span className="bg-clip-text text-transparent bg-gradient-to-r from-emerald-600 via-teal-600 to-emerald-800 dark:from-emerald-400 dark:via-teal-300 dark:to-white">
                {isBn ? 'সহজ, সাশ্রয়ী ও পেশাদার ওয়েবসাইট' : 'Bangladeshi businesses'}
              </span>
            </h1>

            {/* Tagline / Description */}
            <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed max-w-2xl mx-auto font-medium">
              {t('brand_tagline', 'বাংলাদেশের ব্যবসার জন্য সহজ, সাশ্রয়ী ও পেশাদার ওয়েবসাইট।')} অনলাইন শপ, রেস্টুরেন্ট, কোচিং সেন্টার, ডাক্তার, ট্রাভেল ও লোকাল উদ্যোক্তাদের জন্য ডোমেইন, হোস্টিং ও বিকাশ পেমেন্ট ইন্টিগ্রেশন সহ সম্পূর্ণ ওয়েবসাইট প্যাকেজ।
            </p>

            {/* Primary Action CTAs */}
            <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-3">
              <Link
                href="/services"
                className="w-full sm:w-auto px-8 py-3.5 rounded-2xl bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold text-sm shadow-xl shadow-emerald-500/25 transition-all hover:translate-y-[-1px] flex items-center justify-center gap-2"
              >
                <span>ওয়েবসাইট প্যাকেজ দেখুন</span>
                <ArrowRight className="w-4 h-4" />
              </Link>

              <a
                href="https://wa.me/8801700000000?text=%E0%A6%B9%E0%A6%AE%E0%A6%BF%20%E0%A6%93%E0%A6%AF%E0%A6%BC%E0%A7%87%E0%A6%AC%E0%A6%B8%E0%A6%BE%E0%A6%84%E0%A6%9F%20%E0%A6%AA%E0%A7%8D%E0%A6%AF%E0%A6%BE%E0%A6%95%E0%A7%87%E0%A6%9C%20%E0%A6%B8%E0%A6%AE%E0%A7%8D%E0%A6%AA%E0%A6%B0%E0%A7%8D%E0%A6%95%E0%A7%87%20%E0%A6%95%E0%A6%A5%E0%A6%BE%20%E0%A6%AC%E0%A6%B2%E0%A6%A4%E0%A7%87%20%E0%A6%9A%E0%A6%BE%E0%A6%82"
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto px-8 py-3.5 rounded-2xl bg-white dark:bg-slate-900 text-slate-800 dark:text-slate-200 font-bold text-sm border border-slate-200 dark:border-slate-800 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors flex items-center justify-center gap-2"
              >
                <MessageCircle className="w-4 h-4 text-emerald-600" />
                <span>WhatsApp এ সরাসরি কথা বলুন</span>
              </a>
            </div>

            {/* Trust Indicators for Bangladesh Market */}
            <div className="pt-8 grid grid-cols-2 sm:grid-cols-4 gap-4 text-left border-t border-slate-200/60 dark:border-slate-800/60 mt-8">
              <div className="flex items-center gap-2 text-xs">
                <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
                <span className="font-bold text-slate-700 dark:text-slate-300">১ বছর ডোমেইন ও হোস্টিং ফ্রি</span>
              </div>
              <div className="flex items-center gap-2 text-xs">
                <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
                <span className="font-bold text-slate-700 dark:text-slate-300">বিকাশ / নগদ / ক্যাশ অন ডেলিভারি</span>
              </div>
              <div className="flex items-center gap-2 text-xs">
                <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
                <span className="font-bold text-slate-700 dark:text-slate-300">বাংলা সাপোর্ট ও ট্রেইনিং</span>
              </div>
              <div className="flex items-center gap-2 text-xs">
                <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
                <span className="font-bold text-slate-700 dark:text-slate-300">কাস্টমার পোর্টাল ও ড্যাশবোর্ড</span>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* BUSINESS CATEGORY SELECTOR */}
      <section className="py-16 bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <BusinessCategorySelector
            selectedCategory={selectedCategory}
            onSelectCategory={(catId) => setSelectedCategory(catId)}
          />
        </div>
      </section>

      {/* FEATURED WEBSITE PACKAGES FOR SELECTED CATEGORY */}
      <section className="py-16 bg-slate-50 dark:bg-slate-950 border-b border-slate-200 dark:border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
            <div>
              <span className="text-xs font-black uppercase tracking-wider text-emerald-600 dark:text-emerald-400 block mb-1">
                প্রস্তুতকৃত সমাধান
              </span>
              <h2 className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white">
                ওয়েবসাইট প্যাকেজ ও নির্ধারিত মূল্য (BDT)
              </h2>
            </div>
            <Link
              href="/services"
              className="inline-flex items-center gap-1.5 text-xs font-bold text-emerald-600 dark:text-emerald-400 hover:underline"
            >
              <span>সকল ১৪টি প্যাকেজ একসাথে দেখুন</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {displayedPackages.map((pkg) => (
              <ServiceCard
                key={pkg.id}
                packageData={pkg}
                onViewDetails={(p) => setSelectedPackage(p)}
                onRequestQuote={(p) => handleRequestQuote(p)}
              />
            ))}
          </div>

        </div>
      </section>

      {/* HOW IT WORKS Workflow SECTION */}
      <section className="py-16 bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center max-w-xl mx-auto mb-12">
            <span className="text-xs font-black uppercase tracking-wider text-emerald-600 dark:text-emerald-400 block mb-1">
              সহজ প্রক্রিয়া
            </span>
            <h2 className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white">
              কীভাবে আপনার ওয়েবসাইট তৈরি হয়?
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
            {[
              { step: '০১', title: 'প্যাকেজ বাছাই', desc: 'আপনার ব্যবসার জন্য উপযুক্ত ওয়েবসাইট প্যাকেজ বেছে নিন।' },
              { step: '০২', title: 'তথ্য ও কনটেন্ট', desc: 'লোগো, প্রোডাক্ট তালিকা বা চেম্বারের সময়সূচী আমাদের পাঠান।' },
              { step: '০৩', title: '৫০% অগ্রিম পেমেন্ট', desc: 'বিকাশ, নগদ বা ব্যাংক অ্যাকাউন্টে ৫০% পেমেন্ট দিয়ে প্রজেক্ট শুরু করুন।' },
              { step: '০৪', title: 'ডোমেইন ও কোডিং', desc: '৩ থেকে ৭ দিনের মধ্যে আপনার ওয়েবসাইটের কোডিং ও ডোমেইন সেটআপ সম্পন্ন হবে।' },
              { step: '০৫', title: 'লাইভ ও ট্রেনিং', desc: 'সম্পূর্ণ ওয়েবসাইট চেক করার পর লাইভ করে আপনাকে ব্যবহারের ট্রেইনিং দেওয়া হবে।' }
            ].map((st, i) => (
              <div key={i} className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/40 border border-slate-200 dark:border-slate-800 space-y-2">
                <span className="text-xs font-black text-emerald-700 dark:text-emerald-300 bg-emerald-100 dark:bg-emerald-950 px-2 py-0.5 rounded">
                  ধাপ {st.step}
                </span>
                <h4 className="text-sm font-bold text-slate-900 dark:text-white">{st.title}</h4>
                <p className="text-[11px] text-slate-600 dark:text-slate-400 leading-relaxed">{st.desc}</p>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* INTERACTIVE BDT PRICING CALCULATOR */}
      <section className="py-16 bg-slate-50 dark:bg-slate-950 border-b border-slate-200 dark:border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <PricingCalculator />
        </div>
      </section>

      {/* FAQ ACCORDION SECTION */}
      <section className="py-16 bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center mb-10">
            <span className="text-xs font-black uppercase tracking-wider text-emerald-600 dark:text-emerald-400 block mb-1">
              সাধারণ প্রশ্নাবলী
            </span>
            <h2 className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white">
              সচরাচর জিজ্ঞাসিত প্রশ্ন (FAQ)
            </h2>
          </div>

          <div className="space-y-3">
            {INITIAL_FAQS.map((faq) => {
              const isOpen = selectedFaq === faq.id;
              const question = isBn ? (faq.question_bn || faq.question) : (faq.question_en || faq.question);
              const answer = isBn ? (faq.answer_bn || faq.answer) : (faq.answer_en || faq.answer);

              return (
                <div
                  key={faq.id}
                  className="rounded-2xl border border-slate-200 dark:border-slate-800 overflow-hidden bg-slate-50 dark:bg-slate-800/40"
                >
                  <button
                    onClick={() => setSelectedFaq(isOpen ? null : faq.id)}
                    className="w-full text-left p-4 font-bold text-xs sm:text-sm text-slate-900 dark:text-white flex items-center justify-between gap-2"
                  >
                    <span>{question}</span>
                    <ChevronDown className={`w-4 h-4 text-slate-400 transition-transform ${isOpen ? 'rotate-180' : ''}`} />
                  </button>

                  {isOpen && (
                    <div className="px-4 pb-4 text-xs text-slate-600 dark:text-slate-300 leading-relaxed border-t border-slate-200/50 dark:border-slate-700/50 pt-3">
                      {answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>

        </div>
      </section>

      {/* FINAL CALL TO ACTION */}
      <section className="py-16 bg-gradient-to-r from-emerald-950 via-teal-950 to-slate-900 text-white">
        <div className="max-w-5xl mx-auto px-4 text-center space-y-6">
          <h2 className="text-3xl sm:text-4xl font-black">
            আজই আপনার ব্যবসার জন্য ডিজিটাল উপস্থিতি তৈরি করুন!
          </h2>
          <p className="text-xs sm:text-sm text-slate-300 max-w-xl mx-auto leading-relaxed">
            বিনামূল্যে পরামর্শ নিতে আমাদের সাথে যোগাযোগ করুন বা পছন্দমত প্যাকেজ সিলেক্ট করে ফ্রি কোটেশন নিন।
          </p>
          <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              href="/contact"
              className="px-8 py-3.5 rounded-2xl bg-emerald-600 hover:bg-emerald-500 text-white font-black text-sm shadow-xl transition-all flex items-center justify-center gap-2"
            >
              <span>কোটেশন নিন</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              href="/pricing"
              className="px-8 py-3.5 rounded-2xl bg-slate-800 hover:bg-slate-700 text-slate-200 font-bold text-sm border border-slate-700"
            >
              সকল প্যাকেজের তালিকা
            </Link>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <Footer />

      {/* MODALS */}
      {selectedPackage && (
        <ServiceDetailModal
          packageData={selectedPackage}
          onClose={() => setSelectedPackage(null)}
          onRequestQuoteWithPackage={handleRequestQuote}
        />
      )}

      {aiBriefOpen && (
        <AIBriefModal
          isOpen={aiBriefOpen}
          onClose={() => setAiBriefOpen(false)}
        />
      )}
    </div>
  );
}
