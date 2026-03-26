import { Users, Building2, Shield, Activity, TrendingUp, ArrowRight } from "lucide-react";
import { Link } from "react-router";

export function KarnovateDashboard() {
  const stats = [
    {
      label: "Total Applications",
      value: "12",
      change: "+2 this month",
      icon: Building2,
      color: "bg-blue-500",
    },
    {
      label: "Active Users",
      value: "247",
      change: "+15 this week",
      icon: Users,
      color: "bg-green-500",
    },
    {
      label: "Security Score",
      value: "98%",
      change: "+2% improved",
      icon: Shield,
      color: "bg-purple-500",
    },
    {
      label: "API Requests",
      value: "1.2M",
      change: "+12% today",
      icon: Activity,
      color: "bg-orange-500",
    },
  ];

  const applications = [
    {
      name: "E-Commerce Dashboard",
      type: "Production Application",
      status: "active",
      users: 1247,
      requests: "450K/day",
    },
    {
      name: "Enterprise Portal App",
      type: "OAuth2/OIDC Application",
      status: "active",
      users: 523,
      requests: "180K/day",
    },
    {
      name: "Mobile App Backend",
      type: "Single Page Application",
      status: "active",
      users: 3891,
      requests: "720K/day",
    },
  ];

  const recentActivity = [
    {
      action: "New application created",
      details: "E-Commerce Dashboard",
      user: "John Doe",
      time: "2 hours ago",
    },
    {
      action: "User permissions updated",
      details: "Marketing Team - 15 users",
      user: "Sarah Johnson",
      time: "4 hours ago",
    },
    {
      action: "Security policy modified",
      details: "Password complexity requirements",
      user: "Michael Chen",
      time: "1 day ago",
    },
  ];

  return (
    <div className="p-6">
      <div className="mb-6">
        <h1 className="text-3xl font-bold text-gray-900">IAM Dashboard</h1>
        <p className="text-gray-500">Identity & Access Management Overview</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {stats.map((stat) => (
          <div key={stat.label} className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <div className="flex items-start justify-between mb-4">
              <div className={`${stat.color} w-12 h-12 rounded-lg flex items-center justify-center`}>
                <stat.icon className="w-6 h-6 text-white" />
              </div>
            </div>
            <p className="text-3xl font-bold text-gray-900">{stat.value}</p>
            <p className="text-sm font-medium text-gray-700 mt-1">{stat.label}</p>
            <p className="text-xs text-gray-500 mt-1">{stat.change}</p>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Applications */}
        <div className="lg:col-span-2 bg-white rounded-xl shadow-sm border border-gray-200">
          <div className="p-6 border-b border-gray-200 flex items-center justify-between">
            <h2 className="text-lg font-bold text-gray-900">Applications</h2>
            <Link
              to="/karnovate/applications/create"
              className="px-4 py-2 bg-orange-500 text-white rounded-lg text-sm font-medium hover:bg-orange-600"
            >
              Create Application
            </Link>
          </div>
          <div className="divide-y divide-gray-200">
            {applications.map((app) => (
              <div key={app.name} className="p-6 hover:bg-gray-50 transition-colors">
                <div className="flex items-start justify-between mb-3">
                  <div>
                    <h3 className="font-medium text-gray-900">{app.name}</h3>
                    <p className="text-sm text-gray-500 mt-1">{app.type}</p>
                  </div>
                  <span className="px-3 py-1 bg-green-100 text-green-700 rounded-full text-xs font-medium">
                    {app.status}
                  </span>
                </div>
                <div className="flex items-center gap-6 text-sm text-gray-600">
                  <div className="flex items-center gap-2">
                    <Users className="w-4 h-4" />
                    <span>{app.users} users</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Activity className="w-4 h-4" />
                    <span>{app.requests}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
          <div className="p-4 border-t border-gray-200">
            <Link
              to="/karnovate/apps"
              className="text-sm text-orange-600 hover:text-orange-700 font-medium flex items-center gap-2"
            >
              View all applications
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>

        {/* Recent Activity */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200">
          <div className="p-6 border-b border-gray-200">
            <h2 className="text-lg font-bold text-gray-900">Recent Activity</h2>
          </div>
          <div className="p-4 space-y-4">
            {recentActivity.map((activity, index) => (
              <div key={index} className="pb-4 border-b border-gray-100 last:border-0">
                <p className="font-medium text-sm text-gray-900 mb-1">
                  {activity.action}
                </p>
                <p className="text-sm text-gray-600 mb-2">{activity.details}</p>
                <div className="flex items-center justify-between text-xs text-gray-500">
                  <span>{activity.user}</span>
                  <span>{activity.time}</span>
                </div>
              </div>
            ))}
          </div>
          <div className="p-4 border-t border-gray-200">
            <Link
              to="/karnovate/audit"
              className="text-sm text-orange-600 hover:text-orange-700 font-medium flex items-center gap-2"
            >
              View audit log
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="mt-6 bg-gradient-to-r from-orange-500 to-orange-600 rounded-xl p-6 text-white">
        <h3 className="text-lg font-bold mb-4">Quick Actions</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <Link
            to="/karnovate/applications/create"
            className="bg-white/10 hover:bg-white/20 backdrop-blur rounded-lg p-4 transition-colors"
          >
            <Building2 className="w-6 h-6 mb-2" />
            <p className="font-medium">Create Application</p>
            <p className="text-sm text-white/80 mt-1">Register new OAuth2/OIDC app</p>
          </Link>
          <Link
            to="/karnovate/employees"
            className="bg-white/10 hover:bg-white/20 backdrop-blur rounded-lg p-4 transition-colors"
          >
            <Users className="w-6 h-6 mb-2" />
            <p className="font-medium">Manage Users</p>
            <p className="text-sm text-white/80 mt-1">View and edit user access</p>
          </Link>
          <Link
            to="/karnovate/security"
            className="bg-white/10 hover:bg-white/20 backdrop-blur rounded-lg p-4 transition-colors"
          >
            <Shield className="w-6 h-6 mb-2" />
            <p className="font-medium">Security Settings</p>
            <p className="text-sm text-white/80 mt-1">Configure policies & rules</p>
          </Link>
        </div>
      </div>
    </div>
  );
}
