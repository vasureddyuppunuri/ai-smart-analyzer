import Header from '../components/Header';
import StatusBadge from '../components/StatusBadge';
import {
  TrendingUp,
  Users,
  DollarSign,
  BarChart3,
  ArrowUp,
  ArrowDown,
  Target,
  Zap,
  Crown,
  UserPlus,
  Repeat,
  Calendar,
} from 'lucide-react';
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  BarChart,
  Bar,
  Line,
  ComposedChart,
} from 'recharts';

function formatCurrency(amount: number): string {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(amount);
}

const mrrData = [
  { month: 'Jun 25', mrr: 128000, newMrr: 12000, churnedMrr: 4000, expansionMrr: 6000, customers: 42 },
  { month: 'Jul 25', mrr: 142000, newMrr: 18000, churnedMrr: 5000, expansionMrr: 7000, customers: 48 },
  { month: 'Aug 25', mrr: 158000, newMrr: 21000, churnedMrr: 6000, expansionMrr: 9000, customers: 54 },
  { month: 'Sep 25', mrr: 172000, newMrr: 19000, churnedMrr: 7000, expansionMrr: 8000, customers: 58 },
  { month: 'Oct 25', mrr: 195000, newMrr: 28000, churnedMrr: 5000, expansionMrr: 10000, customers: 65 },
  { month: 'Nov 25', mrr: 218000, newMrr: 32000, churnedMrr: 8000, expansionMrr: 11000, customers: 72 },
  { month: 'Dec 25', mrr: 234000, newMrr: 24000, churnedMrr: 9000, expansionMrr: 13000, customers: 76 },
  { month: 'Jan 26', mrr: 256000, newMrr: 30000, churnedMrr: 7000, expansionMrr: 12000, customers: 82 },
  { month: 'Feb 26', mrr: 285000, newMrr: 35000, churnedMrr: 8000, expansionMrr: 14000, customers: 89 },
  { month: 'Mar 26', mrr: 312000, newMrr: 38000, churnedMrr: 10000, expansionMrr: 15000, customers: 95 },
  { month: 'Apr 26', mrr: 338000, newMrr: 34000, churnedMrr: 9000, expansionMrr: 13000, customers: 102 },
  { month: 'May 26', mrr: 365000, newMrr: 36000, churnedMrr: 11000, expansionMrr: 16000, customers: 108 },
];

const revenueBySegment = [
  { month: 'Dec', enterprise: 145000, midMarket: 58000, startup: 31000 },
  { month: 'Jan', enterprise: 158000, midMarket: 62000, startup: 36000 },
  { month: 'Feb', enterprise: 172000, midMarket: 70000, startup: 43000 },
  { month: 'Mar', enterprise: 188000, midMarket: 78000, startup: 46000 },
  { month: 'Apr', enterprise: 198000, midMarket: 85000, startup: 55000 },
  { month: 'May', enterprise: 215000, midMarket: 92000, startup: 58000 },
];

const customerGrowth = [
  { month: 'Jun 25', acquired: 8, churned: 2, net: 6 },
  { month: 'Jul 25', acquired: 10, churned: 4, net: 6 },
  { month: 'Aug 25', acquired: 12, churned: 6, net: 6 },
  { month: 'Sep 25', acquired: 9, churned: 5, net: 4 },
  { month: 'Oct 25', acquired: 14, churned: 7, net: 7 },
  { month: 'Nov 25', acquired: 15, churned: 8, net: 7 },
  { month: 'Dec 25', acquired: 11, churned: 7, net: 4 },
  { month: 'Jan 26', acquired: 16, churned: 10, net: 6 },
  { month: 'Feb 26', acquired: 18, churned: 11, net: 7 },
  { month: 'Mar 26', acquired: 17, churned: 11, net: 6 },
  { month: 'Apr 26', acquired: 19, churned: 12, net: 7 },
  { month: 'May 26', acquired: 20, churned: 14, net: 6 },
];

