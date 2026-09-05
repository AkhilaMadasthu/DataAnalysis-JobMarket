import { SKILL_CATEGORIES, getSkillCategory } from '../data/skillCategories';

/**
 * Analytical calculation engine reproducing the Python notebook's aggregations
 */

export function calculateKPIs(jobs) {
  const total = jobs.length;
  if (total === 0) {
    return {
      totalListings: 0,
      uniqueRoles: 0,
      uniqueLocations: 0,
      topSkill: { name: 'N/A', count: 0, percent: 0 },
      averageSalary: 0,
      medianSalary: 0,
      minSalary: 0,
      maxSalary: 0,
      remotePercent: 0,
      fullTimePercent: 0,
    };
  }

  const uniqueRoles = new Set(jobs.map(j => j.job)).size;
  const uniqueLocations = new Set(jobs.map(j => j.location)).size;

  // Skills frequency
  const skillCounts = {};
  jobs.forEach(j => {
    j.skills.forEach(s => {
      skillCounts[s] = (skillCounts[s] || 0) + 1;
    });
  });

  let topSkillName = 'Python';
  let topSkillCount = 0;
  for (const [skill, count] of Object.entries(skillCounts)) {
    if (count > topSkillCount) {
      topSkillCount = count;
      topSkillName = skill;
    }
  }

  // Salary stats
  const salaries = jobs.map(j => j.salary).filter(s => s > 0).sort((a, b) => a - b);
  const totalSalary = salaries.reduce((acc, curr) => acc + curr, 0);
  const avgSalary = salaries.length > 0 ? Math.round(totalSalary / salaries.length) : 0;
  const medianSalary =
    salaries.length > 0
      ? salaries.length % 2 === 0
        ? Math.round((salaries[salaries.length / 2 - 1] + salaries[salaries.length / 2]) / 2)
        : salaries[Math.floor(salaries.length / 2)]
      : 0;

  const minSalary = salaries.length > 0 ? salaries[0] : 0;
  const maxSalary = salaries.length > 0 ? salaries[salaries.length - 1] : 0;

  // Remote & Full-time percentages
  const remoteCount = jobs.filter(j => j.workType === 'Remote').length;
  const fullTimeCount = jobs.filter(j => j.jobType === 'Full Time').length;

  return {
    totalListings: total,
    uniqueRoles,
    uniqueLocations,
    topSkill: {
      name: topSkillName,
      count: topSkillCount,
      percent: (topSkillCount / total) * 100,
    },
    averageSalary: avgSalary,
    medianSalary: medianSalary,
    minSalary,
    maxSalary,
    remotePercent: (remoteCount / total) * 100,
    fullTimePercent: (fullTimeCount / total) * 100,
  };
}

/**
 * Filter jobs based on active filter state
 */
export function filterJobs(jobs, filters = {}) {
  const {
    job = '',
    location = '',
    experience = '',
    workType = '',
    companySize = '',
    company = '',
    skill = '',
    minSalary = 0,
    maxSalary = 1500000,
    searchQuery = '',
  } = filters;

  const query = searchQuery.toLowerCase().trim();

  return jobs.filter(item => {
    if (job && item.job !== job) return false;
    if (location && item.location !== location) return false;
    if (experience && item.experience !== experience) return false;
    if (workType && item.workType !== workType) return false;
    if (companySize && item.companySize !== companySize) return false;
    if (company && item.company !== company) return false;
    if (skill && !item.skills.includes(skill)) return false;
    if (minSalary && item.salary < minSalary) return false;
    if (maxSalary && item.salary > maxSalary) return false;

    if (query) {
      const matchRole = item.job.toLowerCase().includes(query);
      const matchCompany = item.company.toLowerCase().includes(query);
      const matchLoc = item.location.toLowerCase().includes(query);
      const matchSkills = item.skills.some(s => s.toLowerCase().includes(query));
      const matchWork = item.workType.toLowerCase().includes(query);
      if (!matchRole && !matchCompany && !matchLoc && !matchSkills && !matchWork) {
        return false;
      }
    }

    return true;
  });
}

/**
 * Role distribution
 */
export function getRoleDistribution(jobs, limit = null) {
  const counts = {};
  jobs.forEach(j => {
    counts[j.job] = (counts[j.job] || 0) + 1;
  });

  const total = jobs.length || 1;
  let sorted = Object.entries(counts)
    .map(([role, count]) => ({
      name: role,
      count,
      percent: (count / total) * 100,
    }))
    .sort((a, b) => b.count - a.count);

  if (limit && limit > 0) {
    sorted = sorted.slice(0, limit);
  }
  return sorted;
}

