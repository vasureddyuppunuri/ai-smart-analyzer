import { clsx } from 'clsx';
import { TrendingUp, TrendingDown } from 'lucide-react';
import type { ReactNode } from 'react';

interface KPICardProps {
  title: string;
  value: string;
  change: number;
  changeLabel: string;
  icon: ReactNode;
  accentColor?: string;
}

export default function KPICard({
  title,
  value,
  change,
  changeLabel,
  icon,
  accentColor = 'bg-primary-50 text-primary-600',
}: KPICardProps) {
  const isPositive = change >= 0;

  return (
    <div className="bg-white rounded-xl border border-slate-200 p-6 hover:shadow-md transition-shadow">
      <div className="flex items-start justify-between">
        <div className="space-y-3">
          <p className="text-sm font-medium text-slate-500">{title}</p>
          <p className="text-2xl font-bold text-slate-900">{value}</p>
          <div className="flex items-center gap-1.5">
            {isPositive ? (
              <TrendingUp className="w-4 h-4 text-success-500" />
            ) : (
              <TrendingDown className="w-4 h-4 text-danger-500" />
            )}
            <span
              className={clsx(
                'text-sm font-medium',
                isPositive ? 'text-success-600' : 'text-danger-600'
              )}
            >
              {isPositive ? '+' : ''}
              {change}%
            </span>
            <span className="text-sm text-slate-400">{changeLabel}</span>
          </div>
        </div>
        <div className={clsx('w-12 h-12 rounded-xl flex items-center justify-center', accentColor)}>
          {icon}
        </div>
      </div>
    </div>
  );
}