const cohortRetention = [
  { cohort: 'Jan 26', m0: 100, m1: 92, m2: 85, m3: 80, m4: 76 },
  { cohort: 'Feb 26', m0: 100, m1: 90, m2: 83, m3: 78, m4: null },
  { cohort: 'Mar 26', m0: 100, m1: 88, m2: 82, m3: null, m4: null },
  { cohort: 'Apr 26', m0: 100, m1: 91, m2: null, m3: null, m4: null },
  { cohort: 'May 26', m0: 100, m1: null, m2: null, m3: null, m4: null },
];

const topAccounts = [
  { name: 'Berlin Tech GmbH', mrr: 48000, growth: 22, segment: 'Enterprise', since: 'Mar 2025', health: 'healthy' },
  { name: 'Global Finance Ltd', mrr: 45000, growth: 15, segment: 'Enterprise', since: 'Jan 2025', health: 'healthy' },
  { name: 'Nordic Payments AB', mrr: 38000, growth: 8, segment: 'Enterprise', since: 'Apr 2025', health: 'at_risk' },
  { name: 'TechStart Inc', mrr: 32000, growth: 35, segment: 'Mid-Market', since: 'Jun 2025', health: 'healthy' },
  { name: 'Multiple API Clients', mrr: 28500, growth: 42, segment: 'API', since: 'Aug 2025', health: 'healthy' },
  { name: 'HealthTech Solutions', mrr: 22500, growth: 18, segment: 'Mid-Market', since: 'Sep 2025', health: 'healthy' },
  { name: 'Acme Corp', mrr: 15750, growth: -5, segment: 'Mid-Market', since: 'Feb 2025', health: 'churning' },
];

const transactionHistory = [
  { date: '2026-05-12', description: 'Stripe Payment - Invoice #1042', amount: 15750, type: 'revenue', runningTotal: 4380000 },
  { date: '2026-05-11', description: 'Client Payment - Project Alpha', amount: 32000, type: 'revenue', runningTotal: 4364250 },
  { date: '2026-05-09', description: 'Consulting Revenue - Q2', amount: 45000, type: 'revenue', runningTotal: 4332250 },
  { date: '2026-05-08', description: 'Wire Transfer - Berlin Tech', amount: 68000, type: 'revenue', runningTotal: 4287250 },
  { date: '2026-05-05', description: 'API Revenue - Monthly', amount: 28500, type: 'revenue', runningTotal: 4219250 },
  { date: '2026-05-01', description: 'Subscription Renewals', amount: 142000, type: 'revenue', runningTotal: 4190750 },
  { date: '2026-04-28', description: 'Enterprise License - Q2', amount: 96000, type: 'revenue', runningTotal: 4048750 },
  { date: '2026-04-20', description: 'Integration Fee - Nordic', amount: 38000, type: 'revenue', runningTotal: 3952750 },
  { date: '2026-04-15', description: 'Training Revenue', amount: 18500, type: 'revenue', runningTotal: 3914750 },
  { date: '2026-04-01', description: 'Subscription Renewals', amount: 138000, type: 'revenue', runningTotal: 3896250 },
];

