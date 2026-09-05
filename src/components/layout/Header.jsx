import React from 'react';
import { Menu, Sparkles, Database, FileSpreadsheet } from 'lucide-react';

export default function Header({ onToggleMobileMenu, activeTabName = 'Overview' }) {
  return (
    <header className="bg-white border-b border-navy-200 sticky top-0 z-30 shadow-xs">
      <div className="px-4 sm:px-6 lg:px-8 py-4 flex flex-col md:flex-row md:items-center justify-between gap-4">
        {/* Left: Branding & Mobile Menu */}
        <div className="flex items-start sm:items-center gap-3">
          <button
            onClick={onToggleMobileMenu}
            className="md:hidden p-2 text-navy-600 hover:text-navy-900 hover:bg-navy-100 rounded-lg shrink-0 mt-0.5"
            aria-label="Open Navigation Menu"
          >
            <Menu className="w-5 h-5" />
          </button>

          <div>
            <div className="flex flex-wrap items-center gap-2">
              <h1 className="text-xl sm:text-2xl font-extrabold text-navy-900 tracking-tight">
                Job Market Analytics
              </h1>
              <span className="inline-flex items-center gap-1 text-[11px] font-semibold bg-brand-50 text-brand-700 border border-brand-200 px-2.5 py-0.5 rounded-full">
                <Sparkles className="w-3 h-3 text-brand-600" />
                Python • Pandas • Data Analysis • Visualization
              </span>
            </div>
            <p className="text-xs sm:text-sm text-navy-500 mt-1 max-w-2xl leading-relaxed">
              Explore job-market trends, in-demand skills, locations, and career opportunities through data-driven insights.
            </p>
          </div>
        </div>

        {/* Right: Analytical Source Indicators */}
        <div className="hidden lg:flex items-center gap-3 shrink-0">
          <div className="flex items-center gap-2 px-3 py-1.5 bg-navy-50 border border-navy-200 rounded-lg text-xs font-mono text-navy-700">
            <Database className="w-3.5 h-3.5 text-brand-600" />
            <span>893 Listings</span>
          </div>

          <a
            href="https://github.com/AkhilaMadasthu/DataAnalysis-JobMarket"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1.5 px-3 py-1.5 bg-navy-900 hover:bg-navy-800 text-white rounded-lg text-xs font-semibold shadow-xs transition-colors"
          >
            <FileSpreadsheet className="w-3.5 h-3.5 text-brand-300" />
            <span>GitHub Repository</span>
          </a>
        </div>
      </div>
    </header>
  );
}
