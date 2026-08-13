'use client';

import React from 'react';
import { WebsitePackage } from '@/types';
import { useLanguage } from '@/lib/language-context';
import { 
  X, 
  CheckCircle2, 
  Clock, 
  ArrowRight, 
  Sparkles, 
  Building2,
  Globe,
  PhoneCall,
  MessageCircle,
  ShieldCheck,
  Check
} from 'lucide-react';

interface ServiceDetailModalProps {
  packageData: WebsitePackage | null;
  onClose: () => void;
  onRequestQuoteWithPackage: (pkg: WebsitePackage) => void;
}

export default function ServiceDetailModal({
  packageData,
  onClose,
  onRequestQuoteWithPackage,
}: ServiceDetailModalProps) {
  const { language } = useLanguage();
  const isBn = language === 'bn';

  if (!packageData) return null;

  const name = isBn ? packageData.name_bn : packageData.name_en;
  const description = isBn ? packageData.description_bn : packageData.description_en;
  const idealCustomer = isBn ? packageData.ideal_customer_bn : packageData.ideal_customer_en;
  const features = isBn ? packageData.features_bn : packageData.features_en;
  const delivery = isBn ? packageData.delivery_estimate_bn : packageData.delivery_estimate_en;
  const hosting = isBn ? packageData.hosting_option_bn : packageData.hosting_option_en;
  const domain = isBn ? packageData.domain_option_bn : packageData.domain_option_en;

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/80 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto">
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl max-w-3xl w-full max-h-[90vh] overflow-y-auto shadow-2xl relative p-6 sm:p-8">
        
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-500 hover:text-slate-900 dark:hover:text-white transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Modal Header */}
        <div className="mb-6">
          <span className="text-xs font-bold uppercase tracking-wider text-emerald-600 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-950 px-3 py-1 rounded-full border border-emerald-200 dark:border-emerald-800 inline-block mb-3">
            ওয়েবসাইট প্যাকেজ বিবরণী
          </span>
          <h2 className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white">
            {name}
          </h2>
          <p className="text-sm text-slate-600 dark:text-slate-300 mt-2 leading-relaxed">
            {description}
          </p>
        </div>

        {/* Pricing Banner Box */}
        <div className="bg-gradient-to-br from-emerald-900 to-teal-950 text-white p-5 rounded-2xl mb-6 flex flex-col sm:flex-row items-center justify-between gap-4 shadow-lg">
          <div>
            <span className="text-xs font-bold uppercase text-emerald-300 block mb-1">
              এককালীন নির্ধারিত প্যাকেজ মূল্য
            </span>
            <div className="text-3xl font-black text-white">
              ৳{packageData.one_time_price_bdt.toLocaleString('en-US')}
            </div>
            <p className="text-xs text-emerald-200 mt-0.5">
              + ৳{packageData.monthly_price_bdt}/মাস (মাসিক মেইনটেন্যান্স ও ব্যাকআপ)
            </p>
          </div>

          <div className="flex flex-col sm:items-end gap-1.5 text-xs text-emerald-100">
            <div className="flex items-center gap-1.5 bg-white/10 px-3 py-1.5 rounded-lg border border-white/20">
              <Clock className="w-4 h-4 text-emerald-300" />
              <span>ডেলিভারি সময়: {delivery}</span>
            </div>
            <div className="flex items-center gap-1.5 bg-white/10 px-3 py-1.5 rounded-lg border border-white/20">
              <ShieldCheck className="w-4 h-4 text-emerald-300" />
              <span>১০০% কোড মালিকানা ও সিকিউরড</span>
            </div>
          </div>
        </div>

        {/* Ideal Customer & Domain/Hosting Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
          <div className="bg-slate-50 dark:bg-slate-800/50 p-4 rounded-xl border border-slate-200/80 dark:border-slate-800 space-y-1">
            <h4 className="text-xs font-extrabold uppercase text-slate-800 dark:text-slate-200 flex items-center gap-1.5">
              <Building2 className="w-4 h-4 text-emerald-500" />
              উপযোগী গ্রাহক (Ideal Customer)
            </h4>
            <p className="text-xs text-slate-600 dark:text-slate-300">
              {idealCustomer}
            </p>
          </div>

          <div className="bg-slate-50 dark:bg-slate-800/50 p-4 rounded-xl border border-slate-200/80 dark:border-slate-800 space-y-1">
            <h4 className="text-xs font-extrabold uppercase text-slate-800 dark:text-slate-200 flex items-center gap-1.5">
              <Globe className="w-4 h-4 text-teal-500" />
              ডোমেইন ও হোস্টিং সুবিধা
            </h4>
            <p className="text-xs text-slate-600 dark:text-slate-300">
              • ডোমেইন: {domain}<br />
              • হোস্টিং: {hosting}
            </p>
          </div>
        </div>

        {/* Specifications Matrix */}
        <div className="mb-6">
          <h4 className="text-sm font-bold text-slate-900 dark:text-white mb-3">
            ওয়েবসাইট বৈশিষ্ট্য ও ফিচারের তালিকা:
          </h4>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
            {features.map((feat, i) => (
              <div key={i} className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800/40 border border-slate-200/60 dark:border-slate-800 flex items-start gap-2 text-slate-700 dark:text-slate-200">
                <Check className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                <span>{feat}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Modal Actions */}
        <div className="pt-4 border-t border-slate-200 dark:border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="text-xs text-slate-500 dark:text-slate-400">
            বিকাশ, নগদ, রকেট, কার্ড বা ক্যাশ অন ডেলিভারিতে ৫০% অ্যাডভান্স দিয়ে অর্ডার শুরু করতে পারবেন।
          </div>
          <div className="flex items-center gap-3 w-full sm:w-auto">
            <a
              href={`https://wa.me/8801700000000?text=${encodeURIComponent(`হ্যালো, আমি "${name}" প্যাকেজ সম্পর্কে কথা বলতে চাই।`)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="px-4 py-2.5 rounded-xl text-xs font-bold bg-emerald-50 text-emerald-700 border border-emerald-300 hover:bg-emerald-100 transition-colors flex items-center gap-1.5"
            >
              <MessageCircle className="w-4 h-4 text-emerald-600" />
              <span>WhatsApp চ্যাট</span>
            </a>

            <button
              onClick={() => {
                onRequestQuoteWithPackage(packageData);
                onClose();
              }}
              className="flex-1 sm:flex-none px-6 py-2.5 rounded-xl text-xs font-extrabold bg-emerald-600 text-white hover:bg-emerald-700 shadow-md shadow-emerald-500/20 transition-all flex items-center justify-center gap-2"
            >
              <span>প্যাকেজটি অর্ডার করুন</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>

      </div>
    </div>
  );
}
