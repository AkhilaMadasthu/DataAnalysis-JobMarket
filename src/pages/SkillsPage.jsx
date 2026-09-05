import React, { useState, useMemo } from 'react';
import {
  Code2,
  CheckSquare,
  Square,
  Search,
  Layers,
  Sparkles,
  BarChart3,
  TrendingUp,
} from 'lucide-react';
import HorizontalBar from '../components/charts/HorizontalBar';
import SkillComparison from '../components/charts/SkillComparison';
import InsightCard from '../components/common/InsightCard';
import {
  getSkillsDistribution,
  getSkillsByCategory,
  compareSkills,
} from '../utils/analytics';
import { SKILL_CATEGORIES } from '../data/skillCategories';
import { formatPercent } from '../utils/formatters';

export default function SkillsPage({ jobs = [] }) {
  const [selectedCategory, setSelectedCategory] = useState('ALL');
  const [skillSearch, setSkillSearch] = useState('');
  const [selectedSkillsForComparison, setSelectedSkillsForComparison] = useState([
    'Python',
    'SQL',
    'Tableau',
    'Power BI',
  ]);

  // All 63 skills distribution
  const allSkills = useMemo(() => getSkillsDistribution(jobs, 63), [jobs]);
  const categoriesData = useMemo(() => getSkillsByCategory(jobs), [jobs]);

  // Filter skills list
  const filteredSkills = useMemo(() => {
    return allSkills.filter(item => {
      if (selectedCategory !== 'ALL' && item.category !== selectedCategory) {
        return false;
      }
      if (skillSearch && !item.name.toLowerCase().includes(skillSearch.toLowerCase())) {
        return false;
      }
      return true;
    });
  }, [allSkills, selectedCategory, skillSearch]);

  // Compared skills data
  const comparisonData = useMemo(() => {
    return compareSkills(jobs, selectedSkillsForComparison);
  }, [jobs, selectedSkillsForComparison]);

  const toggleSkillComparison = skillName => {
    if (selectedSkillsForComparison.includes(skillName)) {
      if (selectedSkillsForComparison.length > 1) {
        setSelectedSkillsForComparison(prev => prev.filter(s => s !== skillName));
      }
    } else {
      if (selectedSkillsForComparison.length < 6) {
        setSelectedSkillsForComparison(prev => [...prev, skillName]);
      }
    }
  };

  const skillsInsights = [
    `Python is the undisputed market leader, appearing in 597 postings (66.9% of all listings), driven by high demand in Data Engineering, Data Science, and Backend Development.`,
    `SQL is the foundational data skill, required in 553 listings (61.9%), serving as a baseline requirement across Analysts, Engineers, and Scientists.`,
    `In Business Intelligence & Visualization, Tableau leads with 438 mentions (49.0%), while Power BI is required in 82 listings (9.2%) and Looker in 34 listings (3.8%).`,
    `DevOps & Infrastructure skills (Git at 54.2%, Linux at 43.4%, APIs at 43.6%, and Cloud Basics at 32.6%) demonstrate a strong market preference for engineers who can build end-to-end deployable systems.`,
  ];

  return (
    <div className="space-y-8 animate-in fade-in duration-300">
      {/* Page Header */}
      <div>
        <h2 className="text-lg font-bold text-navy-900 tracking-tight">In-Demand Skills</h2>
        <p className="text-xs text-navy-500 mt-0.5">
          Understand which technical skills and tools appear most frequently across job postings.
        </p>
      </div>

      {/* Category Overview Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3">
        {categoriesData.map((cat, idx) => (
          <button
            key={idx}
            onClick={() =>
              setSelectedCategory(selectedCategory === cat.category ? 'ALL' : cat.category)
            }
            className={`card-subtle p-3.5 text-left transition-all cursor-pointer ${
              selectedCategory === cat.category
                ? 'ring-2 ring-brand-500 bg-brand-50/20'
                : 'hover:bg-navy-50/50'
            }`}
          >
            <div className="flex items-center justify-between mb-1.5">
              <span
                className="w-2.5 h-2.5 rounded-full"
                style={{ backgroundColor: cat.color }}
              />
              <span className="font-mono text-[11px] font-bold text-navy-400">
                {cat.count}
              </span>
            </div>
            <h4 className="text-xs font-bold text-navy-900 truncate" title={cat.category}>
              {cat.category}
            </h4>
            <span className="text-[10px] font-mono text-navy-500 mt-0.5 block">
              {formatPercent(cat.percent)} of mentions
            </span>
          </button>
        ))}
      </div>

      {/* Multi-Skill Comparison Suite */}
      <div className="card-subtle p-5 bg-white">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4 pb-3 border-b border-navy-100">
          <div>
            <h3 className="text-sm font-bold text-navy-900 flex items-center gap-2">
              <BarChart3 className="w-4 h-4 text-brand-600" />
              <span>Multi-Skill Comparison Tool</span>
            </h3>
            <p className="text-xs text-navy-500 mt-0.5">
              Select 2 to 6 skills to benchmark demand, salary association, and hiring roles
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-1.5">
            {allSkills.slice(0, 10).map(s => {
              const isSelected = selectedSkillsForComparison.includes(s.name);
              return (
                <button
                  key={s.name}
                  onClick={() => toggleSkillComparison(s.name)}
                  className={`inline-flex items-center gap-1 px-2.5 py-1 rounded text-xs font-medium transition-all ${
                    isSelected
                      ? 'bg-brand-600 text-white shadow-2xs'
                      : 'bg-navy-100 text-navy-700 hover:bg-navy-200'
                  }`}
                >
                  {isSelected ? (
                    <CheckSquare className="w-3 h-3" />
                  ) : (
                    <Square className="w-3 h-3 opacity-60" />
                  )}
                  <span>{s.name}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Comparison Cards Grid */}
        <SkillComparison comparedSkills={comparisonData} />
      </div>

      {/* Complete Ranked Skills List */}
      <div className="card-subtle p-5 bg-white">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-5 pb-3 border-b border-navy-100">
          <div>
            <h3 className="text-sm font-bold text-navy-900">Technical Skill Rankings</h3>
            <p className="text-xs text-navy-500 mt-0.5">
              Comprehensive ranking of all {filteredSkills.length} skills in the dataset
            </p>
          </div>

          {/* Search & Category Filter */}
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2">
            <div className="relative">
              <Search className="w-3.5 h-3.5 text-navy-400 absolute left-2.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                placeholder="Search skills..."
                value={skillSearch}
                onChange={e => setSkillSearch(e.target.value)}
                className="text-xs pl-8 pr-3 py-1.5 bg-navy-50 border border-navy-200 rounded-md text-navy-900 focus:outline-none focus:ring-1 focus:ring-brand-500"
              />
            </div>

            <select
              value={selectedCategory}
              onChange={e => setSelectedCategory(e.target.value)}
              className="text-xs py-1.5 px-2.5 bg-navy-50 border border-navy-200 rounded-md text-navy-900 focus:outline-none focus:ring-1 focus:ring-brand-500 font-medium"
            >
              <option value="ALL">All Categories</option>
              {Object.keys(SKILL_CATEGORIES).map(cat => (
                <option key={cat} value={cat}>
                  {cat}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Ranked Horizontal List */}
        <HorizontalBar
          data={filteredSkills}
          nameKey="name"
          valueKey="count"
          percentKey="percent"
          barColor="#2563eb"
          valueFormatter={val => `${val} jobs`}
          maxItems={30}
          emptyMessage="No skills match your search or filter."
        />
      </div>

      {/* Key Skills Takeaways Card */}
      <InsightCard
        title="Skills Intelligence Insights"
        subtitle="Key observations on skill co-occurrence and industry requirements"
        insights={skillsInsights}
        icon={Sparkles}
      />
    </div>
  );
}
