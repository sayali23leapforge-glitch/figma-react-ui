import { useState } from "react";
import { Link } from "react-router";
import {
  Bell, User, Plus, Users, Activity, Shield, AlertTriangle,
  CheckCircle, TrendingUp, TrendingDown, ChevronRight, Search,
  Settings, Menu, LogIn, UserPlus, ShieldAlert, AlertOctagon
} from "lucide-react";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from "recharts";
import { PieChart, Pie, Cell } from "recharts";

export function IAMDashboardDesktop() {
  const [timeRange, setTimeRange] = useState("Week");

  const authTrendData = [
    { date: "Jan 5", successful: 2500, failed: 450 },
    { date: "Jan 10", successful: 2800, failed: 420 },
    { date: "Feb 3", successful: 2600, failed: 410 },
    { date: "Feb 15", successful: 3200, failed: 430 },
    { date: "Mar 1", successful: 3100, failed: 420 },
    { date: "Apr 20", successful: 3800, failed: 410 },
    { date: "Jun 10", successful: 3400, failed: 400 },
  ];

  const loginMethodsData = [
    { name: "SSO", value: 4321, color: "#3b82f6" },
    { name: "Password", value: 3245, color: "#8b5cf6" },
    { name: "MFA", value: 2134, color: "#10b981" },
    { name: "OAuth", value: 1542, color: "#f59e0b" },
  ];

  const metrics = [
    {
      id: "users",
      label: "Total Users",
      value: "1,247",
      change: "+12%",
      trend: "up",
      period: "vs last month",
      icon: Users,
      color: "blue",
    },
    {
      id: "sessions",
      label: "Active Sessions",
      value: "342",
      change: "+0.8%",
      trend: "up",
      period: "from yesterday",
      icon: Activity,
      color: "green",
    },
    {
      id: "adoption",
      label: "IAM Adoption Rate",
      value: "87.3%",
      change: "+2.1%",
      trend: "up",
      period: "vs last quarter",
      icon: Shield,
      color: "purple",
    },
    {
      id: "failed-logins",
      label: "Failed Login Attempts",
      value: "23",
      change: "-4.2%",
      trend: "down",
      period: "from yesterday",
      icon: AlertTriangle,
      color: "red",
    },
  ];

  const securityMetrics = [
    {
      id: "access-requests",
      label: "Access Requests",
      value: "8",
      status: "Requires Action",
      statusColor: "orange",
      icon: Shield,
    },
    {
      id: "password-resets",
      label: "Password Resets Today",
      value: "1,893",
      change: "+5.3%",
      period: "vs last week",
      icon: Shield,
    },
    {
      id: "security-alerts",
      label: "Security Alerts",
      value: "12",
      status: "Critical",
      statusColor: "red",
      icon: AlertTriangle,
    },
    {
      id: "all-systems",
      label: "IAM Health",
      value: "99.8%",
      status: "All Systems Operational",
      statusColor: "green",
      icon: CheckCircle,
    },
  ];

  const alerts = [
    {
      id: "1",
      type: "critical",
      title: "Brute Force Attack",
      description: "Multiple failed login attempts detected from IP: 192.168.45.120",
      time: "2 minutes ago",
    },
    {
      id: "2",
      type: "warning",
      title: "Suspicious Activity",
      description: "Unusual account activity was detected for user",
      time: "10 minutes ago",
    },
    {
      id: "3",
      type: "info",
      title: "Policy Violation",
      description: "Password policy not met for 8 users",
      time: "1 hour ago",
    },
  ];

  const quickActions = [
    {
      id: "audit-logs",
      title: "View Audit Logs",
      description: "Review system activity and access logs",
      icon: Shield,
      color: "blue",
    },
    {
      id: "manage-policies",
      title: "Configure Policies",
      description: "Configure security and access policies",
      icon: ShieldAlert,
      color: "purple",
    },
    {
      id: "user-management",
      title: "User Management",
      description: "Add, edit, or remove user accounts",
      icon: Users,
      color: "green",
    },
    {
      id: "generate-reports",
      title: "Generate Reports",
      description: "Create usage reports and analytics",
      icon: Activity,
      color: "orange",
    },
  ];

  const recentActivity = [
    {
      id: "1",
      action: "New user registered",
      user: "sarah.j@techstart.io joined Tenant: Acme Corp",
      time: "2 minutes ago",
      icon: UserPlus,
      color: "green",
    },
    {
      id: "2",
      action: "Security policy updated",
      user: "Password policy strengthened for all tenants",
      time: "15 minutes ago",
      icon: ShieldAlert,
      color: "blue",
    },
    {
      id: "3",
      action: "Role assignment changed",
      user: "Michael Chen promoted to Super Admin",
      time: "1 hour ago",
      icon: UserPlus,
      color: "purple",
    },
    {
      id: "4",
      action: "Failed login attempt detected",
      user: "Multiple failed attempts from IP: 192.168.1.100",
      time: "2 hours ago",
      icon: AlertOctagon,
      color: "red",
    },
  ];

  const getMetricColor = (color: string) => {
    const colors = {
      blue: "bg-blue-100 text-blue-600",
      green: "bg-green-100 text-green-600",
      purple: "bg-purple-100 text-purple-600",
      red: "bg-red-100 text-red-600",
      orange: "bg-orange-100 text-orange-600",
    };
    return colors[color as keyof typeof colors] || colors.blue;
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b px-6 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-orange-500 rounded-lg flex items-center justify-center">
                <span className="text-xl font-semibold text-white">K</span>
              </div>
              <div>
                <h1 className="text-xl font-semibold text-gray-900">Karnovate</h1>
                <p className="text-xs text-gray-500">Enterprise Suite</p>
              </div>
            </div>
            <div className="h-8 w-px bg-gray-300"></div>
            <div className="flex items-center gap-2 px-3 py-1.5 bg-green-100 rounded-lg">
              <div className="w-2 h-2 bg-green-500 rounded-full"></div>
              <span className="text-sm text-green-700">Production</span>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
              <input
                type="text"
                placeholder="Search..."
                className="pl-10 pr-4 py-2 w-64 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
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

      {/* Critical Alert Banner */}
      <div className="bg-red-50 border-b border-red-200 px-6 py-3">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 bg-red-100 rounded-lg flex items-center justify-center">
            <AlertTriangle className="w-5 h-5 text-red-600" />
          </div>
          <div className="flex-1">
            <h3 className="font-semibold text-red-900 text-sm">Critical Security Alert</h3>
            <p className="text-xs text-red-700">Multiple failed login attempts detected from unusual locations. Immediate review recommended.</p>
          </div>
          <button className="px-4 py-2 bg-red-600 text-white text-sm rounded-lg hover:bg-red-700">
            View Details
          </button>
        </div>
      </div>

      {/* Main Content */}
      <div className="p-6">
        <div className="mb-6">
          <h2 className="text-2xl font-semibold text-gray-900 mb-1">IAM Dashboard</h2>
          <div className="flex items-center gap-2 text-sm text-gray-500">
            <Link to="/karnovate" className="hover:text-gray-700">Home</Link>
            <span>/</span>
            <Link to="/karnovate/iam" className="hover:text-gray-700">IAM</Link>
            <span>/</span>
            <span className="text-gray-900">Dashboard</span>
          </div>
        </div>

        {/* Metrics Grid */}
        <div className="grid grid-cols-4 gap-6 mb-6">
          {metrics.map((metric) => {
            const IconComponent = metric.icon;
            return (
              <div key={metric.id} className="bg-white border border-gray-200 rounded-lg p-6 hover:shadow-md transition-shadow">
                <div className="flex items-center justify-between mb-4">
                  <div className={`w-12 h-12 rounded-lg flex items-center justify-center ${getMetricColor(metric.color)}`}>
                    <IconComponent className="w-6 h-6" />
                  </div>
                  {metric.trend === "up" ? (
                    <TrendingUp className="w-5 h-5 text-green-600" />
                  ) : (
                    <TrendingDown className="w-5 h-5 text-red-600" />
                  )}
                </div>
                <div className="text-3xl font-semibold text-gray-900 mb-1">{metric.value}</div>
                <div className="text-sm text-gray-500 mb-2">{metric.label}</div>
                <div className={`text-sm ${metric.trend === 'up' ? 'text-green-600' : 'text-red-600'}`}>
                  {metric.change} <span className="text-gray-500">{metric.period}</span>
                </div>
              </div>
            );
          })}
        </div>

        {/* Charts and Metrics */}
        <div className="grid grid-cols-3 gap-6 mb-6">
          {/* Authentication Trends */}
          <div className="col-span-2 bg-white border border-gray-200 rounded-lg p-6">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h3 className="font-semibold text-gray-900">Authentication Trends</h3>
                <p className="text-sm text-gray-500 mt-1">Login activity over the last 30 days</p>
              </div>
              <div className="flex items-center gap-2">
                {["7D", "30D", "90D"].map((range) => (
                  <button
                    key={range}
                    onClick={() => setTimeRange(range)}
                    className={`px-3 py-1.5 text-sm rounded ${
                      timeRange === range
                        ? "bg-blue-100 text-blue-700"
                        : "text-gray-600 hover:bg-gray-100"
                    }`}
                  >
                    {range}
                  </button>
                ))}
              </div>
            </div>
            <ResponsiveContainer width="100%" height={280}>
              <LineChart data={authTrendData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                <XAxis dataKey="date" stroke="#9ca3af" style={{ fontSize: 12 }} />
                <YAxis stroke="#9ca3af" style={{ fontSize: 12 }} />
                <Tooltip />
                <Legend />
                <Line type="monotone" dataKey="successful" stroke="#3b82f6" strokeWidth={2} name="Successful" />
                <Line type="monotone" dataKey="failed" stroke="#ef4444" strokeWidth={2} name="Failed" />
              </LineChart>
            </ResponsiveContainer>
          </div>

          {/* Login Methods */}
          <div className="bg-white border border-gray-200 rounded-lg p-6">
            <h3 className="font-semibold text-gray-900 mb-2">Login Methods</h3>
            <p className="text-sm text-gray-500 mb-6">Distribution of authentication methods</p>
            <ResponsiveContainer width="100%" height={200}>
              <PieChart>
                <Pie
                  data={loginMethodsData}
                  cx="50%"
                  cy="50%"
                  innerRadius={50}
                  outerRadius={80}
                  paddingAngle={2}
                  dataKey="value"
                >
                  {loginMethodsData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
              </PieChart>
            </ResponsiveContainer>
            <div className="mt-4 space-y-2">
              {loginMethodsData.map((method) => (
                <div key={method.name} className="flex items-center justify-between text-sm">
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 rounded" style={{ backgroundColor: method.color }}></div>
                    <span className="text-gray-600">{method.name}</span>
                  </div>
                  <span className="font-semibold text-gray-900">{method.value.toLocaleString()}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Security Alerts and Quick Actions */}
        <div className="grid grid-cols-3 gap-6">
          {/* Security Alerts */}
          <div className="col-span-2 bg-white border border-gray-200 rounded-lg p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-semibold text-gray-900">Security Alerts</h3>
              <Link to="/karnovate/alerts" className="text-sm text-blue-600 hover:text-blue-700">
                View All
              </Link>
            </div>
            <div className="space-y-3">
              {alerts.map((alert) => (
                <div
                  key={alert.id}
                  className={`border rounded-lg p-4 ${
                    alert.type === "critical"
                      ? "bg-red-50 border-red-200"
                      : alert.type === "warning"
                      ? "bg-yellow-50 border-yellow-200"
                      : "bg-blue-50 border-blue-200"
                  }`}
                >
                  <div className="flex items-start gap-3">
                    <div
                      className={`w-10 h-10 rounded-lg flex items-center justify-center ${
                        alert.type === "critical"
                          ? "bg-red-100"
                          : alert.type === "warning"
                          ? "bg-yellow-100"
                          : "bg-blue-100"
                      }`}
                    >
                      <AlertTriangle
                        className={`w-5 h-5 ${
                          alert.type === "critical"
                            ? "text-red-600"
                            : alert.type === "warning"
                            ? "text-yellow-600"
                            : "text-blue-600"
                        }`}
                      />
                    </div>
                    <div className="flex-1">
                      <div className="flex items-start justify-between">
                        <div>
                          <h4 className="font-semibold text-gray-900">{alert.title}</h4>
                          <p className="text-sm text-gray-600 mt-1">{alert.description}</p>
                          <p className="text-xs text-gray-500 mt-2">{alert.time}</p>
                        </div>
                        <button
                          className={`px-3 py-1.5 text-sm rounded ${
                            alert.type === "critical"
                              ? "bg-red-600 text-white hover:bg-red-700"
                              : alert.type === "warning"
                              ? "bg-yellow-600 text-white hover:bg-yellow-700"
                              : "bg-blue-600 text-white hover:bg-blue-700"
                          }`}
                        >
                          Review
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Quick Actions */}
          <div className="bg-white border border-gray-200 rounded-lg p-6">
            <h3 className="font-semibold text-gray-900 mb-4">Quick Actions</h3>
            <div className="space-y-3">
              {quickActions.map((action) => {
                const IconComponent = action.icon;
                return (
                  <Link
                    key={action.id}
                    to={`/karnovate/${action.id}`}
                    className="flex items-center gap-3 p-3 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors"
                  >
                    <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${getMetricColor(action.color)}`}>
                      <IconComponent className="w-5 h-5" />
                    </div>
                    <div className="flex-1">
                      <h4 className="font-semibold text-gray-900 text-sm">{action.title}</h4>
                      <p className="text-xs text-gray-500">{action.description}</p>
                    </div>
                    <ChevronRight className="w-4 h-4 text-gray-400" />
                  </Link>
                );
              })}
            </div>
          </div>
        </div>

        {/* Recent Activity */}
        <div className="mt-6 bg-white border border-gray-200 rounded-lg p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-semibold text-gray-900">Recent Activity</h3>
            <Link to="/karnovate/activity" className="text-sm text-blue-600 hover:text-blue-700">
              View All
            </Link>
          </div>
          <div className="space-y-3">
            {recentActivity.map((activity) => {
              const IconComponent = activity.icon;
              return (
                <div key={activity.id} className="flex items-start gap-4 p-3 hover:bg-gray-50 rounded-lg">
                  <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${getMetricColor(activity.color)}`}>
                    <IconComponent className="w-5 h-5" />
                  </div>
                  <div className="flex-1">
                    <h4 className="font-semibold text-gray-900 text-sm">{activity.action}</h4>
                    <p className="text-sm text-gray-600 mt-0.5">{activity.user}</p>
                    <p className="text-xs text-gray-500 mt-1">{activity.time}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
