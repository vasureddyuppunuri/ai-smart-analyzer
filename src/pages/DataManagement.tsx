import { useState } from 'react';
import Header from '../components/Header';
import StatusBadge from '../components/StatusBadge';
import {
  Database,
  HardDrive,
  RefreshCw,
  Shield,
  Activity,
  Clock,
  CheckCircle2,
  AlertTriangle,
  XCircle,
  ArrowRightLeft,
  Download,
  Upload,
  Zap,
  Server,
  Globe,
  Lock,
  Copy,
  RotateCcw,
  Calendar,
  FileCheck,
} from 'lucide-react';
import { clsx } from 'clsx';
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
} from 'recharts';

interface DatabaseInstance {
  id: string;
  name: string;
  role: 'primary' | 'replica' | 'standby';
  region: string;
  status: 'healthy' | 'syncing' | 'degraded' | 'offline';
  engine: string;
  version: string;
  storage: { used: number; total: number };
  connections: { active: number; max: number };
  replicationLag: number;
  lastSync: string;
  uptime: string;
  iops: number;
}

interface BackupRecord {
  id: string;
  type: 'full' | 'incremental' | 'snapshot';
  database: string;
  status: 'completed' | 'in_progress' | 'failed' | 'scheduled';
  startedAt: string;
  completedAt: string | null;
  size: string;
  retention: string;
  encrypted: boolean;
}

interface IntegrityCheck {
  id: string;
  database: string;
  checkType: 'checksum' | 'consistency' | 'foreign_key' | 'index';
  status: 'passed' | 'warning' | 'failed';
  lastRun: string;
  duration: string;
  details: string;
}

const databases: DatabaseInstance[] = [
  {
    id: 'db-1',
    name: 'finflow-primary',
    role: 'primary',
    region: 'US East (Virginia)',
    status: 'healthy',
    engine: 'PostgreSQL',
    version: '16.3',
    storage: { used: 245, total: 500 },
    connections: { active: 142, max: 500 },
    replicationLag: 0,
    lastSync: '2026-05-12T04:05:00Z',
    uptime: '99.99%',
    iops: 12400,
  },
  {
    id: 'db-2',
    name: 'finflow-replica-1',
    role: 'replica',
    region: 'US West (Oregon)',
    status: 'healthy',
    engine: 'PostgreSQL',
    version: '16.3',
    storage: { used: 244, total: 500 },
    connections: { active: 89, max: 500 },
    replicationLag: 12,
    lastSync: '2026-05-12T04:04:48Z',
    uptime: '99.98%',
    iops: 8200,
  },
  {
    id: 'db-3',
    name: 'finflow-replica-2',
    role: 'replica',
    region: 'EU West (Frankfurt)',
    status: 'syncing',
    engine: 'PostgreSQL',
    version: '16.3',
    storage: { used: 243, total: 500 },
    connections: { active: 56, max: 500 },
    replicationLag: 245,
    lastSync: '2026-05-12T04:00:55Z',
    uptime: '99.95%',
    iops: 6800,
  },
  {
    id: 'db-4',
    name: 'finflow-standby',
    role: 'standby',
    region: 'AP Southeast (Singapore)',
    status: 'healthy',
    engine: 'PostgreSQL',
    version: '16.3',
    storage: { used: 244, total: 500 },
    connections: { active: 0, max: 500 },
    replicationLag: 45,
    lastSync: '2026-05-12T04:04:15Z',
    uptime: '99.97%',
    iops: 320,
  },
];

const backups: BackupRecord[] = [
  {
    id: 'bk-1',
    type: 'full',
    database: 'finflow-primary',
    status: 'completed',
    startedAt: '2026-05-12T02:00:00Z',
    completedAt: '2026-05-12T02:34:00Z',
    size: '48.2 GB',
    retention: '30 days',
    encrypted: true,
  },
  {
    id: 'bk-2',
    type: 'incremental',
    database: 'finflow-primary',
    status: 'completed',
    startedAt: '2026-05-12T03:00:00Z',
    completedAt: '2026-05-12T03:04:00Z',
    size: '1.8 GB',
    retention: '7 days',
    encrypted: true,
  },
  {
    id: 'bk-3',
    type: 'snapshot',
    database: 'finflow-replica-1',
    status: 'completed',
    startedAt: '2026-05-12T01:00:00Z',
    completedAt: '2026-05-12T01:12:00Z',
    size: '47.8 GB',
    retention: '14 days',
    encrypted: true,
  },
  {
    id: 'bk-4',
    type: 'full',
    database: 'finflow-replica-2',
    status: 'in_progress',
    startedAt: '2026-05-12T04:00:00Z',
    completedAt: null,
    size: '~48 GB',
    retention: '30 days',
    encrypted: true,
  },
  {
    id: 'bk-5',
    type: 'incremental',
    database: 'finflow-primary',
    status: 'scheduled',
    startedAt: '2026-05-12T06:00:00Z',
    completedAt: null,
    size: '~2 GB',
    retention: '7 days',
    encrypted: true,
  },
  {
    id: 'bk-6',
    type: 'full',
    database: 'finflow-standby',
    status: 'failed',
    startedAt: '2026-05-11T02:00:00Z',
    completedAt: '2026-05-11T02:15:00Z',
    size: '0 GB',
    retention: '30 days',
    encrypted: true,
  },
];

