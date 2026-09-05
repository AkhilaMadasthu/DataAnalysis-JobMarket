import React, { useState, useMemo } from 'react';
import {
  Briefcase,
  MapPin,
  Code2,
  Banknote,
  Users,
  Building,
  TrendingUp,
  Sparkles,
  Layers,
  Award,
} from 'lucide-react';
import StatCard from '../components/common/StatCard';
import InsightCard from '../components/common/InsightCard';
import BarChart from '../components/charts/BarChart';
import HorizontalBar from '../components/charts/HorizontalBar';
import DonutChart from '../components/charts/DonutChart';
import SalaryHistogram from '../components/charts/SalaryHistogram';
import {
  calculateKPIs,
  getRoleDistribution,
  getLocationDistribution,
  getSkillsDistribution,
  getExperienceDistribution,
  getWorkTypeDistribution,
  getSalaryHistogram,
} from '../utils/analytics';
import { formatSalaryLPA, formatSalaryINR, formatPercent } from '../utils/formatters';

export default function OverviewPage({ jobs = [] }) {
  const [roleLimit, setRoleLimit] = useState(10);
  const [locationLimit, setLocationLimit] = useState(10);

  // Dynamic calculations from dataset
  const kpis = useMemo(() => calculateKPIs(jobs), [jobs]);
  const roleData = useMemo(() => getRoleDistribution(jobs, roleLimit), [jobs, roleLimit]);
  const locationData = useMemo(() => getLocationDistribution(jobs, locationLimit), [jobs, locationLimit]);
  const topSkillsData = useMemo(() => getSkillsDistribution(jobs, 8), [jobs]);
  const experienceData = useMemo(() => getExperienceDistribution(jobs), [jobs]);
  const workTypeData = useMemo(() => getWorkTypeDistribution(jobs), [jobs]);
  const salaryHistData = useMemo(() => getSalaryHistogram(jobs), [jobs]);

  const overviewInsights = [
    `Data Engineering (148 postings) and Java Development (133 postings) represent the highest role volume, followed closely by Business Analysis (131) and Data Analysis (102).`,
    `Bangalore is the epicenter of hiring with 199 listings (22.3% share), more than double the second largest tech city (Mumbai with 79 listings).`,
    `Python is the #1 most required technical skill (66.9% of listings), followed by SQL (61.9%) and Git (54.2%).`,
    `Average compensation across the 893 positions stands at ₹9.17 LPA, with Senior Python Developers and Data Scientists commanding top tier averages exceeding ₹11.2 LPA and ₹9.5 LPA respectively.`,
    `Mid-Senior Level professionals are in peak demand (62.1%), while Entry-Level roles make up 25.3% of postings.`,
  ];

  return (
    <div className="space-y-8 animate-in fade-in duration-300">
      {/* Top Banner */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-2 border-b border-navy-200">
        <div>
          <h2 className="text-lg font-bold text-navy-900 tracking-tight">Job Market Overview</h2>
          <p className="text-xs text-navy-500 mt-0.5">
            Holistic snapshot of hiring demand, geographic concentration, required skills, and compensation benchmarks.
          </p>
        </div>
        <div className="flex items-center gap-2">
          <span className="text-xs font-mono text-navy-500 bg-white border border-navy-200 px-3 py-1.5 rounded-lg shadow-2xs">
            Dataset: <strong className="text-navy-900 font-bold">{kpis.totalListings} Listings</strong>
          </span>
        </div>
      </div>

      {/* KPI Stat Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-4">
        <StatCard
          icon={Briefcase}
          title="Total Listings"
          value={kpis.totalListings}
          subtitle="Analyzed job postings"
          badge="Complete"
          badgeType="brand"
        />

        <StatCard
          icon={Layers}
          title="Unique Roles"
          value={kpis.uniqueRoles}
          subtitle="Tech & data profiles"
          badge="16 Tracks"
          badgeType="neutral"
        />

        <StatCard
          icon={MapPin}
          title="Top Tech Hub"
          value="Bangalore"
          subtitle="199 jobs (22.3% share)"
          badge="31 Cities"
          badgeType="positive"
        />

        <StatCard
          icon={Code2}
          title="Top Skill"
          value={kpis.topSkill.name}
          subtitle={`${kpis.topSkill.count} listings (${formatPercent(kpis.topSkill.percent)})`}
          badge="#1 Tech"
          badgeType="brand"
        />

        <StatCard
          icon={Banknote}
          title="Average Salary"
          value={formatSalaryLPA(kpis.averageSalary)}
          subtitle={`Median: ${formatSalaryLPA(kpis.medianSalary)}`}
          badge="₹3L-15L"
          badgeType="positive"
        />

        <StatCard
          icon={Users}
          title="Remote Share"
          value={formatPercent(kpis.remotePercent)}
          subtitle={`${jobs.filter(j => j.workType === 'Remote').length} remote positions`}
          badge="Work Mode"
          badgeType="warning"
        />
      </div>

      {/* Primary Analytics Grid: Roles & Locations */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Chart 1: Jobs by Role */}
        <div className="lg:col-span-7 card-subtle p-5 bg-white">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-4">
            <div>
              <h3 className="text-sm font-bold text-navy-900">Job Demand by Specialization</h3>
              <p className="text-xs text-navy-500 mt-0.5">Top hiring volume across technical job titles</p>
            </div>
            {/* Top N Toggle */}
            <div className="flex items-center gap-1 bg-navy-100 p-1 rounded-md text-xs font-medium">
              {[5, 10, 15].map(n => (
                <button
                  key={n}
                  onClick={() => setRoleLimit(n)}
                  className={`px-2.5 py-1 rounded transition-colors ${
                    roleLimit === n
                      ? 'bg-white text-brand-700 shadow-2xs font-semibold'
                      : 'text-navy-600 hover:text-navy-900'
                  }`}
                >
                  Top {n}
                </button>
              ))}
            </div>
          </div>

          <BarChart
            data={roleData}
            xKey="name"
            yKey="count"
            height={290}
            barColor="#2563eb"
            barHoverColor="#1d4ed8"
            valueFormatter={val => `${val} jobs`}
          />
        </div>

        {/* Chart 2: Jobs by Location */}
        <div className="lg:col-span-5 card-subtle p-5 bg-white flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between gap-2 mb-4">
              <div>
                <h3 className="text-sm font-bold text-navy-900">Top Hiring Hubs</h3>
                <p className="text-xs text-navy-500 mt-0.5">Geographic job concentration across India</p>
              </div>
              <span className="text-[11px] font-mono font-semibold text-navy-500 bg-navy-100 px-2 py-0.5 rounded">
                Top 8 Cities
              </span>
            </div>

            <HorizontalBar
              data={locationData.slice(0, 8)}
              nameKey="name"
              valueKey="count"
              percentKey="percent"
              barColor="#059669"
              valueFormatter={val => `${val} jobs`}
            />
          </div>

          <div className="mt-4 pt-3 border-t border-navy-100 text-[11px] text-navy-500 flex items-center justify-between">
            <span>Tier-1 Hubs (BLR, BOM, HYD, DEL): <strong>494 jobs (55.3%)</strong></span>
          </div>
        </div>
      </div>

      {/* Secondary Analytics Grid: Top Skills & Experience Donut */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Chart 3: Top Skills */}
        <div className="lg:col-span-7 card-subtle p-5 bg-white">
          <div className="flex items-center justify-between gap-2 mb-4">
            <div>
              <h3 className="text-sm font-bold text-navy-900">Most In-Demand Skills</h3>
              <p className="text-xs text-navy-500 mt-0.5">Frequency of technical keywords across job descriptions</p>
            </div>
            <span className="text-[11px] font-semibold text-brand-700 bg-brand-50 px-2 py-0.5 rounded border border-brand-200">
              63 Distinct Skills
            </span>
          </div>

          <BarChart
            data={topSkillsData}
            xKey="name"
            yKey="count"
            height={280}
            barColor="#3b82f6"
            barHoverColor="#1d4ed8"
            valueFormatter={val => `${val} mentions`}
          />
        </div>

        {/* Chart 4: Experience Distribution */}
        <div className="lg:col-span-5 card-subtle p-5 bg-white">
          <div className="mb-2">
            <h3 className="text-sm font-bold text-navy-900">Experience Level Distribution</h3>
            <p className="text-xs text-navy-500 mt-0.5">Job postings segmented by seniority tier</p>
          </div>

          <DonutChart
            data={experienceData}
            nameKey="name"
            valueKey="count"
            colors={['#2563eb', '#059669', '#d97706', '#dc2626', '#64748b']}
          />
        </div>
      </div>

      {/* Chart 5: Compensation Distribution */}
      <div className="card-subtle p-5 bg-white">
        <SalaryHistogram
          data={salaryHistData}
          meanSalary={kpis.averageSalary}
          medianSalary={kpis.medianSalary}
          height={260}
        />
      </div>

      {/* Executive Key Takeaways Card */}
      <InsightCard
        title="Key Insights from Data Analysis Notebook"
        subtitle="Analytical conclusions drawn from univariate and bivariate exploration"
        insights={overviewInsights}
        icon={Sparkles}
      />
    </div>
  );
}
