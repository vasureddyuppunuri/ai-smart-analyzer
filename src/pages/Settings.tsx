import { useState } from 'react';
import Header from '../components/Header';
import {
  User,
  Building2,
  CreditCard,
  Bell,
  Shield,
  Plug,
  Globe,
  Moon,
  Sun,
  ChevronRight,
  Check,
} from 'lucide-react';
import { clsx } from 'clsx';

const tabs = [
  { id: 'profile', label: 'Profile', icon: User },
  { id: 'organization', label: 'Organization', icon: Building2 },
  { id: 'billing', label: 'Billing', icon: CreditCard },
  { id: 'notifications', label: 'Notifications', icon: Bell },
  { id: 'security', label: 'Security', icon: Shield },
  { id: 'integrations', label: 'Integrations', icon: Plug },
];

const integrations = [
  { name: 'Stripe', description: 'Payment processing and billing', connected: true, logo: '💳' },
  { name: 'QuickBooks', description: 'Accounting and bookkeeping', connected: true, logo: '📊' },
  { name: 'Plaid', description: 'Bank account aggregation', connected: true, logo: '🏦' },
  { name: 'Slack', description: 'Team notifications and alerts', connected: false, logo: '💬' },
  { name: 'Xero', description: 'Cloud accounting platform', connected: false, logo: '📒' },
  { name: 'Salesforce', description: 'CRM and client management', connected: false, logo: '☁️' },
];

