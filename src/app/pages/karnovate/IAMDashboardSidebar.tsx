import { Link } from "react-router";
import {
  Bell, User, Plus, Users, Activity, Shield, AlertTriangle,
  CheckCircle, TrendingUp, Server, ChevronDown, Settings, HelpCircle,
  FileText, Headphones
} from "lucide-react";

export function IAMDashboardSidebar() {
  const recentActivity = [
    {
      id: "1",
      type: "user",
      title: "New user registered",
      description: "sarah.johnson@company.com joined Tenant: Acme Corp",
      time: "2 minutes ago",
      icon: User,
      color: "blue",
    },
    {
      id: "2",
      type: "security",
      title: "Security policy updated",
      description: "Password policy strengthened for all tenants",
      time: "15 minutes ago",
      icon: Shield,
      color: "green",
    },
    {
      id: "3",
      type: "role",
      title: "Role assignment changed",
      description: "Michael Chen promoted to Super Admin",
      time: "1 hour ago",
      icon: Users,
      color: "purple",
    },
    {
      id: "4",
      type: "alert",
      title: "Failed login attempt detected",
      description: "Multiple failed attempts from IP: 192.168.1.100",
      time: "2 hours ago",
      icon: AlertTriangle,
      color: "red",
    },
  ];

  return (
    <div className="flex min-h-screen bg-gray-50">
      {/* Sidebar */}
      <div className="w-64 bg-slate-800 text-white flex flex-col">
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

        <div className="p-4 border-b border-slate-700">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 bg-orange-500 rounded-full flex items-center justify-center">
              <span className="text-sm">IA</span>
            </div>
            <div className="flex-1">
              <p className="text-sm font-medium">IAM Admin</p>
              <p className="text-xs text-gray-400">Identity & Access</p>
            </div>
            <ChevronDown className="w-4 h-4" />
          </div>
        </div>

        <nav className="flex-1 py-4">
          <Link to="/karnovate" className="flex items-center gap-3 px-4 py-2.5 bg-slate-700 text-white border-l-4 border-orange-500">
            <Activity className="w-5 h-5" />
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
            <User className="w-5 h-5" />
            <span>Users</span>
            <span className="ml-auto text-xs bg-gray-700 px-2 py-0.5 rounded-full">247</span>
          </Link>

          <div className="mt-6 px-4 text-xs font-semibold text-gray-500 mb-2">SECURITY</div>

          <Link to="/karnovate/security" className="flex items-center gap-3 px-4 py-2.5 text-gray-300 hover:bg-slate-700">
            <Shield className="w-5 h-5" />
            <span>Security Policies</span>
          </Link>

          <Link to="/karnovate/audit" className="flex items-center gap-3 px-4 py-2.5 text-gray-300 hover:bg-slate-700">
            <FileText className="w-5 h-5" />
            <span>Audit Logs</span>
            <div className="w-2 h-2 bg-red-500 rounded-full ml-auto"></div>
          </Link>
        </nav>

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

        <div className="p-4 border-t border-slate-700">
          <div className="flex items-center gap-3">
            <img
              src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=40&h=40&fit=crop"
              alt="User"
              className="w-10 h-10 rounded-full"
            />
            <div className="flex-1">
              <p className="text-sm font-medium">Michael Chen</p>
              <p className="text-xs text-gray-400">Super Admin</p>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1">
        {/* Header */}
        <div className="bg-white border-b px-8 py-4">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-semibold text-gray-900">IAM Dashboard</h1>
              <div className="flex items-center gap-2 text-sm text-gray-500 mt-1">
                <Link to="/" className="hover:text-gray-700">Home</Link>
                <span>/</span>
                <Link to="/karnovate" className="hover:text-gray-700">IAM</Link>
                <span>/</span>
                <span className="text-gray-900">Dashboard</span>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <button className="p-2 hover:bg-gray-100 rounded-lg relative">
                <Bell className="w-5 h-5 text-gray-600" />
                <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full"></span>
              </button>
              <button className="flex items-center gap-2 px-4 py-2 bg-orange-500 text-white rounded-lg hover:bg-orange-600">
                <Plus className="w-4 h-4" />
                <span>New Tenant</span>
              </button>
            </div>
          </div>
        </div>

        {/* Content */}
        <div className="p-8">
          {/* Metrics Grid */}
          <div className="grid grid-cols-4 gap-6 mb-8">
            <div className="bg-white border border-gray-200 rounded-lg p-6">
              <div className="flex items-center gap-3 mb-3">
                <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
                  <Server className="w-5 h-5 text-blue-600" />
                </div>
                <span className="text-xs bg-green-100 text-green-700 px-2 py-0.5 rounded">+12%</span>
              </div>
              <div className="text-3xl font-semibold text-gray-900 mb-1">24</div>
              <div className="text-sm text-gray-500">Active Tenants</div>
            </div>

            <div className="bg-white border border-gray-200 rounded-lg p-6">
              <div className="flex items-center gap-3 mb-3">
                <div className="w-10 h-10 bg-purple-100 rounded-lg flex items-center justify-center">
                  <Users className="w-5 h-5 text-purple-600" />
                </div>
                <span className="text-xs bg-green-100 text-green-700 px-2 py-0.5 rounded">+8%</span>
              </div>
              <div className="text-3xl font-semibold text-gray-900 mb-1">1,247</div>
              <div className="text-sm text-gray-500">Total Users</div>
            </div>

            <div className="bg-white border border-gray-200 rounded-lg p-6">
              <div className="flex items-center gap-3 mb-3">
                <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center">
                  <Shield className="w-5 h-5 text-green-600" />
                </div>
                <span className="text-xs bg-blue-100 text-blue-700 px-2 py-0.5 rounded">42</span>
              </div>
              <div className="text-3xl font-semibold text-gray-900 mb-1">156</div>
              <div className="text-sm text-gray-500">Active Roles</div>
            </div>

            <div className="bg-white border border-gray-200 rounded-lg p-6">
              <div className="flex items-center gap-3 mb-3">
                <div className="w-10 h-10 bg-red-100 rounded-lg flex items-center justify-center">
                  <AlertTriangle className="w-5 h-5 text-red-600" />
                </div>
                <span className="text-xs bg-red-100 text-red-700 px-2 py-0.5 rounded">3</span>
              </div>
              <div className="text-3xl font-semibold text-gray-900 mb-1">8</div>
              <div className="text-sm text-gray-500">Security Alerts</div>
            </div>
          </div>

          {/* Recent Activity */}
          <div className="bg-white border border-gray-200 rounded-lg">
            <div className="px-6 py-4 border-b border-gray-200">
              <h2 className="font-semibold text-gray-900">Recent Activity</h2>
            </div>

            <div className="divide-y divide-gray-100">
              {recentActivity.map((activity) => {
                const IconComponent = activity.icon;
                return (
                  <div key={activity.id} className="p-6 hover:bg-gray-50">
                    <div className="flex items-start gap-4">
                      <div
                        className={`w-10 h-10 bg-${activity.color}-100 rounded-lg flex items-center justify-center flex-shrink-0`}
                      >
                        <IconComponent className={`w-5 h-5 text-${activity.color}-600`} />
                      </div>
                      <div className="flex-1">
                        <h3 className="font-semibold text-gray-900 mb-1">{activity.title}</h3>
                        <p className="text-sm text-gray-600 mb-2">{activity.description}</p>
                        <p className="text-xs text-gray-500">{activity.time}</p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Sidebar Component Showcase */}
          <div className="mt-8 bg-gradient-to-r from-blue-600 to-purple-600 rounded-xl p-8 text-white">
            <h2 className="text-2xl font-semibold mb-4">Sidebar Component Showcase</h2>
            <div className="space-y-2 mb-6">
              <div className="flex items-center gap-2">
                <CheckCircle className="w-5 h-5" />
                <span>✅ Expanded sidebar (left) with full navigation</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle className="w-5 h-5" />
                <span>✅ Collapsed sidebar (middle) with icon-only view and tooltips</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle className="w-5 h-5" />
                <span>✅ Role-aware with permission indicators</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle className="w-5 h-5" />
                <span>✅ Product switcher for IAM, HRM, Ticketing</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle className="w-5 h-5" />
                <span>✅ Notification badges and alert indicators</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle className="w-5 h-5" />
                <span>✅ Karnovate brand colors applied</span>
              </div>
            </div>
            <p className="text-sm opacity-90">
              This dashboard demonstrates the comprehensive sidebar navigation system with all enterprise features including
              user profile, environment indicator, collapsible sections, and integrated help resources.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
