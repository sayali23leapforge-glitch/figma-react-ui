import { useState } from "react";
import { Link } from "react-router";
import { Settings, Key, Shield, FileText, Trash2, Edit, RotateCcw } from "lucide-react";

export function ApplicationSettings() {
  const [redirectUris, setRedirectUris] = useState([
    "https://app.ecommerce.com/callback",
    "https://app.ecommerce.com/auth/callback",
  ]);

  return (
    <div className="p-6">
      {/* Header */}
      <div className="mb-6">
        <div className="flex items-center justify-between mb-4">
          <div>
            <nav className="flex items-center gap-2 text-sm text-gray-500 mb-2">
              <Link to="/karnovate" className="hover:text-gray-700">Home</Link>
              <span>/</span>
              <Link to="/karnovate" className="hover:text-gray-700">IAM</Link>
              <span>/</span>
              <Link to="/karnovate/apps" className="hover:text-gray-700">Applications</Link>
              <span>/</span>
              <span className="text-gray-900">E-Commerce Dashboard</span>
            </nav>
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-orange-500 rounded-lg flex items-center justify-center">
                <Shield className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="text-3xl font-bold text-gray-900">E-Commerce Dashboard</h1>
                <p className="text-gray-500">Production Application</p>
              </div>
            </div>
          </div>
          <div className="flex gap-2">
            <button className="px-4 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50 flex items-center gap-2">
              <Edit className="w-4 h-4" />
              Edit
            </button>
            <button className="px-4 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600 flex items-center gap-2">
              <Trash2 className="w-4 h-4" />
              Delete
            </button>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 mb-6">
        <div className="border-b border-gray-200">
          <nav className="flex gap-8 px-6">
            {["Overview", "Settings", "Credentials", "Branding", "Logs"].map((tab, index) => (
              <button
                key={tab}
                className={`py-4 text-sm font-medium border-b-2 transition-colors ${
                  index === 1
                    ? "border-orange-500 text-orange-600"
                    : "border-transparent text-gray-500 hover:text-gray-700"
                }`}
              >
                {tab}
              </button>
            ))}
          </nav>
        </div>

        <div className="p-6">
          {/* Basic Information */}
          <div className="mb-8">
            <h2 className="text-lg font-bold text-gray-900 mb-4">Basic Information</h2>
            
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Application Name
                </label>
                <input
                  type="text"
                  value="E-Commerce Dashboard"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Description
                </label>
                <textarea
                  value="Main e-commerce platform for customer-facing transactions and product management."
                  rows={3}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Application Type
                  </label>
                  <select className="w-full px-4 py-2 border border-gray-300 rounded-lg">
                    <option>Single Page Application</option>
                    <option>Web Application</option>
                    <option>Native Application</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Environment
                  </label>
                  <select className="w-full px-4 py-2 border border-gray-300 rounded-lg">
                    <option>Production</option>
                    <option>Development</option>
                    <option>Staging</option>
                  </select>
                </div>
              </div>
            </div>
          </div>

          {/* OAuth 2.0 Settings */}
          <div className="mb-8">
            <h2 className="text-lg font-bold text-gray-900 mb-4">OAuth 2.0 Settings</h2>
            
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Redirect URIs
                </label>
                <div className="space-y-2">
                  {redirectUris.map((uri, index) => (
                    <div key={index} className="flex items-center gap-2">
                      <input
                        type="text"
                        value={uri}
                        onChange={(e) => {
                          const newUris = [...redirectUris];
                          newUris[index] = e.target.value;
                          setRedirectUris(newUris);
                        }}
                        className="flex-1 px-4 py-2 border border-gray-300 rounded-lg"
                      />
                      <button className="p-2 text-red-600 hover:bg-red-50 rounded">
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  ))}
                </div>
                <button className="mt-2 text-sm text-orange-600 hover:text-orange-700 font-medium">
                  + Add Redirect URI
                </button>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Logout URIs
                </label>
                <input
                  type="text"
                  value="https://app.ecommerce.com/logout"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg"
                />
                <button className="mt-2 text-sm text-orange-600 hover:text-orange-700 font-medium">
                  + Add Logout URI
                </button>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-3">
                  Allowed Grant Types
                </label>
                <div className="grid grid-cols-2 gap-3">
                  <label className="flex items-center gap-3 p-4 border border-blue-300 bg-blue-50 rounded-lg cursor-pointer">
                    <input type="checkbox" checked className="rounded" />
                    <div>
                      <p className="font-medium text-gray-900">Authorization Code</p>
                      <p className="text-xs text-gray-600">Most secure flow for web applications</p>
                    </div>
                  </label>
                  <label className="flex items-center gap-3 p-4 border border-blue-300 bg-blue-50 rounded-lg cursor-pointer">
                    <input type="checkbox" checked className="rounded" />
                    <div>
                      <p className="font-medium text-gray-900">Refresh Token</p>
                      <p className="text-xs text-gray-600">Allow token refresh without re-authentication</p>
                    </div>
                  </label>
                  <label className="flex items-center gap-3 p-4 border border-gray-300 rounded-lg cursor-pointer">
                    <input type="checkbox" className="rounded" />
                    <div>
                      <p className="font-medium text-gray-900">Client Credentials</p>
                      <p className="text-xs text-gray-600">For machine-to-machine authentication</p>
                    </div>
                  </label>
                </div>
              </div>
            </div>
          </div>

          {/* Token Settings */}
          <div className="mb-8">
            <h2 className="text-lg font-bold text-gray-900 mb-4">Token Settings</h2>
            
            <div className="grid grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Access Token Lifetime
                </label>
                <div className="flex items-center gap-2">
                  <input
                    type="number"
                    value="3600"
                    className="flex-1 px-4 py-2 border border-gray-300 rounded-lg"
                  />
                  <select className="px-3 py-2 border border-gray-300 rounded-lg">
                    <option>seconds</option>
                    <option>minutes</option>
                    <option>hours</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Refresh Token Lifetime
                </label>
                <div className="flex items-center gap-2">
                  <input
                    type="number"
                    value="2592000"
                    className="flex-1 px-4 py-2 border border-gray-300 rounded-lg"
                  />
                  <select className="px-3 py-2 border border-gray-300 rounded-lg">
                    <option>seconds</option>
                    <option>minutes</option>
                    <option>hours</option>
                  </select>
                </div>
              </div>

              <div className="col-span-2">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Token Endpoint Auth Method
                </label>
                <select className="w-full px-4 py-2 border border-gray-300 rounded-lg">
                  <option>Client Secret Post</option>
                  <option>Client Secret Basic</option>
                  <option>Private Key JWT</option>
                </select>
              </div>

              <div className="col-span-2">
                <label className="flex items-center gap-2">
                  <input type="checkbox" checked className="rounded" />
                  <span className="text-sm font-medium text-gray-700">Rotate Refresh Tokens</span>
                </label>
                <p className="text-xs text-gray-500 ml-6">Issue new refresh token on each use</p>
              </div>
            </div>
          </div>

          {/* Advanced */}
          <div className="mb-8">
            <h2 className="text-lg font-bold text-gray-900 mb-4">Advanced</h2>
            
            <div className="space-y-3">
              <label className="flex items-center justify-between p-4 border border-gray-300 rounded-lg cursor-pointer hover:bg-gray-50">
                <div>
                  <p className="font-medium text-gray-900">Enable PKCE</p>
                  <p className="text-sm text-gray-600">Proof Key for Code Exchange</p>
                </div>
                <input type="checkbox" checked className="rounded" />
              </label>

              <label className="flex items-center justify-between p-4 border border-gray-300 rounded-lg cursor-pointer hover:bg-gray-50">
                <div>
                  <p className="font-medium text-gray-900">Require Consent</p>
                  <p className="text-sm text-gray-600">Ask user permission</p>
                </div>
                <input type="checkbox" className="rounded" />
              </label>

              <label className="flex items-center justify-between p-4 border border-gray-300 rounded-lg cursor-pointer hover:bg-gray-50">
                <div>
                  <p className="font-medium text-gray-900">Allow Offline Access</p>
                  <p className="text-sm text-gray-600">Issue refresh tokens for offline use</p>
                </div>
                <input type="checkbox" checked className="rounded" />
              </label>
            </div>
          </div>
        </div>
      </div>

      {/* Status Card */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 mb-6">
        <h2 className="text-lg font-bold text-gray-900 mb-4">Status</h2>
        
        <div className="grid grid-cols-3 gap-6">
          <div>
            <p className="text-sm text-gray-600 mb-2">Created</p>
            <p className="font-medium text-gray-900">Jan 15, 2024</p>
          </div>
          <div>
            <p className="text-sm text-gray-600 mb-2">Last Modified</p>
            <p className="font-medium text-gray-900">Mar 11, 2024</p>
          </div>
          <div>
            <p className="text-sm text-gray-600 mb-2">Modified By</p>
            <p className="font-medium text-gray-900">John Doe</p>
          </div>
        </div>

        <div className="mt-6 flex items-center gap-2">
          <div className="w-2 h-2 bg-green-500 rounded-full"></div>
          <span className="text-sm font-medium text-green-600">Active</span>
          <span className="text-sm text-gray-600">Application is live</span>
        </div>
      </div>

      {/* Danger Zone */}
      <div className="bg-white rounded-xl shadow-sm border-2 border-red-200 p-6">
        <h2 className="text-lg font-bold text-red-600 mb-4">Danger Zone</h2>
        
        <div className="space-y-4">
          <div className="flex items-center justify-between p-4 bg-red-50 rounded-lg">
            <div>
              <p className="font-medium text-gray-900">Reset Configuration</p>
              <p className="text-sm text-gray-600">Restore application to default settings</p>
            </div>
            <button className="px-4 py-2 border border-red-300 text-red-700 rounded-lg hover:bg-red-100 flex items-center gap-2">
              <RotateCcw className="w-4 h-4" />
              Reset Configuration
            </button>
          </div>

          <div className="flex items-center justify-between p-4 bg-red-50 rounded-lg">
            <div>
              <p className="font-medium text-gray-900">Delete Application</p>
              <p className="text-sm text-gray-600">Permanently remove this application and all its data</p>
            </div>
            <button className="px-4 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600 flex items-center gap-2">
              <Trash2 className="w-4 h-4" />
              Delete Application
            </button>
          </div>
        </div>
      </div>

      {/* Save Actions */}
      <div className="flex justify-between mt-6">
        <button className="px-6 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50">
          Cancel
        </button>
        <button className="px-6 py-2 bg-orange-500 text-white rounded-lg font-medium hover:bg-orange-600">
          Save Changes
        </button>
      </div>
    </div>
  );
}
