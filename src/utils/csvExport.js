/**
 * Client-side CSV exporter
 */
export function exportToCSV(jobs, filename = 'job_market_analysis_export.csv') {
  if (!jobs || jobs.length === 0) {
    alert('No data to export.');
    return;
  }

  const headers = [
    'Job ID',
    'Role',
    'Location',
    'Company',
    'Work Type',
    'Job Type',
    'Experience Level',
    'Company Size',
    'Salary (INR)',
    'Salary (LPA)',
    'Applications',
    'Required Skills',
  ];

  const escapeCSV = val => {
    if (val === null || val === undefined) return '""';
    const str = String(val).replace(/"/g, '""');
    return `"${str}"`;
  };

  const rows = jobs.map(j => [
    escapeCSV(j.id),
    escapeCSV(j.job),
    escapeCSV(j.location),
    escapeCSV(j.company),
    escapeCSV(j.workType),
    escapeCSV(j.jobType),
    escapeCSV(j.experience),
    escapeCSV(j.companySize),
    escapeCSV(j.salary),
    escapeCSV((j.salary / 100000).toFixed(2)),
    escapeCSV(j.applications !== null ? j.applications : 'N/A'),
    escapeCSV(j.skills.join(', ')),
  ]);

  const csvContent = [
    headers.join(','),
    ...rows.map(r => r.join(',')),
  ].join('\r\n');

  const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.setAttribute('href', url);
  link.setAttribute('download', filename);
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}
