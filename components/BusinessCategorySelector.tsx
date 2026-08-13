'use client';

import React from 'react';
import { 
  ShoppingBag, 
  Utensils, 
  GraduationCap, 
  Stethoscope, 
  UserCheck, 
  Plane, 
  Building2, 
  Wrench, 
  HeartHandshake, 
  Code2
} from 'lucide-react';
import { useLanguage } from '@/lib/language-context';

export interface BusinessCategoryItem {
  id: string;
  name_bn: string;
  name_en: string;
  icon: React.ReactNode;
  packageSlug: string;
  countText: string;
}

const BUSINESS_CATEGORIES: BusinessCategoryItem[] = [
  {
    id: 'online_shop',
    name_bn: 'অনলাইন শপ / ই-কমার্স',
    name_en: 'Online Shop / E-commerce',
    icon: <ShoppingBag className="w-6 h-6 text-pink-600 dark:text-pink-400" />,
    packageSlug: 'online-shop-website',
    countText: 'bKash/Nagad checkout'
  },
  {
    id: 'restaurant',
    name_bn: 'রেস্টুরেন্ট ও ক্যাফে',
    name_en: 'Restaurant & Cafe',
    icon: <Utensils className="w-6 h-6 text-amber-600 dark:text-amber-400" />,
    packageSlug: 'restaurant-website',
    countText: 'QR Menu & Table booking'
  },
  {
    id: 'coaching',
    name_bn: 'কোচিং সেন্টার ও অনলাইন ক্লাস',
    name_en: 'Coaching Center',
    icon: <GraduationCap className="w-6 h-6 text-emerald-600 dark:text-emerald-400" />,
    packageSlug: 'coaching-center-website',
    countText: 'Batch admission & fees'
  },
  {
    id: 'doctor',
    name_bn: 'ডাক্তার ও ক্লিনিক',
    name_en: 'Doctor & Clinic',
    icon: <Stethoscope className="w-6 h-6 text-blue-600 dark:text-blue-400" />,
    packageSlug: 'doctor-clinic-website',
    countText: 'Serial & Chamber booking'
  },
  {
    id: 'freelancer',
    name_bn: 'ফ্রিল্যান্সার পোর্টফোলিও',
    name_en: 'Freelancer Portfolio',
    icon: <UserCheck className="w-6 h-6 text-purple-600 dark:text-purple-400" />,
    packageSlug: 'freelancer-portfolio-website',
    countText: 'CV & Project showcase'
  },
  {
    id: 'travel',
    name_bn: 'ট্রাভেল ও উমরাহ সংস্থা',
    name_en: 'Travel Agency',
    icon: <Plane className="w-6 h-6 text-cyan-600 dark:text-cyan-400" />,
    packageSlug: 'travel-agency-website',
    countText: 'Tour packages & visa'
  },
  {
    id: 'realestate',
    name_bn: 'রিয়েল এস্টেট ও প্রপার্টি',
    name_en: 'Real Estate & Land',
    icon: <Building2 className="w-6 h-6 text-indigo-600 dark:text-indigo-400" />,
    packageSlug: 'real-estate-website',
    countText: 'Flat search & filter'
  },
  {
    id: 'local_service',
    name_bn: 'লোকাল সার্ভিস ও রিপেয়ার',
    name_en: 'Local Service & Repair',
    icon: <Wrench className="w-6 h-6 text-orange-600 dark:text-orange-400" />,
    packageSlug: 'local-service-website',
    countText: 'Emergency call & chat'
  },
  {
    id: 'ngo',
    name_bn: 'এনজিও ও সামাজিক সংগঠন',
    name_en: 'NGO & Community',
    icon: <HeartHandshake className="w-6 h-6 text-rose-600 dark:text-rose-400" />,
    packageSlug: 'ngo-community-website',
    countText: 'Donation & Volunteers'
  },
  {
    id: 'custom',
    name_bn: 'কাস্টম সফটওয়্যার / অন্যান্য',
    name_en: 'Custom Web Application',
    icon: <Code2 className="w-6 h-6 text-violet-600 dark:text-violet-400" />,
    packageSlug: 'custom-web-application',
    countText: 'Dedicated cloud solution'
  }
];

interface BusinessCategorySelectorProps {
  selectedCategory: string;
  onSelectCategory: (catId: string) => void;
}

export default function BusinessCategorySelector({
  selectedCategory,
  onSelectCategory
}: BusinessCategorySelectorProps) {
  const { language } = useLanguage();
  const isBn = language === 'bn';

  return (
    <div className="space-y-4">
      <div className="text-center max-w-xl mx-auto mb-6">
        <span className="text-xs font-extrabold uppercase tracking-wider text-emerald-600 dark:text-emerald-400 block mb-1">
          {isBn ? 'আপনার ব্যবসার ধরন' : 'Choose Your Business Type'}
        </span>
        <h3 className="text-xl sm:text-2xl font-black text-slate-900 dark:text-white">
          {isBn ? 'আপনার কোন ধরণের ওয়েবসাইট প্রয়োজন?' : 'What Type of Website Do You Need?'}
        </h3>
        <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
          {isBn ? 'নিচের ক্যাটাগরি থেকে ক্লিক করে আপনার ব্যবসার জন্য প্রস্তুতকৃত ওয়েবসাইটের ডেমো ও মূল্য দেখুন।' : 'Click your category to see ready packages tailored for your industry.'}
        </p>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
        {BUSINESS_CATEGORIES.map((cat) => {
          const isSelected = selectedCategory === cat.id;
          return (
            <button
              key={cat.id}
              onClick={() => onSelectCategory(cat.id)}
              className={`p-4 rounded-2xl border text-left transition-all flex flex-col justify-between space-y-3 ${
                isSelected
                  ? 'bg-emerald-50/90 dark:bg-emerald-950/80 border-emerald-500 shadow-lg shadow-emerald-500/10 ring-2 ring-emerald-500/30'
                  : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 hover:border-slate-300 dark:hover:border-slate-700 hover:shadow-md'
              }`}
            >
              <div className="p-2.5 rounded-xl bg-slate-50 dark:bg-slate-800 w-fit">
                {cat.icon}
              </div>
              <div>
                <div className="font-extrabold text-xs sm:text-sm text-slate-900 dark:text-white leading-snug">
                  {isBn ? cat.name_bn : cat.name_en}
                </div>
                <div className="text-[10px] text-slate-500 dark:text-slate-400 mt-1">
                  {cat.countText}
                </div>
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
}
