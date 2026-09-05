import React, { useState } from 'react';
import { formatSalaryLPA } from '../../utils/formatters';

/**
 * Dedicated Salary Distribution Histogram with mean & median indicators
 */
export default function SalaryHistogram({
  data = [],
  meanSalary = 917133,
  medianSalary = 900000,
  height = 280,
  title = 'Compensation Distribution (INR Per Annum)',
  subtitle = 'Job frequency across salary brackets from ₹3 LPA to ₹15 LPA',
}) {
  const [hoveredBracket, setHoveredBracket] = useState(null);

  if (!data || data.length === 0) return null;

  const maxCount = Math.max(...data.map(d => d.count), 1);
  const total = data.reduce((acc, curr) => acc + curr.count, 0) || 1;

  return (
    <div className="w-full">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-4">
        <div>
          <h4 className="text-sm font-semibold text-navy-900">{title}</h4>
          <p className="text-xs text-navy-500 mt-0.5">{subtitle}</p>
        </div>
        <div className="flex items-center gap-3 text-xs font-mono">
          <div className="flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-brand-600" />
            <span className="text-navy-600">Mean: <strong className="text-navy-900">{formatSalaryLPA(meanSalary)}</strong></span>
          </div>
          <div className="flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-600" />
            <span className="text-navy-600">Median: <strong className="text-navy-900">{formatSalaryLPA(medianSalary)}</strong></span>
          </div>
        </div>
      </div>

      <div className="relative" style={{ height: `${height}px` }}>
        {/* Y-axis grid */}
        <div className="absolute inset-0 flex flex-col justify-between pointer-events-none pb-12">
          {[1, 0.75, 0.5, 0.25, 0].map((ratio, i) => (
            <div key={i} className="flex items-center w-full border-b border-navy-100 h-0">
              <span className="text-[10px] font-mono text-navy-400 -mt-2.5 mr-2 w-8 text-right select-none">
                {Math.round(maxCount * ratio)}
              </span>
            </div>
          ))}
        </div>

        {/* Bars */}
        <div className="absolute inset-0 pl-10 pr-2 flex items-end justify-between gap-1 pb-10">
          {data.map((item, index) => {
            const heightPercent = Math.max((item.count / maxCount) * 100, 2);
            const isHovered = hoveredBracket === index;
            const isNearMean = item.salary === 900000;

            return (
              <div
                key={index}
                className="flex-1 flex flex-col items-center h-full justify-end relative group cursor-pointer"
                onMouseEnter={() => setHoveredBracket(index)}
                onMouseLeave={() => setHoveredBracket(null)}
              >
                {/* Floating Tooltip */}
                {isHovered && (
                  <div className="absolute bottom-full mb-2 z-30 bg-navy-900 text-white text-xs rounded-md py-1.5 px-2.5 shadow-dropdown whitespace-nowrap pointer-events-none">
                    <div className="font-semibold text-brand-200">{formatSalaryLPA(item.salary)}</div>
                    <div className="text-white mt-0.5">
                      <span className="font-mono text-brand-300 font-bold">{item.count}</span> openings ({((item.count / total) * 100).toFixed(1)}%)
                    </div>
                  </div>
                )}

                {/* Histogram Bar */}
                <div
                  className={`w-full rounded-t transition-all duration-300 ${
                    isNearMean ? 'bg-brand-600' : 'bg-brand-500'
                  }`}
                  style={{
                    height: `${heightPercent}%`,
                    opacity: hoveredBracket !== null && !isHovered ? 0.6 : 1,
                    filter: isHovered ? 'brightness(1.15)' : 'none',
                  }}
                >
                  {item.count > 0 && heightPercent > 20 && (
                    <span className="absolute -top-5 inset-x-0 text-center text-[10px] font-mono font-medium text-navy-600 select-none">
                      {item.count}
                    </span>
                  )}
                </div>

                {/* X Label */}
                <div className="absolute top-full mt-2 inset-x-0 text-center">
                  <span className="block text-[10px] font-mono font-medium text-navy-600">
                    {item.label}
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
