import { useState } from "react";
import { Link } from "react-router";
import { 
  Key, Copy, Eye, EyeOff, Trash2, RotateCw, Settings, Mail, 
  Webhook, Palette, Server, ChevronDown, HelpCircle, FileText, Headphones 
} from "lucide-react";

interface APIKey {
  id: string;
  name: string;
  key: string;
  fullKey: string;
  status: "Active" | "Inactive";
  permissions: string[];
  created: string;
  lastUsed: string;
  requests: string;
  environment: "Production" | "Development";
}

export function SystemSettingsAPIKeysMain() {
  const [showKey, setShowKey] = useState<{ [key: string]: boolean }>({});

  const apiKeys: APIKey[] = [
    {
      id: "1",
      name: "Production API Key",
      key: "ak_prod_************************7g3b",
      fullKey: "ak_prod_a8b9c7d6e5f4g3h2i1j0k9l8m7n6o5p7g3b",
      status: "Active",
      permissions: ["read", "write", "admin"],
      created: "Feb 15, 2024",
      lastUsed: "Dec 28, 2024 at 9:42 PM",
      requests: "1,247 requests today",
      environment: "Production",
    },
    {
      id: "2",
      name: "Development API Key",
      key: "ak_dev_************************3c8f",
      fullKey: "ak_dev_z9y8x7w6v5u4t3s2r1q0p9o8n7m6l5k3c8f",
      status: "Active",
      permissions: ["read", "write"],
      created: "Jan 10, 2024",
      lastUsed: "Dec 28, 2024 at 8:15 PM",
      requests: "",
      environment: "Development",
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
              <p className="text-xs text-gray-400">Enterprise Suite</p>
            </div>
          </div>
          
          <div className="flex items-center gap-2 px-3 py-2 bg-green-500/20 rounded-md">
            <div className="w-2 h-2 bg-green-500 rounded-full"></div>
            <span className="text-sm text-green-400">Production</span>
          </div>
        </div>

        {/* User Section */}
        <div className="p-4 border-b border-slate-700">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 bg-orange-500 rounded-full flex items-center justify-center">
              <span className="text-sm">IA</span>
            </div>
            <div className="flex-1">
              <p className="text-sm font-medium">IAM Admin</p>
              <p className="text-xs text-gray-400">Identity & Access</p>
            </div>
            <ChevronDown className="w-4 h-4 text-gray-400" />
          </div>
        </div>

        {/* Navigation */}
        <nav className="flex-1 py-4">
          <Link to="/karnovate" className="flex items-center gap-3 px-4 py-2.5 text-gray-300 hover:bg-slate-700">
            <Settings className="w-5 h-5" />
            <span>Dashboard</span>
            <span className="ml-auto text-xs bg-blue-600 px-2 py-0.5 rounded-full">12</span>
          </Link>

          <div className="mt-6 px-4 text-xs font-semibold text-gray-500 mb-2">CORE MANAGEMENT</div>
          
          <Link to="/karnovate/tenants" className="flex items-center gap-3 px-4 py-2.5 text-gray-300 hover:bg-slate-700">
            <Server className="w-5 h-5" />
            <span>Tenants</span>
            <span className="ml-auto text-xs bg-gray-700 px-2 py-0.5 rounded-full">8</span>
          </Link>

          <Link to="/karnovate/users" className="flex items-center gap-3 px-4 py-2.5 text-gray-300 hover:bg-slate-700">
            <Settings className="w-5 h-5" />
            <span>Users</span>
            <span className="ml-auto text-xs bg-gray-700 px-2 py-0.5 rounded-full">247</span>
          </Link>

          <div className="mt-2">
            <Link to="/karnovate/roles" className="flex items-center gap-3 px-4 py-2.5 text-gray-300 hover:bg-slate-700">
              <Settings className="w-5 h-5" />
              <span>Roles & Permissions</span>
              <ChevronDown className="w-4 h-4 ml-auto" />
            </Link>
            <div className="ml-8 mt-1">
              <Link to="/karnovate/roles/management" className="block px-4 py-2 text-sm text-gray-400 hover:text-white">
                Role Management
              </Link>
              <Link to="/karnovate/roles/permissions" className="block px-4 py-2 text-sm text-gray-400 hover:text-white">
                Permission Matrix
              </Link>
              <Link to="/karnovate/roles/access-policies" className="block px-4 py-2 text-sm text-gray-400 hover:text-white">
                Access Policies
              </Link>
            </div>
          </div>

          <Link to="/karnovate/products" className="flex items-center gap-3 px-4 py-2.5 text-gray-300 hover:bg-slate-700">
            <Settings className="w-5 h-5" />
            <span>Products & Apps</span>
          </Link>

          <div className="mt-6 px-4 text-xs font-semibold text-gray-500 mb-2">SECURITY</div>

          <Link to="/karnovate/security/policies" className="flex items-center gap-3 px-4 py-2.5 text-gray-300 hover:bg-slate-700">
            <Settings className="w-5 h-5" />
            <span>Security Policies</span>
          </Link>

          <Link to="/karnovate/security/sessions" className="flex items-center gap-3 px-4 py-2.5 text-gray-300 hover:bg-slate-700">
            <Settings className="w-5 h-5" />
            <span>Sessions & Tokens</span>
          </Link>

          <Link to="/karnovate/audit-logs" className="flex items-center gap-3 px-4 py-2.5 text-gray-300 hover:bg-slate-700">
            <Settings className="w-5 h-5" />
            <span>Audit Logs</span>
            <div className="w-2 h-2 bg-red-500 rounded-full ml-auto"></div>
          </Link>

          <div className="mt-6 px-4 text-xs font-semibold text-gray-500 mb-2">ANALYTICS</div>

          <Link to="/karnovate/reports" className="flex items-center gap-3 px-4 py-2.5 text-gray-300 hover:bg-slate-700">
            <Settings className="w-5 h-5" />
            <span>Reports</span>
          </Link>

          <Link to="/karnovate/alerts" className="flex items-center gap-3 px-4 py-2.5 text-gray-300 hover:bg-slate-700">
            <Settings className="w-5 h-5" />
            <span>Alerts</span>
            <span className="ml-auto text-xs bg-red-600 px-2 py-0.5 rounded-full">3</span>
          </Link>

          <Link to="/karnovate/settings" className="flex items-center gap-3 px-4 py-2.5 bg-slate-700 text-white border-l-4 border-orange-500">
            <Settings className="w-5 h-5" />
            <span>Advanced Settings</span>
          </Link>
        </nav>

        {/* Footer Links */}
        <div className="border-t border-slate-700 py-4">
          <Link to="/help" className="flex items-center gap-3 px-4 py-2.5 text-gray-300 hover:bg-slate-700">
            <HelpCircle className="w-5 h-5" />
            <span>Help Center</span>
          </Link>
          <Link to="/docs" className="flex items-center gap-3 px-4 py-2.5 text-gray-300 hover:bg-slate-700">
            <FileText className="w-5 h-5" />
            <span>Documentation</span>
          </Link>
          <Link to="/support" className="flex items-center gap-3 px-4 py-2.5 text-gray-300 hover:bg-slate-700">
            <Headphones className="w-5 h-5" />
            <span>Support</span>
          </Link>
        </div>

        {/* User Profile */}
        <div className="p-4 border-t border-slate-700">
          <div className="flex items-center gap-3">
            <img 
              src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop" 
              alt="Michael Chen"
              className="w-10 h-10 rounded-full"
            />
            <div className="flex-1">
              <p className="text-sm font-medium">Michael Chen</p>
              <p className="text-xs text-gray-400">Super Admin</p>
            </div>
            <button className="p-1 hover:bg-slate-700 rounded">
              <Settings className="w-4 h-4 text-gray-400" />
            </button>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 flex flex-col">
        {/* Top Bar */}
        <div className="bg-white border-b px-8 py-4 flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-semibold text-gray-900">System Settings</h1>
            <div className="flex items-center gap-2 text-sm text-gray-500 mt-1">
              <Link to="/karnovate" className="hover:text-gray-700">Home</Link>
              <span>/</span>
              <Link to="/karnovate/settings" className="hover:text-gray-700">IAM</Link>
              <span>/</span>
              <span className="text-gray-900">System Settings</span>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <button className="flex items-center gap-2 px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50">
              <RotateCw className="w-4 h-4" />
              <span>Change History</span>
            </button>
            <button className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700">
              <span>Save All Changes</span>
            </button>
          </div>
        </div>

        {/* Content */}
        <div className="flex flex-1">
          {/* Left Panel - Settings Menu */}
          <div className="w-80 bg-white border-r p-6">
            <div className="mb-6">
              <h2 className="text-sm font-semibold text-gray-900 mb-1">Configuration</h2>
              <p className="text-sm text-gray-500">Manage system-wide settings</p>
            </div>

            <nav className="space-y-1">
              <Link to="/karnovate/settings/general" className="flex items-center gap-3 px-4 py-3 text-gray-700 hover:bg-gray-50 rounded-lg">
                <Settings className="w-5 h-5 text-gray-500" />
                <span>General Settings</span>
              </Link>

              <Link to="/karnovate/settings/email" className="flex items-center gap-3 px-4 py-3 text-gray-700 hover:bg-gray-50 rounded-lg">
                <Mail className="w-5 h-5 text-gray-500" />
                <span>Email Configuration</span>
              </Link>

              <Link to="/karnovate/settings/webhooks" className="flex items-center gap-3 px-4 py-3 text-gray-700 hover:bg-gray-50 rounded-lg">
                <Webhook className="w-5 h-5 text-gray-500" />
                <span>Webhooks</span>
              </Link>

              <Link to="/karnovate/settings/api-keys" className="flex items-center gap-3 px-4 py-3 bg-blue-50 text-blue-700 rounded-lg border-l-4 border-blue-600">
                <Key className="w-5 h-5 text-blue-600" />
                <span className="font-medium">API Keys</span>
              </Link>

              <Link to="/karnovate/settings/branding" className="flex items-center gap-3 px-4 py-3 text-gray-700 hover:bg-gray-50 rounded-lg">
                <Palette className="w-5 h-5 text-gray-500" />
                <span>Branding Settings</span>
              </Link>

              <Link to="/karnovate/settings/environment" className="flex items-center gap-3 px-4 py-3 text-gray-700 hover:bg-gray-50 rounded-lg">
                <Server className="w-5 h-5 text-gray-500" />
                <span>Environment</span>
              </Link>
            </nav>
          </div>

          {/* Right Panel - API Keys */}
          <div className="flex-1 p-8">
            <div className="max-w-5xl">
              <div className="flex items-start justify-between mb-6">
                <div>
                  <h2 className="text-xl font-semibold text-gray-900 mb-1">
                    API Key <span className="font-normal">Management</span>
                  </h2>
                  <p className="text-sm text-gray-500">
                    Secure access to system resources
                  </p>
                </div>
                <div className="text-right">
                  <p className="text-xs text-gray-500">Last updated: Dec 28, 2024 at 4:15 PM</p>
                </div>
              </div>

              <div className="flex justify-end mb-6">
                <button className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700">
                  <Key className="w-4 h-4" />
                  <span>Generate Key</span>
                </button>
              </div>

              {/* API Keys List */}
              <div className="space-y-4">
                {apiKeys.map((apiKey) => (
                  <div key={apiKey.id} className="bg-white border border-gray-200 rounded-lg p-6">
                    <div className="flex items-start justify-between mb-4">
                      <div className="flex items-center gap-3">
                        <div className={`w-2 h-2 rounded-full ${apiKey.environment === 'Production' ? 'bg-green-500' : 'bg-blue-500'}`}></div>
                        <div>
                          <h3 className="font-semibold text-gray-900">{apiKey.name}</h3>
                          <span className={`inline-block mt-1 px-2 py-0.5 text-xs rounded ${
                            apiKey.status === 'Active' 
                              ? 'bg-green-100 text-green-700' 
                              : 'bg-gray-100 text-gray-700'
                          }`}>
                            {apiKey.status}
                          </span>
                        </div>
                      </div>

                      <div className="flex items-center gap-2">
                        <button 
                          onClick={() => copyToClipboard(showKey[apiKey.id] ? apiKey.fullKey : apiKey.key)}
                          className="p-2 hover:bg-gray-100 rounded-lg text-gray-500"
                          title="Copy"
                        >
                          <Copy className="w-4 h-4" />
                        </button>
                        <button 
                          onClick={() => toggleKeyVisibility(apiKey.id)}
                          className="p-2 hover:bg-gray-100 rounded-lg text-gray-500"
                          title={showKey[apiKey.id] ? "Hide" : "Show"}
                        >
                          {showKey[apiKey.id] ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                        </button>
                        <button className="p-2 hover:bg-gray-100 rounded-lg text-gray-500" title="Delete">
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>

                    <div className="mb-4">
                      <p className="text-xs text-gray-500 mb-2">API Key</p>
                      <div className="bg-gray-50 px-4 py-3 rounded border border-gray-200 font-mono text-sm text-gray-900 break-all">
                        {showKey[apiKey.id] ? apiKey.fullKey : apiKey.key}
                      </div>
                    </div>

                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-xs text-gray-500 mb-1">Permissions</p>
                        <div className="flex items-center gap-2">
                          {apiKey.permissions.map((permission) => (
                            <span 
                              key={permission}
                              className={`px-2 py-1 text-xs rounded ${
                                permission === 'admin' 
                                  ? 'bg-blue-100 text-blue-700'
                                  : permission === 'write'
                                  ? 'bg-gray-100 text-gray-700'
                                  : 'bg-gray-100 text-gray-700'
                              }`}
                            >
                              {permission}
                            </span>
                          ))}
                        </div>
                      </div>

                      {apiKey.requests && (
                        <div className="text-right">
                          <p className="text-xs text-blue-600">{apiKey.requests}</p>
                        </div>
                      )}
                    </div>

                    <div className="mt-4 pt-4 border-t border-gray-100 flex items-center justify-between text-xs text-gray-500">
                      <span>Created: {apiKey.created} | Last used: {apiKey.lastUsed}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
