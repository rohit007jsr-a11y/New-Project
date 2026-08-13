'use client';

import React, { useState, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { INITIAL_WEBSITE_PACKAGES } from '@/lib/data/initialData';
import { useAgencyStore } from '@/lib/store';
import { 
  Mail, 
  Phone, 
  MapPin, 
  Send, 
  CheckCircle2, 
  Upload, 
  ShieldCheck,
  MessageCircle
} from 'lucide-react';
import { useLanguage } from '@/lib/language-context';

function ContactFormContent() {
  const searchParams = useSearchParams();
  const { addLead } = useAgencyStore();
  const { language, t } = useLanguage();
  const isBn = language === 'bn';

  const preselectedPackageSlug = searchParams.get('package') || '';

  const matchedPkg = INITIAL_WEBSITE_PACKAGES.find(p => p.slug === preselectedPackageSlug);

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [company, setCompany] = useState('');
  const [district, setDistrict] = useState('Dhaka');
  const [packageId, setPackageId] = useState(matchedPkg?.id || INITIAL_WEBSITE_PACKAGES[0].id);
  const [budgetRange, setBudgetRange] = useState('৳৮,৫০ - ৳১৮,০০০ BDT');
  const [description, setDescription] = useState('');
  const [attachmentName, setAttachmentName] = useState<string | null>(null);

  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      setAttachmentName(file.name);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || (!email && !phone) || !description) return;

    setSubmitting(true);

    const selectedPkg = INITIAL_WEBSITE_PACKAGES.find(p => p.id === packageId) || matchedPkg;

    addLead({
      name,
      email: email || `${phone}@client.partnerhub.bd`,
      phone,
      company: company || 'Bangladeshi Business',
      country: `Bangladesh (${district})`,
      service_id: selectedPkg?.id,
      service_name: selectedPkg ? (isBn ? selectedPkg.name_bn : selectedPkg.name_en) : 'General Inquiry',
      budget_range: budgetRange,
      description: matchedPkg ? `[Requested Package: ${matchedPkg.name_en}] ${description}` : description,
      attachment_url: attachmentName ? `https://storage.partnerhub.bd/uploads/${attachmentName}` : undefined
    });

    setTimeout(() => {
      setSubmitting(false);
      setSubmitted(true);
    }, 600);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
        
        {/* Contact Info Column */}
        <div className="lg:col-span-5 space-y-8">
          <div>
            <span className="text-xs font-black uppercase tracking-wider text-emerald-600 dark:text-emerald-400 block mb-1">
              সরাসরি কোটেশন নিন
            </span>
            <h1 className="text-3xl font-black text-slate-900 dark:text-white">
              প্রজেক্টের বিবরণ দিয়ে বিনামূল্যে কোটেশন নিন
            </h1>
            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 mt-2 leading-relaxed">
              নিচের ফর্মে আপনার ব্যবসার নাম ও চাহিদার বর্ণনা দিন। আমাদের প্রতিনিধি ২৪ ঘণ্টার মধ্যে ওয়েবসাইট প্যাকেজের সম্পূর্ণ রোডম্যাপ সহ আপনার সাথে যোগাযোগ করবে।
            </p>
          </div>

          <div className="space-y-4 text-xs text-slate-700 dark:text-slate-300 font-medium">
            <div className="flex items-start gap-3 p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800">
              <MapPin className="w-5 h-5 text-emerald-500 shrink-0 mt-0.5" />
              <div>
                <div className="font-extrabold text-slate-900 dark:text-white">প্রধান কার্যালয়</div>
                <div className="text-slate-500 mt-0.5">গুলশান-২, ঢাকা ১২১২, বাংলাদেশ</div>
              </div>
            </div>

            <div className="flex items-start gap-3 p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800">
              <Mail className="w-5 h-5 text-teal-500 shrink-0 mt-0.5" />
              <div>
                <div className="font-extrabold text-slate-900 dark:text-white">ইমেইল ঠিকানা</div>
                <div className="text-slate-500 mt-0.5">hello@partnerhub.com.bd / info@partnerhub.bd</div>
              </div>
            </div>

            <div className="flex items-start gap-3 p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800">
              <Phone className="w-5 h-5 text-emerald-500 shrink-0 mt-0.5" />
              <div>
                <div className="font-extrabold text-slate-900 dark:text-white">ফোন ও হোয়াটসঅ্যাপ হটলাইন</div>
                <div className="text-slate-500 mt-0.5">+880 1700 000111 / +880 1800 000222</div>
              </div>
            </div>
          </div>

          <div className="p-4 rounded-2xl bg-emerald-50 dark:bg-emerald-950/50 border border-emerald-200 dark:border-emerald-800 text-xs text-emerald-900 dark:text-emerald-300 flex items-center gap-3">
            <ShieldCheck className="w-6 h-6 text-emerald-500 shrink-0" />
            <span>
              <strong>গোপনীয়তা নীতি:</strong> আপনার শেয়ারকৃত যেকোনো লোগো, তথ্য বা প্রোডাক্ট স্যাম্পল সম্পূর্ণরূপে সুরক্ষিত ও গোপন রাখা হবে।
            </span>
          </div>

          <div className="pt-2">
            <a
              href="https://wa.me/8801700000000?text=%E0%A6%B9%E0%A6%AE%E0%A6%BF%20%E0%A6%93%E0%A6%AF%E0%A6%BC%E0%A7%87%E0%A6%AC%E0%A6%B8%E0%A6%BE%E0%A6%84%E0%A6%9F%20%E0%A6%AA%E0%A7%8D%E0%A6%AF%E0%A6%BE%E0%A6%95%E0%A7%87%E0%A6%9C%20%E0%A6%B8%E0%A6%AE%E0%A7%8D%E0%A6%AA%E0%A6%B0%E0%A7%8D%E0%A6%95%E0%A7%87%20%E0%A6%95%E0%A6%A5%E0%A6%BE%20%E0%A6%AC%E0%A6%B2%E0%A6%A4%E0%A7%87%20%E0%A6%9A%E0%A6%BE%E0%A6%82"
              target="_blank"
              rel="noopener noreferrer"
              className="w-full py-3.5 rounded-2xl bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold text-xs shadow-lg flex items-center justify-center gap-2 transition-colors"
            >
              <MessageCircle className="w-4 h-4" />
              <span>হোয়াটসঅ্যাপে সরাসরি চ্যাট করুন</span>
            </a>
          </div>
        </div>

        {/* Form Column */}
        <div className="lg:col-span-7 bg-white dark:bg-slate-900 p-8 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-xl">
          
          {submitted ? (
            <div className="text-center py-12 space-y-4">
              <div className="w-16 h-16 rounded-full bg-emerald-100 dark:bg-emerald-950 text-emerald-500 flex items-center justify-center mx-auto">
                <CheckCircle2 className="w-10 h-10" />
              </div>
              <h2 className="text-2xl font-black text-slate-900 dark:text-white">
                আপনার রিকোয়েস্ট সফলভাবে গৃহীত হয়েছে!
              </h2>
              <p className="text-xs text-slate-600 dark:text-slate-300 max-w-md mx-auto leading-relaxed font-medium">
                ধন্যবাদ <strong>{name}</strong>। আপনার ইনফরমেশন পার্টনারহাব বাংলাদেশ সিস্টেমে জমা হয়েছে। আমাদের এক্সপার্ট টিম দ্রুত আপনার সাথে ফোনে বা ইমেইলে যোগাযোগ করবে।
              </p>
              <button
                onClick={() => setSubmitted(false)}
                className="px-6 py-2.5 rounded-xl bg-emerald-600 text-white font-extrabold text-xs hover:bg-emerald-700 transition-colors"
              >
                নতুন রিকোয়েস্ট পাঠান
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <h3 className="text-lg font-black text-slate-900 dark:text-white mb-2">
                কোটেশন ফর্ম পূরণ করুন
              </h3>

              {matchedPkg && (
                <div className="p-3 bg-emerald-50 dark:bg-emerald-950/60 border border-emerald-200 dark:border-emerald-800 rounded-xl text-xs text-emerald-900 dark:text-emerald-300 font-extrabold flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                  <span>বাছাইকৃত প্যাকেজ: <strong>{isBn ? matchedPkg.name_bn : matchedPkg.name_en} (৳{matchedPkg.one_time_price_bdt.toLocaleString()} BDT)</strong></span>
                </div>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold uppercase text-slate-700 dark:text-slate-300 mb-1">
                    আপনার নাম *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="যেমন: তানভীর আহমেদ"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white text-xs focus:ring-2 focus:ring-emerald-500 outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase text-slate-700 dark:text-slate-300 mb-1">
                    মোবাইল নম্বর (বিকাশ/হোয়াটসঅ্যাপ) *
                  </label>
                  <input
                    type="tel"
                    required
                    placeholder="০১৭১১-০০০০০০"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white text-xs focus:ring-2 focus:ring-emerald-500 outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold uppercase text-slate-700 dark:text-slate-300 mb-1">
                    ইমেইল এড্রেস (ঐচ্ছিক)
                  </label>
                  <input
                    type="email"
                    placeholder="tanvir@company.com.bd"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white text-xs focus:ring-2 focus:ring-emerald-500 outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase text-slate-700 dark:text-slate-300 mb-1">
                    ব্যবসা বা পেজের নাম
                  </label>
                  <input
                    type="text"
                    placeholder="যেমন: ঢাকা ক্লথিং ফ্যাশন"
                    value={company}
                    onChange={(e) => setCompany(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white text-xs focus:ring-2 focus:ring-emerald-500 outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold uppercase text-slate-700 dark:text-slate-300 mb-1">
                    ওয়েবসাইট প্যাকেজ সিলেক্ট করুন
                  </label>
                  <select
                    value={packageId}
                    onChange={(e) => setPackageId(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white text-xs focus:ring-2 focus:ring-emerald-500 outline-none"
                  >
                    {INITIAL_WEBSITE_PACKAGES.map((p) => (
                      <option key={p.id} value={p.id}>
                        {isBn ? p.name_bn : p.name_en} (৳{p.one_time_price_bdt.toLocaleString()} BDT)
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase text-slate-700 dark:text-slate-300 mb-1">
                    আনুমানিক বাজেট
                  </label>
                  <select
                    value={budgetRange}
                    onChange={(e) => setBudgetRange(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white text-xs focus:ring-2 focus:ring-emerald-500 outline-none"
                  >
                    <option value="৳৮,৫০ - ৳১২,০০০ BDT">৳৮,৫০ - ৳১২,০০০ BDT</option>
                    <option value="৳১২,০০০ - ৳১৮,০০০ BDT">৳১২,০০০ - ৳১৮,০০০ BDT</option>
                    <option value="৳১৮,০০০ - ৳৩৫,০০০ BDT">৳১৮,০০০ - ৳৩৫,০০০ BDT</option>
                    <option value="৳৩৫,০০০+ BDT">৳৩৫,০০০+ BDT (কাস্টম অ্যাপ)</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold uppercase text-slate-700 dark:text-slate-300 mb-1">
                  ব্যবসার ধরন ও ওয়েবসাইটের প্রয়োজনীয়তা বলুন *
                </label>
                <textarea
                  rows={4}
                  required
                  placeholder="আপনার পণ্য/সার্ভিসের তালিকা, পছন্দের কালার স্কিম বা বিকাশ/নগদ পেমেন্ট গেটওয়ের বিস্তারিত বলুন..."
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white text-xs focus:ring-2 focus:ring-emerald-500 outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-bold uppercase text-slate-700 dark:text-slate-300 mb-1">
                  লোগো বা স্যাম্পল ফাইল আপলোড (ঐচ্ছিক)
                </label>
                <div className="flex items-center gap-3 p-3 rounded-xl border border-dashed border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/50">
                  <Upload className="w-5 h-5 text-slate-400" />
                  <div className="flex-1 text-xs">
                    <input
                      type="file"
                      onChange={handleFileUpload}
                      className="text-xs text-slate-500 file:mr-2 file:py-1 file:px-2.5 file:rounded-lg file:border-0 file:text-xs file:font-semibold file:bg-emerald-100 file:text-emerald-700"
                    />
                    {attachmentName && (
                      <span className="text-emerald-600 font-semibold block mt-1">সংযুক্ত: {attachmentName}</span>
                    )}
                  </div>
                </div>
              </div>

              <button
                type="submit"
                disabled={submitting}
                className="w-full py-3.5 rounded-2xl bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold text-xs shadow-lg shadow-emerald-500/20 transition-all flex items-center justify-center gap-2"
              >
                <Send className="w-4 h-4" />
                <span>ফ্রি কোটেশন জমা দিন</span>
              </button>
            </form>
          )}

        </div>

      </div>
    </div>
  );
}

export default function ContactPage() {
  const [darkMode, setDarkMode] = useState(false);

  return (
    <div className={`min-h-screen font-sans ${darkMode ? 'bg-slate-950 text-slate-100' : 'bg-slate-50 text-slate-900'} transition-colors duration-200`}>
      <Navbar darkMode={darkMode} setDarkMode={setDarkMode} />
      <Suspense fallback={<div className="p-12 text-center text-xs">Loading contact form...</div>}>
        <ContactFormContent />
      </Suspense>
      <Footer />
    </div>
  );
}
