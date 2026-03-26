import { Menu, Bell, Users, Activity, FileText, CheckCircle, Plus, TrendingUp, Shield, UserPlus, Calendar, Search, Zap, Settings as SettingsIcon } from "lucide-react";

export function DashboardMobileView() {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b">
        <div className="px-4 py-3 flex items-center justify-between">
          <button className="p-2 hover:bg-gray-100 rounded-lg">
            <Menu className="w-6 h-6 text-gray-700" />
          </button>
          <div className="flex items-center gap-3">
            <button className="p-2 hover:bg-gray-100 rounded-lg relative">
              <Bell className="w-5 h-5 text-gray-600" />
              <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-red-500 rounded-full"></span>
            </button>
            <img src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=32&h=32&fit=crop" alt="User" className="w-8 h-8 rounded-full" />
          </div>
        </div>
      </div>

      {/* Welcome Section */}
      <div className="px-4 py-6 bg-white">
        <h1 className="text-xl font-semibold text-gray-900 mb-1">Welcome back, Michael!</h1>
        <p className="text-sm text-gray-500">Here's what's happening with your enterprise today.</p>
      </div>

      {/* System Alert */}
      <div className="mx-4 my-4 bg-orange-50 border-l-4 border-orange-500 rounded-lg p-4">
        <div className="flex gap-2">
          <svg className="w-5 h-5 text-orange-600 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
            <path fillRule="evenodd" d="M8.257 3.099c.765-1.36 2.722-1.36 3.486 0l5.58 9.92c.75 1.334-.213 2.98-1.742 2.98H4.42c-1.53 0-2.493-1.646-1.743-2.98l5.58-9.92zM11 13a1 1 0 11-2 0 1 1 0 012 0zm-1-8a1 1 0 00-1 1v3a1 1 0 002 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
          </svg>
          <div className="flex-1 min-w-0">
            <h3 className="text-sm font-semibold text-orange-900 mb-1">System Maintenance Scheduled</h3>
            <p className="text-xs text-orange-800 mb-2">
              Scheduled maintenance and secure on Sunday, January 28, 2024 From 2:00 AM EST to 8:00 AM EST...
            </p>
            <div className="flex gap-2">
              <button className="px-3 py-1.5 bg-white text-orange-700 border border-orange-300 rounded text-xs font-medium">
                View Details
              </button>
              <button className="px-3 py-1.5 text-orange-700 text-xs font-medium">
                Dismiss
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Info Alerts */}
      <div className="mx-4 mb-4 space-y-3">
        <div className="bg-blue-50 border border-blue-200 rounded-lg p-3">
          <div className="flex gap-2">
            <div className="w-6 h-6 bg-blue-100 rounded flex items-center justify-center flex-shrink-0">
              <CheckCircle className="w-4 h-4 text-blue-600" />
            </div>
            <div className="flex-1 min-w-0">
              <h4 className="text-sm font-semibold text-blue-900">New Feature Available</h4>
              <p className="text-xs text-blue-800 mt-0.5">Analytics Hub now includes predictive services!</p>
            </div>
            <button className="text-blue-600"><svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z" clipRule="evenodd" /></svg></button>
          </div>
        </div>

        <div className="bg-green-50 border border-green-200 rounded-lg p-3">
          <div className="flex gap-2">
            <div className="w-6 h-6 bg-green-100 rounded flex items-center justify-center flex-shrink-0">
              <CheckCircle className="w-4 h-4 text-green-600" />
            </div>
            <div className="flex-1 min-w-0">
              <h4 className="text-sm font-semibold text-green-900">Access Request Approved</h4>
              <p className="text-xs text-green-800 mt-0.5">Your request for CRM Platform admin access has been approved</p>
            </div>
            <button className="text-green-600"><svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z" clipRule="evenodd" /></svg></button>
          </div>
        </div>
      </div>

      {/* Metrics Grid */}
      <div className="px-4 mb-4">
        <div className="grid grid-cols-2 gap-3">
          <div className="bg-white border border-gray-200 rounded-lg p-4">
            <div className="flex items-center gap-2 mb-2">
              <Users className="w-4 h-4 text-blue-600" />
              <span className="text-xs bg-green-100 text-green-700 px-1.5 py-0.5 rounded">+12%</span>
            </div>
            <div className="text-2xl font-semibold text-gray-900 mb-0.5">2,847</div>
            <div className="text-xs text-gray-500">Active Users</div>
          </div>

          <div className="bg-white border border-gray-200 rounded-lg p-4">
            <div className="flex items-center gap-2 mb-2">
              <Activity className="w-4 h-4 text-purple-600" />
              <span className="text-xs bg-red-100 text-red-700 px-1.5 py-0.5 rounded">-8%</span>
            </div>
            <div className="text-2xl font-semibold text-gray-900 mb-0.5">6</div>
            <div className="text-xs text-gray-500">Active Products</div>
          </div>

          <div className="bg-white border border-gray-200 rounded-lg p-4">
            <div className="flex items-center gap-2 mb-2">
              <FileText className="w-4 h-4 text-orange-600" />
              <span className="text-xs bg-green-100 text-green-700 px-1.5 py-0.5 rounded">+24%</span>
            </div>
            <div className="text-2xl font-semibold text-gray-900 mb-0.5">142</div>
            <div className="text-xs text-gray-500">Open Tickets</div>
          </div>

          <div className="bg-white border border-gray-200 rounded-lg p-4">
            <div className="flex items-center gap-2 mb-2">
              <CheckCircle className="w-4 h-4 text-green-600" />
              <span className="text-xs bg-green-100 text-green-700 px-1.5 py-0.5 rounded">+5%</span>
            </div>
            <div className="text-2xl font-semibold text-gray-900 mb-0.5">98.7%</div>
            <div className="text-xs text-gray-500">System Uptime</div>
          </div>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="px-4 mb-4">
        <h2 className="font-semibold text-gray-900 mb-3">Quick Actions</h2>
        <div className="grid grid-cols-3 gap-3">
          <button className="bg-white border border-gray-200 rounded-lg p-3 flex flex-col items-center gap-2 hover:bg-gray-50">
            <UserPlus className="w-6 h-6 text-blue-600" />
            <span className="text-xs text-gray-700 text-center">Add User</span>
          </button>
          <button className="bg-white border border-gray-200 rounded-lg p-3 flex flex-col items-center gap-2 hover:bg-gray-50">
            <FileText className="w-6 h-6 text-green-600" />
            <span className="text-xs text-gray-700 text-center">Generate Report</span>
          </button>
          <button className="bg-white border border-gray-200 rounded-lg p-3 flex flex-col items-center gap-2 hover:bg-gray-50">
            <Shield className="w-6 h-6 text-purple-600" />
            <span className="text-xs text-gray-700 text-center">Manage Access</span>
          </button>
          <button className="bg-white border border-gray-200 rounded-lg p-3 flex flex-col items-center gap-2 hover:bg-gray-50">
            <FileText className="w-6 h-6 text-orange-600" />
            <span className="text-xs text-gray-700 text-center">Create Ticket</span>
          </button>
          <button className="bg-white border border-gray-200 rounded-lg p-3 flex flex-col items-center gap-2 hover:bg-gray-50">
            <Calendar className="w-6 h-6 text-indigo-600" />
            <span className="text-xs text-gray-700 text-center">Schedule Event</span>
          </button>
          <button className="bg-white border border-gray-200 rounded-lg p-3 flex flex-col items-center gap-2 hover:bg-gray-50">
            <SettingsIcon className="w-6 h-6 text-gray-600" />
            <span className="text-xs text-gray-700 text-center">System Config</span>
          </button>
        </div>
      </div>

      {/* Recent Activity */}
      <div className="px-4 pb-20">
        <div className="flex items-center justify-between mb-3">
          <h2 className="font-semibold text-gray-900">Recent Activity</h2>
          <button className="text-sm text-blue-600">View All</button>
        </div>
        <div className="bg-white border border-gray-200 rounded-lg divide-y">
          <div className="p-3 flex gap-3">
            <div className="w-8 h-8 bg-blue-100 rounded-lg flex items-center justify-center flex-shrink-0">
              <Users className="w-4 h-4 text-blue-600" />
            </div>
            <div className="flex-1 min-w-0">
              <h4 className="text-sm font-semibold text-gray-900">New user registered</h4>
              <p className="text-xs text-gray-600 mt-0.5">Sarah Johnson joined Tenant: Acme Corp</p>
              <p className="text-xs text-gray-500 mt-1">2 minutes ago</p>
            </div>
          </div>
          <div className="p-3 flex gap-3">
            <div className="w-8 h-8 bg-green-100 rounded-lg flex items-center justify-center flex-shrink-0">
              <Shield className="w-4 h-4 text-green-600" />
            </div>
            <div className="flex-1 min-w-0">
              <h4 className="text-sm font-semibold text-gray-900">Access request approved</h4>
              <p className="text-xs text-gray-600 mt-0.5">Jane Doe got HRM admin access to Karnovate Hub</p>
              <p className="text-xs text-gray-500 mt-1">15 minutes ago</p>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Nav */}
      <div className="fixed bottom-0 left-0 right-0 bg-white border-t">
        <div className="grid grid-cols-4 gap-1 p-2">
          <button className="flex flex-col items-center gap-1 py-2 text-blue-600">
            <Activity className="w-5 h-5" />
            <span className="text-xs">Dashboard</span>
          </button>
          <button className="flex flex-col items-center gap-1 py-2 text-gray-500">
            <Search className="w-5 h-5" />
            <span className="text-xs">Search</span>
          </button>
          <button className="flex flex-col items-center gap-1 py-2 text-gray-500">
            <Zap className="w-5 h-5" />
            <span className="text-xs">Quick Access</span>
          </button>
          <button className="flex flex-col items-center gap-1 py-2 text-gray-500">
            <SettingsIcon className="w-5 h-5" />
            <span className="text-xs">Settings</span>
          </button>
        </div>
      </div>
    </div>
  );
}
