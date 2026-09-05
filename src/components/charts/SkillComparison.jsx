import React from 'react';
import { formatSalaryLPA, formatPercent } from '../../utils/formatters';
import { getSkillCategoryDetails } from '../../data/skillCategories';

/**
 * Multi-Skill Comparison Tool component
 */
export default function SkillComparison({ comparedSkills = [] }) {
  if (!comparedSkills || comparedSkills.length === 0) {
    return (
      <div className="p-8 text-center text-navy-400 bg-navy-50/50 border border-dashed border-navy-200 rounded-lg">
        <p className="text-sm">Select 2 or more skills above to compare market demand and salary benchmarks.</p>
      </div>
    );
  }

  const maxCount = Math.max(...comparedSkills.map(s => s.count), 1);

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
      {comparedSkills.map((item, index) => {
        const catInfo = getSkillCategoryDetails(item.skill);
        const barWidth = (item.count / maxCount) * 100;

        return (
          <div
            key={index}
            className="card-subtle p-4 flex flex-col justify-between relative overflow-hidden"
          >
            {/* Top color indicator */}
            <div
              className="absolute top-0 inset-x-0 h-1"
              style={{ backgroundColor: catInfo.color }}
            />

            <div>
              <div className="flex items-center justify-between gap-2 mb-2">
                <span
                  className="text-[10px] font-semibold px-2 py-0.5 rounded-full"
                  style={{
                    backgroundColor: catInfo.bg,
                    color: catInfo.color,
                    border: `1px solid ${catInfo.border}`,
                  }}
                >
                  {item.category}
                </span>
                <span className="text-xs font-mono font-bold text-navy-400">#{index + 1}</span>
              </div>

              <h4 className="text-base font-bold text-navy-900 mb-1">{item.skill}</h4>

              {/* Demand Stats */}
              <div className="mt-3 space-y-2">
                <div>
                  <div className="flex items-center justify-between text-xs mb-1">
                    <span className="text-navy-500">Market Demand</span>
                    <span className="font-mono font-bold text-navy-900">
                      {item.count} jobs <span className="text-navy-400 font-normal">({formatPercent(item.percent)})</span>
                    </span>
                  </div>
                  <div className="w-full bg-navy-100 h-2 rounded-full overflow-hidden">
                    <div
                      className="h-full rounded-full transition-all duration-500"
                      style={{
                        width: `${barWidth}%`,
                        backgroundColor: catInfo.color,
                      }}
                    />
                  </div>
                </div>

                {/* Avg Salary */}
                <div className="pt-2 border-t border-navy-100 flex items-center justify-between text-xs">
                  <span className="text-navy-500">Avg Associated Salary</span>
                  <span className="font-mono font-bold text-emerald-600">
                    {formatSalaryLPA(item.avgSalary)}
                  </span>
                </div>

                {/* Top Roles */}
                <div className="pt-2 border-t border-navy-100">
                  <span className="text-[11px] font-medium text-navy-500 block mb-1.5">Top Roles Requesting:</span>
                  <div className="space-y-1">
                    {item.topRoles && item.topRoles.length > 0 ? (
                      item.topRoles.map((roleStr, rIdx) => (
                        <div
                          key={rIdx}
                          className="text-[11px] text-navy-700 bg-navy-50 px-2 py-1 rounded truncate font-medium"
                        >
                          {roleStr}
                        </div>
                      ))
                    ) : (
                      <span className="text-[11px] text-navy-400">None found</span>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