/**
 * Location distribution
 */
export function getLocationDistribution(jobs, limit = 10) {
  const counts = {};
  jobs.forEach(j => {
    counts[j.location] = (counts[j.location] || 0) + 1;
  });

  const total = jobs.length || 1;
  let sorted = Object.entries(counts)
    .map(([location, count]) => ({
      name: location,
      count,
      percent: (count / total) * 100,
    }))
    .sort((a, b) => b.count - a.count);

  if (limit && limit > 0) {
    sorted = sorted.slice(0, limit);
  }
  return sorted;
}

/**
 * Skills distribution across jobs
 */
export function getSkillsDistribution(jobs, limit = 15) {
  const counts = {};
  jobs.forEach(j => {
    j.skills.forEach(s => {
      counts[s] = (counts[s] || 0) + 1;
    });
  });

  const total = jobs.length || 1;
  let sorted = Object.entries(counts)
    .map(([skill, count]) => ({
      name: skill,
      count,
      percent: (count / total) * 100,
      category: getSkillCategory(skill),
    }))
    .sort((a, b) => b.count - a.count);

  if (limit && limit > 0) {
    sorted = sorted.slice(0, limit);
  }
  return sorted;
}

/**
 * Experience distribution
 */
export function getExperienceDistribution(jobs) {
  const counts = {};
  jobs.forEach(j => {
    const exp = j.experience || 'Unspecified';
    counts[exp] = (counts[exp] || 0) + 1;
  });

  const total = jobs.length || 1;
  const order = ['Entry Level', 'Mid Senior Level', 'Senior Level', 'Executive Level', 'Unspecified'];
  
  return Object.entries(counts)
    .map(([experience, count]) => ({
      name: experience,
      count,
      percent: (count / total) * 100,
    }))
    .sort((a, b) => {
      const idxA = order.indexOf(a.name);
      const idxB = order.indexOf(b.name);
      if (idxA !== -1 && idxB !== -1) return idxA - idxB;
      return b.count - a.count;
    });
}

/**
 * Work Type distribution
 */
export function getWorkTypeDistribution(jobs) {
  const counts = {};
  jobs.forEach(j => {
    const wt = j.workType || 'Unspecified';
    counts[wt] = (counts[wt] || 0) + 1;
  });

  const total = jobs.length || 1;
  return Object.entries(counts)
    .map(([name, count]) => ({
      name,
      count,
      percent: (count / total) * 100,
    }))
    .sort((a, b) => b.count - a.count);
}

/**
 * Company Size distribution
 */
export function getCompanySizeDistribution(jobs) {
  const counts = {};
  jobs.forEach(j => {
    const cs = j.companySize || 'Unspecified';
    counts[cs] = (counts[cs] || 0) + 1;
  });

  const total = jobs.length || 1;
  return Object.entries(counts)
    .map(([name, count]) => ({
      name,
      count,
      percent: (count / total) * 100,
    }))
    .sort((a, b) => b.count - a.count);
}

/**
 * Salary histogram across ₹3L to ₹15L brackets
 */
export function getSalaryHistogram(jobs) {
  const brackets = [
    { label: '₹3L', min: 300000, max: 300000 },
    { label: '₹4L', min: 400000, max: 400000 },
    { label: '₹5L', min: 500000, max: 500000 },
    { label: '₹6L', min: 600000, max: 600000 },
    { label: '₹7L', min: 700000, max: 700000 },
    { label: '₹8L', min: 800000, max: 800000 },
    { label: '₹9L', min: 900000, max: 900000 },
    { label: '₹10L', min: 1000000, max: 1000000 },
    { label: '₹11L', min: 1100000, max: 1100000 },
    { label: '₹12L', min: 1200000, max: 1200000 },
    { label: '₹13L', min: 1300000, max: 1300000 },
    { label: '₹14L', min: 1400000, max: 1400000 },
    { label: '₹15L', min: 1500000, max: 1500000 },
  ];

  const total = jobs.length || 1;

  return brackets.map(b => {
    const count = jobs.filter(j => j.salary === b.min).length;
    return {
      label: b.label,
      salary: b.min,
      count,
      percent: (count / total) * 100,
    };
  });
}

/**
 * Salary aggregations by role
 */
