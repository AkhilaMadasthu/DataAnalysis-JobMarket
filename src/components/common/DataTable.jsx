import React, { useState, useMemo } from 'react';
import {
  ArrowUpDown,
  ArrowUp,
  ArrowDown,
  Download,
  Eye,
  ChevronLeft,
  ChevronRight,
  ChevronsLeft,
  ChevronsRight,
  X,
  Building,
  MapPin,
  Briefcase,
  Layers,
  Banknote,
  Users,
} from 'lucide-react';
import { formatSalaryLPA, formatSalaryINR } from '../../utils/formatters';
import { exportToCSV } from '../../utils/csvExport';
import { getSkillCategoryDetails } from '../../data/skillCategories';

export default function DataTable({ jobs = [] }) {
  const [sortField, setSortField] = useState('job');
  const [sortDirection, setSortDirection] = useState('asc');
  const [currentPage, setCurrentPage] = useState(1);
  const [rowsPerPage, setRowsPerPage] = useState(25);
  const [selectedJob, setSelectedJob] = useState(null);

  // Sorting logic
  const handleSort = field => {
    if (sortField === field) {
      setSortDirection(sortDirection === 'asc' ? 'desc' : 'asc');
    } else {
      setSortField(field);
      setSortDirection('asc');
    }
    setCurrentPage(1);
  };

  const sortedJobs = useMemo(() => {
    return [...jobs].sort((a, b) => {
      let aVal = a[sortField];
      let bVal = b[sortField];

      if (aVal === undefined || aVal === null) aVal = '';
      if (bVal === undefined || bVal === null) bVal = '';

      if (typeof aVal === 'number' && typeof bVal === 'number') {
        return sortDirection === 'asc' ? aVal - bVal : bVal - aVal;
      }

      const strA = String(aVal).toLowerCase();
      const strB = String(bVal).toLowerCase();
      if (strA < strB) return sortDirection === 'asc' ? -1 : 1;
      if (strA > strB) return sortDirection === 'asc' ? 1 : -1;
      return 0;
    });
  }, [jobs, sortField, sortDirection]);

  // Pagination logic
  const totalPages = Math.max(1, Math.ceil(sortedJobs.length / rowsPerPage));
  const startIndex = (currentPage - 1) * rowsPerPage;
  const paginatedJobs = sortedJobs.slice(startIndex, startIndex + rowsPerPage);

  const getSortIcon = field => {
    if (sortField !== field) {
      return <ArrowUpDown className="w-3.5 h-3.5 text-navy-400 opacity-60" />;
    }
    return sortDirection === 'asc' ? (
      <ArrowUp className="w-3.5 h-3.5 text-brand-600" />
    ) : (
      <ArrowDown className="w-3.5 h-3.5 text-brand-600" />
    );
  };

  return (
    <div className="w-full">
      {/* Table Action Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4">
        <div className="text-xs text-navy-600 font-medium">
          Showing <span className="font-mono font-bold text-navy-900">{startIndex + 1}</span> to{' '}
          <span className="font-mono font-bold text-navy-900">
            {Math.min(startIndex + rowsPerPage, sortedJobs.length)}
          </span>{' '}
          of <span className="font-mono font-bold text-navy-900">{sortedJobs.length}</span> records
        </div>

        <div className="flex items-center gap-3">
          <div className="flex items-center gap-1.5 text-xs text-navy-600">
            <span>Rows:</span>
            <select
              value={rowsPerPage}
              onChange={e => {
                setRowsPerPage(Number(e.target.value));
                setCurrentPage(1);
              }}
              className="bg-white border border-navy-200 rounded px-2 py-1 text-xs text-navy-800 font-medium focus:outline-none focus:ring-1 focus:ring-brand-500"
            >
              <option value={10}>10</option>
              <option value={25}>25</option>
              <option value={50}>50</option>
              <option value={100}>100</option>
            </select>
          </div>

          <button
            onClick={() => exportToCSV(sortedJobs, 'job_market_analysis_export.csv')}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-brand-600 hover:bg-brand-700 text-white rounded-md text-xs font-semibold shadow-sm transition-colors cursor-pointer"
          >
            <Download className="w-3.5 h-3.5" />
            <span>Download CSV</span>
          </button>
        </div>
      </div>

      {/* Table Container */}
      <div className="card-subtle overflow-hidden border border-navy-200 bg-white">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-xs">
            <thead>
              <tr className="bg-navy-50/80 border-b border-navy-200 text-navy-700 font-semibold select-none">
                <th
                  onClick={() => handleSort('job')}
                  className="py-3 px-3.5 cursor-pointer hover:bg-navy-100 transition-colors"
                >
                  <div className="flex items-center gap-1.5">
                    <span>Role</span>
                    {getSortIcon('job')}
                  </div>
                </th>
                <th
                  onClick={() => handleSort('company')}
                  className="py-3 px-3.5 cursor-pointer hover:bg-navy-100 transition-colors"
                >
                  <div className="flex items-center gap-1.5">
                    <span>Company</span>
                    {getSortIcon('company')}
                  </div>
                </th>
                <th
                  onClick={() => handleSort('location')}
                  className="py-3 px-3.5 cursor-pointer hover:bg-navy-100 transition-colors"
                >
                  <div className="flex items-center gap-1.5">
                    <span>Location</span>
                    {getSortIcon('location')}
                  </div>
                </th>
                <th
                  onClick={() => handleSort('experience')}
                  className="py-3 px-3.5 cursor-pointer hover:bg-navy-100 transition-colors hidden md:table-cell"
                >
                  <div className="flex items-center gap-1.5">
                    <span>Experience</span>
                    {getSortIcon('experience')}
                  </div>
                </th>
                <th
                  onClick={() => handleSort('workType')}
                  className="py-3 px-3.5 cursor-pointer hover:bg-navy-100 transition-colors hidden sm:table-cell"
                >
                  <div className="flex items-center gap-1.5">
                    <span>Work Mode</span>
                    {getSortIcon('workType')}
                  </div>
                </th>
                <th
                  onClick={() => handleSort('salary')}
                  className="py-3 px-3.5 cursor-pointer hover:bg-navy-100 transition-colors"
                >
                  <div className="flex items-center gap-1.5">
                    <span>Salary</span>
                    {getSortIcon('salary')}
                  </div>
                </th>
                <th className="py-3 px-3.5">
                  <span>Skills</span>
                </th>
                <th className="py-3 px-2 text-center">
                  <span>Action</span>
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-navy-100">
              {paginatedJobs.length === 0 ? (
                <tr>
                  <td colSpan={8} className="py-12 text-center text-navy-400">
                    No matching job postings found.
                  </td>
                </tr>
              ) : (
                paginatedJobs.map((job, idx) => (
                  <tr
                    key={job.id || idx}
                    className="hover:bg-navy-50/70 transition-colors cursor-pointer group"
                    onClick={() => setSelectedJob(job)}
                  >
                    <td className="py-3 px-3.5 font-semibold text-navy-900 group-hover:text-brand-600 transition-colors">
                      {job.job}
                    </td>
                    <td className="py-3 px-3.5 text-navy-700 max-w-[160px] truncate">
                      {job.company || 'Confidential'}
                    </td>
                    <td className="py-3 px-3.5 text-navy-600">
                      <span className="inline-flex items-center gap-1">
                        <MapPin className="w-3 h-3 text-navy-400" />
                        {job.location}
                      </span>
                    </td>
                    <td className="py-3 px-3.5 text-navy-600 hidden md:table-cell">
                      {job.experience}
                    </td>
                    <td className="py-3 px-3.5 hidden sm:table-cell">
                      <span
                        className={`inline-block px-2 py-0.5 rounded text-[11px] font-medium ${
                          job.workType === 'Remote'
                            ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                            : job.workType === 'Hybrid'
                            ? 'bg-amber-50 text-amber-700 border border-amber-200'
                            : 'bg-navy-100 text-navy-700 border border-navy-200'
                        }`}
                      >
                        {job.workType}
                      </span>
                    </td>
                    <td className="py-3 px-3.5 font-mono font-semibold text-navy-900">
                      {formatSalaryLPA(job.salary)}
                    </td>
                    <td className="py-3 px-3.5 max-w-[220px]">
                      <div className="flex flex-wrap gap-1 max-h-6 overflow-hidden">
                        {job.skills.slice(0, 3).map((sk, sIdx) => (
                          <span
                            key={sIdx}
                            className="bg-navy-100 text-navy-700 px-1.5 py-0.5 rounded text-[10px] font-medium truncate"
                          >
                            {sk}
                          </span>
                        ))}
                        {job.skills.length > 3 && (
                          <span className="text-[10px] text-navy-400 font-mono py-0.5">
                            +{job.skills.length - 3}
                          </span>
                        )}
                      </div>
                    </td>
                    <td className="py-3 px-2 text-center" onClick={e => e.stopPropagation()}>
                      <button
                        onClick={() => setSelectedJob(job)}
                        className="p-1.5 text-navy-400 hover:text-brand-600 hover:bg-brand-50 rounded transition-colors"
                        title="View Job Details"
                      >
                        <Eye className="w-4 h-4" />
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        {/* Pagination Navigation */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-3 p-3.5 bg-navy-50/50 border-t border-navy-200 text-xs text-navy-600">
          <div className="font-mono">
            Page <strong className="text-navy-900">{currentPage}</strong> of {totalPages}
          </div>

          <div className="flex items-center gap-1">
            <button
              onClick={() => setCurrentPage(1)}
              disabled={currentPage === 1}
              className="p-1 rounded hover:bg-navy-200 disabled:opacity-40 disabled:hover:bg-transparent"
              title="First Page"
            >
              <ChevronsLeft className="w-4 h-4" />
            </button>
            <button
              onClick={() => setCurrentPage(p => Math.max(1, p - 1))}
              disabled={currentPage === 1}
              className="p-1 rounded hover:bg-navy-200 disabled:opacity-40 disabled:hover:bg-transparent"
              title="Previous Page"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>

            <span className="px-2 font-mono font-semibold text-navy-900">
              {currentPage} / {totalPages}
            </span>

            <button
              onClick={() => setCurrentPage(p => Math.min(totalPages, p + 1))}
              disabled={currentPage === totalPages}
              className="p-1 rounded hover:bg-navy-200 disabled:opacity-40 disabled:hover:bg-transparent"
              title="Next Page"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
            <button
              onClick={() => setCurrentPage(totalPages)}
              disabled={currentPage === totalPages}
              className="p-1 rounded hover:bg-navy-200 disabled:opacity-40 disabled:hover:bg-transparent"
              title="Last Page"
            >
              <ChevronsRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Row Inspector Modal */}
      {selectedJob && (
        <div className="fixed inset-0 z-50 bg-navy-950/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-xl shadow-2xl max-w-lg w-full overflow-hidden border border-navy-200 animate-in fade-in zoom-in-95 duration-150">
            {/* Modal Header */}
            <div className="p-5 bg-navy-900 text-white flex items-start justify-between">
              <div>
                <span className="text-[10px] font-mono uppercase tracking-wider text-brand-300">
                  Job Posting #{selectedJob.id}
                </span>
                <h3 className="text-lg font-bold text-white mt-0.5">{selectedJob.job}</h3>
                <p className="text-xs text-navy-300 flex items-center gap-1.5 mt-1">
                  <Building className="w-3.5 h-3.5" />
                  {selectedJob.company || 'Confidential Employer'}
                </p>
              </div>
              <button
                onClick={() => setSelectedJob(null)}
                className="p-1 rounded text-navy-400 hover:text-white hover:bg-navy-800 transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Modal Body */}
            <div className="p-5 space-y-4">
              <div className="grid grid-cols-2 gap-3 text-xs">
                <div className="p-2.5 bg-navy-50 rounded-lg border border-navy-100">
                  <span className="text-navy-500 block text-[11px] mb-0.5">Location</span>
                  <div className="font-semibold text-navy-900 flex items-center gap-1">
                    <MapPin className="w-3.5 h-3.5 text-brand-600" />
                    {selectedJob.location}
                  </div>
                </div>

                <div className="p-2.5 bg-navy-50 rounded-lg border border-navy-100">
                  <span className="text-navy-500 block text-[11px] mb-0.5">Annual Salary</span>
                  <div className="font-mono font-bold text-emerald-700 flex items-center gap-1">
                    <Banknote className="w-3.5 h-3.5" />
                    {formatSalaryLPA(selectedJob.salary)} ({formatSalaryINR(selectedJob.salary)})
                  </div>
                </div>

                <div className="p-2.5 bg-navy-50 rounded-lg border border-navy-100">
                  <span className="text-navy-500 block text-[11px] mb-0.5">Work Mode & Type</span>
                  <div className="font-semibold text-navy-900 flex items-center gap-1">
                    <Briefcase className="w-3.5 h-3.5 text-brand-600" />
                    {selectedJob.workType} • {selectedJob.jobType}
                  </div>
                </div>

                <div className="p-2.5 bg-navy-50 rounded-lg border border-navy-100">
                  <span className="text-navy-500 block text-[11px] mb-0.5">Experience & Size</span>
                  <div className="font-semibold text-navy-900 flex items-center gap-1">
                    <Users className="w-3.5 h-3.5 text-brand-600" />
                    {selectedJob.experience} • {selectedJob.companySize}
                  </div>
                </div>
              </div>

              {/* Skills Tags */}
              <div>
                <h4 className="text-xs font-semibold text-navy-700 uppercase tracking-wider mb-2">
                  Required Skills & Technologies ({selectedJob.skills.length})
                </h4>
                <div className="flex flex-wrap gap-1.5">
                  {selectedJob.skills.map((skill, sIdx) => {
                    const catDetails = getSkillCategoryDetails(skill);
                    return (
                      <span
                        key={sIdx}
                        className="text-xs px-2.5 py-1 rounded-md font-medium border"
                        style={{
                          backgroundColor: catDetails.bg,
                          color: catDetails.color,
                          borderColor: catDetails.border,
                        }}
                      >
                        {skill}
                      </span>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Modal Footer */}
            <div className="p-4 bg-navy-50 border-t border-navy-200 flex justify-end">
              <button
                onClick={() => setSelectedJob(null)}
                className="px-4 py-2 bg-navy-900 hover:bg-navy-800 text-white rounded-md text-xs font-medium transition-colors"
              >
                Close Inspector
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
