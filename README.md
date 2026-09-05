# 📊 Job Market Analytics & Business Intelligence Dashboard

> An interactive, modern, high-performance Data Analytics & Business Intelligence platform analyzing **893 real-world job listings** across 16 specialized tech tracks, 31 Indian hiring destinations, 63 technical skills, and compensation benchmarks.

Built by **Akhila Madasthu** as part of the Data Analyst Portfolio Project.

🔗 **GitHub Repository**: [https://github.com/AkhilaMadasthu/DataAnalysis-JobMarket](https://github.com/AkhilaMadasthu/DataAnalysis-JobMarket)

---

## 🌟 Key Features

### 1. 📈 Executive Overview
- **Real-Time KPIs**: Total Job Listings (893), Unique Job Roles (16), Hiring Hubs (31), Most In-Demand Skill (Python: 66.9%), Average Compensation (₹9.17 LPA), Remote Share (34.3%).
- **Interactive Role Demand**: Ranked bar chart with **Top 5 / Top 10 / Top 15** toggle.
- **Top Tech Hubs**: Horizontal geographic distribution chart.
- **Skills Frequency**: In-demand keyword occurrences.
- **Experience Seniority Donut**: Mid-Senior (62.1%), Entry Level (25.3%), Senior (11.8%), Executive (0.7%).
- **Compensation Histogram**: Distribution across 13 salary brackets (₹3L to ₹15L).

### 2. 🔍 Job Market Intelligence & Crosstabs
- **Multi-Faceted Filter Engine**: Filter by Role, Location, Seniority, Work Mode, Company Size, Top Employers, Skills, and Salary Range slider.
- **Dynamic Key Insights**: Automatically generates data-backed insights strictly from the current filtered subset.
- **Bivariate Cross-Tabulation Suite** (reproducing notebook bivariate analysis):
  - *Role vs Experience Level*
  - *Role vs Work Mode (On-site / Remote / Hybrid)*
  - *Work Mode vs Contract Type*

### 3. 🛠️ Skills Intelligence & Comparison
- **63 In-Demand Technical Skills**: Ranked by market demand with visual progress tracks.
- **Skill Categorization**: Programming & Core, Data Analysis & BI, Data Engineering & Databases, Machine Learning & AI, Cloud & DevOps, Product & Strategy.
- **Multi-Skill Comparison Tool**: Side-by-side benchmarking of demand, associated average salary, and top hiring roles.

### 4. 📍 Geographic Opportunities
- **City-by-City Breakdown**: 31 tech centers led by Bangalore (22.3%), Mumbai (8.8%), Hyderabad (8.8%), and Gurugram (8.2%).
- **Interactive City Deep Dive**: Select any city to inspect openings, average salary, top hiring roles, and work modes.

### 5. 💰 Salary Insights & Benchmark Calculator
- **Compensation Analytics**: Role vs Salary, Location vs Salary, Experience vs Salary, and Work Mode vs Salary.
- **Interactive Salary Benchmark Calculator**: Select Role + Experience + Location + Work Mode to view expected salary brackets and median CTC based on real dataset records.

### 6. 🗄️ Data Explorer
- **Interactive 893-Row Table**: Full-text instant search, multi-column sorting, column filtering, and responsive pagination (10/25/50/100 rows).
- **Row Inspector Modal**: Inspect comprehensive job postings and required skill tags.
- **CSV Export**: Client-side **Download CSV** button for exporting filtered or full datasets.

### 7. 📖 Project Documentation & Methodology
- **6-Step Data Analysis Workflow**: Data Collection ➔ Data Cleaning ➔ Exploratory Data Analysis (EDA) ➔ Bivariate / Multivariate Crosstabs ➔ Visualization ➔ Interactive BI Platform.
- **Technology Cards**: Python, Pandas, NumPy, Matplotlib, Seaborn, Jupyter Notebook, MySQL, SQLAlchemy, React, Tailwind CSS, Vite.

---

## 🚀 Getting Started Locally

### Prerequisites
- Node.js (v18+) and npm

### Installation & Running

```bash
# Clone the repository
git clone https://github.com/AkhilaMadasthu/DataAnalysis-JobMarket.git
cd DataAnalysis-JobMarket

# Install dependencies
npm install

# Start the development server
npm run dev
```

Visit `http://localhost:3000` in your web browser.

### Production Build

```bash
# Build the optimized production bundle
npm run build

# Preview the production build
npm run preview
```

---

## 🛠️ Project Architecture

```
├── Data analysis internship (1).ipynb   # Original exploratory Python notebook
├── Job_Market_Data.csv                  # Raw dataset (893 listings)
├── index.html                           # Root HTML with SEO & Inter typography
├── package.json                         # Dependencies & scripts
├── tailwind.config.js                   # Corporate BI design theme
├── vite.config.js                       # Vite configuration
└── src/
    ├── data/
    │   ├── dataset.js                   # Clean dataset exports & unique collections
    │   ├── rawJobs.json                 # Validated JSON dataset (893 records)
    │   └── skillCategories.js           # 63 skills categorization schema
    ├── utils/
    │   ├── analytics.js                 # Pure mathematical analytical calculation engine
    │   ├── formatters.js                # Currency (INR / LPA) and number formatting
    │   └── csvExport.js                 # Client-side CSV generator
    ├── components/
    │   ├── layout/                      # Sidebar, Header, Footer
    │   ├── common/                      # StatCard, FilterBar, InsightCard, DataTable
    │   └── charts/                      # BarChart, HorizontalBar, DonutChart, StackedBarChart, SalaryHistogram, SkillComparison
    ├── pages/                           # 7 Dedicated Analytics Views
    │   ├── OverviewPage.jsx
    │   ├── JobMarketPage.jsx
    │   ├── SkillsPage.jsx
    │   ├── LocationsPage.jsx
    │   ├── SalaryInsightsPage.jsx
    │   ├── DataExplorerPage.jsx
    │   └── AboutProjectPage.jsx
    ├── App.jsx                          # Main application router
    ├── main.jsx                         # React DOM mount point
    └── index.css                        # CSS design tokens
```

---

## 📊 Dataset Summary

| Dimension | Details |
|---|---|
| **Total Records** | 893 Verified Tech Job Postings |
| **Specialized Roles** | 16 (Data Engineer, Java Dev, Business Analyst, Data Analyst, Python Dev, etc.) |
| **Hiring Locations** | 31 Indian Cities (Bangalore, Mumbai, Hyderabad, Gurugram, etc.) |
| **Distinct Skills** | 63 Technical Skills & Tools |
| **Compensation Range** | ₹3,00,000 to ₹15,00,000 INR (₹3 LPA to ₹15 LPA) |
| **Average Salary** | ₹9,17,133 INR (~₹9.17 LPA) |

---

## 👤 Author

**Akhila Madasthu**  
- GitHub: [@AkhilaMadasthu](https://github.com/AkhilaMadasthu)  
- Repository: [DataAnalysis-JobMarket](https://github.com/AkhilaMadasthu/DataAnalysis-JobMarket)