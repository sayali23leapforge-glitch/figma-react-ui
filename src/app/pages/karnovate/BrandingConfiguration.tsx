import { useState } from "react";
import { Link } from "react-router";
import { Settings, Mail, Webhook, Key, Palette, Server, RotateCw, Upload, Trash2, Eye } from "lucide-react";

export function BrandingConfiguration() {
  const [primaryColor, setPrimaryColor] = useState("#2563eb");
  const [secondaryColor, setSecondaryColor] = useState("#4b5563");
  const [accentColor, setAccentColor] = useState("#10b981");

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
              <Link to="/karnovate/system-settings-email-configuration" className="flex items-center gap-3 px-3 py-2 text-gray-700 hover:bg-gray-100 rounded">
                <Mail className="w-4 h-4" />
                <span className="text-sm">Email Configuration</span>
              </Link>
              <button className="w-full flex items-center gap-3 px-3 py-2 text-gray-700 hover:bg-gray-100 rounded">
                <Webhook className="w-4 h-4" />
                <span className="text-sm">Webhooks</span>
              </button>
              <Link to="/karnovate/system-settings-api-keys" className="flex items-center gap-3 px-3 py-2 text-gray-700 hover:bg-gray-100 rounded">
                <Key className="w-4 h-4" />
                <span className="text-sm">API Keys</span>
              </Link>
              <Link to="/karnovate/branding-configuration" className="flex items-center gap-3 px-3 py-2 bg-blue-50 text-blue-600 rounded">
                <Palette className="w-4 h-4" />
                <span className="text-sm font-medium">Branding Settings</span>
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
                <h2 className="text-xl font-semibold text-gray-900 mb-1">Branding Configuration</h2>
                <p className="text-sm text-gray-600">Customize your organization's brand identity across all applications</p>
              </div>
              <div className="flex items-center gap-3">
                <button className="flex items-center gap-2 px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50">
                  <Eye className="w-4 h-4" />
                  Preview
                </button>
                <button className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700">
                  Save All Changes
                </button>
              </div>
            </div>

            <div className="text-sm text-gray-500 mb-6">
              Last updated: Dec 28, 2024 at 4:15 PM
            </div>

            {/* Logo & Icons Section */}
            <div className="bg-white border border-gray-200 rounded-lg p-6 mb-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Logo & Icons</h3>
              
              <div className="grid grid-cols-2 gap-6">
                {/* Primary Logo */}
                <div>
                  <label className="text-sm font-medium text-gray-900 block mb-2">Primary Logo</label>
                  <div className="border-2 border-dashed border-gray-300 rounded-lg p-8 flex flex-col items-center justify-center bg-gray-50">
                    <div className="w-16 h-16 bg-white border border-gray-200 rounded-lg flex items-center justify-center mb-4">
                      <svg width="40" height="40" viewBox="0 0 40 40" fill="none">
                        <path d="M20 5L10 35L20 30L30 35L20 5Z" fill="#2563eb"/>
                      </svg>
                    </div>
                  </div>
                  <div className="flex gap-2 mt-3">
                    <button className="flex-1 flex items-center justify-center gap-2 px-4 py-2 border border-blue-600 text-blue-600 rounded-lg hover:bg-blue-50">
                      <Upload className="w-4 h-4" />
                      Upload New
                    </button>
                    <button className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50">
                      Remove
                    </button>
                  </div>
                </div>

                {/* Favicon */}
                <div>
                  <label className="text-sm font-medium text-gray-900 block mb-2">Favicon</label>
                  <div className="border-2 border-dashed border-gray-300 rounded-lg p-8 flex flex-col items-center justify-center bg-gray-50">
                    <div className="w-16 h-16 bg-gray-300 rounded-lg flex items-center justify-center">
                      <Upload className="w-6 h-6 text-gray-600" />
                    </div>
                  </div>
                  <div className="flex gap-2 mt-3">
                    <button className="flex-1 flex items-center justify-center gap-2 px-4 py-2 border border-blue-600 text-blue-600 rounded-lg hover:bg-blue-50">
                      <Upload className="w-4 h-4" />
                      Upload New
                    </button>
                    <button className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50">
                      Remove
                    </button>
                  </div>
                </div>
              </div>
            </div>

            {/* Brand Colors Section */}
            <div className="bg-white border border-gray-200 rounded-lg p-6 mb-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Brand Colors</h3>
              
              <div className="grid grid-cols-3 gap-6">
                {/* Primary Color */}
                <div>
                  <label className="text-sm font-medium text-gray-900 block mb-2">Primary Color</label>
                  <div className="flex items-center gap-3">
                    <div 
                      className="w-12 h-12 rounded-lg border border-gray-300 cursor-pointer"
                      style={{ backgroundColor: primaryColor }}
                      onClick={() => document.getElementById('primary-color')?.click()}
                    ></div>
                    <input
                      id="primary-color"
                      type="color"
                      value={primaryColor}
                      onChange={(e) => setPrimaryColor(e.target.value)}
                      className="hidden"
                    />
                    <input
                      type="text"
                      value={primaryColor}
                      onChange={(e) => setPrimaryColor(e.target.value)}
                      className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                  </div>
                </div>

                {/* Secondary Color */}
                <div>
                  <label className="text-sm font-medium text-gray-900 block mb-2">Secondary Color</label>
                  <div className="flex items-center gap-3">
                    <div 
                      className="w-12 h-12 rounded-lg border border-gray-300 cursor-pointer"
                      style={{ backgroundColor: secondaryColor }}
                      onClick={() => document.getElementById('secondary-color')?.click()}
                    ></div>
                    <input
                      id="secondary-color"
                      type="color"
                      value={secondaryColor}
                      onChange={(e) => setSecondaryColor(e.target.value)}
                      className="hidden"
                    />
                    <input
                      type="text"
                      value={secondaryColor}
                      onChange={(e) => setSecondaryColor(e.target.value)}
                      className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                  </div>
                </div>

                {/* Accent Color */}
                <div>
                  <label className="text-sm font-medium text-gray-900 block mb-2">Accent Color</label>
                  <div className="flex items-center gap-3">
                    <div 
                      className="w-12 h-12 rounded-lg border border-gray-300 cursor-pointer"
                      style={{ backgroundColor: accentColor }}
                      onClick={() => document.getElementById('accent-color')?.click()}
                    ></div>
                    <input
                      id="accent-color"
                      type="color"
                      value={accentColor}
                      onChange={(e) => setAccentColor(e.target.value)}
                      className="hidden"
                    />
                    <input
                      type="text"
                      value={accentColor}
                      onChange={(e) => setAccentColor(e.target.value)}
                      className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* Typography Section */}
            <div className="bg-white border border-gray-200 rounded-lg p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Typography</h3>
              
              <div className="space-y-4">
                <div>
                  <label className="text-sm font-medium text-gray-900 block mb-2">Primary Font Family</label>
                  <select className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500">
                    <option>Inter</option>
                    <option>Roboto</option>
                    <option>Open Sans</option>
                    <option>Lato</option>
                    <option>Poppins</option>
                  </select>
                </div>

                <div>
                  <label className="text-sm font-medium text-gray-900 block mb-2">Heading Font Family</label>
                  <select className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500">
                    <option>Inter</option>
                    <option>Roboto</option>
                    <option>Montserrat</option>
                    <option>Playfair Display</option>
                  </select>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
