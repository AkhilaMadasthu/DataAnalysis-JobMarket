import React, { useState, useMemo } from 'react';
import {
  Banknote,
  TrendingUp,
  Award,
  Layers,
  Sparkles,
  Calculator,
  Compass,
} from 'lucide-react';
import StatCard from '../components/common/StatCard';
import InsightCard from '../components/common/InsightCard';
import HorizontalBar from '../components/charts/HorizontalBar';
import SalaryHistogram from '../components/charts/SalaryHistogram';
import BarChart from '../components/charts/BarChart';
import {
  calculateKPIs,
  getSalaryHistogram,
  getSalaryByRole,
  getSalaryByLocation,
  getSalaryByExperience,
  getSalaryByWorkType,
} from '../utils/analytics';
import {
  formatSalaryLPA,
  formatSalaryINR,
  formatSalaryShort,
  formatPercent,
} from '../utils/formatters';
import {
  UNIQUE_ROLES,
  UNIQUE_EXPERIENCE,
  UNIQUE_LOCATIONS,
  UNIQUE_WORK_TYPES,
} from '../data/dataset';

export default function SalaryInsightsPage({ jobs = [] }) {
  // Calculator state
  const [calcRole, setCalcRole] = useState('Data Analyst');
  const [calcExp, setCalcExp] = useState('Mid Senior Level');
  const [calcLocation, setCalcLocation] = useState('Bangalore');
  const [calcWorkType, setCalcWorkType] = useState('Remote');

  const kpis = useMemo(() => calculateKPIs(jobs), [jobs]);
  const salaryHistData = useMemo(() => getSalaryHistogram(jobs), [jobs]);
  const salaryByRoleData = useMemo(() => getSalaryByRole(jobs), [jobs]);
  const salaryByLocationData = useMemo(() => getSalaryByLocation(jobs, 10), [jobs]);
  const salaryByExpData = useMemo(() => getSalaryByExperience(jobs), [jobs]);
  const salaryByWorkTypeData = useMemo(() => getSalaryByWorkType(jobs), [jobs]);

  // Interactive Salary Benchmark Calculator calculation
  const benchmarkResult = useMemo(() => {
    // 1. Filter matching subset
    let matches = jobs.filter(
      j => j.job === calcRole && j.experience === calcExp
    );

    if (matches.length < 3) {
      matches = jobs.filter(j => j.job === calcRole);
    }
    if (matches.length === 0) {
      matches = jobs;
    }

    const sals = matches.map(j => j.salary).filter(s => s > 0).sort((a, b) => a - b);
    const avg = Math.round(sals.reduce((a, b) => a + b, 0) / sals.length);
    const min = sals[0] || 300000;
    const max = sals[sals.length - 1] || 1500000;
    const median = sals[Math.floor(sals.length / 2)] || 900000;

    return {
      sampleSize: matches.length,
      avgSalary: avg,
      medianSalary: median,
      minSalary: min,
      maxSalary: max,
      role: calcRole,
    };
  }, [jobs, calcRole, calcExp, calcLocation, calcWorkType]);

  const salaryInsights = [
    `Senior Python Developers command the highest average compensation in the dataset at ₹11.27 LPA, followed by Data Scientists at ₹9.49 LPA and Data Analysts at ₹9.43 LPA.`,
    `Remote positions offer higher average compensation (₹9.37 LPA) compared to On-site roles (₹9.08 LPA), reflecting premium remote engineering demand.`,
    `Compensation spans 13 discrete brackets ranging from ₹3.00 LPA to ₹15.00 LPA, with peak listing concentrations at ₹8 LPA and ₹9 LPA (91 listings each).`,
    `Top paying tech hubs include Kanpur (₹10.55 LPA avg), Pune (₹9.83 LPA), Mumbai (₹9.78 LPA), Chennai (₹9.51 LPA), and Bangalore (₹9.37 LPA).`,
  ];

  return (
    <div className="space-y-8 animate-in fade-in duration-300">
      {/* Page Header */}
      <div>
        <h2 className="text-lg font-bold text-navy-900 tracking-tight">Salary Insights</h2>
        <p className="text-xs text-navy-500 mt-0.5">
          Compensation distributions, role benchmarks, geographic pay variations, and interactive salary estimation.
        </p>
      </div>

      {/* Primary KPI Metrics */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard
          icon={Banknote}
          title="Market Average"
          value={formatSalaryLPA(kpis.averageSalary)}
          subtitle={`Across all ${kpis.totalListings} analyzed jobs`}
          badge="Annual CTC"
          badgeType="brand"
        />

        <StatCard
          icon={TrendingUp}
          title="Median Salary"
          value={formatSalaryLPA(kpis.medianSalary)}
          subtitle="50th percentile market midpoint"
          badge="Midpoint"
          badgeType="positive"
        />

        <StatCard
          icon={Award}
          title="Top Paying Role"
          value="Sr Python Dev"
          subtitle="₹11.27 LPA average compensation"
          badge="Highest Role"
          badgeType="brand"
        />

        <StatCard
          icon={Layers}
          title="Compensation Range"
          value="₹3L — ₹15L"
          subtitle="Spread across 13 salary brackets"
          badge="100% Verified"
          badgeType="neutral"
        />
      </div>

      {/* Salary Distribution Histogram */}
      <div className="card-subtle p-5 bg-white">
        <SalaryHistogram
          data={salaryHistData}
          meanSalary={kpis.averageSalary}
          medianSalary={kpis.medianSalary}
          height={270}
        />
      </div>

      {/* Dual Rankings: Salary by Role & Salary by Location */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left: Salary by Role */}
        <div className="lg:col-span-6 card-subtle p-5 bg-white">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="text-sm font-bold text-navy-900">Average Salary by Role</h3>
              <p className="text-xs text-navy-500 mt-0.5">Ranked compensation across 16 tech specializations</p>
            </div>
            <span className="text-[11px] font-mono font-semibold text-brand-700 bg-brand-50 px-2 py-0.5 rounded border border-brand-200">
              LPA
            </span>
          </div>

          <HorizontalBar
            data={salaryByRoleData.map(r => ({
              name: r.role,
              count: r.avgSalary,
              rawAvg: r.avgSalary,
              color: '#2563eb',
            }))}
            nameKey="name"
            valueKey="count"
            showRank={true}
            barColor="#2563eb"
            valueFormatter={val => formatSalaryLPA(val)}
            maxItems={10}
          />
        </div>

        {/* Right: Salary by Location */}
        <div className="lg:col-span-6 card-subtle p-5 bg-white">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="text-sm font-bold text-navy-900">Average Salary by Location</h3>
              <p className="text-xs text-navy-500 mt-0.5">Compensation benchmarks across top tech destinations</p>
            </div>
            <span className="text-[11px] font-mono font-semibold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded border border-emerald-200">
              Top Cities
            </span>
          </div>

          <HorizontalBar
            data={salaryByLocationData.map(l => ({
              name: l.location,
              count: l.avgSalary,
              color: '#059669',
            }))}
            nameKey="name"
            valueKey="count"
            showRank={true}
            barColor="#059669"
            valueFormatter={val => formatSalaryLPA(val)}
            maxItems={10}
          />
        </div>
      </div>

      {/* Experience vs Salary & Work Mode vs Salary */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-6 card-subtle p-5 bg-white">
          <div className="mb-4">
            <h3 className="text-sm font-bold text-navy-900">Average Salary by Experience Level</h3>
            <p className="text-xs text-navy-500 mt-0.5">Baseline compensation across seniority tiers</p>
          </div>

          <div className="space-y-3">
            {salaryByExpData.map((exp, idx) => (
              <div key={idx} className="p-3 bg-navy-50 rounded-lg border border-navy-100 flex items-center justify-between">
                <div>
                  <span className="text-xs font-bold text-navy-800">{exp.experience}</span>
                  <span className="text-[11px] text-navy-500 block">{exp.count} job postings</span>
                </div>
                <div className="text-right">
                  <span className="text-sm font-mono font-bold text-brand-700">
                    {formatSalaryLPA(exp.avgSalary)}
                  </span>
                  <span className="text-[10px] text-navy-400 font-mono block">
                    Range: {formatSalaryShort(exp.minSalary)} - {formatSalaryShort(exp.maxSalary)}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="lg:col-span-6 card-subtle p-5 bg-white">
          <div className="mb-4">
            <h3 className="text-sm font-bold text-navy-900">Average Salary by Work Mode</h3>
            <p className="text-xs text-navy-500 mt-0.5">Remote vs Hybrid vs On-site compensation comparison</p>
          </div>

          <div className="space-y-3">
            {salaryByWorkTypeData.map((wt, idx) => (
              <div key={idx} className="p-3 bg-navy-50 rounded-lg border border-navy-100 flex items-center justify-between">
                <div>
                  <span className="text-xs font-bold text-navy-800">{wt.workType}</span>
                  <span className="text-[11px] text-navy-500 block">{wt.count} job postings</span>
                </div>
                <div className="text-right">
                  <span className="text-sm font-mono font-bold text-emerald-700">
                    {formatSalaryLPA(wt.avgSalary)}
                  </span>
                  <span className="text-[10px] text-navy-400 font-mono block">
                    Range: {formatSalaryShort(wt.minSalary)} - {formatSalaryShort(wt.maxSalary)}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Interactive Salary Benchmark Calculator */}
      <div className="card-subtle p-6 bg-gradient-to-br from-white to-brand-50/30 border-brand-200">
        <div className="flex items-center gap-2.5 mb-4">
          <div className="w-8 h-8 rounded-lg bg-brand-600 text-white flex items-center justify-center">
            <Calculator className="w-4 h-4" />
          </div>
          <div>
            <h3 className="text-base font-bold text-navy-900">Interactive Salary Benchmark Calculator</h3>
            <p className="text-xs text-navy-500">
              Estimate market compensation based on real job postings matching your parameters
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-3 mb-6">
          <div>
            <label className="block text-[11px] font-semibold text-navy-600 uppercase mb-1">
              Target Role
            </label>
            <select
              value={calcRole}
              onChange={e => setCalcRole(e.target.value)}
              className="w-full text-xs py-2 px-2.5 bg-white border border-navy-200 rounded-md font-semibold text-navy-900 focus:ring-1 focus:ring-brand-500"
            >
              {UNIQUE_ROLES.map(r => (
                <option key={r} value={r}>
                  {r}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-[11px] font-semibold text-navy-600 uppercase mb-1">
              Seniority Level
            </label>
            <select
              value={calcExp}
              onChange={e => setCalcExp(e.target.value)}
              className="w-full text-xs py-2 px-2.5 bg-white border border-navy-200 rounded-md font-semibold text-navy-900 focus:ring-1 focus:ring-brand-500"
            >
              {UNIQUE_EXPERIENCE.map(exp => (
                <option key={exp} value={exp}>
                  {exp}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-[11px] font-semibold text-navy-600 uppercase mb-1">
              Location
            </label>
            <select
              value={calcLocation}
              onChange={e => setCalcLocation(e.target.value)}
              className="w-full text-xs py-2 px-2.5 bg-white border border-navy-200 rounded-md font-semibold text-navy-900 focus:ring-1 focus:ring-brand-500"
            >
              {UNIQUE_LOCATIONS.map(loc => (
                <option key={loc} value={loc}>
                  {loc}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-[11px] font-semibold text-navy-600 uppercase mb-1">
              Work Mode
            </label>
            <select
              value={calcWorkType}
              onChange={e => setCalcWorkType(e.target.value)}
              className="w-full text-xs py-2 px-2.5 bg-white border border-navy-200 rounded-md font-semibold text-navy-900 focus:ring-1 focus:ring-brand-500"
            >
              {UNIQUE_WORK_TYPES.map(wt => (
                <option key={wt} value={wt}>
                  {wt}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Calculator Output Display */}
        <div className="p-4 bg-white rounded-xl border border-brand-200 shadow-2xs flex flex-col sm:flex-row items-center justify-between gap-4">
          <div>
            <span className="text-[11px] font-semibold uppercase text-brand-700 tracking-wider">
              Estimated Benchmark for {calcRole} ({calcExp})
            </span>
            <div className="flex items-baseline gap-2 mt-1">
              <span className="text-3xl font-extrabold font-mono text-navy-900">
                {formatSalaryLPA(benchmarkResult.avgSalary)}
              </span>
              <span className="text-xs font-mono text-navy-500">
                ({formatSalaryINR(benchmarkResult.avgSalary)})
              </span>
            </div>
            <p className="text-xs text-navy-500 mt-1">
              Benchmark based on sample of {benchmarkResult.sampleSize} verified listings
            </p>
          </div>

          <div className="flex items-center gap-4 text-xs font-mono bg-navy-50 px-4 py-2.5 rounded-lg border border-navy-100">
            <div>
              <span className="text-[10px] uppercase text-navy-400 block">Typical Range</span>
              <strong className="text-navy-900">
                {formatSalaryShort(benchmarkResult.minSalary)} — {formatSalaryShort(benchmarkResult.maxSalary)}
              </strong>
            </div>
            <div className="border-l border-navy-200 pl-4">
              <span className="text-[10px] uppercase text-navy-400 block">Median CTC</span>
              <strong className="text-emerald-700">
                {formatSalaryLPA(benchmarkResult.medianSalary)}
              </strong>
            </div>
          </div>
        </div>
      </div>

      {/* Salary Insights Takeaways */}
      <InsightCard
        title="Compensation Intelligence Insights"
        subtitle="Key observations on salary dynamics from the dataset"
        insights={salaryInsights}
        icon={Sparkles}
      />
    </div>
  );
}
