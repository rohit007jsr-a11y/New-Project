'use client';

import React, { createContext, useContext, useState, useEffect } from 'react';

export type Language = 'bn' | 'en';

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  toggleLanguage: () => void;
  t: (key: string, defaultText?: string) => string;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export const translations: Record<Language, Record<string, string>> = {
  bn: {
    // Brand
    brand_name: 'পার্টনারহাব বাংলাদেশ',
    brand_tagline: 'বাংলাদেশের ব্যবসার জন্য সহজ, সাশ্রয়ী ও পেশাদার ওয়েবসাইট।',
    brand_tagline_en: 'Professional websites made simple for Bangladeshi businesses.',
    notice_bd: 'বাংলাদেশি ব্যবসার জন্য তৈরি — BDT মূল্য, bKash/Nagad/COD পেমেন্ট এবং বাংলা সাপোর্ট।',

    // Navigation
    nav_home: 'হোম',
    nav_packages: 'ওয়েবসাইট প্যাকেজ',
    nav_business_types: 'ব্যবসার ধরন',
    nav_how_it_works: 'কীভাবে কাজ করে',
    nav_pricing: 'মূল্য',
    nav_about: 'আমাদের সম্পর্কে',
    nav_support: 'সহায়তা',
    nav_login: 'লগইন',
    nav_register: 'রেজিস্ট্রেশন',
    nav_get_started: 'শুরু করুন',
    nav_get_quote: 'কোটেশন নিন',
    nav_my_project: 'আমার প্রজেক্ট',
    nav_payment: 'পেমেন্ট',
    nav_admin: 'অ্যাডমিন প্যানেল',
    nav_dashboard: 'কাস্টমার ড্যাশবোর্ড',

    // Hero
    hero_title: 'আপনার ব্যবসার জন্য পেশাদার ওয়েবসাইট তৈরি করুন',
    hero_sub: 'অনলাইন শপ, রেস্টুরেন্ট, কোচিং সেন্টার, ডাক্তার, ফ্রিল্যান্সার ও স্থানীয় ব্যবসার জন্য সহজ ও সাশ্রয়ী ওয়েবসাইট প্যাকেজ।',
    hero_btn_packages: 'প্যাকেজ দেখুন',
    hero_btn_quote: 'ফ্রি কোটেশন নিন',
    hero_btn_whatsapp: 'WhatsApp/ইমোতে কথা বলুন',

    // Currency & Billing
    currency_symbol: '৳',
    starting_from: '৳ থেকে শুরু',
    per_month: 'মাসিক',
    one_time: 'এককালীন',
    as_per_quote: 'কোটেশন অনুযায়ী',
    bdt: 'টাকা',

    // Common Buttons
    btn_buy_now: 'এখনই কিনুন',
    btn_custom_quote: 'কোটেশন নিন',
    btn_details: 'বিস্তারিত দেখুন',
    btn_submit: 'জমা দিন',
    btn_cancel: 'বাতিল',
    btn_approve: 'অনুমোদন দিন',
    btn_reject: 'প্রত্যাখ্যান করুন',
    btn_upload: 'আপলোড করুন',
    btn_save: 'সংরক্ষণ করুন',
    btn_contact: 'যোগাযোগ করুন',

    // Statuses
    status_submitted: 'জমাকৃত',
    status_under_review: 'পর্যালোচনায়',
    status_in_progress: 'চলমান',
    status_waiting_customer: 'গ্রাহকের অপেক্ষায়',
    status_completed: 'সম্পন্ন',
    status_rejected: 'বাতিল',
    status_pending_verification: 'যাচাইকরণের অপেক্ষায়',
    status_paid: 'পরিশোধিত',
    status_unpaid: 'অপরিশোধিত',
    status_failed: 'ব্যর্থ',
    status_cancelled: 'বাতিলকৃত',

    // Payment Methods
    pay_bkash: 'বিকাশ (bKash)',
    pay_nagad: 'নগদ (Nagad)',
    pay_rocket: 'রকেট (Rocket)',
    pay_sslcommerz: 'কার্ড/ব্যাংকিং (SSLCOMMERZ)',
    pay_bank: 'ব্যাংক ট্রান্সফার',
    pay_cod: 'ক্যাশ অন ডেলিভারি (COD)',

    // Business categories
    cat_online_shop: 'অনলাইন শপ',
    cat_restaurant: 'রেস্টুরেন্ট',
    cat_coaching: 'কোচিং সেন্টার',
    cat_doctor: 'ডাক্তার/ক্লিনিক',
    cat_freelancer: 'ফ্রিল্যান্সার',
    cat_travel: 'ট্রাভেল এজেন্সি',
    cat_realestate: 'রিয়েল এস্টেট',
    cat_local_service: 'লোকাল সার্ভিস',
    cat_ngo: 'প্রতিষ্ঠান/এনজিও',
    cat_other: 'অন্যান্য'
  },
  en: {
    // Brand
    brand_name: 'PartnerHub Bangladesh',
    brand_tagline: 'Professional websites made simple for Bangladeshi businesses.',
    brand_tagline_en: 'Professional websites made simple for Bangladeshi businesses.',
    notice_bd: 'Built for Bangladeshi businesses — BDT pricing, bKash/Nagad/COD payments & Bangla support.',

    // Navigation
    nav_home: 'Home',
    nav_packages: 'Website Packages',
    nav_business_types: 'Business Types',
    nav_how_it_works: 'How It Works',
    nav_pricing: 'Pricing',
    nav_about: 'About Us',
    nav_support: 'Support',
    nav_login: 'Login',
    nav_register: 'Register',
    nav_get_started: 'Get Started',
    nav_get_quote: 'Get Quote',
    nav_my_project: 'My Project',
    nav_payment: 'Payment',
    nav_admin: 'Admin Panel',
    nav_dashboard: 'Customer Dashboard',

    // Hero
    hero_title: 'Create a Professional Website for Your Business',
    hero_sub: 'Easy and affordable website packages for online shops, restaurants, coaching centers, doctors, freelancers, and local businesses in Bangladesh.',
    hero_btn_packages: 'View Packages',
    hero_btn_quote: 'Get Free Quote',
    hero_btn_whatsapp: 'Chat on WhatsApp/Imo',

    // Currency & Billing
    currency_symbol: '৳',
    starting_from: 'Starts from ৳',
    per_month: 'Monthly',
    one_time: 'One-time',
    as_per_quote: 'As per quote',
    bdt: 'BDT',

    // Common Buttons
    btn_buy_now: 'Buy Now',
    btn_custom_quote: 'Custom Quote',
    btn_details: 'View Details',
    btn_submit: 'Submit',
    btn_cancel: 'Cancel',
    btn_approve: 'Approve',
    btn_reject: 'Reject',
    btn_upload: 'Upload',
    btn_save: 'Save',
    btn_contact: 'Contact Us',

    // Statuses
    status_submitted: 'Submitted',
    status_under_review: 'Under Review',
    status_in_progress: 'In Progress',
    status_waiting_customer: 'Waiting for Customer',
    status_completed: 'Completed',
    status_rejected: 'Rejected',
    status_pending_verification: 'Pending Verification',
    status_paid: 'Paid',
    status_unpaid: 'Unpaid',
    status_failed: 'Failed',
    status_cancelled: 'Cancelled',

    // Payment Methods
    pay_bkash: 'bKash Merchant/Personal',
    pay_nagad: 'Nagad Merchant/Personal',
    pay_rocket: 'Rocket Mobile Banking',
    pay_sslcommerz: 'Card / Banking (SSLCOMMERZ)',
    pay_bank: 'Bank Transfer',
    pay_cod: 'Cash on Delivery (COD)',

    // Business categories
    cat_online_shop: 'Online Shop',
    cat_restaurant: 'Restaurant',
    cat_coaching: 'Coaching Center',
    cat_doctor: 'Doctor/Clinic',
    cat_freelancer: 'Freelancer',
    cat_travel: 'Travel Agency',
    cat_realestate: 'Real Estate',
    cat_local_service: 'Local Service',
    cat_ngo: 'Institute/NGO',
    cat_other: 'Other'
  }
};

export const LanguageProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [language, setLanguageState] = useState<Language>(() => {
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem('partnerhub_bd_language') as Language;
      if (saved === 'bn' || saved === 'en') {
        return saved;
      }
    }
    return 'bn';
  });

  const setLanguage = (lang: Language) => {
    setLanguageState(lang);
    if (typeof window !== 'undefined') {
      localStorage.setItem('partnerhub_bd_language', lang);
    }
  };

  const toggleLanguage = () => {
    setLanguage(language === 'bn' ? 'en' : 'bn');
  };

  const t = (key: string, defaultText?: string): string => {
    const langDict = translations[language] || translations.bn;
    if (langDict && langDict[key]) {
      return langDict[key];
    }
    return defaultText || key;
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage, toggleLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
};
