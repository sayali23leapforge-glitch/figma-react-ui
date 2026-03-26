import { Link } from "react-router";
import {
  Activity, Server, User, Shield, FileText, Bell, Settings,
  HelpCircle, Headphones, Menu
} from "lucide-react";

export function CollapsedSidebarView() {
  return (
    <div className="flex min-h-screen bg-gray-50">
      {/* Collapsed Sidebar */}
      <div className="w-20 bg-slate-800 text-white flex flex-col items-center py-4">
        {/* Logo */}
        <div className="w-12 h-12 bg-orange-500 rounded-xl flex items-center justify-center mb-6">
          <span className="text-xl font-bold">K</span>
        </div>

        {/* Divider */}
        <div className="w-10 h-px bg-slate-700 mb-4"></div>

        {/* Menu Toggle */}
        <button className="w-12 h-12 flex items-center justify-center rounded-lg hover:bg-slate-700 mb-2 relative group">
          <Menu className="w-6 h-6" />
          <div className="absolute left-full ml-2 px-2 py-1 bg-slate-900 text-white text-xs rounded opacity-0 group-hover:opacity-100 pointer-events-none whitespace-nowrap">
            Menu
          </div>
        </button>

        {/* Navigation Icons */}
        <nav className="flex-1 w-full flex flex-col items-center space-y-2 mt-4">
          <Link to="/karnovate" className="w-12 h-12 flex items-center justify-center rounded-lg bg-orange-500 relative group">
            <Activity className="w-6 h-6" />
            <span className="absolute top-1 right-1 w-5 h-5 bg-blue-600 text-white text-xs rounded-full flex items-center justify-center">12</span>
            <div className="absolute left-full ml-2 px-2 py-1 bg-slate-900 text-white text-xs rounded opacity-0 group-hover:opacity-100 pointer-events-none whitespace-nowrap">
              Dashboard
            </div>
          </Link>

          <Link to="/karnovate/tenants" className="w-12 h-12 flex items-center justify-center rounded-lg hover:bg-slate-700 relative group">
            <Server className="w-6 h-6" />
            <span className="absolute top-1 right-1 w-5 h-5 bg-gray-700 text-white text-xs rounded-full flex items-center justify-center">8</span>
            <div className="absolute left-full ml-2 px-2 py-1 bg-slate-900 text-white text-xs rounded opacity-0 group-hover:opacity-100 pointer-events-none whitespace-nowrap">
              Tenants
            </div>
          </Link>

          <Link to="/karnovate/users" className="w-12 h-12 flex items-center justify-center rounded-lg hover:bg-slate-700 relative group">
            <User className="w-6 h-6" />
            <div className="absolute left-full ml-2 px-2 py-1 bg-slate-900 text-white text-xs rounded opacity-0 group-hover:opacity-100 pointer-events-none whitespace-nowrap">
              Users (247)
            </div>
          </Link>

          <Link to="/karnovate/security" className="w-12 h-12 flex items-center justify-center rounded-lg hover:bg-slate-700 relative group">
            <Shield className="w-6 h-6" />
            <div className="absolute top-1 right-1 text-orange-500">⚠️</div>
            <div className="absolute left-full ml-2 px-2 py-1 bg-slate-900 text-white text-xs rounded opacity-0 group-hover:opacity-100 pointer-events-none whitespace-nowrap">
              Security Policies
            </div>
          </Link>

          <Link to="/karnovate/audit" className="w-12 h-12 flex items-center justify-center rounded-lg hover:bg-slate-700 relative group">
            <FileText className="w-6 h-6" />
            <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full"></span>
            <div className="absolute left-full ml-2 px-2 py-1 bg-slate-900 text-white text-xs rounded opacity-0 group-hover:opacity-100 pointer-events-none whitespace-nowrap">
              Audit Logs
            </div>
          </Link>

          <Link to="/karnovate/alerts" className="w-12 h-12 flex items-center justify-center rounded-lg hover:bg-slate-700 relative group">
            <Bell className="w-6 h-6" />
            <span className="absolute top-1 right-1 w-5 h-5 bg-red-600 text-white text-xs rounded-full flex items-center justify-center">3</span>
            <div className="absolute left-full ml-2 px-2 py-1 bg-slate-900 text-white text-xs rounded opacity-0 group-hover:opacity-100 pointer-events-none whitespace-nowrap">
              Alerts
            </div>
          </Link>

          <Link to="/karnovate/settings" className="w-12 h-12 flex items-center justify-center rounded-lg hover:bg-slate-700 relative group">
            <Settings className="w-6 h-6" />
            <div className="absolute left-full ml-2 px-2 py-1 bg-slate-900 text-white text-xs rounded opacity-0 group-hover:opacity-100 pointer-events-none whitespace-nowrap">
              Advanced Settings
            </div>
          </Link>
        </nav>

        {/* Bottom Icons */}
        <div className="w-full flex flex-col items-center space-y-2 mt-4">
          <div className="w-10 h-px bg-slate-700"></div>

          <Link to="/help" className="w-12 h-12 flex items-center justify-center rounded-lg hover:bg-slate-700 relative group">
            <HelpCircle className="w-6 h-6" />
            <div className="absolute left-full ml-2 px-2 py-1 bg-slate-900 text-white text-xs rounded opacity-0 group-hover:opacity-100 pointer-events-none whitespace-nowrap">
              Help Center
            </div>
          </Link>

          <Link to="/support" className="w-12 h-12 flex items-center justify-center rounded-lg hover:bg-slate-700 relative group">
            <Headphones className="w-6 h-6" />
            <div className="absolute left-full ml-2 px-2 py-1 bg-slate-900 text-white text-xs rounded opacity-0 group-hover:opacity-100 pointer-events-none whitespace-nowrap">
              Support
            </div>
          </Link>

          <div className="w-10 h-px bg-slate-700 my-2"></div>

          <button className="w-12 h-12 rounded-full overflow-hidden border-2 border-orange-500">
            <img
              src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=48&h=48&fit=crop"
              alt="User"
              className="w-full h-full object-cover"
            />
          </button>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 p-8">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-3xl font-bold text-gray-900 mb-4">Collapsed Sidebar View</h1>
          <p className="text-gray-600 mb-8">
            This demonstrates the icon-only collapsed sidebar with tooltips on hover.
          </p>

          <div className="bg-white rounded-lg border border-gray-200 p-6">
            <h2 className="text-xl font-semibold text-gray-900 mb-4">Features:</h2>
            <ul className="space-y-2 text-gray-700">
              <li className="flex items-center gap-2">
                <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                <span>Icon-only navigation for compact view</span>
              </li>
              <li className="flex items-center gap-2">
                <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                <span>Tooltips appear on hover</span>
              </li>
              <li className="flex items-center gap-2">
                <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                <span>Badge notifications remain visible</span>
              </li>
              <li className="flex items-center gap-2">
                <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                <span>Active state highlighting</span>
              </li>
              <li className="flex items-center gap-2">
                <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                <span>User profile at bottom</span>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
