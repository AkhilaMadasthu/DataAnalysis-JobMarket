import React, { useState } from 'react';

/**
 * Stacked / Multi-Series Bar Chart for Bivariate Crosstab Analysis
 */
export default function StackedBarChart({
  crosstabData = { columns: [], rows: [] },
  height = 320,
  title = '',
  subtitle = '',
  colors = ['#2563eb', '#059669', '#d97706', '#7c3aed', '#0284c7', '#dc2626', '#64748b'],
  emptyMessage = 'No crosstab data available',
}) {
  const [hoveredCell, setHoveredCell] = useState(null);

  const { columns = [], rows = [] } = crosstabData;

  if (!rows || rows.length === 0 || !columns || columns.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center p-8 text-center text-navy-400 h-64 border border-dashed border-navy-200 rounded-lg">
        <p className="text-sm">{emptyMessage}</p>
      </div>
    );
  }

  const maxTotal = Math.max(...rows.map(r => r.total || 0), 1);

  return (
    <div className="w-full">
      {(title || subtitle) && (
        <div className="mb-4">
          {title && <h4 className="text-sm font-semibold text-navy-900">{title}</h4>}
          {subtitle && <p className="text-xs text-navy-500 mt-0.5">{subtitle}</p>}
        </div>
      )}

      {/* Legend */}
      <div className="flex flex-wrap items-center gap-3 mb-4 text-xs">
        {columns.map((col, idx) => (
          <div key={idx} className="flex items-center gap-1.5">
            <span
              className="w-2.5 h-2.5 rounded-sm shrink-0"
              style={{ backgroundColor: colors[idx % colors.length] }}
            />
            <span className="text-navy-700 font-medium">{col}</span>
          </div>
        ))}
      </div>

      {/* Chart Canvas */}
      <div className="relative" style={{ height: `${height}px` }}>
        {/* Y Grid */}
        <div className="absolute inset-0 flex flex-col justify-between pointer-events-none pb-12">
          {[1, 0.75, 0.5, 0.25, 0].map((ratio, i) => (
            <div key={i} className="flex items-center w-full border-b border-navy-100 h-0">
              <span className="text-[10px] font-mono text-navy-400 -mt-2.5 mr-2 w-8 text-right select-none">
                {Math.round(maxTotal * ratio)}
              </span>
            </div>
          ))}
        </div>

        {/* Stacked Bars */}
        <div className="absolute inset-0 pl-10 pr-2 flex items-end justify-between gap-2 pb-10">
          {rows.map((row, rIdx) => {
            const rowTotal = row.total || 0;
            const totalHeightPercent = (rowTotal / maxTotal) * 100;

            return (
              <div key={rIdx} className="flex-1 flex flex-col items-center h-full justify-end relative group">
                {/* Stack Column */}
                <div
                  className="w-full max-w-[56px] rounded-t flex flex-col-reverse overflow-hidden relative shadow-sm"
                  style={{ height: `${totalHeightPercent}%` }}
                >
                  {columns.map((col, cIdx) => {
                    const count = row[col] || 0;
                    if (count === 0) return null;
                    const segmentHeightPercent = (count / rowTotal) * 100;
                    const isHovered =
                      hoveredCell && hoveredCell.row === row.name && hoveredCell.col === col;

                    return (
                      <div
                        key={cIdx}
                        className="w-full relative transition-all duration-200 cursor-pointer"
                        style={{
                          height: `${segmentHeightPercent}%`,
                          backgroundColor: colors[cIdx % colors.length],
                          filter: isHovered ? 'brightness(1.15)' : 'none',
                        }}
                        onMouseEnter={() =>
                          setHoveredCell({
                            row: row.name,
                            col,
                            count,
                            percent: (count / rowTotal) * 100,
                          })
                        }
                        onMouseLeave={() => setHoveredCell(null)}
                      >
                        {segmentHeightPercent > 18 && (
                          <span className="absolute inset-0 flex items-center justify-center text-[10px] font-mono font-bold text-white drop-shadow select-none">
                            {count}
                          </span>
                        )}
                      </div>
                    );
                  })}
                </div>

                {/* Tooltip */}
                {hoveredCell && hoveredCell.row === row.name && (
                  <div className="absolute bottom-full mb-2 z-30 bg-navy-900 text-white text-xs rounded-md py-1.5 px-2.5 shadow-dropdown whitespace-nowrap pointer-events-none">
                    <div className="font-semibold text-brand-200">{row.name}</div>
                    <div className="text-white mt-0.5">
                      <span className="font-medium">{hoveredCell.col}:</span>{' '}
                      <span className="font-mono text-brand-300 font-bold">{hoveredCell.count}</span>{' '}
                      ({hoveredCell.percent.toFixed(1)}%)
                    </div>
                    <div className="text-[10px] text-navy-300 mt-0.5 border-t border-navy-700 pt-0.5">
                      Row Total: {rowTotal}
                    </div>
                  </div>
                )}

                {/* X Label */}
                <div className="absolute top-full mt-2 inset-x-0 text-center">
                  <span
                    className="block text-[11px] font-medium text-navy-600 truncate px-0.5"
                    title={row.name}
                  >
                    {row.name}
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
