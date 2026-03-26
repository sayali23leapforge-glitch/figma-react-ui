import { Link } from "react-router";
import {
  Menu, Bell, User, Plus, Users, Activity, Shield, AlertTriangle,
  CheckCircle, TrendingUp, TrendingDown, ChevronRight, Home
} from "lucide-react";

export function IAMDashboardMobile() {
  const metrics = [
    {
      id: "users",
      label: "IAM Users",
      value: "1,247",
      change: "+5.3%",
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
      icon: TrendingUp,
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
      period: "from last week",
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
      description: "Multiple failed login attempts detected from IP address 192.168.45.120",
      time: "2 minutes ago",
    },
    {
      id: "2",
      type: "warning",
      title: "Suspicious Activity",
      description: "Unusual account activity was detected for user sarah.j@acmecorp.com",
      time: "10 minutes ago",
    },
    {
      id: "3",
      type: "info",
      title: "Policy Violation",
      description: "Password policy not met for 8 users. Please review and update.",
      time: "1 hour ago",
    },
    {
      id: "4",
      type: "critical",
      title: "Session Timeout",
      description: "5 sessions timed out due to inactivity. Immediate action required.",
      time: "2 hours ago",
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
      title: "Manage Policies",
      description: "Configure security and access policies",
      icon: Shield,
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
      user: "sarah.j@acmecorp.com",
      tenant: "Acme Corp",
      time: "2 minutes ago",
    },
    {
      id: "2",
      action: "Security policy updated",
      user: "Password policy strengthened for all tenants",
      time: "15 minutes ago",
    },
    {
      id: "3",
      action: "Role assignment changed",
      user: "Michael Chen promoted to Super Admin",
      time: "1 hour ago",
    },
    {
      id: "4",
      action: "Failed login attempt detected",
      user: "Multiple failed attempts from IP: 192.168.1.100",
      time: "2 hours ago",
    },
  ];

  const getAlertColor = (type: string) => {
    switch (type) {
      case "critical":
        return "bg-red-50 border-red-200";
      case "warning":
        return "bg-yellow-50 border-yellow-200";
      case "info":
        return "bg-blue-50 border-blue-200";
      default:
        return "bg-gray-50 border-gray-200";
    }
  };

  const getAlertIcon = (type: string) => {
    switch (type) {
      case "critical":
        return "bg-red-100 text-red-600";
      case "warning":
        return "bg-yellow-100 text-yellow-600";
      case "info":
        return "bg-blue-100 text-blue-600";
      default:
        return "bg-gray-100 text-gray-600";
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      {/* Header */}
      <div className="bg-slate-800 text-white">
        <div className="px-4 py-3 flex items-center justify-between">
          <button className="p-2 hover:bg-slate-700 rounded-lg">
            <Menu className="w-6 h-6" />
          </button>

          <div className="flex items-center gap-3">
            <div className="w-8 h-8 bg-orange-500 rounded-lg flex items-center justify-center">
              <span className="font-semibold">K</span>
            </div>
            <div>
              <div className="text-sm font-semibold">IAM Dashboard</div>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button className="p-2 hover:bg-slate-700 rounded-lg relative">
              <Bell className="w-5 h-5" />
              <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full"></span>
            </button>
            <button className="p-2 hover:bg-slate-700 rounded-lg">
              <img
                src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop"
                alt="User"
                className="w-6 h-6 rounded-full"
              />
            </button>
          </div>
        </div>

        {/* Status Banner */}
        <div className="bg-red-600 px-4 py-3 flex items-center justify-between">
          <div className="flex items-center gap-3 flex-1 min-w-0">
            <AlertTriangle className="w-5 h-5 flex-shrink-0" />
            <div className="flex-1 min-w-0">
              <p className="text-sm font-semibold truncate">Critical Security Alert</p>
              <p className="text-xs opacity-90 truncate">Multiple failed login attempts detected from unusual locations. Immediate review recommended.</p>
            </div>
          </div>
          <button className="ml-3 px-3 py-1.5 bg-white text-red-600 text-sm rounded hover:bg-red-50 flex-shrink-0">
            View Details
          </button>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 overflow-y-auto">
        {/* Overview Section */}
        <div className="p-4">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-semibold text-gray-900">Overview</h2>
            <button className="text-sm text-blue-600 hover:text-blue-700">View All</button>
          </div>

          <div className="grid grid-cols-2 gap-3">
            {metrics.map((metric) => {
              const IconComponent = metric.icon;
              return (
                <div key={metric.id} className="bg-white border border-gray-200 rounded-lg p-4">
                  <div className="flex items-center justify-between mb-3">
                    <div className={`w-10 h-10 bg-${metric.color}-100 rounded-lg flex items-center justify-center`}>
                      <IconComponent className={`w-5 h-5 text-${metric.color}-600`} />
                    </div>
                    {metric.trend === "up" ? (
                      <TrendingUp className="w-4 h-4 text-green-600" />
                    ) : (
                      <TrendingDown className="w-4 h-4 text-red-600" />
                    )}
                  </div>
                  <div className="text-2xl font-semibold text-gray-900 mb-1">{metric.value}</div>
                  <div className="text-xs text-gray-500 mb-2">{metric.label}</div>
                  <div className={`text-xs ${metric.trend === 'up' ? 'text-green-600' : 'text-red-600'}`}>
                    {metric.change} <span className="text-gray-500">{metric.period}</span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Authentication Trend Chart Placeholder */}
        <div className="px-4 pb-4">
          <div className="bg-white border border-gray-200 rounded-lg p-4">
            <h3 className="font-semibold text-gray-900 mb-3">Authentication Trend</h3>
            <p className="text-xs text-gray-500 mb-4">Login activity over the last 30 days</p>
            <div className="h-32 bg-gradient-to-t from-blue-50 to-transparent rounded flex items-end justify-around p-2">
              <div className="w-1 h-16 bg-blue-600 rounded-t"></div>
              <div className="w-1 h-20 bg-blue-600 rounded-t"></div>
              <div className="w-1 h-12 bg-blue-600 rounded-t"></div>
              <div className="w-1 h-24 bg-blue-600 rounded-t"></div>
              <div className="w-1 h-18 bg-blue-600 rounded-t"></div>
              <div className="w-1 h-28 bg-blue-600 rounded-t"></div>
              <div className="w-1 h-22 bg-blue-600 rounded-t"></div>
            </div>
          </div>
        </div>

        {/* Security Alerts */}
        <div className="px-4 pb-4">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-semibold text-gray-900">Security Alert</h2>
            <Link to="/karnovate/alerts" className="text-sm text-blue-600 hover:text-blue-700">
              View All Alerts
            </Link>
          </div>

          <div className="space-y-3">
            {alerts.slice(0, 3).map((alert) => (
              <div key={alert.id} className={`border rounded-lg p-4 ${getAlertColor(alert.type)}`}>
                <div className="flex items-start gap-3">
                  <div className={`w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0 ${getAlertIcon(alert.type)}`}>
                    <AlertTriangle className="w-4 h-4" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <h4 className="font-semibold text-gray-900 text-sm mb-1">{alert.title}</h4>
                    <p className="text-xs text-gray-600 mb-2">{alert.description}</p>
                    <p className="text-xs text-gray-500">{alert.time}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Quick Actions */}
        <div className="px-4 pb-4">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">Quick Action</h2>
          <div className="grid grid-cols-2 gap-3">
            {quickActions.map((action) => {
              const IconComponent = action.icon;
              return (
                <Link
                  key={action.id}
                  to={`/karnovate/${action.id}`}
                  className="bg-white border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow"
                >
                  <div className={`w-10 h-10 bg-${action.color}-100 rounded-lg flex items-center justify-center mb-3`}>
                    <IconComponent className={`w-5 h-5 text-${action.color}-600`} />
                  </div>
                  <h4 className="font-semibold text-gray-900 text-sm mb-1">{action.title}</h4>
                  <p className="text-xs text-gray-500">{action.description}</p>
                </Link>
              );
            })}
          </div>
        </div>

        {/* Recent Activity */}
        <div className="px-4 pb-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-semibold text-gray-900">Recent Activity</h2>
            <Link to="/karnovate/activity" className="text-sm text-blue-600 hover:text-blue-700">
              View All
            </Link>
          </div>

          <div className="bg-white border border-gray-200 rounded-lg divide-y divide-gray-100">
            {recentActivity.map((activity) => (
              <div key={activity.id} className="p-4 hover:bg-gray-50">
                <div className="flex items-start gap-3">
                  <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center flex-shrink-0">
                    <CheckCircle className="w-4 h-4 text-green-600" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <h4 className="font-semibold text-gray-900 text-sm mb-0.5">{activity.action}</h4>
                    <p className="text-xs text-gray-600 mb-1">{activity.user}</p>
                    <p className="text-xs text-gray-500">{activity.time}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Floating Action Button */}
      <button className="fixed bottom-6 right-6 w-14 h-14 bg-orange-500 rounded-full shadow-lg flex items-center justify-center hover:bg-orange-600 transition-colors">
        <Plus className="w-6 h-6 text-white" />
      </button>

      {/* Bottom Navigation */}
      <div className="bg-white border-t border-gray-200 px-4 py-2 flex items-center justify-around">
        <Link to="/karnovate" className="flex flex-col items-center gap-1 py-2 px-4">
          <Home className="w-5 h-5 text-blue-600" />
          <span className="text-xs text-blue-600 font-medium">Dashboard</span>
        </Link>
        <Link to="/karnovate/users" className="flex flex-col items-center gap-1 py-2 px-4">
          <Users className="w-5 h-5 text-gray-400" />
          <span className="text-xs text-gray-500">Users</span>
        </Link>
        <Link to="/karnovate/reports" className="flex flex-col items-center gap-1 py-2 px-4">
          <Activity className="w-5 h-5 text-gray-400" />
          <span className="text-xs text-gray-500">Reports</span>
        </Link>
        <Link to="/karnovate/settings" className="flex flex-col items-center gap-1 py-2 px-4">
          <User className="w-5 h-5 text-gray-400" />
          <span className="text-xs text-gray-500">Settings</span>
        </Link>
      </div>
    </div>
  );
}
