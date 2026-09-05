import React, { useState } from 'react';

/**
 * Responsive Vertical Bar Chart with interactive tooltips and value badges
 */
export default function BarChart({
  data = [],
  xKey = 'name',
  yKey = 'count',
  height = 280,
  barColor = '#2563eb',
  barHoverColor = '#1d4ed8',
  valueFormatter = val => val,
  title = '',
  subtitle = '',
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

  const maxValue = Math.max(...data.map(d => d[yKey] || 0), 1);
  const chartHeight = height - 60; // Leave space for x labels

  return (
    <div className="w-full">
      {(title || subtitle) && (
        <div className="mb-4">
          {title && <h4 className="text-sm font-semibold text-navy-900">{title}</h4>}
          {subtitle && <p className="text-xs text-navy-500 mt-0.5">{subtitle}</p>}
        </div>
      )}

      <div className="relative" style={{ height: `${height}px` }}>
        {/* Y-axis grid lines */}
        <div className="absolute inset-0 flex flex-col justify-between pointer-events-none pb-12">
          {[1, 0.75, 0.5, 0.25, 0].map((ratio, i) => (
            <div key={i} className="flex items-center w-full border-b border-navy-100 h-0">
              <span className="text-[10px] font-mono text-navy-400 -mt-2.5 mr-2 w-8 text-right select-none">
                {Math.round(maxValue * ratio)}
              </span>
            </div>
          ))}
        </div>

        {/* Bars Container */}
        <div className="absolute inset-0 pl-10 pr-2 flex items-end justify-between gap-1 pb-10">
          {data.map((item, index) => {
            const val = item[yKey] || 0;
            const percentHeight = Math.max((val / maxValue) * 100, 2);
            const isHovered = hoveredIndex === index;

            return (
              <div
                key={index}
                className="flex-1 flex flex-col items-center h-full justify-end group relative cursor-pointer"
                onMouseEnter={() => setHoveredIndex(index)}
                onMouseLeave={() => setHoveredIndex(null)}
              >
                {/* Floating Tooltip */}
                {isHovered && (
                  <div className="absolute bottom-full mb-2 z-30 bg-navy-900 text-white text-xs rounded-md py-1.5 px-2.5 shadow-dropdown whitespace-nowrap pointer-events-none transition-all">
                    <div className="font-medium">{item[xKey]}</div>
                    <div className="text-brand-300 font-mono mt-0.5">
                      {valueFormatter(val)} {item.percent !== undefined ? `(${item.percent.toFixed(1)}%)` : ''}
                    </div>
                  </div>
                )}

                {/* The Bar */}
                <div
                  className="w-full max-w-[48px] rounded-t transition-all duration-300 ease-out relative"
                  style={{
                    height: `${percentHeight}%`,
                    backgroundColor: isHovered ? barHoverColor : (item.color || barColor),
                    opacity: hoveredIndex !== null && !isHovered ? 0.75 : 1,
                  }}
                >
                  {/* Top value badge on taller bars */}
                  {percentHeight > 25 && (
                    <span className="absolute -top-5 inset-x-0 text-center text-[10px] font-mono font-medium text-navy-600 select-none">
                      {val}
                    </span>
                  )}
                </div>

                {/* X Axis Label */}
                <div className="absolute top-full mt-2 inset-x-0 text-center">
                  <span
                    className="block text-[11px] font-medium text-navy-600 truncate px-0.5"
                    title={item[xKey]}
                  >
                    {item[xKey]}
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