const integrityChecks: IntegrityCheck[] = [
  {
    id: 'ic-1',
    database: 'finflow-primary',
    checkType: 'checksum',
    status: 'passed',
    lastRun: '2026-05-12T03:30:00Z',
    duration: '4m 22s',
    details: 'All 847 tables verified - checksums match across all replicas',
  },
  {
    id: 'ic-2',
    database: 'finflow-primary',
    checkType: 'consistency',
    status: 'passed',
    lastRun: '2026-05-12T03:35:00Z',
    duration: '8m 15s',
    details: 'Transaction log consistency verified across primary and 3 replicas',
  },
  {
    id: 'ic-3',
    database: 'finflow-primary',
    checkType: 'foreign_key',
    status: 'warning',
    lastRun: '2026-05-12T03:44:00Z',
    duration: '12m 08s',
    details: '2 orphaned records found in audit_logs table - non-critical, cleanup scheduled',
  },
  {
    id: 'ic-4',
    database: 'finflow-primary',
    checkType: 'index',
    status: 'passed',
    lastRun: '2026-05-12T03:57:00Z',
    duration: '6m 34s',
    details: 'All 1,247 indexes verified - no corruption or bloat above threshold detected',
  },
  {
    id: 'ic-5',
    database: 'finflow-replica-1',
    checkType: 'checksum',
    status: 'passed',
    lastRun: '2026-05-12T03:32:00Z',
    duration: '4m 18s',
    details: 'All tables match primary database checksums',
  },
  {
    id: 'ic-6',
    database: 'finflow-replica-2',
    checkType: 'checksum',
    status: 'warning',
    lastRun: '2026-05-12T03:38:00Z',
    duration: '5m 01s',
    details: 'Replication lag causing 3 table checksums to be temporarily out of sync',
  },
];

const replicationMetrics = [
  { time: '03:30', primary: 12400, replica1: 8200, replica2: 6500, standby: 310 },
  { time: '03:35', primary: 13100, replica1: 8800, replica2: 6900, standby: 325 },
  { time: '03:40', primary: 11800, replica1: 7900, replica2: 7200, standby: 340 },
  { time: '03:45', primary: 14200, replica1: 9100, replica2: 5400, standby: 315 },
  { time: '03:50', primary: 12800, replica1: 8500, replica2: 6100, standby: 330 },
  { time: '03:55', primary: 13500, replica1: 8900, replica2: 6800, standby: 320 },
  { time: '04:00', primary: 12400, replica1: 8200, replica2: 6800, standby: 320 },
  { time: '04:05', primary: 12900, replica1: 8600, replica2: 7100, standby: 335 },
];

const replicationLagHistory = [
  { time: '03:30', replica1: 8, replica2: 45, standby: 32 },
  { time: '03:35', replica1: 10, replica2: 120, standby: 38 },
  { time: '03:40', replica1: 6, replica2: 180, standby: 42 },
  { time: '03:45', replica1: 15, replica2: 240, standby: 48 },
  { time: '03:50', replica1: 9, replica2: 280, standby: 44 },
  { time: '03:55', replica1: 11, replica2: 260, standby: 46 },
  { time: '04:00', replica1: 12, replica2: 245, standby: 45 },
  { time: '04:05', replica1: 12, replica2: 245, standby: 45 },
];

function getDbStatusVariant(status: string) {
  switch (status) {
    case 'healthy': return 'success' as const;
    case 'syncing': return 'warning' as const;
    case 'degraded': return 'danger' as const;
    case 'offline': return 'danger' as const;
    default: return 'neutral' as const;
  }
}

function getBackupStatusVariant(status: string) {
  switch (status) {
    case 'completed': return 'success' as const;
    case 'in_progress': return 'info' as const;
    case 'failed': return 'danger' as const;
    case 'scheduled': return 'neutral' as const;
    default: return 'neutral' as const;
  }
}

