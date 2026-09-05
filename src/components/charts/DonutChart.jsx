import React, { useState } from 'react';

/**
 * Interactive SVG Donut Chart with center tooltip & legend
 */
export default function DonutChart({
  data = [],
  nameKey = 'name',
  valueKey = 'count',
  title = '',
  colors = ['#2563eb', '#059669', '#d97706', '#dc2626', '#7c3aed', '#0284c7', '#64748b'],
  emptyMessage = 'No data available',
}) {
  const [hoveredIndex, setHoveredIndex] = useState(null);

  if (!data || data.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center p-8 text-center text-navy-400 h-64 border border-dashed border-navy-200 rounded-lg">
        <p className="text-sm">{emptyMessage}</p>
      </div>
    );
  }

  const total = data.reduce((acc, curr) => acc + (curr[valueKey] || 0), 0) || 1;

  // Compute SVG arcs
  let cumulativeAngle = 0;
  const radius = 40;
  const strokeWidth = 18;
  const center = 50;
  const circumference = 2 * Math.PI * radius;

  const slices = data.map((item, index) => {
    const value = item[valueKey] || 0;
    const fraction = value / total;
    const strokeDasharray = `${fraction * circumference} ${circumference}`;
    const strokeDashoffset = -cumulativeAngle * circumference;
    cumulativeAngle += fraction;
    const color = item.color || colors[index % colors.length];

    return {
      ...item,
      value,
      fraction,
      color,
      strokeDasharray,
      strokeDashoffset,
    };
  });

  const activeItem = hoveredIndex !== null ? slices[hoveredIndex] : slices[0];

  return (
    <div className="w-full flex flex-col md:flex-row items-center justify-between gap-6 py-2">
      {/* SVG Donut */}
      <div className="relative w-48 h-48 shrink-0 flex items-center justify-center">
        <svg viewBox="0 0 100 100" className="w-full h-full transform -rotate-90">
          {slices.map((slice, index) => (
            <circle
              key={index}
              cx={center}
              cy={center}
              r={radius}
              fill="transparent"
              stroke={slice.color}
              strokeWidth={hoveredIndex === index ? strokeWidth + 3 : strokeWidth}
              strokeDasharray={slice.strokeDasharray}
              strokeDashoffset={slice.strokeDashoffset}
              className="transition-all duration-200 cursor-pointer"
              onMouseEnter={() => setHoveredIndex(index)}
              onMouseLeave={() => setHoveredIndex(null)}
            />
          ))}
        </svg>

        {/* Center Content */}
        <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none text-center px-4">
          <span className="text-xs font-medium text-navy-500 truncate max-w-[110px]">
            {activeItem ? activeItem[nameKey] : 'Total'}
          </span>
          <span className="text-xl font-bold text-navy-900 font-mono mt-0.5">
            {activeItem ? activeItem.value : total}
          </span>
          <span className="text-[11px] text-brand-600 font-mono font-medium">
            {activeItem ? `${(activeItem.fraction * 100).toFixed(1)}%` : '100%'}
          </span>
        </div>
      </div>

      {/* Legend */}
      <div className="flex-1 w-full space-y-2">
        {slices.map((slice, index) => {
          const isSelected = hoveredIndex === index;
          return (
            <div
              key={index}
              className={`flex items-center justify-between p-1.5 rounded-md cursor-pointer transition-colors ${
                isSelected ? 'bg-navy-100' : 'hover:bg-navy-50'
              }`}
              onMouseEnter={() => setHoveredIndex(index)}
              onMouseLeave={() => setHoveredIndex(null)}
            >
              <div className="flex items-center gap-2 min-w-0 pr-2">
                <span
                  className="w-3 h-3 rounded-full shrink-0"
                  style={{ backgroundColor: slice.color }}
                />
                <span className="text-xs font-medium text-navy-800 truncate" title={slice[nameKey]}>
                  {slice[nameKey]}
                </span>
              </div>
              <div className="flex items-center gap-2 font-mono text-xs shrink-0">
                <span className="font-semibold text-navy-900">{slice.value}</span>
                <span className="text-navy-400 text-[11px] w-12 text-right">
                  {(slice.fraction * 100).toFixed(1)}%
                </span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
