import rawJobs from './rawJobs.json';

export const ALL_JOBS = rawJobs;

// Metadata about the analysis dataset
export const DATASET_METADATA = {
  totalRecords: rawJobs.length,
  projectName: 'Job Market Data Analysis',
  analyst: 'Akhila Madasthu',
  githubUrl: 'https://github.com/AkhilaMadasthu/DataAnalysis-JobMarket',
  source: 'MySQL job_data database & LinkedIn/Job Portals export',
  originalNotebook: 'Data analysis internship (1).ipynb',
  cleaningSteps: [
    'Replaced empty string cells with NaN for standard null handling',
    'Cast No_of_applications to numeric float',
    'Dropped redundant Job_ID and sparse applications columns for core modeling',
    'Standardized skill casing and trimmed multi-skill comma delimited lists',
    'Segmented roles across 16 tech specializations across 31 Indian tech locations',
  ],
  salaryCurrency: 'INR (₹)',
  salaryUnit: 'Per Annum (Lakhs / LPA)',
};

// Unique sorted lists for filters
export const UNIQUE_ROLES = Array.from(new Set(rawJobs.map(j => j.job))).sort();
export const UNIQUE_LOCATIONS = Array.from(new Set(rawJobs.map(j => j.location))).sort();
export const UNIQUE_EXPERIENCE = ['Entry Level', 'Mid Senior Level', 'Senior Level', 'Executive Level'];
export const UNIQUE_WORK_TYPES = ['On-site', 'Remote', 'Hybrid'];
export const UNIQUE_JOB_TYPES = ['Full Time', 'Contract', 'Internship', 'Part Time'];
export const UNIQUE_COMPANY_SIZES = ['Small (1-500)', 'Medium (501-5000)', 'Large (5000+)'];

// Collect all unique skills and calculate overall frequencies
const skillFreqMap = {};
rawJobs.forEach(job => {
  job.skills.forEach(skill => {
    skillFreqMap[skill] = (skillFreqMap[skill] || 0) + 1;
  });
});

export const ALL_UNIQUE_SKILLS = Object.keys(skillFreqMap).sort(
  (a, b) => skillFreqMap[b] - skillFreqMap[a]
);

export const TOP_COMPANIES = Array.from(
  rawJobs.reduce((acc, job) => {
    if (job.company) {
      acc.set(job.company, (acc.get(job.company) || 0) + 1);
    }
    return acc;
  }, new Map())
)
  .sort((a, b) => b[1] - a[1])
  .slice(0, 30)
  .map(item => item[0]);