function getRoleColor(role: string) {
  switch (role) {
    case 'primary': return 'bg-primary-100 text-primary-700 ring-primary-500/20';
    case 'replica': return 'bg-success-50 text-success-600 ring-success-500/20';
    case 'standby': return 'bg-warning-50 text-warning-600 ring-warning-500/20';
    default: return 'bg-slate-100 text-slate-600 ring-slate-500/20';
  }
}

export default function DataManagement() {
  const [activeTab, setActiveTab] = useState<'overview' | 'backups' | 'integrity'>('overview');

  const healthyDbs = databases.filter(d => d.status === 'healthy').length;
  const totalBackups = backups.filter(b => b.status === 'completed').length;
  const failedBackups = backups.filter(b => b.status === 'failed').length;
  const integrityPassed = integrityChecks.filter(c => c.status === 'passed').length;

  return (
    <div>
      <Header
        title="Data Management"
        subtitle="Multi-database replication, backups, and data integrity monitoring"
      />

      <div className="p-6 space-y-6">
        {/* Architecture Banner */}
        <div className="bg-gradient-to-r from-slate-800 to-slate-900 rounded-xl p-6 text-white">
          <div className="flex items-start gap-4">
            <div className="w-12 h-12 bg-white/15 rounded-xl flex items-center justify-center flex-shrink-0">
              <Database className="w-6 h-6" />
            </div>
            <div className="flex-1">
              <h3 className="text-lg font-semibold mb-1">Multi-Database Architecture</h3>
              <p className="text-slate-300 text-sm leading-relaxed">
                FinFlow maintains <span className="text-white font-semibold">4 database instances</span> across
                3 geographic regions with real-time replication. Data is encrypted at rest (AES-256) and in transit
                (TLS 1.3). Automatic failover triggers within <span className="text-white font-semibold">30 seconds</span> of
                primary failure detection, with zero data loss guaranteed through synchronous replication.
              </p>
            </div>
          </div>
        </div>

        {/* KPI Cards */}
        <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
          <div className="bg-white rounded-xl border border-slate-200 p-4">
            <div className="flex items-center gap-2 mb-2">
              <Server className="w-4 h-4 text-primary-500" />
              <p className="text-xs font-medium text-slate-500">Databases</p>
            </div>
            <p className="text-2xl font-bold text-slate-900">{databases.length}</p>
            <p className="text-xs text-success-600 mt-1">{healthyDbs} healthy</p>
          </div>
          <div className="bg-white rounded-xl border border-slate-200 p-4">
            <div className="flex items-center gap-2 mb-2">
              <Globe className="w-4 h-4 text-primary-500" />
              <p className="text-xs font-medium text-slate-500">Regions</p>
            </div>
            <p className="text-2xl font-bold text-slate-900">3</p>
            <p className="text-xs text-slate-400 mt-1">US, EU, APAC</p>
          </div>
          <div className="bg-white rounded-xl border border-slate-200 p-4">
            <div className="flex items-center gap-2 mb-2">
              <Download className="w-4 h-4 text-success-500" />
              <p className="text-xs font-medium text-slate-500">Backups (24h)</p>
            </div>
            <p className="text-2xl font-bold text-slate-900">{totalBackups}</p>
            {failedBackups > 0 && (
              <p className="text-xs text-danger-600 mt-1">{failedBackups} failed</p>
            )}
          </div>
          <div className="bg-white rounded-xl border border-slate-200 p-4">
            <div className="flex items-center gap-2 mb-2">
              <FileCheck className="w-4 h-4 text-success-500" />
              <p className="text-xs font-medium text-slate-500">Integrity</p>
            </div>
            <p className="text-2xl font-bold text-slate-900">{integrityPassed}/{integrityChecks.length}</p>
            <p className="text-xs text-success-600 mt-1">checks passed</p>
          </div>
          <div className="bg-white rounded-xl border border-slate-200 p-4">
            <div className="flex items-center gap-2 mb-2">
              <Lock className="w-4 h-4 text-primary-500" />
              <p className="text-xs font-medium text-slate-500">Encryption</p>
            </div>
            <p className="text-2xl font-bold text-success-600">AES-256</p>
            <p className="text-xs text-slate-400 mt-1">At rest & in transit</p>
          </div>
        </div>

        {/* Tabs */}
        <div className="flex items-center gap-1 bg-slate-100 rounded-lg p-1 w-fit">
          {(['overview', 'backups', 'integrity'] as const).map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={clsx(
                'px-4 py-2 rounded-md text-sm font-medium transition-colors',
                activeTab === tab
                  ? 'bg-white text-slate-900 shadow-sm'
                  : 'text-slate-500 hover:text-slate-700'
              )}
            >
              {tab === 'overview' ? 'Replication Overview' : tab === 'backups' ? 'Backups & Recovery' : 'Data Integrity'}
            </button>
          ))}
        </div>

        {activeTab === 'overview' && (
          <div className="space-y-6">
            {/* Database Instances */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {databases.map((db) => (
                <div key={db.id} className="bg-white rounded-xl border border-slate-200 p-5 hover:shadow-md transition-shadow">
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex items-center gap-3">
                      <div className={clsx(
                        'w-10 h-10 rounded-lg flex items-center justify-center',
                        db.role === 'primary' ? 'bg-primary-50' : db.role === 'replica' ? 'bg-success-50' : 'bg-warning-50'
                      )}>
                        <Database className={clsx(
                          'w-5 h-5',
                          db.role === 'primary' ? 'text-primary-600' : db.role === 'replica' ? 'text-success-600' : 'text-warning-600'
                        )} />
                      </div>
                      <div>
                        <p className="text-sm font-semibold text-slate-900">{db.name}</p>
                        <p className="text-xs text-slate-500">{db.region}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className={clsx('inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium ring-1 ring-inset', getRoleColor(db.role))}>
                        {db.role.toUpperCase()}
                      </span>
                      <StatusBadge label={db.status} variant={getDbStatusVariant(db.status)} />
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-3 mb-4">
                    <div className="p-2.5 bg-slate-50 rounded-lg">
                      <p className="text-xs text-slate-500">Engine</p>
                      <p className="text-sm font-medium text-slate-900">{db.engine} {db.version}</p>
                    </div>
                    <div className="p-2.5 bg-slate-50 rounded-lg">
                      <p className="text-xs text-slate-500">Uptime</p>
                      <p className="text-sm font-medium text-slate-900">{db.uptime}</p>
                    </div>
                    <div className="p-2.5 bg-slate-50 rounded-lg">
                      <p className="text-xs text-slate-500">IOPS</p>
                      <p className="text-sm font-medium text-slate-900">{db.iops.toLocaleString()}</p>
                    </div>
                    <div className="p-2.5 bg-slate-50 rounded-lg">
                      <p className="text-xs text-slate-500">Replication Lag</p>
                      <p className={clsx('text-sm font-medium', db.replicationLag > 100 ? 'text-warning-600' : 'text-slate-900')}>
                        {db.replicationLag === 0 ? 'N/A (Primary)' : `${db.replicationLag}ms`}
                      </p>
                    </div>
                  </div>

                  {/* Storage Bar */}
                  <div className="mb-3">
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-xs text-slate-500">Storage</span>
                      <span className="text-xs font-medium text-slate-700">{db.storage.used} / {db.storage.total} GB</span>
                    </div>
                    <div className="w-full bg-slate-100 rounded-full h-1.5">
                      <div
                        className={clsx('h-1.5 rounded-full', db.storage.used / db.storage.total > 0.8 ? 'bg-warning-500' : 'bg-primary-500')}
                        style={{ width: `${(db.storage.used / db.storage.total) * 100}%` }}
                      />
                    </div>
                  </div>

                  {/* Connections Bar */}
                  <div>
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-xs text-slate-500">Connections</span>
                      <span className="text-xs font-medium text-slate-700">{db.connections.active} / {db.connections.max}</span>
                    </div>
                    <div className="w-full bg-slate-100 rounded-full h-1.5">
                      <div
                        className="bg-success-500 h-1.5 rounded-full"
                        style={{ width: `${(db.connections.active / db.connections.max) * 100}%` }}
                      />
                    </div>
                  </div>

                  {/* Actions */}
                  <div className="flex items-center gap-2 mt-4 pt-4 border-t border-slate-100">
                    {db.role === 'primary' ? (
                      <>
                        <button className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-slate-600 bg-slate-50 rounded-lg hover:bg-slate-100 transition-colors">
                          <RefreshCw className="w-3.5 h-3.5" /> Sync All
                        </button>
                        <button className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-slate-600 bg-slate-50 rounded-lg hover:bg-slate-100 transition-colors">
                          <Download className="w-3.5 h-3.5" /> Backup Now
                        </button>
                      </>
                    ) : db.role === 'standby' ? (
                      <button className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-danger-600 bg-danger-50 rounded-lg hover:bg-danger-100 transition-colors">
                        <Zap className="w-3.5 h-3.5" /> Promote to Primary
                      </button>
                    ) : (
                      <>
                        <button className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-slate-600 bg-slate-50 rounded-lg hover:bg-slate-100 transition-colors">
                          <ArrowRightLeft className="w-3.5 h-3.5" /> Force Sync
                        </button>
                        <button className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-slate-600 bg-slate-50 rounded-lg hover:bg-slate-100 transition-colors">
                          <Copy className="w-3.5 h-3.5" /> Clone
                        </button>
                      </>
                    )}
                  </div>
                </div>
              ))}
            </div>

            {/* Replication Charts */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <div className="bg-white rounded-xl border border-slate-200 p-6">
                <h3 className="text-lg font-semibold text-slate-900 mb-1">IOPS by Instance</h3>
                <p className="text-sm text-slate-500 mb-4">Operations per second (last hour)</p>
                <ResponsiveContainer width="100%" height={250}>
                  <AreaChart data={replicationMetrics}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                    <XAxis dataKey="time" stroke="#94a3b8" fontSize={12} />
                    <YAxis stroke="#94a3b8" fontSize={12} />
                    <Tooltip
                      contentStyle={{
                        backgroundColor: '#fff',
                        border: '1px solid #e2e8f0',
                        borderRadius: '8px',
                        fontSize: '13px',
                      }}
                    />
                    <Area type="monotone" dataKey="primary" stroke="#3b82f6" fill="#3b82f6" fillOpacity={0.1} strokeWidth={2} name="Primary" />
                    <Area type="monotone" dataKey="replica1" stroke="#10b981" fill="#10b981" fillOpacity={0.1} strokeWidth={2} name="Replica 1" />
                    <Area type="monotone" dataKey="replica2" stroke="#f59e0b" fill="#f59e0b" fillOpacity={0.1} strokeWidth={2} name="Replica 2" />
                  </AreaChart>
                </ResponsiveContainer>
              </div>

              <div className="bg-white rounded-xl border border-slate-200 p-6">
                <h3 className="text-lg font-semibold text-slate-900 mb-1">Replication Lag</h3>
                <p className="text-sm text-slate-500 mb-4">Milliseconds behind primary (last hour)</p>
                <ResponsiveContainer width="100%" height={250}>
                  <AreaChart data={replicationLagHistory}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                    <XAxis dataKey="time" stroke="#94a3b8" fontSize={12} />
                    <YAxis stroke="#94a3b8" fontSize={12} unit="ms" />
                    <Tooltip
                      contentStyle={{
                        backgroundColor: '#fff',
                        border: '1px solid #e2e8f0',
                        borderRadius: '8px',
                        fontSize: '13px',
                      }}
                    />
                    <Area type="monotone" dataKey="replica1" stroke="#10b981" fill="#10b981" fillOpacity={0.1} strokeWidth={2} name="Replica 1 (US West)" />
                    <Area type="monotone" dataKey="replica2" stroke="#f59e0b" fill="#f59e0b" fillOpacity={0.1} strokeWidth={2} name="Replica 2 (EU)" />
                    <Area type="monotone" dataKey="standby" stroke="#8b5cf6" fill="#8b5cf6" fillOpacity={0.1} strokeWidth={2} name="Standby (APAC)" />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </div>

            {/* Failover Configuration */}
            <div className="bg-white rounded-xl border border-slate-200 p-6">
              <div className="flex items-center gap-3 mb-4">
                <Zap className="w-5 h-5 text-warning-500" />
                <h3 className="text-lg font-semibold text-slate-900">Failover Configuration</h3>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="p-4 bg-success-50 rounded-lg border border-success-200">
                  <div className="flex items-center gap-2 mb-2">
                    <CheckCircle2 className="w-4 h-4 text-success-600" />
                    <p className="text-sm font-semibold text-success-700">Auto-Failover</p>
                  </div>
                  <p className="text-xs text-success-600">Enabled - triggers within 30s of primary failure</p>
                  <p className="text-xs text-success-500 mt-2">Priority: Replica 1 &rarr; Standby &rarr; Replica 2</p>
                </div>
                <div className="p-4 bg-primary-50 rounded-lg border border-primary-200">
                  <div className="flex items-center gap-2 mb-2">
                    <Activity className="w-4 h-4 text-primary-600" />
                    <p className="text-sm font-semibold text-primary-700">Health Checks</p>
                  </div>
                  <p className="text-xs text-primary-600">Every 5 seconds across all instances</p>
                  <p className="text-xs text-primary-500 mt-2">Threshold: 3 consecutive failures = failover</p>
                </div>
                <div className="p-4 bg-slate-50 rounded-lg border border-slate-200">
                  <div className="flex items-center gap-2 mb-2">
                    <Clock className="w-4 h-4 text-slate-600" />
                    <p className="text-sm font-semibold text-slate-700">Last Failover Test</p>
                  </div>
                  <p className="text-xs text-slate-600">2026-05-10 at 02:00 UTC</p>
                  <p className="text-xs text-success-600 mt-2">Completed in 12.4 seconds - zero data loss</p>
                </div>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'backups' && (
          <div className="space-y-6">
            {/* Backup Schedule */}
            <div className="bg-white rounded-xl border border-slate-200 p-6">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-3">
                  <Calendar className="w-5 h-5 text-primary-500" />
                  <h3 className="text-lg font-semibold text-slate-900">Backup Schedule</h3>
                </div>
                <button className="flex items-center gap-2 px-4 py-2 bg-primary-600 text-white rounded-lg text-sm font-medium hover:bg-primary-700 transition-colors">
                  <Upload className="w-4 h-4" />
                  Manual Backup
                </button>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="p-4 bg-slate-50 rounded-lg">
                  <p className="text-sm font-semibold text-slate-900">Full Backup</p>
                  <p className="text-xs text-slate-500 mt-1">Every day at 02:00 UTC</p>
                  <p className="text-xs text-slate-400 mt-1">Retention: 30 days</p>
                </div>
                <div className="p-4 bg-slate-50 rounded-lg">
                  <p className="text-sm font-semibold text-slate-900">Incremental Backup</p>
                  <p className="text-xs text-slate-500 mt-1">Every hour</p>
                  <p className="text-xs text-slate-400 mt-1">Retention: 7 days</p>
                </div>
                <div className="p-4 bg-slate-50 rounded-lg">
                  <p className="text-sm font-semibold text-slate-900">Point-in-Time Recovery</p>
                  <p className="text-xs text-slate-500 mt-1">Continuous WAL archiving</p>
                  <p className="text-xs text-slate-400 mt-1">Recovery window: 30 days</p>
                </div>
              </div>
            </div>

            {/* Backup History Table */}
            <div className="bg-white rounded-xl border border-slate-200 overflow-hidden">
              <div className="p-6 border-b border-slate-200">
                <h3 className="text-lg font-semibold text-slate-900">Backup History</h3>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-slate-200 bg-slate-50">
                      <th className="text-left px-6 py-3 text-xs font-medium text-slate-500 uppercase">Type</th>
                      <th className="text-left px-6 py-3 text-xs font-medium text-slate-500 uppercase">Database</th>
                      <th className="text-left px-6 py-3 text-xs font-medium text-slate-500 uppercase">Started</th>
                      <th className="text-left px-6 py-3 text-xs font-medium text-slate-500 uppercase">Completed</th>
                      <th className="text-left px-6 py-3 text-xs font-medium text-slate-500 uppercase">Size</th>
                      <th className="text-center px-6 py-3 text-xs font-medium text-slate-500 uppercase">Encrypted</th>
                      <th className="text-center px-6 py-3 text-xs font-medium text-slate-500 uppercase">Status</th>
                      <th className="text-center px-6 py-3 text-xs font-medium text-slate-500 uppercase">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {backups.map((backup) => (
                      <tr key={backup.id} className="hover:bg-slate-50 transition-colors">
                        <td className="px-6 py-4">
                          <div className="flex items-center gap-2">
                            <HardDrive className="w-4 h-4 text-slate-400" />
                            <span className="text-sm font-medium text-slate-900 capitalize">{backup.type}</span>
                          </div>
                        </td>
                        <td className="px-6 py-4 text-sm text-slate-600">{backup.database}</td>
                        <td className="px-6 py-4 text-sm text-slate-600">
                          {new Date(backup.startedAt).toLocaleString()}
                        </td>
                        <td className="px-6 py-4 text-sm text-slate-600">
                          {backup.completedAt ? new Date(backup.completedAt).toLocaleString() : '—'}
                        </td>
                        <td className="px-6 py-4 text-sm font-medium text-slate-900">{backup.size}</td>
                        <td className="px-6 py-4 text-center">
                          {backup.encrypted ? (
                            <Lock className="w-4 h-4 text-success-500 mx-auto" />
                          ) : (
                            <XCircle className="w-4 h-4 text-danger-500 mx-auto" />
                          )}
                        </td>
                        <td className="px-6 py-4 text-center">
                          <StatusBadge
                            label={backup.status.replace('_', ' ')}
                            variant={getBackupStatusVariant(backup.status)}
                          />
                        </td>
                        <td className="px-6 py-4 text-center">
                          {backup.status === 'completed' && (
                            <button className="inline-flex items-center gap-1 px-2.5 py-1 text-xs font-medium text-primary-600 bg-primary-50 rounded-md hover:bg-primary-100 transition-colors">
                              <RotateCcw className="w-3 h-3" />
                              Restore
                            </button>
                          )}
                          {backup.status === 'failed' && (
                            <button className="inline-flex items-center gap-1 px-2.5 py-1 text-xs font-medium text-danger-600 bg-danger-50 rounded-md hover:bg-danger-100 transition-colors">
                              <RefreshCw className="w-3 h-3" />
                              Retry
                            </button>
                          )}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Point-in-Time Recovery */}
            <div className="bg-white rounded-xl border border-slate-200 p-6">
              <div className="flex items-center gap-3 mb-4">
                <RotateCcw className="w-5 h-5 text-primary-500" />
                <h3 className="text-lg font-semibold text-slate-900">Point-in-Time Recovery</h3>
              </div>
              <p className="text-sm text-slate-500 mb-4">
                Restore your database to any point within the last 30 days with second-level precision.
              </p>
              <div className="flex items-end gap-4">
                <div className="flex-1 max-w-xs">
                  <label className="block text-sm font-medium text-slate-700 mb-1.5">Target Date & Time (UTC)</label>
                  <input
                    type="datetime-local"
                    className="w-full px-4 py-2.5 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary-500"
                    defaultValue="2026-05-12T03:00"
                  />
                </div>
                <div className="flex-1 max-w-xs">
                  <label className="block text-sm font-medium text-slate-700 mb-1.5">Target Database</label>
                  <select className="w-full px-4 py-2.5 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary-500">
                    <option>finflow-primary</option>
                    <option>finflow-replica-1</option>
                    <option>finflow-replica-2</option>
                  </select>
                </div>
                <button className="px-6 py-2.5 bg-warning-500 text-white rounded-lg text-sm font-medium hover:bg-warning-600 transition-colors flex items-center gap-2">
                  <RotateCcw className="w-4 h-4" />
                  Start Recovery
                </button>
              </div>
              <div className="mt-4 p-3 bg-warning-50 border border-warning-200 rounded-lg">
                <div className="flex items-start gap-2">
                  <AlertTriangle className="w-4 h-4 text-warning-600 mt-0.5" />
                  <p className="text-xs text-warning-700">
                    Point-in-time recovery will create a new database instance with the restored data.
                    The original database will not be modified. Recovery typically takes 15-45 minutes
                    depending on data volume.
                  </p>
                </div>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'integrity' && (
          <div className="space-y-6">
            {/* Integrity Summary */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              <div className="bg-white rounded-xl border border-slate-200 p-4">
                <div className="flex items-center gap-2 mb-2">
                  <Shield className="w-4 h-4 text-success-500" />
                  <p className="text-xs font-medium text-slate-500">Checksum Verification</p>
                </div>
                <p className="text-xl font-bold text-success-600">Passed</p>
                <p className="text-xs text-slate-400 mt-1">847 tables verified</p>
              </div>
              <div className="bg-white rounded-xl border border-slate-200 p-4">
                <div className="flex items-center gap-2 mb-2">
                  <ArrowRightLeft className="w-4 h-4 text-success-500" />
                  <p className="text-xs font-medium text-slate-500">Cross-Replica Sync</p>
                </div>
                <p className="text-xl font-bold text-success-600">99.96%</p>
                <p className="text-xs text-slate-400 mt-1">Data consistency</p>
              </div>
              <div className="bg-white rounded-xl border border-slate-200 p-4">
                <div className="flex items-center gap-2 mb-2">
                  <Activity className="w-4 h-4 text-warning-500" />
                  <p className="text-xs font-medium text-slate-500">Orphaned Records</p>
                </div>
                <p className="text-xl font-bold text-warning-600">2</p>
                <p className="text-xs text-slate-400 mt-1">Non-critical, cleanup scheduled</p>
              </div>
              <div className="bg-white rounded-xl border border-slate-200 p-4">
                <div className="flex items-center gap-2 mb-2">
                  <Clock className="w-4 h-4 text-primary-500" />
                  <p className="text-xs font-medium text-slate-500">Last Full Scan</p>
                </div>
                <p className="text-xl font-bold text-slate-900">36m ago</p>
                <p className="text-xs text-slate-400 mt-1">Duration: 31m 19s</p>
              </div>
            </div>

            {/* Integrity Checks Table */}
            <div className="bg-white rounded-xl border border-slate-200 p-6">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-semibold text-slate-900">Integrity Check Results</h3>
                <button className="flex items-center gap-2 px-4 py-2 bg-primary-600 text-white rounded-lg text-sm font-medium hover:bg-primary-700 transition-colors">
                  <RefreshCw className="w-4 h-4" />
                  Run All Checks
                </button>
              </div>
              <div className="space-y-3">
                {integrityChecks.map((check) => (
                  <div
                    key={check.id}
                    className={clsx(
                      'flex items-start gap-4 p-4 rounded-lg border',
                      check.status === 'passed'
                        ? 'bg-slate-50 border-slate-200'
                        : check.status === 'warning'
                        ? 'bg-warning-50 border-warning-200'
                        : 'bg-danger-50 border-danger-200'
                    )}
                  >
                    <div className="mt-0.5">
                      {check.status === 'passed' ? (
                        <CheckCircle2 className="w-5 h-5 text-success-500" />
                      ) : check.status === 'warning' ? (
                        <AlertTriangle className="w-5 h-5 text-warning-500" />
                      ) : (
                        <XCircle className="w-5 h-5 text-danger-500" />
                      )}
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center gap-2 flex-wrap">
                        <p className="text-sm font-semibold text-slate-900 capitalize">
                          {check.checkType.replace('_', ' ')} Verification
                        </p>
                        <span className="text-xs text-slate-400">&middot;</span>
                        <span className="text-xs text-slate-500">{check.database}</span>
                      </div>
                      <p className="text-sm text-slate-600 mt-1">{check.details}</p>
                      <div className="flex items-center gap-4 mt-2">
                        <span className="text-xs text-slate-400">
                          Last run: {new Date(check.lastRun).toLocaleString()}
                        </span>
                        <span className="text-xs text-slate-400">Duration: {check.duration}</span>
                      </div>
                    </div>
                    <StatusBadge
                      label={check.status.charAt(0).toUpperCase() + check.status.slice(1)}
                      variant={check.status === 'passed' ? 'success' : check.status === 'warning' ? 'warning' : 'danger'}
                    />
                  </div>
                ))}
              </div>
            </div>

            {/* Data Loss Prevention */}
            <div className="bg-white rounded-xl border border-slate-200 p-6">
              <div className="flex items-center gap-3 mb-4">
                <Shield className="w-5 h-5 text-primary-500" />
                <h3 className="text-lg font-semibold text-slate-900">Data Loss Prevention Strategy</h3>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {[
                  {
                    title: 'Synchronous Replication',
                    description: 'All writes confirmed by at least 2 nodes before acknowledgment. RPO: 0 (zero data loss)',
                    icon: <ArrowRightLeft className="w-5 h-5 text-primary-600" />,
                    status: 'Active',
                  },
                  {
                    title: 'Write-Ahead Logging (WAL)',
                    description: 'Continuous WAL archiving to S3 with 30-day retention for point-in-time recovery',
                    icon: <HardDrive className="w-5 h-5 text-primary-600" />,
                    status: 'Active',
                  },
                  {
                    title: 'Cross-Region Backup',
                    description: 'Encrypted backups replicated to 3 AWS regions (US, EU, APAC) with geo-redundancy',
                    icon: <Globe className="w-5 h-5 text-primary-600" />,
                    status: 'Active',
                  },
                  {
                    title: 'Immutable Audit Trail',
                    description: 'All financial transactions logged to append-only audit store with cryptographic verification',
                    icon: <Lock className="w-5 h-5 text-primary-600" />,
                    status: 'Active',
                  },
                ].map((strategy, idx) => (
                  <div key={idx} className="flex items-start gap-4 p-4 bg-slate-50 rounded-lg">
                    <div className="w-10 h-10 bg-primary-50 rounded-lg flex items-center justify-center flex-shrink-0">
                      {strategy.icon}
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center gap-2">
                        <p className="text-sm font-semibold text-slate-900">{strategy.title}</p>
                        <StatusBadge label={strategy.status} variant="success" />
                      </div>
                      <p className="text-sm text-slate-500 mt-1">{strategy.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Storage Distribution */}
            <div className="bg-white rounded-xl border border-slate-200 p-6">
              <h3 className="text-lg font-semibold text-slate-900 mb-4">Backup Storage Distribution</h3>
              <ResponsiveContainer width="100%" height={200}>
                <BarChart
                  data={[
                    { region: 'US East', full: 48, incremental: 12, snapshots: 48 },
                    { region: 'US West', full: 48, incremental: 8, snapshots: 48 },
                    { region: 'EU West', full: 48, incremental: 10, snapshots: 0 },
                    { region: 'AP Southeast', full: 48, incremental: 6, snapshots: 0 },
                  ]}
                >
                  <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" vertical={false} />
                  <XAxis dataKey="region" stroke="#94a3b8" fontSize={12} />
                  <YAxis stroke="#94a3b8" fontSize={12} unit=" GB" />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: '#fff',
                      border: '1px solid #e2e8f0',
                      borderRadius: '8px',
                      fontSize: '13px',
                    }}
                  />
                  <Bar dataKey="full" fill="#3b82f6" radius={[4, 4, 0, 0]} name="Full Backups" stackId="a" />
                  <Bar dataKey="incremental" fill="#10b981" radius={[0, 0, 0, 0]} name="Incremental" stackId="a" />
                  <Bar dataKey="snapshots" fill="#8b5cf6" radius={[4, 4, 0, 0]} name="Snapshots" stackId="a" />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
