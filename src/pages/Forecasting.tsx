import Header from '../components/Header';
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  ReferenceLine,
  BarChart,
  Bar,
} from 'recharts';
import { forecastData } from '../data/mockData';
import {
  Brain,
  TrendingUp,
  AlertTriangle,
  Calendar,
  Target,
  Zap,
  ArrowUp,
  ArrowDown,
} from 'lucide-react';

function formatCurrency(amount: number): string {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(amount);
}

const seasonalData = [
  { month: 'Jan', index: 85 },
  { month: 'Feb', index: 92 },
  { month: 'Mar', index: 108 },
  { month: 'Apr', index: 98 },
  { month: 'May', index: 112 },
  { month: 'Jun', index: 105 },
  { month: 'Jul', index: 95 },
  { month: 'Aug', index: 110 },
  { month: 'Sep', index: 115 },
  { month: 'Oct', index: 102 },
  { month: 'Nov', index: 120 },
  { month: 'Dec', index: 118 },
];

export default function Forecasting() {
  const predictedTotal = forecastData
    .filter((d) => !d.actual)
    .reduce((sum, d) => sum + d.predicted, 0);
  const avgMonthlyPredicted = predictedTotal / forecastData.filter((d) => !d.actual).length;
  const accuracy = 94.2;
  const nextMonthPredicted = forecastData.find((d) => !d.actual);

  return (
    <div>
      <Header
        title="Forecasting"
        subtitle="AI-powered cash flow predictions and financial insights"
      />

      <div className="p-6 space-y-6">
        {/* AI Insight Banner */}
        <div className="bg-gradient-to-r from-primary-600 to-primary-800 rounded-xl p-6 text-white">
          <div className="flex items-start gap-4">
            <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center flex-shrink-0">
              <Brain className="w-6 h-6" />
            </div>
            <div className="flex-1">
              <h3 className="text-lg font-semibold mb-1">AI Financial Intelligence</h3>
              <p className="text-primary-100 text-sm leading-relaxed">
                Based on 11 months of historical data and current trends, our model predicts a{' '}
                <span className="text-white font-semibold">strong upward trajectory</span> for the next
                7 months. Net cash flow is expected to increase by 18.3% on average, driven by
                seasonal revenue patterns and improved client retention rates.
              </p>
            </div>
          </div>
        </div>

        {/* KPI Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div className="bg-white rounded-xl border border-slate-200 p-5">
            <div className="flex items-center gap-3 mb-3">
              <div className="w-10 h-10 bg-success-50 rounded-lg flex items-center justify-center">
                <TrendingUp className="w-5 h-5 text-success-600" />
              </div>
              <p className="text-sm font-medium text-slate-500">Model Accuracy</p>
            </div>
            <p className="text-2xl font-bold text-slate-900">{accuracy}%</p>
            <p className="text-xs text-slate-400 mt-1">Based on back-testing</p>
          </div>
          <div className="bg-white rounded-xl border border-slate-200 p-5">
            <div className="flex items-center gap-3 mb-3">
              <div className="w-10 h-10 bg-primary-50 rounded-lg flex items-center justify-center">
                <Target className="w-5 h-5 text-primary-600" />
              </div>
              <p className="text-sm font-medium text-slate-500">Next Month Forecast</p>
            </div>
            <p className="text-2xl font-bold text-slate-900">
              {nextMonthPredicted ? formatCurrency(nextMonthPredicted.predicted) : 'N/A'}
            </p>
            <p className="text-xs text-slate-400 mt-1">{nextMonthPredicted?.month} 2026</p>
          </div>
          <div className="bg-white rounded-xl border border-slate-200 p-5">
            <div className="flex items-center gap-3 mb-3">
              <div className="w-10 h-10 bg-warning-50 rounded-lg flex items-center justify-center">
                <Calendar className="w-5 h-5 text-warning-600" />
              </div>
              <p className="text-sm font-medium text-slate-500">Avg Monthly (Forecast)</p>
            </div>
            <p className="text-2xl font-bold text-slate-900">{formatCurrency(avgMonthlyPredicted)}</p>
            <p className="text-xs text-slate-400 mt-1">Jun - Dec 2026</p>
          </div>
          <div className="bg-white rounded-xl border border-slate-200 p-5">
            <div className="flex items-center gap-3 mb-3">
              <div className="w-10 h-10 bg-danger-50 rounded-lg flex items-center justify-center">
                <AlertTriangle className="w-5 h-5 text-danger-600" />
              </div>
              <p className="text-sm font-medium text-slate-500">Cash Crunch Risk</p>
            </div>
            <p className="text-2xl font-bold text-success-600">Low</p>
            <p className="text-xs text-slate-400 mt-1">No shortfall predicted</p>
          </div>
        </div>

        {/* Main Forecast Chart */}
        <div className="bg-white rounded-xl border border-slate-200 p-6">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h3 className="text-lg font-semibold text-slate-900">Net Cash Flow Forecast</h3>
              <p className="text-sm text-slate-500">
                Actual vs predicted with confidence intervals
              </p>
            </div>
            <div className="flex items-center gap-4 text-sm">
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-primary-500" />
                <span className="text-slate-600">Actual</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-success-500" />
                <span className="text-slate-600">Predicted</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-8 h-3 rounded bg-success-100" />
                <span className="text-slate-600">Confidence Band</span>
              </div>
            </div>
          </div>
          <ResponsiveContainer width="100%" height={400}>
            <AreaChart data={forecastData}>
              <defs>
                <linearGradient id="actualGradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.15} />
                  <stop offset="95%" stopColor="#3b82f6" stopOpacity={0} />
                </linearGradient>
                <linearGradient id="predictedGradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#10b981" stopOpacity={0.1} />
                  <stop offset="95%" stopColor="#10b981" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
              <XAxis dataKey="month" stroke="#94a3b8" fontSize={12} />
              <YAxis stroke="#94a3b8" fontSize={12} tickFormatter={(v) => `$${v / 1000}k`} />
              <Tooltip
                contentStyle={{
                  backgroundColor: '#fff',
                  border: '1px solid #e2e8f0',
                  borderRadius: '8px',
                  fontSize: '13px',
                }}
                formatter={(value, name) => [
                  formatCurrency(Number(value)),
                  name === 'actual'
                    ? 'Actual'
                    : name === 'predicted'
                    ? 'Predicted'
                    : name === 'upperBound'
                    ? 'Upper Bound'
                    : 'Lower Bound',
                ]}
              />
              <ReferenceLine x="May" stroke="#94a3b8" strokeDasharray="5 5" label={{ value: 'Today', position: 'top', fontSize: 11, fill: '#94a3b8' }} />
              <Area
                type="monotone"
                dataKey="upperBound"
                stroke="none"
                fill="#10b981"
                fillOpacity={0.08}
              />
              <Area
                type="monotone"
                dataKey="lowerBound"
                stroke="none"
                fill="#ffffff"
                fillOpacity={1}
              />
              <Area
                type="monotone"
                dataKey="actual"
                stroke="#3b82f6"
                strokeWidth={2.5}
                fill="url(#actualGradient)"
                dot={{ r: 4, fill: '#3b82f6' }}
                connectNulls={false}
              />
              <Area
                type="monotone"
                dataKey="predicted"
                stroke="#10b981"
                strokeWidth={2}
                strokeDasharray="6 3"
                fill="url(#predictedGradient)"
                dot={{ r: 3, fill: '#10b981' }}
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        {/* Bottom Row */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Seasonal Index */}
          <div className="bg-white rounded-xl border border-slate-200 p-6">
            <div className="flex items-center gap-3 mb-4">
              <Zap className="w-5 h-5 text-warning-500" />
              <h3 className="text-lg font-semibold text-slate-900">Seasonal Revenue Index</h3>
            </div>
            <p className="text-sm text-slate-500 mb-4">
              Revenue strength relative to annual average (100 = average)
            </p>
            <ResponsiveContainer width="100%" height={250}>
              <BarChart data={seasonalData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" vertical={false} />
                <XAxis dataKey="month" stroke="#94a3b8" fontSize={12} />
                <YAxis stroke="#94a3b8" fontSize={12} domain={[70, 130]} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: '#fff',
                    border: '1px solid #e2e8f0',
                    borderRadius: '8px',
                    fontSize: '13px',
                  }}
                />
                <ReferenceLine y={100} stroke="#94a3b8" strokeDasharray="3 3" />
                <Bar
                  dataKey="index"
                  radius={[4, 4, 0, 0]}
                  barSize={28}
                  fill="#3b82f6"
                />
              </BarChart>
            </ResponsiveContainer>
          </div>

          {/* Key Insights */}
          <div className="bg-white rounded-xl border border-slate-200 p-6">
            <div className="flex items-center gap-3 mb-4">
              <Brain className="w-5 h-5 text-primary-500" />
              <h3 className="text-lg font-semibold text-slate-900">Key Insights</h3>
            </div>
            <div className="space-y-4">
              {[
                {
                  title: 'Revenue Growth Acceleration',
                  description:
                    'Q3 2026 projected to see 22% revenue growth driven by enterprise client acquisitions',
                  icon: <ArrowUp className="w-4 h-4 text-success-600" />,
                  color: 'bg-success-50 border-success-200',
                },
                {
                  title: 'Seasonal Peak in November',
                  description:
                    'Historical data shows November as strongest month - plan capacity accordingly',
                  icon: <TrendingUp className="w-4 h-4 text-primary-600" />,
                  color: 'bg-primary-50 border-primary-200',
                },
                {
                  title: 'Operating Cost Efficiency',
                  description:
                    'Outflow growth rate (8%) is lower than inflow growth (12.5%), improving margins',
                  icon: <ArrowDown className="w-4 h-4 text-success-600" />,
                  color: 'bg-success-50 border-success-200',
                },
                {
                  title: 'Cash Reserve Advisory',
                  description:
                    'Maintain $250K+ reserve for Q3 to cover seasonal dip in July collections',
                  icon: <AlertTriangle className="w-4 h-4 text-warning-600" />,
                  color: 'bg-warning-50 border-warning-200',
                },
              ].map((insight, idx) => (
                <div
                  key={idx}
                  className={`flex items-start gap-3 p-4 rounded-lg border ${insight.color}`}
                >
                  <div className="mt-0.5 flex-shrink-0">{insight.icon}</div>
                  <div>
                    <p className="text-sm font-semibold text-slate-900">{insight.title}</p>
                    <p className="text-sm text-slate-600 mt-0.5">{insight.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Runway Calculator */}
        <div className="bg-white rounded-xl border border-slate-200 p-6">
          <h3 className="text-lg font-semibold text-slate-900 mb-4">Cash Runway Analysis</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="p-4 bg-slate-50 rounded-lg">
              <p className="text-sm text-slate-500">Current Cash Position</p>
              <p className="text-xl font-bold text-slate-900 mt-1">$804,750</p>
              <p className="text-xs text-slate-400 mt-1">Checking + Savings</p>
            </div>
            <div className="p-4 bg-slate-50 rounded-lg">
              <p className="text-sm text-slate-500">Monthly Burn Rate</p>
              <p className="text-xl font-bold text-slate-900 mt-1">$310,000</p>
              <p className="text-xs text-slate-400 mt-1">Based on last 3 months avg</p>
            </div>
            <div className="p-4 bg-success-50 rounded-lg border border-success-200">
              <p className="text-sm text-success-600">Estimated Runway</p>
              <p className="text-xl font-bold text-success-700 mt-1">Sustainable</p>
              <p className="text-xs text-success-500 mt-1">
                Net positive cash flow - self-sustaining operations
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
