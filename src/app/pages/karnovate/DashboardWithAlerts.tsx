import { Link } from "react-router";
import {
  Bell, User, Plus, Users, Activity, Shield, Server, Clock,
  TrendingUp, ChevronDown, Settings, FileText, HelpCircle, Headphones,
  CheckCircle, AlertTriangle, X
} from "lucide-react";
import { LineChart, Line, PieChart, Pie, Cell, ResponsiveContainer } from "recharts";

export function DashboardWithAlerts() {
  const lineData = [
    { name: "Sep", value: 2400 },
    { name: "Oct", value: 2210 },
    { name: "Nov", value: 2290 },
    { name: "Dec", value: 2000 },
    { name: "Jan", value: 2181 },
    { name: "Feb", value: 2500 },
    { name: "Mar", value: 2847 },
  ];

  const pieData = [
    { name: "IAM Admin", value: 42, color: "#3B82F6" },
    { name: "HRM Suite", value: 28, color: "#8B5CF6" },
    { name: "CRM Platform", value: 18, color: "#10B981" },
    { name: "Analytics Hub", value: 12, color: "#F59E0B" },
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
          </Link>

          <Link to="/karnovate/users" className="flex items-center gap-3 px-4 py-2.5 text-gray-300 hover:bg-slate-700">
            <User className="w-5 h-5" />
            <span>Users</span>
            <span className="ml-auto text-xs bg-gray-700 px-2 py-0.5 rounded-full">247</span>
          </Link>
        </nav>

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
              <h1 className="text-2xl font-semibold text-gray-900">Welcome back, Michael!</h1>
              <p className="text-sm text-gray-500 mt-1">Here's what's happening with your enterprise today.</p>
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

        {/* System Maintenance Alert */}
        <div className="mx-8 mt-6">
          <div className="bg-orange-50 border-l-4 border-orange-500 rounded-lg p-4">
            <div className="flex items-start gap-3">
              <AlertTriangle className="w-5 h-5 text-orange-600 flex-shrink-0 mt-0.5" />
              <div className="flex-1">
                <h3 className="font-semibold text-orange-900 mb-1">System Maintenance Scheduled</h3>
                <p className="text-sm text-orange-800 mb-3">
                  Scheduled maintenance will occur on Sunday, January 28, 2024 from 2:00 AM EST to 8:00 AM EST. Some services may be temporarily unavailable.
                </p>
                <div className="flex items-center gap-2">
                  <button className="px-4 py-2 bg-white text-orange-700 border border-orange-300 rounded-lg hover:bg-orange-50 text-sm font-medium">
                    View Details
                  </button>
                  <button className="px-4 py-2 text-orange-700 hover:bg-orange-100 rounded-lg text-sm font-medium">
                    Dismiss
                  </button>
                </div>
              </div>
              <button className="text-orange-600 hover:text-orange-800">
                <X className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>

        {/* Info Banners */}
        <div className="mx-8 mt-4 grid grid-cols-2 gap-4">
          <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
            <div className="flex items-start gap-3">
              <div className="w-8 h-8 bg-blue-100 rounded-lg flex items-center justify-center flex-shrink-0">
                <CheckCircle className="w-5 h-5 text-blue-600" />
              </div>
              <div className="flex-1">
                <h3 className="font-semibold text-blue-900 mb-1">New Feature Available</h3>
                <p className="text-sm text-blue-800 mb-2">
                  Analytics Hub now includes predictive intelligence powered by machine learning.
                </p>
                <button className="text-sm text-blue-600 hover:text-blue-700 font-medium">Learn More →</button>
              </div>
              <button className="text-blue-600 hover:text-blue-800">
                <X className="w-5 h-5" />
              </button>
            </div>
          </div>

          <div className="bg-green-50 border border-green-200 rounded-lg p-4">
            <div className="flex items-start gap-3">
              <div className="w-8 h-8 bg-green-100 rounded-lg flex items-center justify-center flex-shrink-0">
                <CheckCircle className="w-5 h-5 text-green-600" />
              </div>
              <div className="flex-1">
                <h3 className="font-semibold text-green-900 mb-1">Access Request Approved</h3>
                <p className="text-sm text-green-800 mb-2">
                  Your request for CRM Platform access access has been approved.
                </p>
                <button className="text-sm text-green-600 hover:text-green-700 font-medium">View Details →</button>
              </div>
              <button className="text-green-600 hover:text-green-800">
                <X className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>

        {/* Metrics */}
        <div className="p-8 grid grid-cols-4 gap-6">
          <div className="bg-white border border-gray-200 rounded-lg p-6">
            <div className="flex items-center gap-3 mb-3">
              <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
                <Users className="w-5 h-5 text-blue-600" />
              </div>
              <span className="text-xs bg-green-100 text-green-700 px-2 py-0.5 rounded">+12%</span>
            </div>
            <div className="text-3xl font-semibold text-gray-900 mb-1">2,847</div>
            <div className="text-sm text-gray-500">Active Users</div>
          </div>

          <div className="bg-white border border-gray-200 rounded-lg p-6">
            <div className="flex items-center gap-3 mb-3">
              <div className="w-10 h-10 bg-purple-100 rounded-lg flex items-center justify-center">
                <Activity className="w-5 h-5 text-purple-600" />
              </div>
              <span className="text-xs bg-red-100 text-red-700 px-2 py-0.5 rounded">-8%</span>
            </div>
            <div className="text-3xl font-semibold text-gray-900 mb-1">6</div>
            <div className="text-sm text-gray-500">Active Products</div>
          </div>

          <div className="bg-white border border-gray-200 rounded-lg p-6">
            <div className="flex items-center gap-3 mb-3">
              <div className="w-10 h-10 bg-orange-100 rounded-lg flex items-center justify-center">
                <FileText className="w-5 h-5 text-orange-600" />
              </div>
              <span className="text-xs bg-green-100 text-green-700 px-2 py-0.5 rounded">+24%</span>
            </div>
            <div className="text-3xl font-semibold text-gray-900 mb-1">142</div>
            <div className="text-sm text-gray-500">Open Tickets</div>
          </div>

          <div className="bg-white border border-gray-200 rounded-lg p-6">
            <div className="flex items-center gap-3 mb-3">
              <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center">
                <CheckCircle className="w-5 h-5 text-green-600" />
              </div>
              <span className="text-xs bg-green-100 text-green-700 px-2 py-0.5 rounded">+5%</span>
            </div>
            <div className="text-3xl font-semibold text-gray-900 mb-1">98.7%</div>
            <div className="text-sm text-gray-500">System Uptime</div>
          </div>
        </div>

        {/* Charts Row */}
        <div className="px-8 pb-8 grid grid-cols-2 gap-6">
          <div className="bg-white border border-gray-200 rounded-lg p-6">
            <h3 className="font-semibold text-gray-900 mb-4">User Growth Trend</h3>
            <ResponsiveContainer width="100%" height={200}>
              <LineChart data={lineData}>
                <Line type="monotone" dataKey="value" stroke="#3B82F6" strokeWidth={2} />
              </LineChart>
            </ResponsiveContainer>
          </div>

          <div className="bg-white border border-gray-200 rounded-lg p-6">
            <h3 className="font-semibold text-gray-900 mb-4">Product Usage Distribution</h3>
            <ResponsiveContainer width="100%" height={200}>
              <PieChart>
                <Pie data={pieData} dataKey="value" cx="50%" cy="50%" outerRadius={80}>
                  {pieData.map((entry, index) => (
                    <Cell key={index} fill={entry.color} />
                  ))}
                </Pie>
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );
}