export default function Settings() {
  const [activeTab, setActiveTab] = useState('profile');

  return (
    <div>
      <Header title="Settings" subtitle="Manage your account and preferences" />

      <div className="p-6">
        <div className="flex gap-6">
          {/* Tab Navigation */}
          <div className="w-56 flex-shrink-0">
            <nav className="space-y-1">
              {tabs.map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={clsx(
                    'w-full flex items-center gap-3 px-4 py-2.5 rounded-lg text-sm font-medium transition-colors',
                    activeTab === tab.id
                      ? 'bg-primary-50 text-primary-700'
                      : 'text-slate-600 hover:bg-slate-100'
                  )}
                >
                  <tab.icon className="w-4.5 h-4.5" />
                  {tab.label}
                </button>
              ))}
            </nav>
          </div>

          {/* Content Area */}
          <div className="flex-1 max-w-3xl">
            {activeTab === 'profile' && (
              <div className="space-y-6">
                <div className="bg-white rounded-xl border border-slate-200 p-6">
                  <h3 className="text-lg font-semibold text-slate-900 mb-6">Personal Information</h3>
                  <div className="flex items-center gap-6 mb-8">
                    <div className="w-20 h-20 bg-primary-100 rounded-full flex items-center justify-center">
                      <User className="w-10 h-10 text-primary-600" />
                    </div>
                    <div>
                      <button className="px-4 py-2 bg-primary-600 text-white rounded-lg text-sm font-medium hover:bg-primary-700 transition-colors">
                        Upload Photo
                      </button>
                      <p className="text-xs text-slate-400 mt-2">JPG, PNG up to 5MB</p>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-slate-700 mb-1.5">First Name</label>
                      <input
                        type="text"
                        defaultValue="Alex"
                        className="w-full px-4 py-2.5 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary-500"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-slate-700 mb-1.5">Last Name</label>
                      <input
                        type="text"
                        defaultValue="Morgan"
                        className="w-full px-4 py-2.5 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary-500"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-slate-700 mb-1.5">Email</label>
                      <input
                        type="email"
                        defaultValue="alex.morgan@finflow.com"
                        className="w-full px-4 py-2.5 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary-500"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-slate-700 mb-1.5">Role</label>
                      <input
                        type="text"
                        defaultValue="Chief Financial Officer"
                        className="w-full px-4 py-2.5 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary-500"
                      />
                    </div>
                    <div className="col-span-2">
                      <label className="block text-sm font-medium text-slate-700 mb-1.5">Phone</label>
                      <input
                        type="tel"
                        defaultValue="+1 (555) 123-4567"
                        className="w-full px-4 py-2.5 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary-500"
                      />
                    </div>
                  </div>

                  <div className="flex justify-end mt-6">
                    <button className="px-6 py-2.5 bg-primary-600 text-white rounded-lg text-sm font-medium hover:bg-primary-700 transition-colors">
                      Save Changes
                    </button>
                  </div>
                </div>

                <div className="bg-white rounded-xl border border-slate-200 p-6">
                  <h3 className="text-lg font-semibold text-slate-900 mb-4">Preferences</h3>
                  <div className="space-y-4">
                    <div className="flex items-center justify-between py-3 border-b border-slate-100">
                      <div className="flex items-center gap-3">
                        <Globe className="w-5 h-5 text-slate-400" />
                        <div>
                          <p className="text-sm font-medium text-slate-700">Language</p>
                          <p className="text-xs text-slate-400">Display language</p>
                        </div>
                      </div>
                      <select className="px-3 py-1.5 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary-500">
                        <option>English (US)</option>
                        <option>Spanish</option>
                        <option>French</option>
                        <option>German</option>
                      </select>
                    </div>

                    <div className="flex items-center justify-between py-3 border-b border-slate-100">
                      <div className="flex items-center gap-3">
                        <CreditCard className="w-5 h-5 text-slate-400" />
                        <div>
                          <p className="text-sm font-medium text-slate-700">Currency</p>
                          <p className="text-xs text-slate-400">Default display currency</p>
                        </div>
                      </div>
                      <select className="px-3 py-1.5 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary-500">
                        <option>USD ($)</option>
                        <option>EUR (&euro;)</option>
                        <option>GBP (&pound;)</option>
                        <option>JPY (&yen;)</option>
                      </select>
                    </div>

                    <div className="flex items-center justify-between py-3">
                      <div className="flex items-center gap-3">
                        <Moon className="w-5 h-5 text-slate-400" />
                        <div>
                          <p className="text-sm font-medium text-slate-700">Theme</p>
                          <p className="text-xs text-slate-400">Interface appearance</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-1 bg-slate-100 rounded-lg p-1">
                        <button className="px-3 py-1.5 bg-white text-slate-900 rounded-md text-xs font-medium shadow-sm flex items-center gap-1.5">
                          <Sun className="w-3.5 h-3.5" />
                          Light
                        </button>
                        <button className="px-3 py-1.5 text-slate-500 rounded-md text-xs font-medium flex items-center gap-1.5">
                          <Moon className="w-3.5 h-3.5" />
                          Dark
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'organization' && (
              <div className="bg-white rounded-xl border border-slate-200 p-6">
                <h3 className="text-lg font-semibold text-slate-900 mb-6">Organization Details</h3>
                <div className="grid grid-cols-2 gap-4">
                  <div className="col-span-2">
                    <label className="block text-sm font-medium text-slate-700 mb-1.5">Company Name</label>
                    <input
                      type="text"
                      defaultValue="FinFlow Technologies Inc."
                      className="w-full px-4 py-2.5 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary-500"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1.5">Industry</label>
                    <select className="w-full px-4 py-2.5 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary-500">
                      <option>Financial Technology</option>
                      <option>Banking</option>
                      <option>Insurance</option>
                      <option>Investment</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1.5">Company Size</label>
                    <select className="w-full px-4 py-2.5 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary-500">
                      <option>51-200 employees</option>
                      <option>1-10 employees</option>
                      <option>11-50 employees</option>
                      <option>201-500 employees</option>
                      <option>500+ employees</option>
                    </select>
                  </div>
                  <div className="col-span-2">
                    <label className="block text-sm font-medium text-slate-700 mb-1.5">Address</label>
                    <input
                      type="text"
                      defaultValue="100 Financial District, Suite 2400"
                      className="w-full px-4 py-2.5 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary-500"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1.5">City</label>
                    <input
                      type="text"
                      defaultValue="San Francisco"
                      className="w-full px-4 py-2.5 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary-500"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1.5">Country</label>
                    <input
                      type="text"
                      defaultValue="United States"
                      className="w-full px-4 py-2.5 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary-500"
                    />
                  </div>
                </div>
                <div className="flex justify-end mt-6">
                  <button className="px-6 py-2.5 bg-primary-600 text-white rounded-lg text-sm font-medium hover:bg-primary-700 transition-colors">
                    Save Changes
                  </button>
                </div>
              </div>
            )}

            {activeTab === 'integrations' && (
              <div className="bg-white rounded-xl border border-slate-200 p-6">
                <h3 className="text-lg font-semibold text-slate-900 mb-2">Integrations</h3>
                <p className="text-sm text-slate-500 mb-6">Connect your financial tools and services</p>
                <div className="space-y-4">
                  {integrations.map((integration) => (
                    <div
                      key={integration.name}
                      className="flex items-center justify-between p-4 bg-slate-50 rounded-lg hover:bg-slate-100 transition-colors"
                    >
                      <div className="flex items-center gap-4">
                        <div className="w-12 h-12 bg-white rounded-xl border border-slate-200 flex items-center justify-center text-2xl">
                          {integration.logo}
                        </div>
                        <div>
                          <p className="text-sm font-semibold text-slate-900">{integration.name}</p>
                          <p className="text-sm text-slate-500">{integration.description}</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-3">
                        {integration.connected ? (
                          <>
                            <span className="flex items-center gap-1.5 text-sm text-success-600 font-medium">
                              <Check className="w-4 h-4" />
                              Connected
                            </span>
                            <button className="px-3 py-1.5 border border-slate-200 text-slate-600 rounded-lg text-sm hover:bg-white transition-colors">
                              Configure
                            </button>
                          </>
                        ) : (
                          <button className="px-4 py-2 bg-primary-600 text-white rounded-lg text-sm font-medium hover:bg-primary-700 transition-colors">
                            Connect
                          </button>
                        )}
                        <ChevronRight className="w-4 h-4 text-slate-400" />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {activeTab === 'billing' && (
              <div className="space-y-6">
                <div className="bg-gradient-to-r from-primary-600 to-primary-800 rounded-xl p-6 text-white">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-primary-200 text-sm">Current Plan</p>
                      <p className="text-2xl font-bold mt-1">Enterprise</p>
                      <p className="text-primary-200 text-sm mt-1">$499/month &middot; Billed annually</p>
                    </div>
                    <button className="px-4 py-2 bg-white/20 text-white rounded-lg text-sm font-medium hover:bg-white/30 transition-colors">
                      Manage Plan
                    </button>
                  </div>
                </div>
                <div className="bg-white rounded-xl border border-slate-200 p-6">
                  <h3 className="text-lg font-semibold text-slate-900 mb-4">Usage This Month</h3>
                  <div className="space-y-4">
                    {[
                      { label: 'API Calls', used: 847000, limit: 1000000 },
                      { label: 'Connected Accounts', used: 4, limit: 25 },
                      { label: 'Team Members', used: 8, limit: 50 },
                      { label: 'Data Storage', used: 2.4, limit: 10, unit: 'GB' },
                    ].map((item) => (
                      <div key={item.label}>
                        <div className="flex items-center justify-between mb-1.5">
                          <span className="text-sm text-slate-600">{item.label}</span>
                          <span className="text-sm font-medium text-slate-900">
                            {typeof item.used === 'number' && item.used > 1000
                              ? `${(item.used / 1000).toFixed(0)}K`
                              : item.used}
                            {item.unit ? item.unit : ''} / {typeof item.limit === 'number' && item.limit >= 1000000
                              ? `${(item.limit / 1000000).toFixed(0)}M`
                              : item.limit}
                            {item.unit ? item.unit : ''}
                          </span>
                        </div>
                        <div className="w-full bg-slate-100 rounded-full h-2">
                          <div
                            className="bg-primary-500 h-2 rounded-full transition-all"
                            style={{
                              width: `${Math.min((item.used / item.limit) * 100, 100)}%`,
                            }}
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'notifications' && (
              <div className="bg-white rounded-xl border border-slate-200 p-6">
                <h3 className="text-lg font-semibold text-slate-900 mb-6">Notification Preferences</h3>
                <div className="space-y-6">
                  {[
                    {
                      title: 'Transaction Alerts',
                      description: 'Get notified for transactions above threshold',
                      email: true,
                      push: true,
                    },
                    {
                      title: 'Invoice Updates',
                      description: 'Notifications when invoices are paid or overdue',
                      email: true,
                      push: false,
                    },
                    {
                      title: 'Compliance Warnings',
                      description: 'Alerts for compliance check failures',
                      email: true,
                      push: true,
                    },
                    {
                      title: 'Cash Flow Forecasts',
                      description: 'Weekly forecast summary reports',
                      email: true,
                      push: false,
                    },
                    {
                      title: 'Security Alerts',
                      description: 'Login attempts and security events',
                      email: true,
                      push: true,
                    },
                  ].map((pref, idx) => (
                    <div key={idx} className="flex items-center justify-between py-3 border-b border-slate-100 last:border-0">
                      <div>
                        <p className="text-sm font-medium text-slate-700">{pref.title}</p>
                        <p className="text-xs text-slate-400 mt-0.5">{pref.description}</p>
                      </div>
                      <div className="flex items-center gap-6">
                        <label className="flex items-center gap-2 cursor-pointer">
                          <input
                            type="checkbox"
                            defaultChecked={pref.email}
                            className="w-4 h-4 text-primary-600 border-slate-300 rounded focus:ring-primary-500"
                          />
                          <span className="text-xs text-slate-500">Email</span>
                        </label>
                        <label className="flex items-center gap-2 cursor-pointer">
                          <input
                            type="checkbox"
                            defaultChecked={pref.push}
                            className="w-4 h-4 text-primary-600 border-slate-300 rounded focus:ring-primary-500"
                          />
                          <span className="text-xs text-slate-500">Push</span>
                        </label>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {activeTab === 'security' && (
              <div className="space-y-6">
                <div className="bg-white rounded-xl border border-slate-200 p-6">
                  <h3 className="text-lg font-semibold text-slate-900 mb-6">Security Settings</h3>
                  <div className="space-y-4">
                    <div className="flex items-center justify-between p-4 bg-slate-50 rounded-lg">
                      <div>
                        <p className="text-sm font-medium text-slate-700">Two-Factor Authentication</p>
                        <p className="text-xs text-slate-400 mt-0.5">Add an extra layer of security</p>
                      </div>
                      <div className="flex items-center gap-2">
                        <span className="flex items-center gap-1.5 text-sm text-success-600 font-medium">
                          <Check className="w-4 h-4" />
                          Enabled
                        </span>
                      </div>
                    </div>
                    <div className="flex items-center justify-between p-4 bg-slate-50 rounded-lg">
                      <div>
                        <p className="text-sm font-medium text-slate-700">Password</p>
                        <p className="text-xs text-slate-400 mt-0.5">Last changed 30 days ago</p>
                      </div>
                      <button className="px-4 py-2 border border-slate-200 text-slate-600 rounded-lg text-sm hover:bg-white transition-colors">
                        Change Password
                      </button>
                    </div>
                    <div className="flex items-center justify-between p-4 bg-slate-50 rounded-lg">
                      <div>
                        <p className="text-sm font-medium text-slate-700">Active Sessions</p>
                        <p className="text-xs text-slate-400 mt-0.5">3 active sessions across devices</p>
                      </div>
                      <button className="px-4 py-2 border border-slate-200 text-slate-600 rounded-lg text-sm hover:bg-white transition-colors">
                        Manage Sessions
                      </button>
                    </div>
                    <div className="flex items-center justify-between p-4 bg-slate-50 rounded-lg">
                      <div>
                        <p className="text-sm font-medium text-slate-700">API Keys</p>
                        <p className="text-xs text-slate-400 mt-0.5">2 active API keys</p>
                      </div>
                      <button className="px-4 py-2 border border-slate-200 text-slate-600 rounded-lg text-sm hover:bg-white transition-colors">
                        Manage Keys
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
