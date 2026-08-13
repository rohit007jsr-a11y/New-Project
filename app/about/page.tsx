'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { INITIAL_TEAM } from '@/lib/data/initialData';
import { Building2, ShieldCheck, Globe, Users, HeartHandshake, Award, ArrowRight } from 'lucide-react';

export default function AboutPage() {
  const [darkMode, setDarkMode] = useState(false);
  const team = INITIAL_TEAM;

  return (
    <div className={`min-h-screen font-sans ${darkMode ? 'bg-slate-950 text-slate-100' : 'bg-slate-50 text-slate-900'} transition-colors duration-200`}>
      <Navbar darkMode={darkMode} setDarkMode={setDarkMode} />

      {/* Header Banner */}
      <section className="py-12 bg-gradient-to-b from-blue-900 via-indigo-950 to-slate-900 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-3">
          <span className="text-xs font-bold uppercase tracking-wider text-blue-400 bg-blue-950/80 px-3 py-1 rounded-full border border-blue-800">
            About PartnerHub Agency
          </span>
          <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight">
            Your Dedicated Digital Growth Partner
          </h1>
          <p className="text-xs sm:text-sm text-slate-300 max-w-2xl mx-auto">
            We partner with ambitious founders, established companies, educational institutions, and organizations to craft high-performing digital systems.
          </p>
        </div>
      </section>

      {/* Mission & Story */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <div className="space-y-4">
              <span className="text-xs font-bold uppercase tracking-wider text-blue-600 dark:text-blue-400">
                Our Story & Vision
              </span>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white">
                Eliminating Agency Complexity with Transparent Digital Craftsmanship
              </h2>
              <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                PartnerHub Agency was founded with a clear directive: provide businesses with predictable website development, full code ownership, and direct portal oversight without the inflated overhead of traditional corporate agencies.
              </p>
              <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                From simple e-commerce storefronts accepting local mobile payments to multi-tenant SaaS platforms integrated with global Stripe checkouts, our engineering standards prioritize speed, security, and measurable conversion goals.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="bg-white dark:bg-slate-900 p-6 rounded-2xl border border-slate-200 dark:border-slate-800 space-y-2 text-center">
                <div className="text-3xl font-extrabold text-blue-600 dark:text-blue-400">100%</div>
                <div className="text-xs font-semibold text-slate-700 dark:text-slate-300">BDT Price Transparency</div>
              </div>
              <div className="bg-white dark:bg-slate-900 p-6 rounded-2xl border border-slate-200 dark:border-slate-800 space-y-2 text-center">
                <div className="text-3xl font-extrabold text-indigo-600 dark:text-indigo-400">100%</div>
                <div className="text-xs font-semibold text-slate-700 dark:text-slate-300">Mobile & Desktop Friendly</div>
              </div>
              <div className="bg-white dark:bg-slate-900 p-6 rounded-2xl border border-slate-200 dark:border-slate-800 space-y-2 text-center">
                <div className="text-3xl font-extrabold text-emerald-600 dark:text-emerald-400">100%</div>
                <div className="text-xs font-semibold text-slate-700 dark:text-slate-300">Source Code Transfer</div>
              </div>
              <div className="bg-white dark:bg-slate-900 p-6 rounded-2xl border border-slate-200 dark:border-slate-800 space-y-2 text-center">
                <div className="text-3xl font-extrabold text-amber-500">24/7</div>
                <div className="text-xs font-semibold text-slate-700 dark:text-slate-300">Client Portal Access</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Meet the Team */}
      <section className="py-16 bg-white dark:bg-slate-900 border-t border-slate-200 dark:border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-xl mx-auto mb-12">
            <span className="text-xs font-bold uppercase tracking-wider text-indigo-600 dark:text-indigo-400 block mb-1">
              Core Leadership
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white">
              Meet Our Agency Team
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {team.map((tm) => (
              <div key={tm.id} className="bg-slate-50 dark:bg-slate-800/40 p-6 rounded-2xl border border-slate-200 dark:border-slate-800 text-center space-y-3">
                <img
                  src={tm.avatar}
                  alt={tm.name}
                  className="w-20 h-20 rounded-full mx-auto object-cover border-2 border-blue-500/30"
                />
                <div>
                  <h3 className="font-bold text-base text-slate-900 dark:text-white">{tm.name}</h3>
                  <div className="text-xs text-blue-600 dark:text-blue-400 font-semibold">{tm.role}</div>
                </div>
                <div className="flex flex-wrap gap-1 justify-center pt-2">
                  {tm.skills.map((s, i) => (
                    <span key={i} className="text-[10px] bg-slate-200 dark:bg-slate-700 text-slate-700 dark:text-slate-300 px-2 py-0.5 rounded">
                      {s}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
