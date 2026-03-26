import { useState } from "react";
import { Link } from "react-router";
import {
  Settings, Mail, Webhook, Key, Palette, Server, ChevronDown,
  HelpCircle, FileText, Headphones, Upload, X, Eye, RotateCw
} from "lucide-react";

export function BrandingConfigurationMain() {
  const [primaryColor, setPrimaryColor] = useState("#2563eb");
  const [secondaryColor, setSecondaryColor] = useState("#4b5563");
  const [accentColor, setAccentColor] = useState("#10b981");
  const [showPreview, setShowPreview] = useState(false);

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

              <Link to="/karnovate/settings/api-keys" className="flex items-center gap-3 px-4 py-3 text-gray-700 hover:bg-gray-50 rounded-lg">
                <Key className="w-5 h-5 text-gray-500" />
                <span>API Keys</span>
              </Link>

              <Link to="/karnovate/settings/branding" className="flex items-center gap-3 px-4 py-3 bg-blue-50 text-blue-700 rounded-lg border-l-4 border-blue-600">
                <Palette className="w-5 h-5 text-blue-600" />
                <span className="font-medium">Branding Settings</span>
              </Link>

              <Link to="/karnovate/settings/environment" className="flex items-center gap-3 px-4 py-3 text-gray-700 hover:bg-gray-50 rounded-lg">
                <Server className="w-5 h-5 text-gray-500" />
                <span>Environment</span>
              </Link>
            </nav>
          </div>

          {/* Right Panel - Branding Configuration */}
          <div className="flex-1 p-8">
            <div className="max-w-5xl">
              <div className="flex items-start justify-between mb-6">
                <div>
                  <h2 className="text-xl font-semibold text-gray-900 mb-1">
                    Branding <span className="font-normal">Configuration</span>
                  </h2>
                  <p className="text-sm text-gray-500">
                    Customize your organization's brand identity across all applications
                  </p>
                </div>
                <div className="text-right">
                  <p className="text-xs text-gray-500">Last updated: Dec 28, 2024 at 4:15 PM</p>
                </div>
              </div>

              <div className="flex justify-end mb-6">
                <button 
                  onClick={() => setShowPreview(true)}
                  className="flex items-center gap-2 px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50"
                >
                  <Eye className="w-4 h-4" />
                  <span>Preview</span>
                </button>
              </div>

              {/* Logo & Icons Section */}
              <div className="bg-white border border-gray-200 rounded-lg p-6 mb-6">
                <h3 className="font-semibold text-gray-900 mb-6">Logo & Icons</h3>

                <div className="grid grid-cols-2 gap-6">
                  {/* Primary Logo */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-3">Primary Logo</label>
                    <div className="border-2 border-dashed border-gray-300 rounded-lg p-8 flex flex-col items-center justify-center bg-gray-50 hover:bg-gray-100 transition-colors cursor-pointer">
                      <div className="mb-4">
                        <svg width="48" height="48" viewBox="0 0 48 48" fill="none">
                          <path d="M24 8L28 16H20L24 8Z" fill="currentColor"/>
                          <path d="M16 20L20 28H12L16 20Z" fill="currentColor"/>
                          <path d="M32 20L36 28H28L32 20Z" fill="currentColor"/>
                          <path d="M24 32L28 40H20L24 32Z" fill="currentColor"/>
                        </svg>
                      </div>
                      <div className="flex gap-2">
                        <button className="px-4 py-2 text-sm border border-blue-600 text-blue-600 rounded hover:bg-blue-50">
                          Upload New
                        </button>
                        <button className="px-4 py-2 text-sm text-gray-600 hover:bg-gray-100 rounded">
                          Remove
                        </button>
                      </div>
                    </div>
                  </div>

                  {/* Favicon */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-3">Favicon</label>
                    <div className="border-2 border-dashed border-gray-300 rounded-lg p-8 flex flex-col items-center justify-center bg-gray-50 hover:bg-gray-100 transition-colors cursor-pointer">
                      <div className="w-12 h-12 bg-gray-200 rounded mb-4 flex items-center justify-center">
                        <Upload className="w-6 h-6 text-gray-400" />
                      </div>
                      <div className="flex gap-2">
                        <button className="px-4 py-2 text-sm border border-blue-600 text-blue-600 rounded hover:bg-blue-50">
                          Upload New
                        </button>
                        <button className="px-4 py-2 text-sm text-gray-600 hover:bg-gray-100 rounded">
                          Remove
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Brand Colors Section */}
              <div className="bg-white border border-gray-200 rounded-lg p-6 mb-6">
                <h3 className="font-semibold text-gray-900 mb-6">Brand Colors</h3>

                <div className="grid grid-cols-3 gap-6">
                  {/* Primary Color */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-3">Primary Color</label>
                    <div className="flex items-center gap-3">
                      <div 
                        className="w-14 h-14 rounded-lg border border-gray-300 cursor-pointer"
                        style={{ backgroundColor: primaryColor }}
                        onClick={() => document.getElementById('primary-color-input')?.click()}
                      ></div>
                      <div className="flex-1">
                        <input
                          id="primary-color-input"
                          type="color"
                          value={primaryColor}
                          onChange={(e) => setPrimaryColor(e.target.value)}
                          className="sr-only"
                        />
                        <input
                          type="text"
                          value={primaryColor}
                          onChange={(e) => setPrimaryColor(e.target.value)}
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 font-mono text-sm"
                        />
                      </div>
                    </div>
                  </div>

                  {/* Secondary Color */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-3">Secondary Color</label>
                    <div className="flex items-center gap-3">
                      <div 
                        className="w-14 h-14 rounded-lg border border-gray-300 cursor-pointer"
                        style={{ backgroundColor: secondaryColor }}
                        onClick={() => document.getElementById('secondary-color-input')?.click()}
                      ></div>
                      <div className="flex-1">
                        <input
                          id="secondary-color-input"
                          type="color"
                          value={secondaryColor}
                          onChange={(e) => setSecondaryColor(e.target.value)}
                          className="sr-only"
                        />
                        <input
                          type="text"
                          value={secondaryColor}
                          onChange={(e) => setSecondaryColor(e.target.value)}
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 font-mono text-sm"
                        />
                      </div>
                    </div>
                  </div>

                  {/* Accent Color */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-3">Accent Color</label>
                    <div className="flex items-center gap-3">
                      <div 
                        className="w-14 h-14 rounded-lg border border-gray-300 cursor-pointer"
                        style={{ backgroundColor: accentColor }}
                        onClick={() => document.getElementById('accent-color-input')?.click()}
                      ></div>
                      <div className="flex-1">
                        <input
                          id="accent-color-input"
                          type="color"
                          value={accentColor}
                          onChange={(e) => setAccentColor(e.target.value)}
                          className="sr-only"
                        />
                        <input
                          type="text"
                          value={accentColor}
                          onChange={(e) => setAccentColor(e.target.value)}
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 font-mono text-sm"
                        />
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Typography Section */}
              <div className="bg-white border border-gray-200 rounded-lg p-6">
                <h3 className="font-semibold text-gray-900 mb-6">Typography</h3>

                <div className="grid grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-3">Primary Font</label>
                    <select className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500">
                      <option>Inter</option>
                      <option>Roboto</option>
                      <option>Open Sans</option>
                      <option>Lato</option>
                      <option>Montserrat</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-3">Secondary Font</label>
                    <select className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500">
                      <option>System UI</option>
                      <option>Inter</option>
                      <option>Roboto</option>
                      <option>Open Sans</option>
                    </select>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