export default function Growth() {
  const currentMrr = mrrData[mrrData.length - 1].mrr;
  const prevMrr = mrrData[mrrData.length - 2].mrr;
  const mrrGrowthRate = ((currentMrr - prevMrr) / prevMrr * 100).toFixed(1);
  const arr = currentMrr * 12;
  const totalCustomers = mrrData[mrrData.length - 1].customers;
  const arpu = Math.round(currentMrr / totalCustomers);
  const ltv = arpu * 24;
  const churnRate = ((mrrData[mrrData.length - 1].churnedMrr / prevMrr) * 100).toFixed(1);
  const netRevenueRetention = (((currentMrr - mrrData[mrrData.length - 1].newMrr) / prevMrr) * 100).toFixed(0);

  return (
    <div>
      <Header title="Growth Analytics" subtitle="Track business growth, revenue metrics, and customer lifecycle" />

      <div className="p-6 space-y-6">
        {/* Key Metrics */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="bg-white rounded-xl border border-slate-200 p-5">
            <div className="flex items-center gap-3 mb-3">
              <div className="w-10 h-10 bg-primary-50 rounded-lg flex items-center justify-center">
                <DollarSign className="w-5 h-5 text-primary-600" />
              </div>
              <p className="text-sm font-medium text-slate-500">Monthly Recurring Revenue</p>
            </div>
            <p className="text-2xl font-bold text-slate-900">{formatCurrency(currentMrr)}</p>
            <div className="flex items-center gap-1.5 mt-1">
              <ArrowUp className="w-3.5 h-3.5 text-success-500" />
              <span className="text-sm font-medium text-success-600">+{mrrGrowthRate}%</span>
              <span className="text-xs text-slate-400">vs last month</span>
            </div>
          </div>

          <div className="bg-white rounded-xl border border-slate-200 p-5">
            <div className="flex items-center gap-3 mb-3">
              <div className="w-10 h-10 bg-success-50 rounded-lg flex items-center justify-center">
                <BarChart3 className="w-5 h-5 text-success-600" />
              </div>
              <p className="text-sm font-medium text-slate-500">Annual Recurring Revenue</p>
            </div>
            <p className="text-2xl font-bold text-slate-900">{formatCurrency(arr)}</p>
            <div className="flex items-center gap-1.5 mt-1">
              <TrendingUp className="w-3.5 h-3.5 text-success-500" />
              <span className="text-sm font-medium text-success-600">185% YoY growth</span>
            </div>
          </div>

          <div className="bg-white rounded-xl border border-slate-200 p-5">
            <div className="flex items-center gap-3 mb-3">
              <div className="w-10 h-10 bg-warning-50 rounded-lg flex items-center justify-center">
                <Users className="w-5 h-5 text-warning-600" />
              </div>
              <p className="text-sm font-medium text-slate-500">Total Customers</p>
            </div>
            <p className="text-2xl font-bold text-slate-900">{totalCustomers}</p>
            <div className="flex items-center gap-1.5 mt-1">
              <UserPlus className="w-3.5 h-3.5 text-success-500" />
              <span className="text-sm font-medium text-success-600">+6 net new</span>
              <span className="text-xs text-slate-400">this month</span>
            </div>
          </div>

          <div className="bg-white rounded-xl border border-slate-200 p-5">
            <div className="flex items-center gap-3 mb-3">
              <div className="w-10 h-10 bg-danger-50 rounded-lg flex items-center justify-center">
                <Repeat className="w-5 h-5 text-danger-600" />
              </div>
              <p className="text-sm font-medium text-slate-500">Net Revenue Retention</p>
            </div>
            <p className="text-2xl font-bold text-slate-900">{netRevenueRetention}%</p>
            <div className="flex items-center gap-1.5 mt-1">
              <span className="text-sm text-slate-500">Churn rate: {churnRate}%</span>
            </div>
          </div>
        </div>

        {/* MRR Growth Chart */}
        <div className="bg-white rounded-xl border border-slate-200 p-6">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h3 className="text-lg font-semibold text-slate-900">MRR Growth Trajectory</h3>
              <p className="text-sm text-slate-500">Monthly recurring revenue over 12 months</p>
            </div>
            <div className="flex items-center gap-4 text-sm">
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-primary-500" />
                <span className="text-slate-600">MRR</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-success-500" />
                <span className="text-slate-600">Customers</span>
              </div>
            </div>
          </div>
          <ResponsiveContainer width="100%" height={350}>
            <ComposedChart data={mrrData}>
              <defs>
                <linearGradient id="mrrGradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.15} />
                  <stop offset="95%" stopColor="#3b82f6" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
              <XAxis dataKey="month" stroke="#94a3b8" fontSize={11} />
              <YAxis yAxisId="left" stroke="#94a3b8" fontSize={12} tickFormatter={(v) => `$${v / 1000}k`} />
              <YAxis yAxisId="right" orientation="right" stroke="#10b981" fontSize={12} />
              <Tooltip
                contentStyle={{
                  backgroundColor: '#fff',
                  border: '1px solid #e2e8f0',
                  borderRadius: '8px',
                  fontSize: '13px',
                }}
                formatter={(value, name) => [
                  name === 'customers' ? value : formatCurrency(Number(value)),
                  name === 'mrr' ? 'MRR' : name === 'customers' ? 'Customers' : String(name),
                ]}
              />
              <Area yAxisId="left" type="monotone" dataKey="mrr" stroke="#3b82f6" strokeWidth={2.5} fill="url(#mrrGradient)" />
              <Line yAxisId="right" type="monotone" dataKey="customers" stroke="#10b981" strokeWidth={2} dot={{ r: 3, fill: '#10b981' }} />
            </ComposedChart>
          </ResponsiveContainer>
        </div>

        {/* Second Row */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* MRR Breakdown */}
          <div className="bg-white rounded-xl border border-slate-200 p-6">
            <h3 className="text-lg font-semibold text-slate-900 mb-1">MRR Movement</h3>
            <p className="text-sm text-slate-500 mb-4">New, expansion, and churned MRR breakdown</p>
            <ResponsiveContainer width="100%" height={280}>
              <BarChart data={mrrData.slice(-6)}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" vertical={false} />
                <XAxis dataKey="month" stroke="#94a3b8" fontSize={11} />
                <YAxis stroke="#94a3b8" fontSize={12} tickFormatter={(v) => `$${v / 1000}k`} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: '#fff',
                    border: '1px solid #e2e8f0',
                    borderRadius: '8px',
                    fontSize: '13px',
                  }}
                  formatter={(value) => [formatCurrency(Number(value)), '']}
                />
                <Bar dataKey="newMrr" fill="#10b981" radius={[4, 4, 0, 0]} name="New MRR" />
                <Bar dataKey="expansionMrr" fill="#3b82f6" radius={[4, 4, 0, 0]} name="Expansion" />
                <Bar dataKey="churnedMrr" fill="#ef4444" radius={[4, 4, 0, 0]} name="Churned" />
              </BarChart>
            </ResponsiveContainer>
          </div>

          {/* Revenue by Segment */}
          <div className="bg-white rounded-xl border border-slate-200 p-6">
            <h3 className="text-lg font-semibold text-slate-900 mb-1">Revenue by Segment</h3>
            <p className="text-sm text-slate-500 mb-4">Enterprise, Mid-Market, and Startup revenue</p>
            <ResponsiveContainer width="100%" height={280}>
              <AreaChart data={revenueBySegment}>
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
                  formatter={(value) => [formatCurrency(Number(value)), '']}
                />
                <Area type="monotone" dataKey="enterprise" stackId="1" stroke="#3b82f6" fill="#3b82f6" fillOpacity={0.6} name="Enterprise" />
                <Area type="monotone" dataKey="midMarket" stackId="1" stroke="#8b5cf6" fill="#8b5cf6" fillOpacity={0.6} name="Mid-Market" />
                <Area type="monotone" dataKey="startup" stackId="1" stroke="#06b6d4" fill="#06b6d4" fillOpacity={0.6} name="Startup" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Customer Growth & Retention */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Customer Growth */}
          <div className="bg-white rounded-xl border border-slate-200 p-6">
            <h3 className="text-lg font-semibold text-slate-900 mb-1">Customer Acquisition & Churn</h3>
            <p className="text-sm text-slate-500 mb-4">Monthly customer movement</p>
            <ResponsiveContainer width="100%" height={280}>
              <BarChart data={customerGrowth.slice(-6)}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" vertical={false} />
                <XAxis dataKey="month" stroke="#94a3b8" fontSize={11} />
                <YAxis stroke="#94a3b8" fontSize={12} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: '#fff',
                    border: '1px solid #e2e8f0',
                    borderRadius: '8px',
                    fontSize: '13px',
                  }}
                />
                <Bar dataKey="acquired" fill="#10b981" radius={[4, 4, 0, 0]} name="Acquired" />
                <Bar dataKey="churned" fill="#ef4444" radius={[4, 4, 0, 0]} name="Churned" />
              </BarChart>
            </ResponsiveContainer>
          </div>

          {/* Cohort Retention */}
          <div className="bg-white rounded-xl border border-slate-200 p-6">
            <h3 className="text-lg font-semibold text-slate-900 mb-1">Cohort Retention</h3>
            <p className="text-sm text-slate-500 mb-4">Customer retention rate by signup month (%)</p>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-slate-200">
                    <th className="text-left py-2 px-3 text-xs font-medium text-slate-500">Cohort</th>
                    <th className="text-center py-2 px-3 text-xs font-medium text-slate-500">M0</th>
                    <th className="text-center py-2 px-3 text-xs font-medium text-slate-500">M1</th>
                    <th className="text-center py-2 px-3 text-xs font-medium text-slate-500">M2</th>
                    <th className="text-center py-2 px-3 text-xs font-medium text-slate-500">M3</th>
                    <th className="text-center py-2 px-3 text-xs font-medium text-slate-500">M4</th>
                  </tr>
                </thead>
                <tbody>
                  {cohortRetention.map((row) => (
                    <tr key={row.cohort} className="border-b border-slate-50">
                      <td className="py-2.5 px-3 text-sm font-medium text-slate-900">{row.cohort}</td>
                      {[row.m0, row.m1, row.m2, row.m3, row.m4].map((val, idx) => (
                        <td key={idx} className="py-2.5 px-3 text-center">
                          {val !== null ? (
                            <span
                              className="inline-block w-12 py-1 rounded text-xs font-medium"
                              style={{
                                backgroundColor: val >= 85
                                  ? '#ecfdf5'
                                  : val >= 75
                                  ? '#fffbeb'
                                  : '#fef2f2',
                                color: val >= 85
                                  ? '#059669'
                                  : val >= 75
                                  ? '#d97706'
                                  : '#dc2626',
                              }}
                            >
                              {val}%
                            </span>
                          ) : (
                            <span className="text-xs text-slate-300">-</span>
                          )}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        {/* Top Accounts */}
        <div className="bg-white rounded-xl border border-slate-200 p-6">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="text-lg font-semibold text-slate-900">Top Accounts by Revenue</h3>
              <p className="text-sm text-slate-500">Highest MRR customers with growth and health status</p>
            </div>
            <div className="flex items-center gap-4 text-xs">
              <div className="flex items-center gap-1.5">
                <div className="w-2 h-2 rounded-full bg-success-500" />
                <span className="text-slate-500">Healthy</span>
              </div>
              <div className="flex items-center gap-1.5">
                <div className="w-2 h-2 rounded-full bg-warning-500" />
                <span className="text-slate-500">At Risk</span>
              </div>
              <div className="flex items-center gap-1.5">
                <div className="w-2 h-2 rounded-full bg-danger-500" />
                <span className="text-slate-500">Churning</span>
              </div>
            </div>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-slate-200 bg-slate-50">
                  <th className="text-left px-4 py-3 text-xs font-medium text-slate-500 uppercase">Account</th>
                  <th className="text-left px-4 py-3 text-xs font-medium text-slate-500 uppercase">Segment</th>
                  <th className="text-right px-4 py-3 text-xs font-medium text-slate-500 uppercase">MRR</th>
                  <th className="text-right px-4 py-3 text-xs font-medium text-slate-500 uppercase">Growth</th>
                  <th className="text-left px-4 py-3 text-xs font-medium text-slate-500 uppercase">Customer Since</th>
                  <th className="text-center px-4 py-3 text-xs font-medium text-slate-500 uppercase">Health</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {topAccounts.map((account, idx) => (
                  <tr key={account.name} className="hover:bg-slate-50 transition-colors">
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 bg-primary-50 rounded-lg flex items-center justify-center">
                          {idx < 3 ? (
                            <Crown className="w-4 h-4 text-primary-600" />
                          ) : (
                            <Users className="w-4 h-4 text-primary-600" />
                          )}
                        </div>
                        <span className="text-sm font-medium text-slate-900">{account.name}</span>
                      </div>
                    </td>
                    <td className="px-4 py-3">
                      <span className="inline-flex items-center px-2 py-1 rounded-md bg-slate-100 text-xs font-medium text-slate-600">
                        {account.segment}
                      </span>
                    </td>
                    <td className="px-4 py-3 text-right text-sm font-semibold text-slate-900">
                      {formatCurrency(account.mrr)}
                    </td>
                    <td className="px-4 py-3 text-right">
                      <div className="flex items-center justify-end gap-1">
                        {account.growth >= 0 ? (
                          <ArrowUp className="w-3.5 h-3.5 text-success-500" />
                        ) : (
                          <ArrowDown className="w-3.5 h-3.5 text-danger-500" />
                        )}
                        <span className={`text-sm font-medium ${account.growth >= 0 ? 'text-success-600' : 'text-danger-600'}`}>
                          {account.growth >= 0 ? '+' : ''}{account.growth}%
                        </span>
                      </div>
                    </td>
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-1.5 text-sm text-slate-500">
                        <Calendar className="w-3.5 h-3.5" />
                        {account.since}
                      </div>
                    </td>
                    <td className="px-4 py-3 text-center">
                      <StatusBadge
                        label={account.health === 'healthy' ? 'Healthy' : account.health === 'at_risk' ? 'At Risk' : 'Churning'}
                        variant={account.health === 'healthy' ? 'success' : account.health === 'at_risk' ? 'warning' : 'danger'}
                      />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Business Transaction History */}
        <div className="bg-white rounded-xl border border-slate-200 p-6">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="text-lg font-semibold text-slate-900">Revenue Transaction History</h3>
              <p className="text-sm text-slate-500">Complete audit trail of all business revenue with running totals</p>
            </div>
            <div className="flex items-center gap-2">
              <div className="px-3 py-1.5 bg-success-50 border border-success-200 rounded-lg">
                <span className="text-sm font-medium text-success-700">YTD Revenue: {formatCurrency(4380000)}</span>
              </div>
            </div>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-slate-200 bg-slate-50">
                  <th className="text-left px-4 py-3 text-xs font-medium text-slate-500 uppercase">Date</th>
                  <th className="text-left px-4 py-3 text-xs font-medium text-slate-500 uppercase">Description</th>
                  <th className="text-right px-4 py-3 text-xs font-medium text-slate-500 uppercase">Amount</th>
                  <th className="text-right px-4 py-3 text-xs font-medium text-slate-500 uppercase">Running Total (YTD)</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {transactionHistory.map((txn, idx) => (
                  <tr key={idx} className="hover:bg-slate-50 transition-colors">
                    <td className="px-4 py-3 text-sm text-slate-600 whitespace-nowrap">{txn.date}</td>
                    <td className="px-4 py-3 text-sm font-medium text-slate-900">{txn.description}</td>
                    <td className="px-4 py-3 text-right text-sm font-semibold text-success-600">
                      +{formatCurrency(txn.amount)}
                    </td>
                    <td className="px-4 py-3 text-right text-sm font-medium text-slate-700">
                      {formatCurrency(txn.runningTotal)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Growth KPIs */}
        <div className="bg-white rounded-xl border border-slate-200 p-6">
          <h3 className="text-lg font-semibold text-slate-900 mb-4">Key Growth Metrics</h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[
              { label: 'ARPU', value: formatCurrency(arpu), icon: <Target className="w-4 h-4 text-primary-600" />, sub: 'per month' },
              { label: 'LTV', value: formatCurrency(ltv), icon: <Zap className="w-4 h-4 text-warning-600" />, sub: '24-month est.' },
              { label: 'CAC Payback', value: '4.2 months', icon: <Repeat className="w-4 h-4 text-success-600" />, sub: 'avg time to ROI' },
              { label: 'LTV:CAC', value: '8.4x', icon: <TrendingUp className="w-4 h-4 text-success-600" />, sub: 'healthy ratio' },
            ].map((metric, idx) => (
              <div key={idx} className="p-4 bg-slate-50 rounded-lg">
                <div className="flex items-center gap-2 mb-2">
                  {metric.icon}
                  <p className="text-xs font-medium text-slate-500">{metric.label}</p>
                </div>
                <p className="text-xl font-bold text-slate-900">{metric.value}</p>
                <p className="text-xs text-slate-400 mt-1">{metric.sub}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