export function getSalaryByRole(jobs) {
  const grouped = {};
  jobs.forEach(j => {
    if (!grouped[j.job]) {
      grouped[j.job] = [];
    }
    if (j.salary > 0) {
      grouped[j.job].push(j.salary);
    }
  });

  return Object.entries(grouped)
    .map(([role, salaries]) => {
      const count = salaries.length;
      if (count === 0) return null;
      const sum = salaries.reduce((a, b) => a + b, 0);
      const avg = Math.round(sum / count);
      const min = Math.min(...salaries);
      const max = Math.max(...salaries);
      return {
        role,
        count,
        avgSalary: avg,
        minSalary: min,
        maxSalary: max,
      };
    })
    .filter(Boolean)
    .sort((a, b) => b.avgSalary - a.avgSalary);
}

/**
 * Salary aggregations by location
 */
export function getSalaryByLocation(jobs, minCount = 10) {
  const grouped = {};
  jobs.forEach(j => {
    if (!grouped[j.location]) {
      grouped[j.location] = [];
    }
    if (j.salary > 0) {
      grouped[j.location].push(j.salary);
    }
  });

  return Object.entries(grouped)
    .map(([location, salaries]) => {
      const count = salaries.length;
      if (count < minCount) return null;
      const sum = salaries.reduce((a, b) => a + b, 0);
      const avg = Math.round(sum / count);
      const min = Math.min(...salaries);
      const max = Math.max(...salaries);
      return {
        location,
        count,
        avgSalary: avg,
        minSalary: min,
        maxSalary: max,
      };
    })
    .filter(Boolean)
    .sort((a, b) => b.avgSalary - a.avgSalary);
}

/**
 * Salary by experience level
 */
export function getSalaryByExperience(jobs) {
  const grouped = {};
  jobs.forEach(j => {
    const exp = j.experience || 'Unspecified';
    if (!grouped[exp]) grouped[exp] = [];
    if (j.salary > 0) grouped[exp].push(j.salary);
  });

  const order = ['Entry Level', 'Mid Senior Level', 'Senior Level', 'Executive Level', 'Unspecified'];

  return Object.entries(grouped)
    .map(([experience, salaries]) => {
      const count = salaries.length;
      if (count === 0) return null;
      const sum = salaries.reduce((a, b) => a + b, 0);
      const avg = Math.round(sum / count);
      const min = Math.min(...salaries);
      const max = Math.max(...salaries);
      return {
        experience,
        count,
        avgSalary: avg,
        minSalary: min,
        maxSalary: max,
      };
    })
    .filter(Boolean)
    .sort((a, b) => {
      const idxA = order.indexOf(a.experience);
      const idxB = order.indexOf(b.experience);
      if (idxA !== -1 && idxB !== -1) return idxA - idxB;
      return b.avgSalary - a.avgSalary;
    });
}

/**
 * Salary by work type
 */
export function getSalaryByWorkType(jobs) {
  const grouped = {};
  jobs.forEach(j => {
    const wt = j.workType || 'Unspecified';
    if (!grouped[wt]) grouped[wt] = [];
    if (j.salary > 0) grouped[wt].push(j.salary);
  });

  return Object.entries(grouped)
    .map(([workType, salaries]) => {
      const count = salaries.length;
      if (count === 0) return null;
      const sum = salaries.reduce((a, b) => a + b, 0);
      const avg = Math.round(sum / count);
      return {
        workType,
        count,
        avgSalary: avg,
        minSalary: Math.min(...salaries),
        maxSalary: Math.max(...salaries),
      };
    })
    .filter(Boolean)
    .sort((a, b) => b.avgSalary - a.avgSalary);
}

/**
 * Skills aggregated by Category
 */
export function getSkillsByCategory(jobs) {
  const catCounts = {};
  Object.keys(SKILL_CATEGORIES).forEach(cat => {
    catCounts[cat] = 0;
  });

  jobs.forEach(j => {
    j.skills.forEach(s => {
      const cat = getSkillCategory(s);
      catCounts[cat] = (catCounts[cat] || 0) + 1;
    });
  });

  const totalMentions = Object.values(catCounts).reduce((a, b) => a + b, 0) || 1;

  return Object.entries(catCounts).map(([category, count]) => ({
    category,
    count,
    percent: (count / totalMentions) * 100,
    color: SKILL_CATEGORIES[category]?.color || '#3b82f6',
    description: SKILL_CATEGORIES[category]?.description || '',
  })).sort((a, b) => b.count - a.count);
}

/**
 * General Cross-Tabulation Matrix (e.g. Work_Type vs Job_Type, Experience vs Work_Type)
 */
