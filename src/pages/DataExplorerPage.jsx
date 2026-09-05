import React, { useState, useMemo } from 'react';
import { Database, Filter, Download, Sparkles } from 'lucide-react';
import DataTable from '../components/common/DataTable';
import FilterBar from '../components/common/FilterBar';
import { filterJobs } from '../utils/analytics';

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

export default function DataExplorerPage({ jobs = [] }) {
  const [filters, setFilters] = useState(DEFAULT_FILTERS);

  // Filtered dataset for explorer
  const filteredJobs = useMemo(() => filterJobs(jobs, filters), [jobs, filters]);

  return (
    <div className="space-y-6 animate-in fade-in duration-300">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h2 className="text-lg font-bold text-navy-900 tracking-tight">Data Explorer</h2>
          <p className="text-xs text-navy-500 mt-0.5">
            Query, sort, filter, and inspect all 893 individual job listings in the repository dataset.
          </p>
        </div>
      </div>

      {/* Filter Bar */}
      <FilterBar
        filters={filters}
        onFilterChange={setFilters}
        onResetFilters={() => setFilters(DEFAULT_FILTERS)}
        totalResults={filteredJobs.length}
        totalDatasetSize={jobs.length}
      />

      {/* Interactive Data Table */}
      <DataTable jobs={filteredJobs} />
    </div>
  );
}
