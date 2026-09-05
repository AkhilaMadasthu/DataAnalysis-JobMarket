import React, { useState } from 'react';
import Sidebar, { NAV_ITEMS } from './components/layout/Sidebar';
import Header from './components/layout/Header';
import Footer from './components/layout/Footer';
import OverviewPage from './pages/OverviewPage';
import JobMarketPage from './pages/JobMarketPage';
import SkillsPage from './pages/SkillsPage';
import LocationsPage from './pages/LocationsPage';
import SalaryInsightsPage from './pages/SalaryInsightsPage';
import DataExplorerPage from './pages/DataExplorerPage';
import AboutProjectPage from './pages/AboutProjectPage';
import { ALL_JOBS } from './data/dataset';

export default function App() {
  const [activeTab, setActiveTab] = useState('overview');
  const [isMobileOpen, setIsMobileOpen] = useState(false);

  const activeNavItem = NAV_ITEMS.find(item => item.id === activeTab);

  return (
    <div className="min-h-screen bg-navy-50 flex flex-col font-sans">
      {/* Sidebar Navigation */}
      <Sidebar
        activeTab={activeTab}
        onSelectTab={setActiveTab}
        isMobileOpen={isMobileOpen}
        setIsMobileOpen={setIsMobileOpen}
      />

      {/* Main Content Area */}
      <div className="md:pl-64 flex flex-col flex-1 min-w-0">
        {/* Top Header */}
        <Header
          onToggleMobileMenu={() => setIsMobileOpen(!isMobileOpen)}
          activeTabName={activeNavItem ? activeNavItem.label : 'Overview'}
        />

        {/* Page Content Container */}
        <main className="flex-1 px-4 sm:px-6 lg:px-8 py-6 max-w-7xl w-full mx-auto">
          {activeTab === 'overview' && <OverviewPage jobs={ALL_JOBS} />}
          {activeTab === 'job-market' && <JobMarketPage jobs={ALL_JOBS} />}
          {activeTab === 'skills' && <SkillsPage jobs={ALL_JOBS} />}
          {activeTab === 'locations' && <LocationsPage jobs={ALL_JOBS} />}
          {activeTab === 'salary-insights' && <SalaryInsightsPage jobs={ALL_JOBS} />}
          {activeTab === 'data-explorer' && <DataExplorerPage jobs={ALL_JOBS} />}
          {activeTab === 'about-project' && <AboutProjectPage />}
        </main>

        {/* Portfolio Footer */}
        <Footer />
      </div>
    </div>
  );
}
