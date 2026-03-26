import { CheckCircle, Shield, Users, Server } from "lucide-react";
import { Link } from "react-router";

export function StatusPagesOverview() {
  return (
    <div className="min-h-screen bg-gray-50 p-8">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <div className="w-20 h-20 bg-orange-500 rounded-2xl flex items-center justify-center mx-auto mb-4">
            <Shield className="w-12 h-12 text-white" />
          </div>
          <h1 className="text-4xl font-bold text-gray-900 mb-2">Status Pages Overview</h1>
          <p className="text-gray-600">
            Next 10 screens completed: Login, Logout, Dashboards, Product Selection, and Sidebar Components
          </p>
        </div>

        <div className="grid grid-cols-2 gap-6 mb-8">
          {/* Authentication Screens */}
          <div className="bg-white rounded-lg border border-gray-200 p-6">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                <Users className="w-6 h-6 text-blue-600" />
              </div>
              <h2 className="text-xl font-semibold text-gray-900">Authentication</h2>
            </div>
            <ul className="space-y-2 text-sm">
              <li className="flex items-center gap-2">
                <CheckCircle className="w-4 h-4 text-green-600" />
                <Link to="/karnovate/login/mobile" className="text-blue-600 hover:underline">Login Mobile View</Link>
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle className="w-4 h-4 text-green-600" />
                <Link to="/karnovate/login/desktop" className="text-blue-600 hover:underline">Login Desktop View</Link>
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle className="w-4 h-4 text-green-600" />
                <Link to="/karnovate/logout/modal" className="text-blue-600 hover:underline">Logout Modal</Link>
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle className="w-4 h-4 text-green-600" />
                <Link to="/karnovate/logout/demo" className="text-blue-600 hover:underline">Logout Modal Demo</Link>
              </li>
            </ul>
          </div>

          {/* Sidebar Components */}
          <div className="bg-white rounded-lg border border-gray-200 p-6">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center">
                <Server className="w-6 h-6 text-purple-600" />
              </div>
              <h2 className="text-xl font-semibold text-gray-900">Navigation</h2>
            </div>
            <ul className="space-y-2 text-sm">
              <li className="flex items-center gap-2">
                <CheckCircle className="w-4 h-4 text-green-600" />
                <Link to="/karnovate/sidebar/collapsed" className="text-blue-600 hover:underline">Collapsed Sidebar View</Link>
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle className="w-4 h-4 text-green-600" />
                <span className="text-gray-700">Icon-only navigation with tooltips</span>
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle className="w-4 h-4 text-green-600" />
                <span className="text-gray-700">Badge notifications</span>
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle className="w-4 h-4 text-green-600" />
                <span className="text-gray-700">Active state highlighting</span>
              </li>
            </ul>
          </div>

          {/* Dashboard Screens */}
          <div className="bg-white rounded-lg border border-gray-200 p-6">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
                <svg className="w-6 h-6 text-green-600" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M2 11a1 1 0 011-1h2a1 1 0 011 1v5a1 1 0 01-1 1H3a1 1 0 01-1-1v-5zM8 7a1 1 0 011-1h2a1 1 0 011 1v9a1 1 0 01-1 1H9a1 1 0 01-1-1V7zM14 4a1 1 0 011-1h2a1 1 0 011 1v12a1 1 0 01-1 1h-2a1 1 0 01-1-1V4z" />
                </svg>
              </div>
              <h2 className="text-xl font-semibold text-gray-900">Dashboards</h2>
            </div>
            <ul className="space-y-2 text-sm">
              <li className="flex items-center gap-2">
                <CheckCircle className="w-4 h-4 text-green-600" />
                <Link to="/karnovate/dashboard/with-alerts" className="text-blue-600 hover:underline">Dashboard with Alerts</Link>
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle className="w-4 h-4 text-green-600" />
                <Link to="/karnovate/dashboard/mobile" className="text-blue-600 hover:underline">Dashboard Mobile View</Link>
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle className="w-4 h-4 text-green-600" />
                <span className="text-gray-700">System maintenance alerts</span>
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle className="w-4 h-4 text-green-600" />
                <span className="text-gray-700">Quick actions grid</span>
              </li>
            </ul>
          </div>

          {/* Product Selection */}
          <div className="bg-white rounded-lg border border-gray-200 p-6">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-12 h-12 bg-orange-100 rounded-lg flex items-center justify-center">
                <svg className="w-6 h-6 text-orange-600" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M10 2a4 4 0 00-4 4v1H5a1 1 0 00-.994.89l-1 9A1 1 0 004 18h12a1 1 0 00.994-1.11l-1-9A1 1 0 0015 7h-1V6a4 4 0 00-4-4zm2 5V6a2 2 0 10-4 0v1h4zm-6 3a1 1 0 112 0 1 1 0 01-2 0zm7-1a1 1 0 100 2 1 1 0 000-2z" clipRule="evenodd" />
                </svg>
              </div>
              <h2 className="text-xl font-semibold text-gray-900">Product Selection</h2>
            </div>
            <ul className="space-y-2 text-sm">
              <li className="flex items-center gap-2">
                <CheckCircle className="w-4 h-4 text-green-600" />
                <Link to="/karnovate/product-selection/mobile" className="text-blue-600 hover:underline">Product Selection Mobile</Link>
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle className="w-4 h-4 text-green-600" />
                <Link to="/karnovate/product-selection/desktop" className="text-blue-600 hover:underline">Product Selection Desktop</Link>
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle className="w-4 h-4 text-green-600" />
                <span className="text-gray-700">IAM Admin, HRM Suite, Ticketing, etc.</span>
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle className="w-4 h-4 text-green-600" />
                <span className="text-gray-700">Access badges and status indicators</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Feature Highlights */}
        <div className="bg-gradient-to-r from-blue-600 to-purple-600 rounded-xl p-8 text-white">
          <h2 className="text-2xl font-semibold mb-4">Complete System Features</h2>
          <div className="grid grid-cols-3 gap-6">
            <div>
              <h3 className="font-semibold mb-2">Authentication</h3>
              <ul className="space-y-1 text-sm text-blue-100">
                <li>• Email/Password login</li>
                <li>• Social OAuth (Google, Microsoft)</li>
                <li>• SAML SSO integration</li>
                <li>• Remember me & password recovery</li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold mb-2">UI Components</h3>
              <ul className="space-y-1 text-sm text-blue-100">
                <li>• Responsive layouts</li>
                <li>• Modal confirmations</li>
                <li>• Alert banners</li>
                <li>• Sidebar navigation</li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold mb-2">Enterprise Features</h3>
              <ul className="space-y-1 text-sm text-blue-100">
                <li>• Product catalog</li>
                <li>• Access control badges</li>
                <li>• System status indicators</li>
                <li>• Quick actions</li>
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-8 text-center">
          <Link 
            to="/karnovate" 
            className="inline-flex items-center gap-2 px-6 py-3 bg-orange-500 text-white rounded-lg hover:bg-orange-600 transition-colors"
          >
            <span>Back to Main Dashboard</span>
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </Link>
        </div>
      </div>
    </div>
  );
}
