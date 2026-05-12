import Header from '../components/Header';
import KPICard from '../components/KPICard';
import StatusBadge from '../components/StatusBadge';
import { getTransactionStatusVariant } from '../components/statusHelpers';
import {
  DollarSign,
  TrendingUp,
  ArrowDownLeft,
  ArrowUpRight,
  CreditCard,
  Activity,
} from 'lucide-react';
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  BarChart,
  Bar,
} from 'recharts';
import { cashFlowData, transactions, accounts, categoryBreakdown, revenueByClient } from '../data/mockData';

function formatCurrency(amount: number): string {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(amount);
}

function formatCurrencyFull(amount: number): string {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: 2,
  }).format(amount);
}

export default function Dashboard() {
  const totalBalance = accounts.reduce((sum, acc) => sum + acc.balance, 0);
  const monthlyInflow = cashFlowData[cashFlowData.length - 1].inflow;
  const monthlyOutflow = cashFlowData[cashFlowData.length - 1].outflow;
  const netCashFlow = cashFlowData[cashFlowData.length - 1].net;

  return (
    <div>
      <Header title="Dashboard" subtitle="Financial overview for May 2026" />

      <div className="p-6 space-y-6">
        {/* KPI Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <KPICard
            title="Total Balance"
            value={formatCurrency(totalBalance)}
            change={8.2}
            changeLabel="vs last month"
            icon={<DollarSign className="w-6 h-6" />}
            accentColor="bg-primary-50 text-primary-600"
          />
          <KPICard
            title="Monthly Inflow"
            value={formatCurrency(monthlyInflow)}
            change={12.5}
            changeLabel="vs last month"
            icon={<ArrowDownLeft className="w-6 h-6" />}
            accentColor="bg-success-50 text-success-600"
          />
          <KPICard
            title="Monthly Outflow"
            value={formatCurrency(monthlyOutflow)}
            change={-3.8}
            changeLabel="vs last month"
            icon={<ArrowUpRight className="w-6 h-6" />}
            accentColor="bg-danger-50 text-danger-600"
          />
          <KPICard
            title="Net Cash Flow"
            value={formatCurrency(netCashFlow)}
            change={24.1}
            changeLabel="vs last month"
            icon={<TrendingUp className="w-6 h-6" />}
            accentColor="bg-warning-50 text-warning-600"
          />
        </div>

        {/* Charts Row */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Cash Flow Chart */}
          <div className="lg:col-span-2 bg-white rounded-xl border border-slate-200 p-6">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h3 className="text-lg font-semibold text-slate-900">Cash Flow Trend</h3>
                <p className="text-sm text-slate-500">Inflow vs Outflow over 11 months</p>
              </div>
              <div className="flex items-center gap-4 text-sm">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-primary-500" />
                  <span className="text-slate-600">Inflow</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-danger-400" />
                  <span className="text-slate-600">Outflow</span>
                </div>
              </div>
            </div>
            <ResponsiveContainer width="100%" height={300}>
              <AreaChart data={cashFlowData}>
                <defs>
                  <linearGradient id="inflowGradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.15} />
                    <stop offset="95%" stopColor="#3b82f6" stopOpacity={0} />
                  </linearGradient>
                  <linearGradient id="outflowGradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#ef4444" stopOpacity={0.1} />
                    <stop offset="95%" stopColor="#ef4444" stopOpacity={0} />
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
                  formatter={(value) => [formatCurrency(Number(value)), '']}
                />
                <Area
                  type="monotone"
                  dataKey="inflow"
                  stroke="#3b82f6"
                  strokeWidth={2}
                  fill="url(#inflowGradient)"
                />
                <Area
                  type="monotone"
                  dataKey="outflow"
                  stroke="#ef4444"
                  strokeWidth={2}
                  fill="url(#outflowGradient)"
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>

          {/* Expense Breakdown */}
          <div className="bg-white rounded-xl border border-slate-200 p-6">
            <h3 className="text-lg font-semibold text-slate-900 mb-1">Expense Breakdown</h3>
            <p className="text-sm text-slate-500 mb-4">This month by category</p>
            <ResponsiveContainer width="100%" height={200}>
              <PieChart>
                <Pie
                  data={categoryBreakdown.filter(c => c.name !== 'Revenue')}
                  cx="50%"
                  cy="50%"
                  innerRadius={55}
                  outerRadius={85}
                  paddingAngle={3}
                  dataKey="value"
                >
                  {categoryBreakdown
                    .filter(c => c.name !== 'Revenue')
                    .map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                </Pie>
                <Tooltip
                  contentStyle={{
                    backgroundColor: '#fff',
                    border: '1px solid #e2e8f0',
                    borderRadius: '8px',
                    fontSize: '13px',
                  }}
                  formatter={(value) => [formatCurrency(Number(value)), '']}
                />
              </PieChart>
            </ResponsiveContainer>
            <div className="space-y-2 mt-2">
              {categoryBreakdown
                .filter(c => c.name !== 'Revenue')
                .slice(0, 5)
                .map((cat) => (
                  <div key={cat.name} className="flex items-center justify-between text-sm">
                    <div className="flex items-center gap-2">
                      <div
                        className="w-2.5 h-2.5 rounded-full"
                        style={{ backgroundColor: cat.color }}
                      />
                      <span className="text-slate-600">{cat.name}</span>
                    </div>
                    <span className="font-medium text-slate-900">
                      {formatCurrency(cat.value)}
                    </span>
                  </div>
                ))}
            </div>
          </div>
        </div>

        {/* Second Row */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Revenue by Client */}
          <div className="bg-white rounded-xl border border-slate-200 p-6">
            <h3 className="text-lg font-semibold text-slate-900 mb-1">Revenue by Client</h3>
            <p className="text-sm text-slate-500 mb-4">Top clients this month</p>
            <ResponsiveContainer width="100%" height={250}>
              <BarChart data={revenueByClient} layout="vertical">
                <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" horizontal={false} />
                <XAxis type="number" stroke="#94a3b8" fontSize={12} tickFormatter={(v) => `$${v / 1000}k`} />
                <YAxis
                  type="category"
                  dataKey="name"
                  stroke="#94a3b8"
                  fontSize={11}
                  width={90}
                />
                <Tooltip
                  contentStyle={{
                    backgroundColor: '#fff',
                    border: '1px solid #e2e8f0',
                    borderRadius: '8px',
                    fontSize: '13px',
                  }}
                  formatter={(value) => [formatCurrency(Number(value)), 'Revenue']}
                />
                <Bar dataKey="revenue" fill="#3b82f6" radius={[0, 4, 4, 0]} barSize={20} />
              </BarChart>
            </ResponsiveContainer>
          </div>

          {/* Connected Accounts */}
          <div className="bg-white rounded-xl border border-slate-200 p-6">
            <h3 className="text-lg font-semibold text-slate-900 mb-1">Connected Accounts</h3>
            <p className="text-sm text-slate-500 mb-4">Synced financial accounts</p>
            <div className="space-y-4">
              {accounts.map((account) => (
                <div
                  key={account.id}
                  className="flex items-center justify-between p-3 bg-slate-50 rounded-lg"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-white rounded-lg border border-slate-200 flex items-center justify-center">
                      <CreditCard className="w-5 h-5 text-slate-500" />
                    </div>
                    <div>
                      <p className="text-sm font-medium text-slate-900">{account.name}</p>
                      <p className="text-xs text-slate-500">{account.institution}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className={`text-sm font-semibold ${account.balance >= 0 ? 'text-slate-900' : 'text-danger-600'}`}>
                      {formatCurrencyFull(account.balance)}
                    </p>
                    <div className="flex items-center gap-1 justify-end">
                      <Activity className="w-3 h-3 text-success-500" />
                      <span className="text-xs text-success-600">Synced</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Recent Transactions */}
          <div className="bg-white rounded-xl border border-slate-200 p-6">
            <h3 className="text-lg font-semibold text-slate-900 mb-1">Recent Transactions</h3>
            <p className="text-sm text-slate-500 mb-4">Last 5 transactions</p>
            <div className="space-y-3">
              {transactions.slice(0, 5).map((txn) => (
                <div key={txn.id} className="flex items-center justify-between py-2 border-b border-slate-100 last:border-0">
                  <div className="flex items-center gap-3">
                    <div
                      className={`w-8 h-8 rounded-full flex items-center justify-center ${
                        txn.type === 'credit'
                          ? 'bg-success-50 text-success-600'
                          : 'bg-danger-50 text-danger-600'
                      }`}
                    >
                      {txn.type === 'credit' ? (
                        <ArrowDownLeft className="w-4 h-4" />
                      ) : (
                        <ArrowUpRight className="w-4 h-4" />
                      )}
                    </div>
                    <div>
                      <p className="text-sm font-medium text-slate-900 truncate max-w-[160px]">
                        {txn.counterparty}
                      </p>
                      <p className="text-xs text-slate-500">{txn.category}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p
                      className={`text-sm font-semibold ${
                        txn.type === 'credit' ? 'text-success-600' : 'text-slate-900'
                      }`}
                    >
                      {txn.type === 'credit' ? '+' : '-'}
                      {formatCurrencyFull(txn.amount)}
                    </p>
                    <StatusBadge
                      label={txn.status}
                      variant={getTransactionStatusVariant(txn.status)}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
