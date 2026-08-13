'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { INITIAL_CASE_STUDIES } from '@/lib/data/initialData';
import { CaseStudy } from '@/types';
import { 
  Building2, 
  ExternalLink, 
  CheckCircle2, 
  Sparkles, 
  ArrowRight, 
  Filter, 
  Layers, 
  Code, 
  Search,
  X
} from 'lucide-react';

export default function PortfolioPage() {
  const [darkMode, setDarkMode] = useState(false);
  const [activeCategory, setActiveCategory] = useState<string>('All');
  const [selectedCaseStudy, setSelectedCaseStudy] = useState<CaseStudy | null>(null);

  const categories = ['All', 'E-commerce', 'Healthcare', 'FinTech', 'SaaS', 'Education'];

  const filteredProjects = activeCategory === 'All'
    ? INITIAL_CASE_STUDIES
    : INITIAL_CASE_STUDIES.filter(cs => cs.category.toLowerCase().includes(activeCategory.toLowerCase()));

  return (
    <div className={`min-h-screen font-sans ${darkMode ? 'bg-slate-950 text-slate-100' : 'bg-slate-50 text-slate-900'} transition-colors duration-200`}>
      <Navbar darkMode={darkMode} setDarkMode={setDarkMode} />

      {/* Banner */}
      <section className="py-12 bg-gradient-to-b from-blue-900 via-indigo-950 to-slate-900 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-3">
          <span className="text-xs font-bold uppercase tracking-wider text-amber-400 bg-amber-950/80 px-3 py-1 rounded-full border border-amber-800">
            Sample Website Concepts
          </span>
          <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight">
            Design Showcase & Case Concepts
          </h1>
          <p className="text-xs sm:text-sm text-slate-300 max-w-2xl mx-auto">
            Explore sample website concepts built to demonstrate features for e-commerce, healthcare booking, coaching centers, and business portals.
          </p>
        </div>
      </section>

      {/* Category Filter */}
      <section className="py-6 bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-2 overflow-x-auto pb-1">
            <span className="text-xs font-bold text-slate-400 uppercase mr-2 shrink-0">Category:</span>
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-3.5 py-1.5 rounded-xl text-xs font-bold shrink-0 transition-colors ${
                  activeCategory === cat
                    ? 'bg-blue-600 text-white'
                    : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Portfolio Grid */}
      <section className="py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredProjects.map((cs) => (
              <div
                key={cs.id}
                className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between group"
              >
                <div>
                  <div className="relative h-52 bg-slate-100 dark:bg-slate-800 overflow-hidden">
                    <img
                      src={cs.image_url}
                      alt={cs.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute top-3 left-3 bg-amber-400 text-slate-950 font-extrabold text-[10px] uppercase px-2.5 py-1 rounded-md shadow">
                      Sample website concept
                    </div>
                  </div>

                  <div className="p-6">
                    <span className="text-[11px] font-bold text-blue-600 dark:text-blue-400 uppercase tracking-wider block mb-1">
                      {cs.category}
                    </span>
                    <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-2 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                      {cs.title}
                    </h3>
                    <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed mb-4">
                      {cs.summary}
                    </p>

                    <div className="space-y-2 mb-4">
                      <div className="text-[11px] text-slate-500 font-semibold uppercase">Technologies:</div>
                      <div className="flex flex-wrap gap-1.5">
                        {cs.technology.map((tech, i) => (
                          <span
                            key={i}
                            className="text-[10px] font-medium bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 px-2 py-0.5 rounded-md border border-slate-200/60 dark:border-slate-700"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>

                <div className="p-6 pt-0">
                  <button
                    onClick={() => setSelectedCaseStudy(cs)}
                    className="w-full py-2.5 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-800 dark:text-slate-200 font-bold text-xs transition-colors flex items-center justify-center gap-2"
                  >
                    <span>Read Case Study</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Case Study Detail Modal */}
      {selectedCaseStudy && (
        <div className="fixed inset-0 z-50 bg-slate-900/80 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto">
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl max-w-3xl w-full max-h-[90vh] overflow-y-auto p-6 sm:p-8 relative shadow-2xl">
            
            <button
              onClick={() => setSelectedCaseStudy(null)}
              className="absolute top-4 right-4 p-2 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-500 hover:text-slate-900 dark:hover:text-white"
            >
              <X className="w-5 h-5" />
            </button>

            <span className="text-xs font-bold uppercase tracking-wider text-blue-600 dark:text-blue-400 bg-blue-50 dark:bg-blue-950 px-3 py-1 rounded-full border border-blue-200 dark:border-blue-800 inline-block mb-3">
              {selectedCaseStudy.category} • Sample website concept
            </span>

            <h2 className="text-2xl font-extrabold text-slate-900 dark:text-white mb-4">
              {selectedCaseStudy.title}
            </h2>

            <div className="rounded-2xl overflow-hidden mb-6 h-64 bg-slate-100">
              <img
                src={selectedCaseStudy.image_url}
                alt={selectedCaseStudy.title}
                className="w-full h-full object-cover"
              />
            </div>

            <div className="space-y-6 text-xs text-slate-700 dark:text-slate-300">
              <div className="bg-slate-50 dark:bg-slate-800/50 p-4 rounded-xl border border-slate-200 dark:border-slate-800">
                <h4 className="font-bold text-sm text-slate-900 dark:text-white mb-1">Project Challenge:</h4>
                <p className="leading-relaxed">{selectedCaseStudy.challenge}</p>
              </div>

              <div className="bg-slate-50 dark:bg-slate-800/50 p-4 rounded-xl border border-slate-200 dark:border-slate-800">
                <h4 className="font-bold text-sm text-slate-900 dark:text-white mb-1">Agency Solution:</h4>
                <p className="leading-relaxed">{selectedCaseStudy.solution}</p>
              </div>

              <div>
                <h4 className="font-bold text-sm text-slate-900 dark:text-white mb-2">Key Features Implemented:</h4>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {selectedCaseStudy.features.map((feat, i) => (
                    <li key={i} className="flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="pt-6 border-t border-slate-200 dark:border-slate-800 mt-6 flex justify-end">
              <Link
                href="/contact"
                className="px-6 py-2.5 rounded-xl bg-blue-600 text-white font-bold text-xs hover:bg-blue-700"
              >
                Request Similar System
              </Link>
            </div>

          </div>
        </div>
      )}

      <Footer />
    </div>
  );
}
