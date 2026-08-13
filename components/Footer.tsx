'use client';

import React from 'react';
import Link from 'next/link';
import { Building2, Mail, Phone, MapPin, ShieldCheck, MessageCircle, CreditCard } from 'lucide-react';
import { useLanguage } from '@/lib/language-context';

export default function Footer() {
  const { t } = useLanguage();

  const websiteCategories = [
    { name_bn: 'অনলাইন শপ / ই-কমার্স', name_en: 'Online Shop / E-commerce', href: '/services#online-shop-website' },
    { name_bn: 'রেস্টুরেন্ট ও ক্যাফে', name_en: 'Restaurant & Cafe', href: '/services#restaurant-website' },
    { name_bn: 'কোচিং সেন্টার ও অনলাইন ক্লাস', name_en: 'Coaching Center', href: '/services#coaching-center-website' },
    { name_bn: 'ডাক্তার ও ক্লিনিক', name_en: 'Doctor & Clinic', href: '/services#doctor-clinic-website' },
    { name_bn: 'ফ্রিল্যান্সার পোর্টফোলিও', name_en: 'Freelancer Portfolio', href: '/services#freelancer-portfolio-website' },
    { name_bn: 'রিয়েল এস্টেট প্রপার্টি', name_en: 'Real Estate Portal', href: '/services#real-estate-website' },
    { name_bn: 'ট্রাভেল ও উমরাহ সংস্থা', name_en: 'Travel Agency', href: '/services#travel-agency-website' },
    { name_bn: 'স্কুল ও শিক্ষা প্রতিষ্ঠান', name_en: 'School & Institute', href: '/services#school-education-website' },
    { name_bn: 'এনজিও ও চ্যারিটি', name_en: 'NGO & Community', href: '/services#ngo-community-website' },
    { name_bn: 'কাস্টম ওয়েব অ্যাপ্লিকেশন', name_en: 'Custom Web Application', href: '/services#custom-web-application' },
  ];

  return (
    <footer className="bg-slate-950 text-slate-300 pt-16 pb-12 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 pb-12 border-b border-slate-800">
          
          {/* Brand Column */}
          <div className="lg:col-span-2 space-y-4">
            <Link href="/" className="flex items-center gap-2.5">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-emerald-500 to-teal-700 flex items-center justify-center text-white shadow-lg shadow-emerald-500/20">
                <Building2 className="w-5 h-5" />
              </div>
              <div>
                <span className="font-extrabold text-xl tracking-tight text-white">
                  পার্টনারহাব বাংলাদেশ
                </span>
                <span className="text-[11px] font-semibold block text-emerald-400 tracking-wider uppercase -mt-1">
                  PartnerHub Bangladesh
                </span>
              </div>
            </Link>
            <p className="text-xs sm:text-sm text-slate-400 leading-relaxed max-w-sm">
              {t('brand_tagline', 'বাংলাদেশের ব্যবসার জন্য সহজ, সাশ্রয়ী ও পেশাদার ওয়েবসাইট।')} আমরা অনলাইন শপ, রেস্টুরেন্ট, কোচিং সেন্টার, ডাক্তার, ট্রাভেল ও লোকাল ব্যবসার জন্য আধুনিক ওয়েবসাইট তৈরি ও পরিচালনা করি।
            </p>

            <div className="pt-2 text-xs text-slate-400 space-y-2">
              <div className="flex items-center gap-2">
                <MapPin className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>গুলশান-২, ঢাকা ১২১২, বাংলাদেশ (Gulshan-2, Dhaka, Bangladesh)</span>
              </div>
              <div className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>support@partnerhub.bd</span>
              </div>
              <div className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>+৮৮০ ১৭০০-০০০০০০ (হেল্পলাইন ও WhatsApp)</span>
              </div>
            </div>

            {/* Local Payment Methods Badge Bar */}
            <div className="pt-3">
              <span className="text-[10px] font-bold uppercase text-slate-400 block mb-2">
                সমর্থিত পেমেন্ট মাধ্যম:
              </span>
              <div className="flex flex-wrap items-center gap-2 text-[11px] font-bold">
                <span className="bg-pink-950/80 text-pink-400 border border-pink-800/60 px-2 py-0.5 rounded">bKash বিকাশ</span>
                <span className="bg-orange-950/80 text-orange-400 border border-orange-800/60 px-2 py-0.5 rounded">Nagad নগদ</span>
                <span className="bg-purple-950/80 text-purple-400 border border-purple-800/60 px-2 py-0.5 rounded">Rocket রকেট</span>
                <span className="bg-blue-950/80 text-blue-400 border border-blue-800/60 px-2 py-0.5 rounded">SSLCOMMERZ</span>
                <span className="bg-slate-800 text-slate-300 border border-slate-700 px-2 py-0.5 rounded">ক্যাশ অন ডেলিভারি</span>
              </div>
            </div>
          </div>

          {/* Website Packages */}
          <div>
            <h3 className="text-xs font-bold text-white uppercase tracking-wider mb-4 border-l-2 border-emerald-500 pl-2">
              জনপ্রিয় প্যাকেজ
            </h3>
            <ul className="space-y-2 text-xs">
              {websiteCategories.slice(0, 5).map((cat) => (
                <li key={cat.name_bn}>
                  <Link href={cat.href} className="hover:text-emerald-400 transition-colors">
                    {cat.name_bn}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-xs font-bold text-white uppercase tracking-wider mb-4 border-l-2 border-teal-500 pl-2">
              অন্যান্য সমাধান
            </h3>
            <ul className="space-y-2 text-xs">
              {websiteCategories.slice(5, 10).map((cat) => (
                <li key={cat.name_bn}>
                  <Link href={cat.href} className="hover:text-emerald-400 transition-colors">
                    {cat.name_bn}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Quick Nav & Legal */}
          <div>
            <h3 className="text-xs font-bold text-white uppercase tracking-wider mb-4 border-l-2 border-indigo-500 pl-2">
              নেভিগেশন ও লিগ্যাল
            </h3>
            <ul className="space-y-2 text-xs">
              <li><Link href="/about" className="hover:text-emerald-400 transition-colors">আমাদের সম্পর্কে</Link></li>
              <li><Link href="/pricing" className="hover:text-emerald-400 transition-colors">প্রাইসিং ও পেমেন্ট</Link></li>
              <li><Link href="/contact" className="hover:text-emerald-400 transition-colors">ফ্রি কোটেশন নিন</Link></li>
              <li><Link href="/dashboard" className="hover:text-emerald-400 transition-colors">কাস্টমার ড্যাশবোর্ড</Link></li>
              <li><Link href="/admin" className="hover:text-emerald-400 transition-colors">অ্যাডমিন প্যানেল</Link></li>
              <li><Link href="/privacy" className="hover:text-emerald-400 transition-colors">প্রাইভেসি পলিসি</Link></li>
              <li><Link href="/terms" className="hover:text-emerald-400 transition-colors">টার্মস অব সার্ভিস</Link></li>
              <li><Link href="/refunds" className="hover:text-emerald-400 transition-colors">রিফান্ড পলিসি</Link></li>
            </ul>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="pt-8 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <div>
            © {new Date().getFullYear()} PartnerHub Bangladesh. সর্বস্বত্ব সংরক্ষিত। আপনার ব্যবসার নির্ভরযোগ্য ডিজিটাল পার্টনার।
          </div>
          <div className="flex items-center gap-4">
            <span className="inline-flex items-center gap-1 text-slate-400">
              <ShieldCheck className="w-4 h-4 text-emerald-400" />
              <span>১০০% বিডিটি মূল্য ও সিকিউরড গেটওয়ে</span>
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}
