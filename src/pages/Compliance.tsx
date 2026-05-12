import Header from '../components/Header';
import StatusBadge from '../components/StatusBadge';
import {
  getComplianceStatusVariant,
  getRiskSeverityVariant,
} from '../components/statusHelpers';
import {
  Shield,
  ShieldCheck,
  ShieldAlert,
  AlertTriangle,
  Clock,
  CheckCircle2,
  XCircle,
  AlertCircle,
  Bell,
  Eye,
} from 'lucide-react';
import { complianceChecks, riskAlerts } from '../data/mockData';

export default function Compliance() {
  const passedCount = complianceChecks.filter((c) => c.status === 'passed').length;
  const warningCount = complianceChecks.filter((c) => c.status === 'warning').length;
  const failedCount = complianceChecks.filter((c) => c.status === 'failed').length;
  const pendingCount = complianceChecks.filter((c) => c.status === 'pending').length;
  const overallScore = Math.round((passedCount / complianceChecks.length) * 100);

  const unacknowledgedAlerts = riskAlerts.filter((a) => !a.acknowledged);

  function getStatusIcon(status: string) {
    switch (status) {
      case 'passed':
        return <CheckCircle2 className="w-5 h-5 text-success-500" />;
      case 'warning':
        return <AlertCircle className="w-5 h-5 text-warning-500" />;
      case 'failed':
        return <XCircle className="w-5 h-5 text-danger-500" />;
      case 'pending':
        return <Clock className="w-5 h-5 text-primary-500" />;
      default:
        return null;
    }
  }

  function getSeverityIcon(severity: string) {
    switch (severity) {
      case 'critical':
        return <ShieldAlert className="w-5 h-5 text-danger-500" />;
      case 'high':
        return <AlertTriangle className="w-5 h-5 text-danger-500" />;
      case 'medium':
        return <AlertCircle className="w-5 h-5 text-warning-500" />;
      case 'low':
        return <Bell className="w-5 h-5 text-primary-500" />;
      default:
        return null;
    }
  }

  return (
    <div>
      <Header
        title="Compliance & Risk"
        subtitle="Monitor regulatory compliance and manage risk alerts"
      />

      <div className="p-6 space-y-6">
        {/* Compliance Score */}
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-4">
          <div className="lg:col-span-1 bg-gradient-to-br from-slate-800 to-slate-900 rounded-xl p-6 text-white">
            <div className="flex items-center gap-3 mb-4">
              <Shield className="w-6 h-6" />
              <h3 className="text-lg font-semibold">Compliance Score</h3>
            </div>
            <div className="flex items-end gap-2">
              <p className="text-5xl font-bold">{overallScore}</p>
              <p className="text-lg text-slate-400 mb-1">/100</p>
            </div>
            <div className="mt-4 w-full bg-slate-700 rounded-full h-2">
              <div
                className="bg-success-500 h-2 rounded-full transition-all"
                style={{ width: `${overallScore}%` }}
              />
            </div>
            <p className="text-sm text-slate-400 mt-3">
              {passedCount} of {complianceChecks.length} checks passed
            </p>
          </div>

          <div className="bg-white rounded-xl border border-slate-200 p-5 flex items-center gap-4">
            <div className="w-12 h-12 bg-success-50 rounded-xl flex items-center justify-center">
              <ShieldCheck className="w-6 h-6 text-success-600" />
            </div>
            <div>
              <p className="text-sm text-slate-500">Passed</p>
              <p className="text-3xl font-bold text-success-600">{passedCount}</p>
            </div>
          </div>

          <div className="bg-white rounded-xl border border-slate-200 p-5 flex items-center gap-4">
            <div className="w-12 h-12 bg-warning-50 rounded-xl flex items-center justify-center">
              <AlertCircle className="w-6 h-6 text-warning-600" />
            </div>
            <div>
              <p className="text-sm text-slate-500">Warnings</p>
              <p className="text-3xl font-bold text-warning-600">{warningCount}</p>
            </div>
          </div>

          <div className="bg-white rounded-xl border border-slate-200 p-5 flex items-center gap-4">
            <div className="w-12 h-12 bg-danger-50 rounded-xl flex items-center justify-center">
              <XCircle className="w-6 h-6 text-danger-600" />
            </div>
            <div>
              <p className="text-sm text-slate-500">Failed / Pending</p>
              <p className="text-3xl font-bold text-danger-600">
                {failedCount + pendingCount}
              </p>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Compliance Checks */}
          <div className="bg-white rounded-xl border border-slate-200 p-6">
            <h3 className="text-lg font-semibold text-slate-900 mb-4">Compliance Checks</h3>
            <div className="space-y-3">
              {complianceChecks.map((check) => (
                <div
                  key={check.id}
                  className="flex items-start gap-4 p-4 bg-slate-50 rounded-lg hover:bg-slate-100 transition-colors"
                >
                  <div className="mt-0.5">{getStatusIcon(check.status)}</div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 flex-wrap">
                      <p className="text-sm font-semibold text-slate-900">{check.name}</p>
                      <StatusBadge label={check.category} variant="info" />
                    </div>
                    <p className="text-sm text-slate-500 mt-1">{check.description}</p>
                    <div className="flex items-center gap-4 mt-2">
                      <span className="text-xs text-slate-400">
                        Last checked: {new Date(check.lastChecked).toLocaleDateString()}
                      </span>
                      <StatusBadge
                        label={`Risk: ${check.riskLevel}`}
                        variant={getRiskSeverityVariant(check.riskLevel)}
                      />
                    </div>
                  </div>
                  <StatusBadge
                    label={check.status.charAt(0).toUpperCase() + check.status.slice(1)}
                    variant={getComplianceStatusVariant(check.status)}
                  />
                </div>
              ))}
            </div>
          </div>

          {/* Risk Alerts */}
          <div className="bg-white rounded-xl border border-slate-200 p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold text-slate-900">Risk Alerts</h3>
              {unacknowledgedAlerts.length > 0 && (
                <span className="inline-flex items-center px-2.5 py-1 bg-danger-50 text-danger-600 rounded-full text-xs font-medium">
                  {unacknowledgedAlerts.length} unacknowledged
                </span>
              )}
            </div>
            <div className="space-y-3">
              {riskAlerts.map((alert) => (
                <div
                  key={alert.id}
                  className={`flex items-start gap-4 p-4 rounded-lg border ${
                    alert.acknowledged
                      ? 'bg-slate-50 border-slate-200 opacity-75'
                      : alert.severity === 'critical'
                      ? 'bg-danger-50 border-danger-200'
                      : alert.severity === 'high'
                      ? 'bg-danger-50/50 border-danger-200/50'
                      : 'bg-warning-50 border-warning-200'
                  }`}
                >
                  <div className="mt-0.5">{getSeverityIcon(alert.severity)}</div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 flex-wrap">
                      <p className="text-sm font-semibold text-slate-900">{alert.title}</p>
                      <StatusBadge
                        label={alert.severity.toUpperCase()}
                        variant={getRiskSeverityVariant(alert.severity)}
                      />
                    </div>
                    <p className="text-sm text-slate-600 mt-1">{alert.description}</p>
                    <div className="flex items-center gap-4 mt-2">
                      <span className="text-xs text-slate-400">
                        {new Date(alert.timestamp).toLocaleString()}
                      </span>
                      <span className="text-xs text-slate-400">{alert.category}</span>
                    </div>
                  </div>
                  <div className="flex items-center gap-2 flex-shrink-0">
                    {!alert.acknowledged && (
                      <button className="p-1.5 text-slate-400 hover:text-primary-600 hover:bg-white rounded transition-colors">
                        <Eye className="w-4 h-4" />
                      </button>
                    )}
                    {alert.acknowledged && (
                      <span className="text-xs text-slate-400">Acknowledged</span>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Regulatory Framework Status */}
        <div className="bg-white rounded-xl border border-slate-200 p-6">
          <h3 className="text-lg font-semibold text-slate-900 mb-4">
            Regulatory Framework Coverage
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
            {['KYC', 'AML', 'PCI-DSS', 'SOX', 'GDPR'].map((framework) => {
              const checks = complianceChecks.filter((c) => c.category === framework);
              const passed = checks.filter((c) => c.status === 'passed').length;
              const total = checks.length;
              const percentage = total > 0 ? Math.round((passed / total) * 100) : 0;

              return (
                <div
                  key={framework}
                  className="text-center p-4 bg-slate-50 rounded-lg"
                >
                  <p className="text-sm font-semibold text-slate-900">{framework}</p>
                  <div className="mt-3 relative">
                    <svg className="w-20 h-20 mx-auto" viewBox="0 0 36 36">
                      <path
                        d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                        fill="none"
                        stroke="#e2e8f0"
                        strokeWidth="3"
                      />
                      <path
                        d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                        fill="none"
                        stroke={percentage === 100 ? '#10b981' : percentage >= 50 ? '#f59e0b' : '#ef4444'}
                        strokeWidth="3"
                        strokeDasharray={`${percentage}, 100`}
                        strokeLinecap="round"
                      />
                    </svg>
                    <div className="absolute inset-0 flex items-center justify-center">
                      <span className="text-sm font-bold text-slate-900">{percentage}%</span>
                    </div>
                  </div>
                  <p className="text-xs text-slate-500 mt-2">
                    {passed}/{total} checks
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
