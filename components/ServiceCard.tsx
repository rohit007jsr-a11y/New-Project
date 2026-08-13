'use client';

import React from 'react';
import { WebsitePackage } from '@/types';
import { useLanguage } from '@/lib/language-context';
import { 
  ShoppingBag, 
  Building2, 
  CheckCircle2, 
  Clock, 
  ArrowRight,
  ShieldCheck,
  Smartphone,
  MessageCircle
} from 'lucide-react';

interface ServiceCardProps {
  packageData: WebsitePackage;
  onViewDetails: (pkg: WebsitePackage) => void;
  onRequestQuote: (pkg: WebsitePackage) => void;
}

export default function ServiceCard({ packageData, onViewDetails, onRequestQuote }: ServiceCardProps) {
  const { language } = useLanguage();
  const isBn = language === 'bn';

  const name = isBn ? packageData.name_bn : packageData.name_en;
  const description = isBn ? packageData.description_bn : packageData.description_en;
  const idealCustomer = isBn ? packageData.ideal_customer_bn : packageData.ideal_customer_en;
  const features = isBn ? packageData.features_bn : packageData.features_en;
  const delivery = isBn ? packageData.delivery_estimate_bn : packageData.delivery_estimate_en;
  const hosting = isBn ? packageData.hosting_option_bn : packageData.hosting_option_en;

  return (
    <div className="group relative bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-6 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between hover:border-emerald-500/50">
      <div>
        {/* Top Badges */}
        <div className="flex items-center justify-between mb-4">
          <div className="w-10 h-10 rounded-xl bg-emerald-100 dark:bg-emerald-950/80 text-emerald-600 dark:text-emerald-400 flex items-center justify-center font-bold">
            <Building2 className="w-5 h-5" />
          </div>
          <span className="text-[11px] font-extrabold uppercase tracking-wider px-2.5 py-1 rounded-full bg-emerald-50 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-400 border border-emerald-200 dark:border-emerald-800">
            {packageData.category.toUpperCase()}
          </span>
        </div>

        {/* Title */}
        <h3 className="text-base sm:text-lg font-extrabold text-slate-900 dark:text-white mb-2 group-hover:text-emerald-600 dark:group-hover:text-emerald-400 transition-colors">
          {name}
        </h3>

        {/* Description */}
        <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed mb-3">
          {description}
        </p>

        {/* Ideal Customer */}
        <div className="mb-4 text-[11px] text-slate-600 dark:text-slate-300 bg-slate-50 dark:bg-slate-800/60 p-2.5 rounded-xl border border-slate-100 dark:border-slate-800 space-y-1">
          <span className="font-bold text-slate-800 dark:text-slate-200 block">উপযোগী (Ideal for):</span>
          <span>{idealCustomer}</span>
        </div>

        {/* Key Specifications Badges */}
        <div className="flex flex-wrap gap-1.5 mb-4">
          <span className="text-[10px] font-bold bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 px-2 py-0.5 rounded">
            {packageData.pages_count} পেজ
          </span>
          {packageData.has_admin_panel && (
            <span className="text-[10px] font-bold bg-emerald-100 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-300 px-2 py-0.5 rounded">
              অ্যাডমিন প্যানেল
            </span>
          )}
          {packageData.includes_online_shop && (
            <span className="text-[10px] font-bold bg-blue-100 dark:bg-blue-950 text-blue-700 dark:text-blue-300 px-2 py-0.5 rounded">
              ই-কমার্স ও পেমেন্ট
            </span>
          )}
          <span className="text-[10px] font-bold bg-purple-100 dark:bg-purple-950 text-purple-700 dark:text-purple-300 px-2 py-0.5 rounded">
            ১ বছর ডোমেইন ও হোস্টিং
          </span>
        </div>

        {/* Features List */}
        <ul className="space-y-1.5 mb-6">
          {features.slice(0, 4).map((feat, idx) => (
            <li key={idx} className="flex items-start gap-2 text-xs text-slate-700 dark:text-slate-300">
              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500 shrink-0 mt-0.5" />
              <span>{feat}</span>
            </li>
          ))}
        </ul>
      </div>

      {/* Pricing & CTA */}
      <div className="pt-4 border-t border-slate-100 dark:border-slate-800 space-y-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-1.5 text-xs text-slate-500 dark:text-slate-400">
            <Clock className="w-3.5 h-3.5 text-emerald-500" />
            <span className="font-medium">{delivery} ডেলিভারি</span>
          </div>

          <div className="text-right">
            <span className="text-[10px] text-slate-400 block uppercase font-bold">এককালীন মূল্য</span>
            <span className="text-lg font-black text-emerald-600 dark:text-emerald-400">
              ৳{packageData.one_time_price_bdt.toLocaleString('en-US')}
            </span>
            <span className="text-[10px] text-slate-400 block">
              + ৳{packageData.monthly_price_bdt}/মাস মেইনটেন্যান্স
            </span>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-2 pt-1">
          <button
            onClick={() => onViewDetails(packageData)}
            className="w-full py-2 px-3 rounded-xl text-xs font-bold bg-slate-100 dark:bg-slate-800 text-slate-800 dark:text-slate-200 hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors"
          >
            বিস্তারিত দেখুন
          </button>
          <button
            onClick={() => onRequestQuote(packageData)}
            className="w-full py-2 px-3 rounded-xl text-xs font-black bg-emerald-600 text-white hover:bg-emerald-700 transition-colors flex items-center justify-center gap-1 shadow-md shadow-emerald-500/20"
          >
            <span>অর্ডার করুন</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </div>
  );
}
