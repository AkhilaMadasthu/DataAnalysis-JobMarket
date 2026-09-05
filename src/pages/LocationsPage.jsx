import React, { useState, useMemo } from 'react';
import {
  MapPin,
  Building,
  Briefcase,
  Banknote,
  TrendingUp,
  Sparkles,
  Compass,
} from 'lucide-react';
import HorizontalBar from '../components/charts/HorizontalBar';
import StackedBarChart from '../components/charts/StackedBarChart';
import StatCard from '../components/common/StatCard';
import InsightCard from '../components/common/InsightCard';
import {
  getLocationDistribution,
  getRoleDistribution,
  getWorkTypeDistribution,
  getCrosstab,
  getSalaryByLocation,
} from '../utils/analytics';
import { formatSalaryLPA, formatPercent } from '../utils/formatters';

export default function LocationsPage({ jobs = [] }) {
  const [selectedCity, setSelectedCity] = useState('Bangalore');

  const allLocations = useMemo(() => getLocationDistribution(jobs, 31), [jobs]);
  const salaryByLoc = useMemo(() => getSalaryByLocation(jobs, 5), [jobs]);

  // Selected City details
  const cityJobs = useMemo(() => {
    return jobs.filter(j => j.location === selectedCity);
  }, [jobs, selectedCity]);

  const cityRoles = useMemo(() => getRoleDistribution(cityJobs, 5), [cityJobs]);
  const cityWorkTypes = useMemo(() => getWorkTypeDistribution(cityJobs), [cityJobs]);

  const citySalary = useMemo(() => {
    const salaries = cityJobs.map(j => j.salary).filter(s => s > 0);
    if (salaries.length === 0) return 0;
    return Math.round(salaries.reduce((a, b) => a + b, 0) / salaries.length);
  }, [cityJobs]);

  // Crosstab from notebook: Top Locations vs Work Type
  const locVsWorkTypeCrosstab = useMemo(() => {
    const topLocs = allLocations.slice(0, 8).map(l => l.name);
    const filtered = jobs.filter(j => topLocs.includes(j.location));
    return getCrosstab(filtered, 'location', 'workType', 8);
  }, [jobs, allLocations]);

  // Crosstab from notebook: Top Locations vs Experience
  const locVsExpCrosstab = useMemo(() => {
    const topLocs = allLocations.slice(0, 8).map(l => l.name);
    const filtered = jobs.filter(j => topLocs.includes(j.location));
    return getCrosstab(filtered, 'location', 'experience', 8);
  }, [jobs, allLocations]);

  const locationInsights = [
    `Bangalore dominates Indian tech hiring with 199 jobs (22.3%), followed by Nationwide/Remote India postings (87), Mumbai (79), Hyderabad (79), and Gurugram (73).`,
    `The top 5 locations account for over 58% of all job openings analyzed in the project.`,
    `Emerging tech hubs including Pune (41), Visakhapatnam (21), Lucknow (21), and Noida (21) show strong demand for Data Analysts and Python Developers.`,
    `Remote opportunities are available across multiple tech centers, with 306 listings offering fully remote or flexible work arrangements.`,
  ];

  return (
    <div className="space-y-8 animate-in fade-in duration-300">
      {/* Page Header */}
      <div>
        <h2 className="text-lg font-bold text-navy-900 tracking-tight">
          Where Are the Opportunities?
        </h2>
        <p className="text-xs text-navy-500 mt-0.5">
          Geographic distribution of hiring demand across 31 Indian tech cities and commercial hubs.
        </p>
      </div>

      {/* Top City KPI Highlights */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard
          icon={MapPin}
          title="#1 Tech Hub"
          value="Bangalore"
          subtitle="199 jobs (22.3% of market)"
          badge="Market Leader"
          badgeType="brand"
        />

        <StatCard
          icon={Building}
          title="Cities Represented"
          value={allLocations.length}
          subtitle="From Metros to Tier-2 hubs"
          badge="31 Regions"
          badgeType="neutral"
        />

        <StatCard
          icon={TrendingUp}
          title="Top 5 City Share"
          value="58.0%"
          subtitle="517 of 893 total postings"
          badge="High Concentration"
          badgeType="positive"
        />

        <StatCard
          icon={Banknote}
          title="Top Metro Avg Comp"
          value="₹9.37 LPA"
          subtitle="Bangalore average base compensation"
          badge="INR / Annum"
          badgeType="positive"
        />
      </div>

      {/* Primary Grid: Location Rankings & Interactive City Deep Dive */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left: Top 15 Locations Chart */}
        <div className="lg:col-span-7 card-subtle p-5 bg-white">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="text-sm font-bold text-navy-900">Hiring Demand by City</h3>
              <p className="text-xs text-navy-500 mt-0.5">Ranked job counts across top 15 hiring locations</p>
            </div>
            <span className="text-[11px] font-mono text-navy-500 bg-navy-100 px-2 py-0.5 rounded">
              Top 15 Cities
            </span>
          </div>

          <HorizontalBar
            data={allLocations}
            nameKey="name"
            valueKey="count"
            percentKey="percent"
            barColor="#059669"
            valueFormatter={val => `${val} jobs`}
            maxItems={15}
          />
        </div>

        {/* Right: Interactive City Deep Dive */}
        <div className="lg:col-span-5 card-subtle p-5 bg-white flex flex-col justify-between">
          <div>
            <div className="mb-4">
              <h3 className="text-sm font-bold text-navy-900 flex items-center gap-1.5">
                <Compass className="w-4 h-4 text-brand-600" />
                <span>City Deep Dive</span>
              </h3>
              <p className="text-xs text-navy-500 mt-0.5">Select a city to inspect local market dynamics</p>
            </div>

            {/* City Selector */}
            <div className="mb-4">
              <label className="block text-[11px] font-semibold text-navy-600 uppercase mb-1">
                Select Location
              </label>
              <select
                value={selectedCity}
                onChange={e => setSelectedCity(e.target.value)}
                className="w-full text-xs py-2 px-3 bg-navy-50 border border-navy-200 rounded-lg text-navy-900 font-semibold focus:outline-none focus:ring-1 focus:ring-brand-500"
              >
                {allLocations.map(l => (
                  <option key={l.name} value={l.name}>
                    {l.name} ({l.count} jobs)
                  </option>
                ))}
              </select>
            </div>

            {/* City Metrics Summary */}
            <div className="grid grid-cols-2 gap-2 mb-4">
              <div className="p-3 bg-navy-50 rounded-lg border border-navy-100">
                <span className="text-[10px] uppercase font-bold text-navy-400">Total Openings</span>
                <div className="text-lg font-bold font-mono text-navy-900 mt-0.5">
                  {cityJobs.length} <span className="text-xs font-normal text-navy-500">({((cityJobs.length / jobs.length) * 100).toFixed(1)}%)</span>
                </div>
              </div>

              <div className="p-3 bg-navy-50 rounded-lg border border-navy-100">
                <span className="text-[10px] uppercase font-bold text-navy-400">Average Salary</span>
                <div className="text-lg font-bold font-mono text-emerald-700 mt-0.5">
                  {formatSalaryLPA(citySalary)}
                </div>
              </div>
            </div>

            {/* Top Roles in this city */}
            <div>
              <h4 className="text-xs font-bold text-navy-800 mb-2">Top Hiring Roles in {selectedCity}</h4>
              <div className="space-y-1.5">
                {cityRoles.map((r, idx) => (
                  <div key={idx} className="flex items-center justify-between text-xs p-2 rounded bg-navy-50 border border-navy-100/60">
                    <span className="font-medium text-navy-800">{r.name}</span>
                    <span className="font-mono font-bold text-navy-600">{r.count} jobs</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Work Mode Breakdown */}
          <div className="mt-4 pt-3 border-t border-navy-100">
            <span className="text-[11px] font-semibold text-navy-600 block mb-1.5">Work Modes in {selectedCity}:</span>
            <div className="flex flex-wrap gap-1.5">
              {cityWorkTypes.map((wt, idx) => (
                <span key={idx} className="text-[11px] px-2 py-0.5 bg-navy-100 rounded text-navy-700 font-medium">
                  {wt.name}: <strong>{wt.count}</strong>
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Notebook Bivariate Crosstabs: Location vs Work Type & Experience */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="card-subtle p-5 bg-white">
          <StackedBarChart
            crosstabData={locVsWorkTypeCrosstab}
            height={300}
            title="Location vs Work Mode (Top 8 Cities)"
            subtitle="Distribution of On-site, Remote, and Hybrid jobs per city"
            colors={['#059669', '#2563eb', '#d97706']}
          />
        </div>

        <div className="card-subtle p-5 bg-white">
          <StackedBarChart
            crosstabData={locVsExpCrosstab}
            height={300}
            title="Location vs Experience Level (Top 8 Cities)"
            subtitle="Seniority distribution across top hiring locations"
            colors={['#2563eb', '#059669', '#d97706', '#dc2626']}
          />
        </div>
      </div>

      {/* Geographic Insights */}
      <InsightCard
        title="Location Intelligence Insights"
        subtitle="Regional patterns from spatial analysis in the dataset"
        insights={locationInsights}
        icon={Sparkles}
      />
    </div>
  );
}
