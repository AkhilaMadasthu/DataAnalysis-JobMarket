import React from 'react';

/**
 * Clean corporate KPI Card
 */
export default function StatCard({
  icon: Icon,
  title,
  value,
  subtitle,
  badge,
  badgeType = 'neutral',
  accentColor = 'brand',
}) {
  const badgeClasses = {
    positive: 'bg-emerald-50 text-emerald-700 border-emerald-200',
    brand: 'bg-brand-50 text-brand-700 border-brand-200',
    neutral: 'bg-navy-100 text-navy-700 border-navy-200',
    warning: 'bg-amber-50 text-amber-700 border-amber-200',
  };

  return (
    <div className="card-subtle p-5 flex flex-col justify-between relative overflow-hidden group">
      {/* Subtle top border accent */}
      <div className="absolute top-0 inset-x-0 h-0.5 bg-brand-500 opacity-0 group-hover:opacity-100 transition-opacity" />

      <div>
        <div className="flex items-center justify-between gap-2 mb-3">
          <span className="text-xs font-semibold text-navy-500 uppercase tracking-wider">
            {title}
          </span>
          {Icon && (
            <div className="w-8 h-8 rounded-lg bg-navy-50 border border-navy-200 flex items-center justify-center text-navy-700 group-hover:bg-brand-50 group-hover:text-brand-600 group-hover:border-brand-200 transition-colors">
              <Icon className="w-4 h-4" />
            </div>
          )}
        </div>

        <div className="flex items-baseline gap-2">
          <div className="text-2xl sm:text-3xl font-bold font-mono text-navy-900 tracking-tight">
            {value}
          </div>
          {badge && (
            <span className={`text-[11px] font-medium px-2 py-0.5 rounded-full border ${badgeClasses[badgeType] || badgeClasses.neutral}`}>
              {badge}
            </span>
          )}
        </div>
      </div>

      {subtitle && (
        <div className="mt-3 pt-2.5 border-t border-navy-100 text-xs text-navy-500 flex items-center gap-1.5">
          <span>{subtitle}</span>
        </div>
      )}
    </div>
  );
}
