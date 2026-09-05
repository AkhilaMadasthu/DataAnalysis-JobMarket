import React, { useState, useMemo } from 'react';
import {
  Briefcase,
  Layers,
  MapPin,
  Sparkles,
  TrendingUp,
  Filter,
} from 'lucide-react';
import FilterBar from '../components/common/FilterBar';
import StatCard from '../components/common/StatCard';
import InsightCard from '../components/common/InsightCard';
import BarChart from '../components/charts/BarChart';
import HorizontalBar from '../components/charts/HorizontalBar';
import StackedBarChart from '../components/charts/StackedBarChart';
import {
  calculateKPIs,
  filterJobs,
  getRoleDistribution,
  getLocationDistribution,
  getCrosstab,
  generateDynamicInsights,
} from '../utils/analytics';
import { formatSalaryLPA, formatPercent } from '../utils/formatters';

const DEFAULT_FILTERS = {
  job: '',
  location: '',
  experience: '',
  workType: '',
  companySize: '',
  company: '',
  skill: '',
  minSalary: 300000,
  maxSalary: 1500000,
  searchQuery: '',
};

export default function JobMarketPage({ jobs = [] }) {
  const [filters, setFilters] = useState(DEFAULT_FILTERS);
  const [activeCrosstab, setActiveCrosstab] = useState('job-exp');

  // Filter dataset dynamically
  const filteredJobs = useMemo(() => filterJobs(jobs, filters), [jobs, filters]);

  // Derived metrics from filtered data
  const kpis = useMemo(() => calculateKPIs(filteredJobs), [filteredJobs]);
  const roleData = useMemo(() => getRoleDistribution(filteredJobs, 8), [filteredJobs]);
  const locationData = useMemo(() => getLocationDistribution(filteredJobs, 8), [filteredJobs]);

  // Bivariate Crosstabs directly from notebook
  const roleVsExpCrosstab = useMemo(
    () => getCrosstab(filteredJobs, 'job', 'experience', 6),
    [filteredJobs]
  );

  const roleVsWorkTypeCrosstab = useMemo(
    () => getCrosstab(filteredJobs, 'job', 'workType', 6),
    [filteredJobs]
  );

  const workTypeVsJobTypeCrosstab = useMemo(
    () => getCrosstab(filteredJobs, 'workType', 'jobType'),
    [filteredJobs]
  );

  // Dynamic Key Insights
  const dynamicInsights = useMemo(
    () => generateDynamicInsights(filteredJobs, jobs.length),
    [filteredJobs, jobs.length]
  );

  return (
    <div className="space-y-6 animate-in fade-in duration-300">
      {/* Page Header */}
      <div>
        <h2 className="text-lg font-bold text-navy-900 tracking-tight">Job Market Analysis</h2>
        <p className="text-xs text-navy-500 mt-0.5">
          Multi-dimensional exploration of hiring patterns, work modes, and cross-tabulation relationships.
        </p>
      </div>

      {/* Interactive Filter Engine */}
      <FilterBar
        filters={filters}
        onFilterChange={setFilters}
        onResetFilters={() => setFilters(DEFAULT_FILTERS)}
        totalResults={filteredJobs.length}
        totalDatasetSize={jobs.length}
      />

      {/* Dynamic Filter KPIs */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard
          icon={Briefcase}
          title="Matching Openings"
          value={filteredJobs.length}
          subtitle={`${((filteredJobs.length / jobs.length) * 100).toFixed(1)}% of full market`}
          badge={filteredJobs.length === jobs.length ? 'All Data' : 'Filtered'}
          badgeType="brand"
        />

        <StatCard
          icon={Layers}
          title="Active Roles"
          value={kpis.uniqueRoles}
          subtitle={`Across ${kpis.uniqueLocations} cities`}
          badge="Specializations"
          badgeType="neutral"
        />

        <StatCard
          icon={TrendingUp}
          title="Average Compensation"
          value={formatSalaryLPA(kpis.averageSalary)}
          subtitle={`Range: ${formatSalaryLPA(kpis.minSalary)} - ${formatSalaryLPA(kpis.maxSalary)}`}
          badge="INR / Annum"
          badgeType="positive"
        />

        <StatCard
          icon={MapPin}
          title="Remote Ratio"
          value={formatPercent(kpis.remotePercent)}
          subtitle={`${filteredJobs.filter(j => j.workType === 'Remote').length} remote listings`}
          badge="Work Mode"
          badgeType="warning"
        />
      </div>

      {/* Dual Charts Grid: Roles & Locations */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-7 card-subtle p-5 bg-white">
          <div className="mb-4">
            <h3 className="text-sm font-bold text-navy-900">Openings by Role</h3>
            <p className="text-xs text-navy-500 mt-0.5">Role breakdown for current filtered selection</p>
          </div>
          <BarChart
            data={roleData}
            xKey="name"
            yKey="count"
            height={280}
            barColor="#2563eb"
            valueFormatter={val => `${val} jobs`}
            emptyMessage="No roles match the filter selection."
          />
        </div>

        <div className="lg:col-span-5 card-subtle p-5 bg-white">
          <div className="mb-4">
            <h3 className="text-sm font-bold text-navy-900">Openings by Location</h3>
            <p className="text-xs text-navy-500 mt-0.5">City concentration for current filtered selection</p>
          </div>
          <HorizontalBar
            data={locationData}
            nameKey="name"
            valueKey="count"
            percentKey="percent"
            barColor="#059669"
            valueFormatter={val => `${val} jobs`}
            emptyMessage="No locations match the filter selection."
          />
        </div>
      </div>

      {/* Bivariate Cross-Tabulation Suite */}
      <div className="card-subtle p-5 bg-white">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-5 pb-3 border-b border-navy-100">
          <div>
            <h3 className="text-sm font-bold text-navy-900">Bivariate Cross-Tabulation Analysis</h3>
            <p className="text-xs text-navy-500 mt-0.5">
              Reproducing cross-tabulation findings from the notebook
            </p>
          </div>

          {/* Crosstab selector tabs */}
          <div className="flex flex-wrap gap-1 bg-navy-100 p-1 rounded-lg text-xs font-medium">
            <button
              onClick={() => setActiveCrosstab('job-exp')}
              className={`px-3 py-1.5 rounded-md transition-colors ${
                activeCrosstab === 'job-exp'
                  ? 'bg-white text-brand-700 font-semibold shadow-2xs'
                  : 'text-navy-600 hover:text-navy-900'
              }`}
            >
              Role vs Experience
            </button>
            <button
              onClick={() => setActiveCrosstab('job-worktype')}
              className={`px-3 py-1.5 rounded-md transition-colors ${
                activeCrosstab === 'job-worktype'
                  ? 'bg-white text-brand-700 font-semibold shadow-2xs'
                  : 'text-navy-600 hover:text-navy-900'
              }`}
            >
              Role vs Work Mode
            </button>
            <button
              onClick={() => setActiveCrosstab('worktype-jobtype')}
              className={`px-3 py-1.5 rounded-md transition-colors ${
                activeCrosstab === 'worktype-jobtype'
                  ? 'bg-white text-brand-700 font-semibold shadow-2xs'
                  : 'text-navy-600 hover:text-navy-900'
              }`}
            >
              Work Mode vs Contract Type
            </button>
          </div>
        </div>

        {activeCrosstab === 'job-exp' && (
          <StackedBarChart
            crosstabData={roleVsExpCrosstab}
            height={320}
            title="Job Role vs Experience Level Distribution"
            subtitle="Count of openings per seniority level across top roles"
            colors={['#2563eb', '#059669', '#d97706', '#dc2626']}
          />
        )}

        {activeCrosstab === 'job-worktype' && (
          <StackedBarChart
            crosstabData={roleVsWorkTypeCrosstab}
            height={320}
            title="Job Role vs Work Mode Distribution"
            subtitle="On-site vs Remote vs Hybrid distribution across top roles"
            colors={['#059669', '#2563eb', '#d97706']}
          />
        )}

        {activeCrosstab === 'worktype-jobtype' && (
          <StackedBarChart
            crosstabData={workTypeVsJobTypeCrosstab}
            height={320}
            title="Work Mode vs Job Type (Full Time / Contract / Internship)"
            subtitle="Cross-distribution of contract arrangements and physical presence requirements"
            colors={['#2563eb', '#7c3aed', '#059669', '#d97706']}
          />
        )}
      </div>

      {/* Dynamic Key Insights Generated From Filtered Data */}
      <InsightCard
        title="Dynamic Key Insights"
        subtitle="Insights derived strictly from the current filtered data slice"
        insights={dynamicInsights}
        icon={Sparkles}
      />
    </div>
  );
}
