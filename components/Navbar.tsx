'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { 
  Building2, 
  Menu, 
  X, 
  Sun, 
  Moon, 
  LayoutDashboard, 
  Bell, 
  Sparkles, 
  ArrowRight,
  User,
  Globe,
  PhoneCall,
  MessageCircle
} from 'lucide-react';
import { useAgencyStore } from '@/lib/store';
import { useLanguage } from '@/lib/language-context';
import AuthModal from '@/components/AuthModal';

interface NavbarProps {
  darkMode: boolean;
  setDarkMode: (val: boolean) => void;
  onOpenAIBrief?: () => void;
  onOpenQuoteModal?: () => void;
}

export default function Navbar({ darkMode, setDarkMode, onOpenAIBrief }: NavbarProps) {
  const pathname = usePathname();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [notifOpen, setNotifOpen] = useState(false);
  const [authModalOpen, setAuthModalOpen] = useState(false);
  const { state } = useAgencyStore();
  const { language, toggleLanguage, t } = useLanguage();

  const isAdmin = state.user.role === 'admin' || state.user.role === 'owner' || state.user.role === 'project_manager';

  const navLinks = [
    { name: t('nav_home', 'হোম'), href: '/' },
    { name: t('nav_packages', 'ওয়েবসাইট প্যাকেজ'), href: '/services' },
    { name: t('nav_pricing', 'মূল্য ও হিসাব'), href: '/pricing' },
    { name: t('nav_how_it_works', 'কীভাবে কাজ করে'), href: '/about' },
    { name: t('nav_support', 'সহায়তা ও প্রশ্ন'), href: '/faq' },
    { name: t('nav_contact', 'যোগাযোগ'), href: '/contact' },
  ];

  return (
    <header className={`sticky top-0 z-40 border-b transition-colors duration-200 ${
      darkMode ? 'bg-slate-900/95 border-slate-800 text-slate-100' : 'bg-white/95 border-slate-200 text-slate-800'
    } backdrop-blur-md`}>
      {/* Top Banner with Notice & Quick Contact */}
      <div className="bg-gradient-to-r from-emerald-800 via-teal-900 to-slate-900 text-white text-xs px-4 py-1.5 flex flex-wrap items-center justify-between gap-2 border-b border-teal-800/50">
        <div className="flex items-center gap-2">
          <span className="bg-emerald-500/20 text-emerald-300 border border-emerald-400/30 font-bold px-2 py-0.5 rounded text-[10px] uppercase tracking-wider">
            বাংলাদেশ
          </span>
          <span className="text-slate-200 text-xs sm:text-sm font-medium">
            {t('notice_bd', 'বাংলাদেশি ব্যবসার জন্য তৈরি — BDT মূল্য, bKash/Nagad/COD পেমেন্ট এবং বাংলা সাপোর্ট।')}
          </span>
        </div>

        <div className="flex items-center gap-3">
          {/* Language Switcher */}
          <button
            onClick={toggleLanguage}
            className="flex items-center gap-1 px-2.5 py-0.5 rounded text-xs font-bold bg-white/10 hover:bg-white/20 transition-all border border-white/20"
            title="Switch Language / ভাষা পরিবর্তন করুন"
          >
            <Globe className="w-3.5 h-3.5 text-emerald-400" />
            <span>{language === 'bn' ? 'English' : 'বাংলা'}</span>
          </button>

          <a
            href="https://wa.me/8801700000000"
            target="_blank"
            rel="noopener noreferrer"
            className="hidden sm:flex items-center gap-1 text-emerald-300 hover:text-white transition-colors text-xs font-semibold"
          >
            <MessageCircle className="w-3.5 h-3.5 text-emerald-400" />
            <span>WhatsApp</span>
          </a>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Brand Logo */}
          <Link href="/" className="flex items-center gap-2.5 group">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-emerald-600 to-teal-700 flex items-center justify-center text-white shadow-md shadow-emerald-500/20 group-hover:scale-105 transition-transform">
              <Building2 className="w-5 h-5" />
            </div>
            <div>
              <span className="font-extrabold text-lg sm:text-xl tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-emerald-600 via-teal-600 to-slate-900 dark:from-emerald-400 dark:via-teal-300 dark:to-white">
                {t('brand_name', 'পার্টনারহাব বাংলাদেশ')}
              </span>
              <span className="text-[10px] font-semibold block text-teal-600 dark:text-teal-400 tracking-wide -mt-1">
                {language === 'bn' ? 'সহজ, সাশ্রয়ী ও পেশাদার ওয়েবসাইট' : 'Professional Websites Bangladesh'}
              </span>
            </div>
          </Link>

          {/* Desktop Nav Links */}
          <nav className="hidden lg:flex items-center gap-1">
            {navLinks.map((link) => {
              const active = pathname === link.href;
              return (
                <Link
                  key={link.name}
                  href={link.href}
                  className={`px-3 py-2 rounded-lg text-xs sm:text-sm font-bold transition-colors ${
                    active
                      ? 'bg-emerald-50 text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-400 font-extrabold'
                      : 'text-slate-700 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800/60'
                  }`}
                >
                  {link.name}
                </Link>
              );
            })}
          </nav>

          {/* Action Buttons */}
          <div className="hidden md:flex items-center gap-2">
            {/* AI Assistant Button */}
            {onOpenAIBrief && (
              <button
                onClick={onOpenAIBrief}
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold bg-gradient-to-r from-emerald-500/10 to-teal-500/10 text-emerald-700 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800 hover:bg-emerald-50 dark:hover:bg-emerald-900/40 transition-all"
                title="AI প্রস্তাবনা তৈরি করুন"
              >
                <Sparkles className="w-3.5 h-3.5 text-emerald-500" />
                <span>AI কোটেশন হেলপার</span>
              </button>
            )}

            {/* Notifications Dropdown */}
            <div className="relative">
              <button
                onClick={() => setNotifOpen(!notifOpen)}
                className={`p-2 rounded-lg relative transition-colors ${
                  darkMode ? 'hover:bg-slate-800 text-slate-300' : 'hover:bg-slate-100 text-slate-600'
                }`}
                aria-label="Notifications"
              >
                <Bell className="w-4 h-4" />
                {state.notifications.length > 0 && (
                  <span className="absolute top-1 right-1 w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                )}
              </button>

              {notifOpen && (
                <div className={`absolute right-0 mt-2 w-80 rounded-xl shadow-xl border p-3 z-50 transition-all ${
                  darkMode ? 'bg-slate-900 border-slate-800 text-slate-200' : 'bg-white border-slate-200 text-slate-800'
                }`}>
                  <div className="flex items-center justify-between pb-2 border-b border-slate-200 dark:border-slate-800 mb-2">
                    <span className="text-xs font-bold uppercase text-slate-500">নোটিফিকেশন</span>
                    <span className="text-[10px] bg-emerald-100 dark:bg-emerald-900/50 text-emerald-600 dark:text-emerald-300 px-1.5 py-0.5 rounded font-semibold">
                      {state.notifications.length} টি নতুন
                    </span>
                  </div>
                  <div className="space-y-2 max-h-60 overflow-y-auto">
                    {state.notifications.map((n) => (
                      <div key={n.id} className="p-2 rounded-lg text-xs bg-slate-50 dark:bg-slate-800/50 border border-slate-100 dark:border-slate-800">
                        <div className="font-semibold text-slate-900 dark:text-white mb-0.5">
                          {language === 'bn' ? n.title_bn : n.title_en}
                        </div>
                        <div className="text-slate-600 dark:text-slate-300">
                          {language === 'bn' ? n.message_bn : n.message_en}
                        </div>
                        <div className="text-[10px] text-slate-400 mt-1">{new Date(n.created_at).toLocaleDateString()}</div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Dark / Light Mode Toggle */}
            <button
              onClick={() => setDarkMode(!darkMode)}
              className={`p-2 rounded-lg transition-colors ${
                darkMode ? 'hover:bg-slate-800 text-amber-400' : 'hover:bg-slate-100 text-slate-600'
              }`}
              title="থিম পরিবর্তন"
            >
              {darkMode ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            </button>

            {/* Account Modal Button */}
            <button
              onClick={() => setAuthModalOpen(true)}
              className="flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-bold bg-slate-100 dark:bg-slate-800 text-slate-800 dark:text-slate-200 border border-slate-200 dark:border-slate-700 hover:bg-slate-200 dark:hover:bg-slate-700 transition-all"
            >
              <User className="w-3.5 h-3.5 text-emerald-600" />
              <span>{t('nav_login', 'লগইন/একাউন্ট')}</span>
            </button>

            {/* Portal Dashboard Link */}
            <Link
              href={isAdmin ? '/admin' : '/dashboard'}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-extrabold bg-emerald-50 dark:bg-emerald-950/80 text-emerald-700 dark:text-emerald-300 hover:bg-emerald-100 transition-colors border border-emerald-200 dark:border-emerald-800"
            >
              <LayoutDashboard className="w-3.5 h-3.5 text-emerald-600" />
              <span>{isAdmin ? t('nav_admin', 'অ্যাডমিন প্যানেল') : t('nav_dashboard', 'কাস্টমার ড্যাশবোর্ড')}</span>
            </Link>

            {/* Primary CTA */}
            <Link
              href="/contact"
              className="flex items-center gap-1.5 px-4 py-2 rounded-lg text-xs font-extrabold bg-emerald-600 text-white hover:bg-emerald-700 shadow-md shadow-emerald-500/20 transition-all hover:translate-y-[-1px]"
            >
              <span>{t('nav_get_quote', 'কোটেশন নিন')}</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          {/* Mobile Menu Toggle */}
          <div className="flex md:hidden items-center gap-2">
            <button
              onClick={toggleLanguage}
              className="p-1.5 rounded-lg text-xs font-bold bg-slate-100 dark:bg-slate-800 text-emerald-600"
            >
              {language === 'bn' ? 'EN' : 'বাংলা'}
            </button>
            <button
              onClick={() => setDarkMode(!darkMode)}
              className="p-2 rounded-lg text-slate-600 dark:text-slate-300"
            >
              {darkMode ? <Sun className="w-4 h-4 text-amber-400" /> : <Moon className="w-4 h-4" />}
            </button>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-lg text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden border-t border-slate-200 dark:border-slate-800 px-4 pt-3 pb-6 space-y-3 bg-white dark:bg-slate-900 shadow-lg">
          <div className="grid grid-cols-2 gap-2 mb-3">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className={`px-3 py-2 rounded-lg text-sm font-bold ${
                  pathname === link.href
                    ? 'bg-emerald-50 dark:bg-emerald-950 text-emerald-600'
                    : 'text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800'
                }`}
              >
                {link.name}
              </Link>
            ))}
          </div>

          <div className="pt-2 border-t border-slate-200 dark:border-slate-800 space-y-2">
            <Link
              href={isAdmin ? '/admin' : '/dashboard'}
              onClick={() => setMobileMenuOpen(false)}
              className="w-full flex items-center justify-center gap-2 px-4 py-2 rounded-lg text-sm font-bold bg-emerald-50 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-300"
            >
              <LayoutDashboard className="w-4 h-4 text-emerald-600" />
              <span>{isAdmin ? 'অ্যাডমিন ড্যাশবোর্ড' : 'কাস্টমার ড্যাশবোর্ড'}</span>
            </Link>

            <Link
              href="/contact"
              onClick={() => setMobileMenuOpen(false)}
              className="w-full flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg text-sm font-extrabold bg-emerald-600 text-white"
            >
              <span>ফ্রি কোটেশন নিন</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      )}

      <AuthModal isOpen={authModalOpen} onClose={() => setAuthModalOpen(false)} />
    </header>
  );
}
