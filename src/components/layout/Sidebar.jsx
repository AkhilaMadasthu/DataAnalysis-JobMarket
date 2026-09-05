import React from 'react';
import {
  LayoutDashboard,
  Briefcase,
  Code2,
  MapPin,
  Banknote,
  Database,
  Info,
  Layers,
  ChevronRight,
  ExternalLink,
  Menu,
  X,
} from 'lucide-react';

export const NAV_ITEMS = [
  { id: 'overview', label: 'Overview', icon: LayoutDashboard, badge: null },
  { id: 'job-market', label: 'Job Market', icon: Briefcase, badge: 'Filters' },
  { id: 'skills', label: 'Skills Intelligence', icon: Code2, badge: '63 Skills' },
  { id: 'locations', label: 'Locations', icon: MapPin, badge: '31 Hubs' },
  { id: 'salary-insights', label: 'Salary Insights', icon: Banknote, badge: '₹3L-15L' },
  { id: 'data-explorer', label: 'Data Explorer', icon: Database, badge: '893 Rows' },
  { id: 'about-project', label: 'About Project', icon: Info, badge: null },
];

export default function Sidebar({
  activeTab,
  onSelectTab,
  isMobileOpen,
  setIsMobileOpen,
}) {
  return (
    <>
      {/* Mobile Drawer Overlay */}
      {isMobileOpen && (
        <div
          className="fixed inset-0 z-40 bg-navy-950/60 backdrop-blur-xs md:hidden"
          onClick={() => setIsMobileOpen(false)}
        />
      )}

      {/* Sidebar Container */}
      <aside
        className={`fixed top-0 bottom-0 left-0 z-40 w-64 bg-navy-900 text-navy-100 flex flex-col border-r border-navy-800 transition-transform duration-300 ease-in-out md:translate-x-0 ${
          isMobileOpen ? 'translate-x-0 shadow-2xl' : '-translate-x-full'
        }`}
      >
        {/* Brand Header */}
        <div className="p-5 border-b border-navy-800 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-lg bg-brand-600 flex items-center justify-center text-white shadow-sm font-bold text-base">
              <Layers className="w-5 h-5" />
            </div>
            <div>
              <h1 className="text-sm font-bold text-white tracking-tight">MarketLens</h1>
              <span className="text-[10px] font-mono text-brand-300 block">Job Market BI</span>
            </div>
          </div>

          {/* Close button on mobile */}
          <button
            onClick={() => setIsMobileOpen(false)}
            className="md:hidden p-1 text-navy-400 hover:text-white rounded"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Dataset Quick Summary Banner */}
        <div className="p-3.5 mx-3 mt-3 rounded-lg bg-navy-800/80 border border-navy-700/60 text-xs">
          <div className="flex items-center justify-between text-navy-300 mb-1">
            <span className="text-[10px] uppercase font-semibold tracking-wider text-navy-400">Dataset Scope</span>
            <span className="font-mono text-[10px] text-emerald-400 font-semibold">● Live Verified</span>
          </div>
          <div className="font-semibold text-white">893 Verified Tech Listings</div>
          <div className="text-[11px] text-navy-400 mt-0.5">16 Roles • 31 Cities • 63 Skills</div>
        </div>

        {/* Navigation Items */}
        <nav className="flex-1 px-3 py-4 space-y-1 overflow-y-auto">
          <div className="px-2 pb-2 text-[10px] font-semibold uppercase tracking-wider text-navy-400">
            Analytics Views
          </div>

          {NAV_ITEMS.map(item => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;

            return (
              <button
                key={item.id}
                onClick={() => {
                  onSelectTab(item.id);
                  if (setIsMobileOpen) setIsMobileOpen(false);
                }}
                className={`w-full flex items-center justify-between px-3 py-2.5 rounded-lg text-xs font-medium transition-all group cursor-pointer ${
                  isActive
                    ? 'bg-brand-600 text-white shadow-sm font-semibold'
                    : 'text-navy-300 hover:bg-navy-800 hover:text-white'
                }`}
              >
                <div className="flex items-center gap-2.5 min-w-0">
                  <Icon
                    className={`w-4 h-4 shrink-0 transition-colors ${
                      isActive ? 'text-white' : 'text-navy-400 group-hover:text-brand-300'
                    }`}
                  />
                  <span className="truncate">{item.label}</span>
                </div>

                {item.badge && (
                  <span
                    className={`text-[10px] font-mono px-1.5 py-0.5 rounded ${
                      isActive
                        ? 'bg-brand-700/80 text-white'
                        : 'bg-navy-800 text-navy-400 group-hover:bg-navy-700 group-hover:text-navy-200'
                    }`}
                  >
                    {item.badge}
                  </span>
                )}
              </button>
            );
          })}
        </nav>

        {/* Sidebar Footer Link */}
        <div className="p-3.5 border-t border-navy-800 bg-navy-950/50">
          <a
            href="https://github.com/AkhilaMadasthu/DataAnalysis-JobMarket"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-between text-xs text-navy-300 hover:text-white p-2 rounded-md hover:bg-navy-800/80 transition-colors"
          >
            <div className="flex items-center gap-2 min-w-0">
              <div className="w-2 h-2 rounded-full bg-emerald-400 shrink-0" />
              <div className="truncate">
                <span className="block font-medium truncate">Akhila Madasthu</span>
                <span className="text-[10px] text-navy-400 block truncate">Data Analyst Portfolio</span>
              </div>
            </div>
            <ExternalLink className="w-3.5 h-3.5 text-navy-400 shrink-0" />
          </a>
        </div>
      </aside>
    </>
  );
}
