import { useState } from "react";
import { Link } from "react-router";
import { Key, Copy, Eye, Trash2, RotateCw, Settings, Mail, Webhook, Palette, Server } from "lucide-react";

export function SystemSettingsAPIKeys() {
  const [showKey, setShowKey] = useState<{ [key: string]: boolean }>({});

  const apiKeys = [
    {
      id: "1",
      name: "Production API Key",
      key: "ak_prod_************************7g3b",
      status: "Active",
      permissions: ["read", "write", "admin"],
      created: "Feb 15, 2024",
      lastUsed: "Dec 28, 2024 at 9:42 PM",
      requests: "1,247 requests today",
    },
    {
      id: "2",
      name: "Development API Key",
      key: "ak_dev_************************3c8f",
      status: "Active",
      permissions: ["read", "write"],
      created: "Jan 10, 2024",
      lastUsed: "Dec 28, 2024 at 8:15 PM",
      requests: "",
    },
  ];

  const toggleKeyVisibility = (id: string) => {
    setShowKey(prev => ({ ...prev, [id]: !prev[id] }));
  };

  const copyToClipboard = (key: string) => {
    navigator.clipboard.writeText(key);
  };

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
            <div className="mb-1">
              <button className="w-full flex items-center gap-3 px-3 py-2 text-slate-300 hover:bg-slate-700 rounded">
                <span className="text-sm">Roles & Permissions</span>
              </button>
            </div>
            <Link to="/karnovate/products-apps-grid-view" className="flex items-center gap-3 px-3 py-2 text-slate-300 hover:bg-slate-700 rounded">
              <span className="text-sm">Products & Apps</span>
            </Link>
          </div>

          <div className="mb-6">
            <h3 className="text-xs font-semibold text-slate-500 uppercase mb-2 px-3">Security</h3>
            <Link to="/karnovate/security-policies-overview" className="flex items-center gap-3 px-3 py-2 text-slate-300 hover:bg-slate-700 rounded mb-1">
              <span className="text-sm">Security Policies</span>
            </Link>
            <Link to="/karnovate/view-sessions-main" className="flex items-center gap-3 px-3 py-2 text-slate-300 hover:bg-slate-700 rounded mb-1">
              <span className="text-sm">Sessions & Tokens</span>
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
        <div className="p-4 border-t border-slate-700 space-y-2">
          <button className="w-full flex items-center gap-3 px-3 py-2 text-slate-300 hover:bg-slate-700 rounded text-sm">
            Help Center
          </button>
          <button className="w-full flex items-center gap-3 px-3 py-2 text-slate-300 hover:bg-slate-700 rounded text-sm">
            Documentation
          </button>
          <button className="w-full flex items-center gap-3 px-3 py-2 text-slate-300 hover:bg-slate-700 rounded text-sm">
            Support
          </button>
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
              <Link to="/karnovate/system-settings-email-configuration" className="flex items-center gap-3 px-3 py-2 text-gray-700 hover:bg-gray-100 rounded">
                <Mail className="w-4 h-4" />
                <span className="text-sm">Email Configuration</span>
              </Link>
              <button className="w-full flex items-center gap-3 px-3 py-2 text-gray-700 hover:bg-gray-100 rounded">
                <Webhook className="w-4 h-4" />
                <span className="text-sm">Webhooks</span>
              </button>
              <Link to="/karnovate/system-settings-api-keys" className="flex items-center gap-3 px-3 py-2 bg-blue-50 text-blue-600 rounded">
                <Key className="w-4 h-4" />
                <span className="text-sm font-medium">API Keys</span>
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
                <h2 className="text-xl font-semibold text-gray-900 mb-1">API Key Management</h2>
                <p className="text-sm text-gray-600">Secure access to system resources</p>
              </div>
              <div className="flex items-center gap-3">
                <button className="flex items-center gap-2 px-4 py-2 text-gray-700 hover:bg-gray-100 rounded-lg">
                  <RotateCw className="w-4 h-4" />
                  Change History
                </button>
                <button className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700">
                  <Key className="w-4 h-4" />
                  Generate Key
                </button>
              </div>
            </div>

            <div className="text-sm text-gray-500 mb-6">
              Last updated: Dec 28, 2024 at 4:15 PM
            </div>

            <div className="space-y-4">
              {apiKeys.map((apiKey) => (
                <div key={apiKey.id} className="bg-white border border-gray-200 rounded-lg p-6">
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex items-center gap-3">
                      <div className={`w-3 h-3 rounded-full ${apiKey.status === "Active" ? "bg-green-500" : "bg-gray-400"}`}></div>
                      <div>
                        <h3 className="font-semibold text-gray-900">{apiKey.name}</h3>
                        <span className={`inline-flex items-center px-2 py-0.5 rounded text-xs font-medium mt-1 ${
                          apiKey.status === "Active" ? "bg-green-100 text-green-700" : "bg-gray-100 text-gray-700"
                        }`}>
                          {apiKey.status}
                        </span>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => copyToClipboard(apiKey.key)}
                        className="p-2 hover:bg-gray-100 rounded"
                        title="Copy"
                      >
                        <Copy className="w-4 h-4 text-gray-600" />
                      </button>
                      <button
                        onClick={() => toggleKeyVisibility(apiKey.id)}
                        className="p-2 hover:bg-gray-100 rounded"
                        title="Show/Hide"
                      >
                        <Eye className="w-4 h-4 text-gray-600" />
                      </button>
                      <button className="p-2 hover:bg-gray-100 rounded" title="Delete">
                        <Trash2 className="w-4 h-4 text-gray-600" />
                      </button>
                    </div>
                  </div>

                  <div className="mb-4">
                    <label className="text-sm text-gray-600 block mb-2">API Key</label>
                    <div className="bg-gray-50 border border-gray-200 rounded px-4 py-2 font-mono text-sm">
                      {showKey[apiKey.id] ? apiKey.key.replace(/\*/g, "x") : apiKey.key}
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="text-sm text-gray-600 block mb-1">Permissions</label>
                      <div className="flex gap-2">
                        {apiKey.permissions.map((perm) => (
                          <span key={perm} className="inline-flex items-center px-2 py-0.5 rounded text-xs font-medium bg-blue-100 text-blue-700">
                            {perm}
                          </span>
                        ))}
                      </div>
                    </div>
                    <div>
                      <label className="text-sm text-gray-600 block mb-1">Created</label>
                      <p className="text-sm text-gray-900">{apiKey.created} | Last used: {apiKey.lastUsed}</p>
                    </div>
                  </div>

                  {apiKey.requests && (
                    <div className="mt-4 pt-4 border-t border-gray-200">
                      <p className="text-sm text-gray-600">{apiKey.requests}</p>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
