import React from 'react';
import {
  FileCode2,
  Database,
  Layers,
  Sparkles,
  Github,
  ExternalLink,
  CheckCircle2,
  Cpu,
  BarChart3,
  LineChart,
  Terminal,
  BookOpen,
} from 'lucide-react';

export default function AboutProjectPage() {
  const workflowSteps = [
    {
      step: '01',
      title: 'Data Collection & Extraction',
      description:
        'Sourced 893 job listings via MySQL relational database (job_data) and structured CSV exports covering tech specializations across 31 Indian cities.',
      tool: 'MySQL • SQLAlchemy • CSV',
    },
    {
      step: '02',
      title: 'Data Cleaning & Preprocessing',
      description:
        'Standardized empty string entries to NaN, handled application count data types, pruned sparse identifiers (Job_ID, No_of_applications), and trimmed comma-separated skill lists.',
      tool: 'Pandas • NumPy',
    },
    {
      step: '03',
      title: 'Exploratory Data Analysis (EDA)',
      description:
        'Performed univariate frequency distributions across Job Roles, Locations, Companies, Work Types, Job Types, Experience tiers, and Salary distributions.',
      tool: 'Pandas Value Counts',
    },
    {
      step: '04',
      title: 'Bivariate & Multivariate Crosstabs',
      description:
        'Executed deep cross-tabulations: Role vs Experience, Work Mode vs Job Type, Salary vs Work Type, Skills co-occurrence by City, and multi-factor groupings.',
      tool: 'pd.crosstab • groupby',
    },
    {
      step: '05',
      title: 'Data Visualization',
      description:
        'Rendered horizontal rankings, stacked cross-distribution bar plots, pie distributions, and compensation histograms with labeled values.',
      tool: 'Matplotlib • Seaborn',
    },
    {
      step: '06',
      title: 'Interactive BI & Career Insights',
      description:
        'Transformed static exploratory scripts into an interactive, real-time Business Intelligence dashboard with dynamic filters and salary benchmarking.',
      tool: 'React • Tailwind CSS • Vite',
    },
  ];

  const technologies = [
    {
      name: 'Python',
      category: 'Core Language',
      description: 'Primary programming language for data manipulation, cleaning, and modeling.',
      icon: Terminal,
      color: '#3b82f6',
    },
    {
      name: 'Pandas',
      category: 'Data Wrangling',
      description: 'DataFrame operations, data restructuring, aggregations, and cross-tabulation.',
      icon: Database,
      color: '#059669',
    },
    {
      name: 'NumPy',
      category: 'Numerical Computing',
      description: 'Array operations, handling missing NaN values, and numerical computations.',
      icon: Cpu,
      color: '#7c3aed',
    },
    {
      name: 'Matplotlib',
      category: 'Visualization',
      description: 'Plot formatting, subplots, bar containers, and figure rendering.',
      icon: BarChart3,
      color: '#d97706',
    },
    {
      name: 'Seaborn',
      category: 'Statistical Graphics',
      description: 'High-level aesthetic statistical data visualization and distribution plots.',
      icon: LineChart,
      color: '#0284c7',
    },
    {
      name: 'Jupyter Notebook',
      category: 'Analysis Environment',
      description: 'Interactive execution environment for iterative exploratory analysis.',
      icon: BookOpen,
      color: '#db2777',
    },
    {
      name: 'MySQL & SQLAlchemy',
      category: 'Relational Database',
      description: 'Database connection, schema queries, and relational data extraction.',
      icon: Layers,
      color: '#2563eb',
    },
    {
      name: 'React & Vite',
      category: 'Frontend BI Engine',
      description: 'Interactive web application dashboard layer with responsive UI and dynamic calculations.',
      icon: Sparkles,
      color: '#0284c7',
    },
  ];

  return (
    <div className="space-y-8 animate-in fade-in duration-300">
      {/* Page Header */}
      <div>
        <h2 className="text-lg font-bold text-navy-900 tracking-tight">About the Project</h2>
        <p className="text-xs text-navy-500 mt-0.5">
          Project methodology, data engineering pipeline, analytical architecture, and portfolio documentation.
        </p>
      </div>

      {/* Project Overview Card */}
      <div className="card-subtle p-6 bg-white">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="space-y-3 max-w-3xl">
            <span className="text-[11px] font-mono font-semibold text-brand-700 bg-brand-50 px-2.5 py-1 rounded-full border border-brand-200">
              Data Analyst Portfolio Project
            </span>
            <h3 className="text-xl font-extrabold text-navy-900 tracking-tight">
              Job Market Analytics & Intelligence Platform
            </h3>
            <p className="text-xs sm:text-sm text-navy-600 leading-relaxed">
              This project investigates the tech employment landscape in India by analyzing 893 job postings across 16 specializations, 31 geographic hubs, and 63 technical skills. The goal is to provide actionable intelligence for job seekers, recruiters, and data professionals to identify high-demand skills, salary benchmarks, and hiring patterns.
            </p>
            <div className="flex flex-wrap items-center gap-3 pt-2 text-xs text-navy-600 font-medium">
              <span className="flex items-center gap-1">
                <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                Original Notebook: <code className="font-mono text-navy-800">Data analysis internship (1).ipynb</code>
              </span>
              <span className="flex items-center gap-1">
                <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                Dataset: <code className="font-mono text-navy-800">Job_Market_Data.csv</code>
              </span>
            </div>
          </div>

          <div className="shrink-0 p-5 bg-navy-50 rounded-xl border border-navy-200/80 text-center sm:text-left">
            <span className="text-[10px] uppercase font-bold text-navy-400 block mb-1">Author & Analyst</span>
            <h4 className="text-base font-bold text-navy-900">Akhila Madasthu</h4>
            <p className="text-xs text-navy-500 mb-3">Data Analyst & BI Specialist</p>
            <a
              href="https://github.com/AkhilaMadasthu/DataAnalysis-JobMarket"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2 bg-navy-900 hover:bg-navy-800 text-white rounded-lg text-xs font-semibold shadow-xs transition-colors"
            >
              <Github className="w-4 h-4" />
              <span>View Source Code</span>
              <ExternalLink className="w-3.5 h-3.5 opacity-70" />
            </a>
          </div>
        </div>
      </div>

      {/* Visual Workflow Pipeline */}
      <div className="card-subtle p-6 bg-white">
        <div className="mb-6">
          <h3 className="text-base font-bold text-navy-900">Data Analysis Workflow</h3>
          <p className="text-xs text-navy-500 mt-0.5">
            End-to-end analytical methodology from database query to interactive deployment
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {workflowSteps.map((item, idx) => (
            <div
              key={idx}
              className="p-4 bg-navy-50/70 rounded-xl border border-navy-200/80 flex flex-col justify-between hover:bg-white hover:border-brand-300 hover:shadow-card transition-all group"
            >
              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-xs font-mono font-bold text-brand-600 bg-brand-50 px-2 py-0.5 rounded border border-brand-100">
                    Step {item.step}
                  </span>
                </div>
                <h4 className="text-sm font-bold text-navy-900 mb-1.5 group-hover:text-brand-600 transition-colors">
                  {item.title}
                </h4>
                <p className="text-xs text-navy-600 leading-relaxed">{item.description}</p>
              </div>

              <div className="mt-4 pt-2.5 border-t border-navy-200/60 text-[11px] font-mono text-navy-500">
                {item.tool}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Technologies Used Grid */}
      <div className="card-subtle p-6 bg-white">
        <div className="mb-6">
          <h3 className="text-base font-bold text-navy-900">Technologies & Tools Used</h3>
          <p className="text-xs text-navy-500 mt-0.5">
            Core stack utilized across data analysis, modeling, and dashboard development
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {technologies.map((tech, idx) => {
            const Icon = tech.icon;
            return (
              <div
                key={idx}
                className="p-4 bg-navy-50/50 rounded-xl border border-navy-200 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-2.5">
                    <div
                      className="w-8 h-8 rounded-lg flex items-center justify-center"
                      style={{ backgroundColor: `${tech.color}15`, color: tech.color }}
                    >
                      <Icon className="w-4 h-4" />
                    </div>
                    <span className="text-[10px] font-semibold text-navy-500 uppercase tracking-wider">
                      {tech.category}
                    </span>
                  </div>

                  <h4 className="text-sm font-bold text-navy-900 mb-1">{tech.name}</h4>
                  <p className="text-xs text-navy-600 leading-relaxed">{tech.description}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
