import React, { useState } from 'react';
import { Filter, RotateCcw, ChevronDown, ChevronUp, Search, X } from 'lucide-react';
import {
  UNIQUE_ROLES,
  UNIQUE_LOCATIONS,
  UNIQUE_EXPERIENCE,
  UNIQUE_WORK_TYPES,
  UNIQUE_COMPANY_SIZES,
  ALL_UNIQUE_SKILLS,
  TOP_COMPANIES,
} from '../../data/dataset';
import { formatSalaryLPA } from '../../utils/formatters';

export default function FilterBar({
  filters,
  onFilterChange,
  onResetFilters,
  totalResults,
  totalDatasetSize = 893,
  showSalarySlider = true,
}) {
  const [isExpanded, setIsExpanded] = useState(false);

  // Count active non-default filters
  const activeCount = Object.entries(filters).filter(([key, val]) => {
    if (key === 'searchQuery' && val) return true;
    if (key === 'minSalary' && val > 0) return true;
    if (key === 'maxSalary' && val < 1500000) return true;
    if (['job', 'location', 'experience', 'workType', 'companySize', 'company', 'skill'].includes(key) && val) {
      return true;
    }
    return false;
  }).length;

  const handleChange = (field, value) => {
    onFilterChange({ ...filters, [field]: value });
  };

  return (
    <div className="card-subtle p-4 bg-white mb-6">
      {/* Top Filter Bar Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <div className="flex items-center gap-1.5 text-navy-800 font-semibold text-sm">
            <Filter className="w-4 h-4 text-brand-600" />
            <span>Filter Data</span>
          </div>

          {activeCount > 0 && (
            <span className="bg-brand-100 text-brand-700 text-xs font-mono font-semibold px-2 py-0.5 rounded-full">
              {activeCount} active
            </span>
          )}

          <span className="text-xs text-navy-500 font-mono">
            Showing <strong className="text-navy-900">{totalResults}</strong> of {totalDatasetSize} jobs
          </span>
        </div>

        <div className="flex items-center gap-2 w-full sm:w-auto">
          {activeCount > 0 && (
            <button
              onClick={onResetFilters}
              className="inline-flex items-center gap-1.5 text-xs text-navy-600 hover:text-red-600 bg-navy-50 hover:bg-red-50 border border-navy-200 hover:border-red-200 px-2.5 py-1.5 rounded-md font-medium transition-colors"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Reset Filters</span>
            </button>
          )}

          <button
            onClick={() => setIsExpanded(!isExpanded)}
            className="inline-flex items-center gap-1 text-xs text-brand-600 hover:text-brand-800 font-medium px-2 py-1 rounded"
          >
            <span>{isExpanded ? 'Fewer Filters' : 'All Filters'}</span>
            {isExpanded ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
          </button>
        </div>
      </div>

      {/* Primary Filters Grid (Always visible) */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 mt-4">
        {/* Search Query */}
        <div className="relative">
          <label className="block text-[11px] font-semibold text-navy-600 uppercase mb-1">
            Search
          </label>
          <div className="relative">
            <Search className="w-3.5 h-3.5 text-navy-400 absolute left-2.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              placeholder="Role, skill, company..."
              value={filters.searchQuery || ''}
              onChange={e => handleChange('searchQuery', e.target.value)}
              className="w-full text-xs pl-8 pr-7 py-2 bg-navy-50/50 border border-navy-200 rounded-md text-navy-900 placeholder:text-navy-400 focus:outline-none focus:ring-1 focus:ring-brand-500 focus:border-brand-500 font-medium"
            />
            {filters.searchQuery && (
              <button
                onClick={() => handleChange('searchQuery', '')}
                className="absolute right-2 top-1/2 -translate-y-1/2 text-navy-400 hover:text-navy-700"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </div>
        </div>

        {/* Job Role Filter */}
        <div>
          <label className="block text-[11px] font-semibold text-navy-600 uppercase mb-1">
            Job Role
          </label>
          <select
            value={filters.job || ''}
            onChange={e => handleChange('job', e.target.value)}
            className="w-full text-xs py-2 px-2.5 bg-navy-50/50 border border-navy-200 rounded-md text-navy-900 focus:outline-none focus:ring-1 focus:ring-brand-500 font-medium"
          >
            <option value="">All Roles ({UNIQUE_ROLES.length})</option>
            {UNIQUE_ROLES.map(role => (
              <option key={role} value={role}>
                {role}
              </option>
            ))}
          </select>
        </div>

        {/* Location Filter */}
        <div>
          <label className="block text-[11px] font-semibold text-navy-600 uppercase mb-1">
            Location
          </label>
          <select
            value={filters.location || ''}
            onChange={e => handleChange('location', e.target.value)}
            className="w-full text-xs py-2 px-2.5 bg-navy-50/50 border border-navy-200 rounded-md text-navy-900 focus:outline-none focus:ring-1 focus:ring-brand-500 font-medium"
          >
            <option value="">All Locations ({UNIQUE_LOCATIONS.length})</option>
            {UNIQUE_LOCATIONS.map(loc => (
              <option key={loc} value={loc}>
                {loc}
              </option>
            ))}
          </select>
        </div>

        {/* Experience Level Filter */}
        <div>
          <label className="block text-[11px] font-semibold text-navy-600 uppercase mb-1">
            Experience Level
          </label>
          <select
            value={filters.experience || ''}
            onChange={e => handleChange('experience', e.target.value)}
            className="w-full text-xs py-2 px-2.5 bg-navy-50/50 border border-navy-200 rounded-md text-navy-900 focus:outline-none focus:ring-1 focus:ring-brand-500 font-medium"
          >
            <option value="">All Experience Levels</option>
            {UNIQUE_EXPERIENCE.map(exp => (
              <option key={exp} value={exp}>
                {exp}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Expanded Secondary Filters */}
      {isExpanded && (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 mt-3 pt-3 border-t border-navy-100">
          {/* Work Type */}
          <div>
            <label className="block text-[11px] font-semibold text-navy-600 uppercase mb-1">
              Work Mode
            </label>
            <select
              value={filters.workType || ''}
              onChange={e => handleChange('workType', e.target.value)}
              className="w-full text-xs py-2 px-2.5 bg-navy-50/50 border border-navy-200 rounded-md text-navy-900 focus:outline-none focus:ring-1 focus:ring-brand-500 font-medium"
            >
              <option value="">All Work Modes</option>
              {UNIQUE_WORK_TYPES.map(wt => (
                <option key={wt} value={wt}>
                  {wt}
                </option>
              ))}
            </select>
          </div>

          {/* Skill Filter */}
          <div>
            <label className="block text-[11px] font-semibold text-navy-600 uppercase mb-1">
              Specific Skill
            </label>
            <select
              value={filters.skill || ''}
              onChange={e => handleChange('skill', e.target.value)}
              className="w-full text-xs py-2 px-2.5 bg-navy-50/50 border border-navy-200 rounded-md text-navy-900 focus:outline-none focus:ring-1 focus:ring-brand-500 font-medium"
            >
              <option value="">All Skills ({ALL_UNIQUE_SKILLS.length})</option>
              {ALL_UNIQUE_SKILLS.map(sk => (
                <option key={sk} value={sk}>
                  {sk}
                </option>
              ))}
            </select>
          </div>

          {/* Company Size */}
          <div>
            <label className="block text-[11px] font-semibold text-navy-600 uppercase mb-1">
              Company Size
            </label>
            <select
              value={filters.companySize || ''}
              onChange={e => handleChange('companySize', e.target.value)}
              className="w-full text-xs py-2 px-2.5 bg-navy-50/50 border border-navy-200 rounded-md text-navy-900 focus:outline-none focus:ring-1 focus:ring-brand-500 font-medium"
            >
              <option value="">All Company Sizes</option>
              {UNIQUE_COMPANY_SIZES.map(cs => (
                <option key={cs} value={cs}>
                  {cs}
                </option>
              ))}
            </select>
          </div>

          {/* Top Companies */}
          <div>
            <label className="block text-[11px] font-semibold text-navy-600 uppercase mb-1">
              Top Employer
            </label>
            <select
              value={filters.company || ''}
              onChange={e => handleChange('company', e.target.value)}
              className="w-full text-xs py-2 px-2.5 bg-navy-50/50 border border-navy-200 rounded-md text-navy-900 focus:outline-none focus:ring-1 focus:ring-brand-500 font-medium"
            >
              <option value="">All Employers</option>
              {TOP_COMPANIES.map(comp => (
                <option key={comp} value={comp}>
                  {comp}
                </option>
              ))}
            </select>
          </div>

          {/* Salary Slider */}
          {showSalarySlider && (
            <div className="sm:col-span-2 md:col-span-3 lg:col-span-4 bg-navy-50/70 p-3 rounded-md border border-navy-200 mt-1">
              <div className="flex items-center justify-between text-xs mb-1.5">
                <span className="font-semibold text-navy-700">Salary Range Filter</span>
                <span className="font-mono text-brand-700 font-bold">
                  {formatSalaryLPA(filters.minSalary || 300000)} — {formatSalaryLPA(filters.maxSalary || 1500000)}
                </span>
              </div>
              <div className="flex items-center gap-3">
                <input
                  type="range"
                  min="300000"
                  max="1500000"
                  step="100000"
                  value={filters.minSalary || 300000}
                  onChange={e => handleChange('minSalary', Number(e.target.value))}
                  className="w-full accent-brand-600 cursor-pointer"
                />
                <input
                  type="range"
                  min="300000"
                  max="1500000"
                  step="100000"
                  value={filters.maxSalary || 1500000}
                  onChange={e => handleChange('maxSalary', Number(e.target.value))}
                  className="w-full accent-brand-600 cursor-pointer"
                />
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