export function getCrosstab(jobs, rowField, colField, topRowsLimit = null) {
  const rowCounts = {};
  jobs.forEach(j => {
    const rowVal = j[rowField] || 'Unspecified';
    rowCounts[rowVal] = (rowCounts[rowVal] || 0) + 1;
  });

  let rowKeys = Object.keys(rowCounts).sort((a, b) => rowCounts[b] - rowCounts[a]);
  if (topRowsLimit && topRowsLimit > 0) {
    rowKeys = rowKeys.slice(0, topRowsLimit);
  }

  const colSet = new Set();
  jobs.forEach(j => {
    const colVal = j[colField] || 'Unspecified';
    colSet.add(colVal);
  });
  const colKeys = Array.from(colSet).sort();

  const matrix = rowKeys.map(rowKey => {
    const rowJobs = jobs.filter(j => (j[rowField] || 'Unspecified') === rowKey);
    const rowObj = {
      name: rowKey,
      total: rowJobs.length,
    };
    colKeys.forEach(colKey => {
      const cellCount = rowJobs.filter(j => (j[colField] || 'Unspecified') === colKey).length;
      rowObj[colKey] = cellCount;
    });
    return rowObj;
  });

  return {
    columns: colKeys,
    rows: matrix,
  };
}

/**
 * Compare multiple skills side-by-side
 */
export function compareSkills(jobs, skillNames = []) {
  const total = jobs.length || 1;

  return skillNames.map(skillName => {
    const matchingJobs = jobs.filter(j => j.skills.includes(skillName));
    const count = matchingJobs.length;
    const percent = (count / total) * 100;

    const salaries = matchingJobs.map(j => j.salary).filter(s => s > 0);
    const avgSalary =
      salaries.length > 0
        ? Math.round(salaries.reduce((a, b) => a + b, 0) / salaries.length)
        : 0;

    // Top 3 roles requesting this skill
    const roleCounts = {};
    matchingJobs.forEach(j => {
      roleCounts[j.job] = (roleCounts[j.job] || 0) + 1;
    });
    const topRoles = Object.entries(roleCounts)
      .sort((a, b) => b[1] - a[1])
      .slice(0, 3)
      .map(([role, c]) => `${role} (${c})`);

    return {
      skill: skillName,
      count,
      percent,
      avgSalary,
      topRoles,
      category: getSkillCategory(skillName),
    };
  });
}

/**
 * Generate data-backed insights dynamically from any current dataset slice
 */
export function generateDynamicInsights(filteredJobs, originalTotal = 893) {
  const total = filteredJobs.length;
  if (total === 0) {
    return ['No job postings match the selected filter criteria. Try adjusting your filters.'];
  }

  const insights = [];
  const kpis = calculateKPIs(filteredJobs);

  // 1. Volume & Market Share
  const share = ((total / originalTotal) * 100).toFixed(1);
  if (total === originalTotal) {
    insights.push(`The analyzed dataset spans ${total} job openings across 16 specialized tech profiles and 31 Indian hiring destinations.`);
  } else {
    insights.push(`Current filter criteria represents ${total} job postings (${share}% of the total job market dataset).`);
  }

  // 2. Role Concentration
  const roles = getRoleDistribution(filteredJobs, 3);
  if (roles.length > 0) {
    const topRole = roles[0];
    insights.push(`${topRole.name} is the most requested role in this segment with ${topRole.count} positions (${topRole.percent.toFixed(1)}% share).`);
  }

  // 3. Location Hubs
  const locs = getLocationDistribution(filteredJobs, 2);
  if (locs.length > 0) {
    const topLoc = locs[0];
    insights.push(`${topLoc.name} leads hiring with ${topLoc.count} openings (${topLoc.percent.toFixed(1)}% of filtered demand).`);
  }

  // 4. Skills Intelligence
  if (kpis.topSkill.count > 0) {
    insights.push(`${kpis.topSkill.name} is the top required skill, present in ${kpis.topSkill.percent.toFixed(1)}% of listings.`);
  }

  // 5. Compensation
  if (kpis.averageSalary > 0) {
    const avgLpa = (kpis.averageSalary / 100000).toFixed(2);
    insights.push(`The average compensation in this selection is ₹${avgLpa} LPA, ranging from ₹${(kpis.minSalary/100000).toFixed(1)}L to ₹${(kpis.maxSalary/100000).toFixed(1)}L.`);
  }

  // 6. Work Mode
  const workTypes = getWorkTypeDistribution(filteredJobs);
  if (workTypes.length > 0) {
    const topMode = workTypes[0];
    insights.push(`${topMode.name} is the primary work mode, making up ${topMode.percent.toFixed(1)}% of positions.`);
  }

  return insights;
}
