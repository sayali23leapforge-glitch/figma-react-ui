import { useState } from "react";
import { Link } from "react-router";
import { Settings, Mail, Webhook, Key, Palette, Server, RotateCw, Send, CheckCircle } from "lucide-react";

export function EmailConfiguration() {
  const [smtpHost, setSmtpHost] = useState("smtp.gmail.com");
  const [smtpPort, setSmtpPort] = useState("587");
  const [smtpUsername, setSmtpUsername] = useState("noreply@karnovate.com");
  const[smtpPassword, setSmtpPassword] = useState("••••••••••••");
  const [fromEmail, setFromEmail] = useState("noreply@karnovate.com");
  const [fromName, setFromName] = useState("Karnovate System");
  const [sslEnabled, setSslEnabled] = useState(true);
  const [connectionSuccess, setConnectionSuccess] = useState(true);

  return (
    <div className="flex min-h-screen bg-gray-50">
      {/* Sidebar */}
      <div className="w-64 bg-slate-800 text-white flex flex-col">
        {/* Header */}
        <div className="p-4 border-b border-slate-700">
          <div className="flex items-center gap-2 mb-4">
            <div className="w-10 h-10 bg-orange-500 rounded-lg flex items-center justify-center">
              <span className="text-xl">K</span>
            </div>
            <div>
              <h1 className="font-semibold">Karnovate</h1>
              <p className="text-xs text-slate-400">Enterprise Suite</p>
            </div>
          </div>
          <div className="flex items-center gap-2 px-3 py-1 bg-green-900 rounded text-xs">
            <span className="w-2 h-2 bg-green-400 rounded-full"></span>
            Production
          </div>
        </div>

        {/* User Info */}
        <div className="p-4 border-b border-slate-700">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-orange-500 rounded-full flex items-center justify-center">
              <span className="text-sm">IA</span>
            </div>
            <div className="flex-1">
              <p className="text-sm font-medium">IAM Admin</p>
              <p className="text-xs text-slate-400">Identity & Access</p>
            </div>
          </div>
        </div>

        {/* Navigation */}
        <nav className="flex-1 p-4">
          <div className="mb-6">
            <Link to="/karnovate" className="flex items-center gap-3 px-3 py-2 text-slate-300 hover:bg-slate-700 rounded">
              <span className="text-sm">Dashboard</span>
              <span className="ml-auto bg-slate-700 text-xs px-2 py-0.5 rounded">12</span>
            </Link>
          </div>

          <div className="mb-6">
            <h3 className="text-xs font-semibold text-slate-500 uppercase mb-2 px-3">Core Management</h3>
            <Link to="/karnovate/tenants" className="flex items-center gap-3 px-3 py-2 text-slate-300 hover:bg-slate-700 rounded mb-1">
              <span className="text-sm">Tenants</span>
              <span className="ml-auto bg-slate-700 text-xs px-2 py-0.5 rounded">8</span>
            </Link>
            <Link to="/karnovate/users" className="flex items-center gap-3 px-3 py-2 text-slate-300 hover:bg-slate-700 rounded mb-1">
              <span className="text-sm">Users</span>
              <span className="ml-auto bg-slate-700 text-xs px-2 py-0.5 rounded">247</span>
            </Link>
          </div>

          <div className="mb-6">
            <h3 className="text-xs font-semibold text-slate-500 uppercase mb-2 px-3">Security</h3>
            <Link to="/karnovate/security-policies-overview" className="flex items-center gap-3 px-3 py-2 text-slate-300 hover:bg-slate-700 rounded mb-1">
              <span className="text-sm">Security Policies</span>
            </Link>
            <Link to="/karnovate/audit-history" className="flex items-center gap-3 px-3 py-2 text-slate-300 hover:bg-slate-700 rounded">
              <span className="text-sm">Audit Logs</span>
              <span className="ml-auto w-2 h-2 bg-red-500 rounded-full"></span>
            </Link>
          </div>

          <div className="mb-6">
            <h3 className="text-xs font-semibold text-slate-500 uppercase mb-2 px-3">Analytics</h3>
            <Link to="/karnovate/reports-analytics" className="flex items-center gap-3 px-3 py-2 text-slate-300 hover:bg-slate-700 rounded mb-1">
              <span className="text-sm">Reports</span>
            </Link>
            <button className="w-full flex items-center gap-3 px-3 py-2 text-slate-300 hover:bg-slate-700 rounded">
              <span className="text-sm">Alerts</span>
              <span className="ml-auto bg-red-600 text-xs px-2 py-0.5 rounded">3</span>
            </button>
          </div>

          <div className="bg-slate-700 rounded-lg p-3">
            <button className="w-full flex items-center gap-3 text-slate-300 hover:text-white">
              <Settings className="w-4 h-4" />
              <span className="text-sm">Advanced Settings</span>
            </button>
          </div>
        </nav>

        {/* Footer */}
        <div className="p-4 border-t border-slate-700">
          <div className="flex items-center gap-3 px-3 py-2">
            <img src="https://i.pravatar.cc/150?img=12" alt="Michael Chen" className="w-8 h-8 rounded-full" />
            <div className="flex-1">
              <p className="text-sm font-medium">Michael Chen</p>
              <p className="text-xs text-slate-400">Super Admin</p>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1">
        {/* Header */}
        <div className="bg-white border-b border-gray-200 px-8 py-6">
          <h1 className="text-2xl font-semibold text-gray-900 mb-2">System Settings</h1>
          <div className="flex items-center gap-2 text-sm text-gray-500">
            <Link to="/karnovate" className="hover:text-blue-600">Home</Link>
            <span>/</span>
            <span>IAM</span>
            <span>/</span>
            <span className="text-gray-900">System Settings</span>
          </div>
        </div>

        <div className="flex">
          {/* Settings Sidebar */}
          <div className="w-80 bg-white border-r border-gray-200 p-6">
            <div className="mb-6">
              <h3 className="text-sm font-semibold text-gray-900 mb-4">Configuration</h3>
              <p className="text-sm text-gray-600">Manage system-wide settings</p>
            </div>

            <nav className="space-y-1">
              <Link to="/karnovate/settings-page" className="flex items-center gap-3 px-3 py-2 text-gray-700 hover:bg-gray-100 rounded">
                <Settings className="w-4 h-4" />
                <span className="text-sm">General Settings</span>
              </Link>
              <Link to="/karnovate/email-configuration" className="flex items-center gap-3 px-3 py-2 bg-blue-50 text-blue-600 rounded">
                <Mail className="w-4 h-4" />
                <span className="text-sm font-medium">Email Configuration</span>
              </Link>
              <button className="w-full flex items-center gap-3 px-3 py-2 text-gray-700 hover:bg-gray-100 rounded">
                <Webhook className="w-4 h-4" />
                <span className="text-sm">Webhooks</span>
              </button>
              <Link to="/karnovate/system-settings-api-keys" className="flex items-center gap-3 px-3 py-2 text-gray-700 hover:bg-gray-100 rounded">
                <Key className="w-4 h-4" />
                <span className="text-sm">API Keys</span>
              </Link>
              <Link to="/karnovate/branding-configuration" className="flex items-center gap-3 px-3 py-2 text-gray-700 hover:bg-gray-100 rounded">
                <Palette className="w-4 h-4" />
                <span className="text-sm">Branding Settings</span>
              </Link>
              <button className="w-full flex items-center gap-3 px-3 py-2 text-gray-700 hover:bg-gray-100 rounded">
                <Server className="w-4 h-4" />
                <span className="text-sm">Environment</span>
              </button>
            </nav>
          </div>

          {/* Content Area */}
          <div className="flex-1 p-8">
            <div className="mb-6 flex items-center justify-between">
              <div>
                <h2 className="text-xl font-semibold text-gray-900 mb-1">Email Configuration</h2>
                <p className="text-sm text-gray-600">Configure email server settings and templates</p>
              </div>
              <div className="flex items-center gap-3">
                <button className="flex items-center gap-2 px-4 py-2 text-gray-700 hover:bg-gray-100 rounded-lg">
                  <RotateCw className="w-4 h-4" />
                  Change History
                </button>
                <button className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700">
                  Save All Changes
                </button>
              </div>
            </div>

            <div className="text-sm text-gray-500 mb-6">
              Last updated: Dec 28, 2024 at 3:42 PM
            </div>

            <div className="bg-white border border-gray-200 rounded-lg p-6">
              {/* SMTP Settings */}
              <div className="grid grid-cols-2 gap-6 mb-6">
                <div>
                  <label className="text-sm font-medium text-gray-900 block mb-2">SMTP Host</label>
                  <input
                    type="text"
                    value={smtpHost}
                    onChange={(e) => setSmtpHost(e.target.value)}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>
                <div>
                  <label className="text-sm font-medium text-gray-900 block mb-2">SMTP Port</label>
                  <input
                    type="text"
                    value={smtpPort}
                    onChange={(e) => setSmtpPort(e.target.value)}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-6 mb-6">
                <div>
                  <label className="text-sm font-medium text-gray-900 block mb-2">SMTP Username</label>
                  <input
                    type="text"
                    value={smtpUsername}
                    onChange={(e) => setSmtpUsername(e.target.value)}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>
                <div>
                  <label className="text-sm font-medium text-gray-900 block mb-2">SMTP Password</label>
                  <input
                    type="password"
                    value={smtpPassword}
                    onChange={(e) => setSmtpPassword(e.target.value)}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-6 mb-6">
                <div>
                  <label className="text-sm font-medium text-gray-900 block mb-2">From Email Address</label>
                  <input
                    type="email"
                    value={fromEmail}
                    onChange={(e) => setFromEmail(e.target.value)}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>
                <div>
                  <label className="text-sm font-medium text-gray-900 block mb-2">From Display Name</label>
                  <input
                    type="text"
                    value={fromName}
                    onChange={(e) => setFromName(e.target.value)}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>
              </div>

              {/* SSL/TLS Toggle */}
              <div className="mb-6">
                <label className="text-sm font-medium text-gray-900 block mb-2">Enable SSL/TLS</label>
                <label className="relative inline-flex items-center cursor-pointer">
                  <input
                    type="checkbox"
                    checked={sslEnabled}
                    onChange={(e) => setSslEnabled(e.target.checked)}
                    className="sr-only peer"
                  />
                  <div className="w-14 h-7 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-0.5 after:left-[4px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-6 after:w-6 after:transition-all peer-checked:bg-blue-600"></div>
                </label>
              </div>

              {/* Test Connection */}
              <div className="mb-6">
                <label className="text-sm font-medium text-gray-900 block mb-2">Test Connection</label>
                <button className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700">
                  <Send className="w-4 h-4" />
                  Send Test Email
                </button>
              </div>

              {/* Connection Status */}
              {connectionSuccess && (
                <div className="bg-green-50 border border-green-200 rounded-lg p-4">
                  <div className="flex items-center gap-3">
                    <CheckCircle className="w-5 h-5 text-green-600" />
                    <div>
                      <h4 className="font-semibold text-green-900">Connected Successfully</h4>
                      <p className="text-sm text-green-700">Last test: Dec 28, 2024 at 3:35 PM</p>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
