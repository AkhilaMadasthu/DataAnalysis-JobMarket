/**
 * Skill categorization schema for the 63 distinct skills in the dataset
 */
export const SKILL_CATEGORIES = {
  'Programming & Core': {
    color: '#2563eb', // Blue
    bg: '#eff6ff',
    border: '#bfdbfe',
    description: 'Core programming languages, syntax, and foundational computer science principles',
    skills: [
      'Python',
      'SQL',
      'Java',
      'JavaScript',
      'HTML',
      'CSS',
      'OOPS',
      'DSA',
      'System Design',
      'Node.js',
      'React',
      'Flask',
      'Django',
      'PL/SQL',
      'Architecture Design',
    ],
  },
  'Data Analysis & BI': {
    color: '#059669', // Emerald
    bg: '#ecfdf5',
    border: '#a7f3d0',
    description: 'Data visualization, reporting, business intelligence tools, and exploratory data analysis',
    skills: [
      'Tableau',
      'Power BI',
      'Excel',
      'Google Sheets',
      'Looker',
      'EDA',
      'Data Cleaning',
      'Statistics',
      'Advanced Analytics',
      'Business Forecasting',
      'Financial Modeling',
    ],
  },
  'Data Engineering & Databases': {
    color: '#7c3aed', // Purple
    bg: '#f5f3ff',
    border: '#ddd6fe',
    description: 'Data pipelines, data warehousing, big data compute frameworks, and database modeling',
    skills: [
      'Snowflake',
      'Spark',
      'Big Data',
      'Data Modeling',
      'Data Governance',
      'Data Strategy',
    ],
  },
  'Machine Learning & AI': {
    color: '#db2777', // Pink / Magenta
    bg: '#fdf2f8',
    border: '#fbcfe8',
    description: 'Predictive modeling, deep learning frameworks, NLP, and model deployment in production',
    skills: [
      'Machine Learning',
      'Deep Learning',
      'PyTorch',
      'TensorFlow',
      'Scikit-learn',
      'NLP',
      'Model Deployment',
    ],
  },
  'Cloud & DevOps': {
    color: '#0284c7', // Sky / Cyan
    bg: '#f0f9ff',
    border: '#bae6fd',
    description: 'Cloud infrastructure, containerization, CI/CD pipelines, and OS operations',
    skills: [
      'Cloud Basics',
      'Cloud Computing',
      'Cloud Platforms',
      'Cloud Strategy',
      'Linux',
      'Docker',
      'Kubernetes',
      'CI/CD',
      'Git',
      'APIs',
      'Microservices',
      'SDLC',
      'Security Best Practices',
    ],
  },
  'Product & Strategy': {
    color: '#d97706', // Amber
    bg: '#fffbeb',
    border: '#fde68a',
    description: 'Agile methodologies, marketing analytics, product lifecycle, and cross-functional leadership',
    skills: [
      'Agile',
      'Product Strategy',
      'Data Product Ownership',
      'Leadership in Data',
      'Tech Leadership',
      'SEO',
      'SEM',
      'Social Media Marketing',
    ],
  },
};

export function getSkillCategory(skillName) {
  for (const [catName, catData] of Object.entries(SKILL_CATEGORIES)) {
    if (catData.skills.includes(skillName)) {
      return catName;
    }
  }
  return 'Programming & Core';
}

export function getSkillCategoryDetails(skillName) {
  const catName = getSkillCategory(skillName);
  return {
    category: catName,
    ...SKILL_CATEGORIES[catName],
  };
}
