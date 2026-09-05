import React from 'react';

/**
 * Clean Horizontal Ranking Bar Chart
 */
export default function HorizontalBar({
  data = [],
  nameKey = 'name',
  valueKey = 'count',
  percentKey = 'percent',
  barColor = '#2563eb',
  valueFormatter = val => val,
  showRank = true,
  maxItems = null,
  emptyMessage = 'No data available',
}) {
  const displayData = maxItems ? data.slice(0, maxItems) : data;

  if (!displayData || displayData.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center p-8 text-center text-navy-400 h-48 border border-dashed border-navy-200 rounded-lg">
        <p className="text-sm">{emptyMessage}</p>
      </div>
    );
  }

  const maxValue = Math.max(...displayData.map(d => d[valueKey] || 0), 1);

  return (
    <div className="w-full space-y-3">
      {displayData.map((item, index) => {
        const val = item[valueKey] || 0;
        const percent = item[percentKey] !== undefined ? item[percentKey] : (val / maxValue) * 100;
        const barWidth = Math.max((val / maxValue) * 100, 1.5);
        const itemColor = item.color || barColor;

        return (
          <div key={index} className="group cursor-default">
            <div className="flex items-center justify-between text-xs mb-1">
              <div className="flex items-center gap-2 min-w-0 pr-2">
                {showRank && (
                  <span className={`w-5 h-5 flex items-center justify-center rounded text-[10px] font-mono font-bold shrink-0 ${
                    index === 0 ? 'bg-brand-100 text-brand-800' :
                    index === 1 ? 'bg-navy-200 text-navy-800' :
                    index === 2 ? 'bg-amber-100 text-amber-800' :
                    'bg-navy-100 text-navy-600'
                  }`}>
                    {index + 1}
                  </span>
                )}
                <span className="font-medium text-navy-800 truncate group-hover:text-brand-600 transition-colors" title={item[nameKey]}>
                  {item[nameKey]}
                </span>
                {item.category && (
                  <span className="hidden sm:inline-block text-[10px] px-1.5 py-0.5 rounded bg-navy-100 text-navy-600 font-medium">
                    {item.category}
                  </span>
                )}
              </div>
              <div className="flex items-center gap-2 shrink-0 font-mono text-xs">
                <span className="font-semibold text-navy-900">{valueFormatter(val)}</span>
                {item[percentKey] !== undefined && (
                  <span className="text-navy-400 text-[11px] w-12 text-right">
                    {item[percentKey].toFixed(1)}%
                  </span>
                )}
              </div>
            </div>

            {/* Progress Track */}
            <div className="w-full bg-navy-100 h-2 rounded-full overflow-hidden">
              <div
                className="h-full rounded-full transition-all duration-500 ease-out group-hover:brightness-110"
                style={{
                  width: `${barWidth}%`,
                  backgroundColor: itemColor,
                }}
              />
            </div>
          </div>
        );
      })}
    </div>
  );
}
