import React from 'react';
import { Lightbulb, TrendingUp, Compass, Award } from 'lucide-react';

export default function InsightCard({
  title = 'Key Analytical Insights',
  subtitle = 'Generated dynamically from the underlying job market dataset',
  insights = [],
  variant = 'brand',
  icon: CustomIcon,
}) {
  const Icon = CustomIcon || Lightbulb;

  return (
    <div className="card-subtle p-5 bg-gradient-to-br from-white via-navy-50/40 to-brand-50/20 border-brand-100/60">
      <div className="flex items-center gap-2.5 mb-3.5">
        <div className="w-8 h-8 rounded-lg bg-brand-100 text-brand-700 flex items-center justify-center shrink-0">
          <Icon className="w-4 h-4" />
        </div>
        <div>
          <h3 className="text-sm font-bold text-navy-900">{title}</h3>
          {subtitle && <p className="text-xs text-navy-500">{subtitle}</p>}
        </div>
      </div>

      <div className="space-y-2.5 mt-3">
        {insights.map((insight, idx) => (
          <div key={idx} className="flex items-start gap-2.5 text-xs text-navy-700 leading-relaxed">
            <span className="w-1.5 h-1.5 rounded-full bg-brand-500 mt-1.5 shrink-0" />
            <span className="flex-1 font-medium">{insight}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
