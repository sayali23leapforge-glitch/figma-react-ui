import { ArrowLeft, Settings, Edit, Users, UserPlus, Clock, Star, TrendingUp, Shield, Calendar, CheckCircle, Database } from "lucide-react";
import { Badge } from "../../components/ui/badge";
import { Button } from "../../components/ui/button";
import { Link } from "react-router";

export function ProductDetailOverview() {
  const tabs = [
    { id: "overview", label: "Overview", icon: Database, active: true },
    { id: "users", label: "Users & Access", icon: Users },
    { id: "configuration", label: "Configuration", icon: Settings },
    { id: "security", label: "Security", icon: Shield },
    { id: "analytics", label: "Analytics", icon: TrendingUp },
    { id: "logs", label: "Logs", icon: Clock },
  ];

  const features = [
    { icon: UserPlus, label: "Employee Onboarding", description: "Streamlined recruitment process", iconBg: "bg-blue-50", iconColor: "text-blue-600" },
    { icon: Clock, label: "Attendance Tracking", description: "Real-time monitoring", iconBg: "bg-purple-50", iconColor: "text-purple-600" },
    { icon: TrendingUp, label: "Payroll Management", description: "Automated salary processing", iconBg: "bg-green-50", iconColor: "text-green-600" },
    { icon: Star, label: "Performance Review", description: "360-degree feedback", iconBg: "bg-orange-50", iconColor: "text-orange-600" },
  ];

  const usageMetrics = [
    { label: "Active Users", value: "247", change: "+12% this month", color: "text-blue-600", changeColor: "text-green-600" },
    { label: "Transactions", value: "1,847", change: "+8% this month", color: "text-green-600", changeColor: "text-green-600" },
    { label: "Uptime", value: "98.5%", change: "Last 30 days", color: "text-purple-600", changeColor: "text-gray-600" },
    { label: "User Rating", value: "4.8", change: "Based on 156 reviews", color: "text-orange-600", changeColor: "text-gray-600" },
  ];

  const recentActivity = [
    { icon: Users, label: "User permissions updated", time: "2 hours ago", color: "text-blue-600", bg: "bg-blue-100" },
    { icon: Shield, label: "Security policy enabled", time: "1 day ago", color: "text-green-600", bg: "bg-green-100" },
    { icon: Settings, label: "System maintenance completed", time: "3 days ago", color: "text-purple-600", bg: "bg-purple-100" },
    { icon: CheckCircle, label: "New module activated", time: "1 week ago", color: "text-orange-600", bg: "bg-orange-100" },
  ];

  const quickStats = {
    licenseType: "Enterprise",
    deployment: "Cloud",
    version: "v2.4.1",
    lastUpdated: "2 days ago",
    supportLevel: "Premium",
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b border-gray-200 px-8 py-6">
        <div className="flex items-center justify-between mb-4">
          <Link to="/karnovate/products" className="flex items-center gap-2 text-blue-600 hover:text-blue-700">
            <ArrowLeft className="w-4 h-4" />
            Back to Products
          </Link>
          <div className="flex gap-3">
            <Button variant="outline">
              <Settings className="w-4 h-4 mr-2" />
              Settings
            </Button>
            <Button className="bg-blue-600 hover:bg-blue-700 text-white">
              <Edit className="w-4 h-4 mr-2" />
              Manage
            </Button>
          </div>
        </div>

        <div className="flex items-start gap-4">
          <div className="bg-blue-600 p-4 rounded-xl">
            <Users className="w-8 h-8 text-white" />
          </div>
          <div className="flex-1">
            <h1 className="text-3xl font-bold text-gray-900">Human Resource Management</h1>
            <div className="flex items-center gap-3 mt-2">
              <Badge className="bg-green-100 text-green-700">
                Active
              </Badge>
              <span className="text-sm text-gray-600">247 Active Users</span>
            </div>
          </div>
        </div>

        {/* Breadcrumb */}
        <nav className="flex items-center gap-2 text-sm text-gray-500 mt-4">
          <Link to="/karnovate" className="hover:text-gray-700">Home</Link>
          <span>/</span>
          <Link to="/karnovate/products" className="hover:text-gray-700">Products & Apps</Link>
          <span>/</span>
          <span className="text-gray-900">HRM Details</span>
        </nav>
      </div>

      {/* Tabs */}
      <div className="bg-white border-b border-gray-200">
        <div className="px-8">
          <div className="flex items-center gap-1">
            {tabs.map((tab) => {
              const Icon = tab.icon;
              return (
                <button
                  key={tab.id}
                  className={`flex items-center gap-2 px-4 py-3 border-b-2 transition-colors ${
                    tab.active
                      ? "border-blue-600 text-blue-600"
                      : "border-transparent text-gray-600 hover:text-gray-900"
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  <span className="text-sm font-medium">{tab.label}</span>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      <div className="p-8">
        <div className="grid grid-cols-3 gap-6">
          {/* Main Content */}
          <div className="col-span-2 space-y-6">
            {/* Product Description */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
              <h2 className="text-xl font-semibold text-gray-900 mb-4">Product Description</h2>
              <p className="text-gray-700 leading-relaxed mb-6">
                Our comprehensive Human Resource Management system provides end-to-end solutions for managing your workforce. 
                From employee onboarding to performance evaluation, this platform streamlines all HR processes while ensuring 
                compliance with industry standards and regulations.
              </p>

              <div className="grid grid-cols-2 gap-4">
                {features.map((feature, index) => {
                  const Icon = feature.icon;
                  return (
                    <div key={index} className={`${feature.iconBg} p-4 rounded-lg`}>
                      <div className="flex items-center gap-3 mb-2">
                        <div className="bg-white p-2 rounded-lg">
                          <Icon className={`w-5 h-5 ${feature.iconColor}`} />
                        </div>
                        <h3 className="font-medium text-gray-900">{feature.label}</h3>
                      </div>
                      <p className="text-sm text-gray-600">{feature.description}</p>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Usage Metrics */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
              <h2 className="text-xl font-semibold text-gray-900 mb-2">Usage Metrics</h2>
              <p className="text-sm text-gray-600 mb-6">Current month performance indicators</p>

              <div className="grid grid-cols-4 gap-6">
                {usageMetrics.map((metric, index) => (
                  <div key={index} className="text-center">
                    <p className={`text-3xl font-bold ${metric.color} mb-1`}>{metric.value}</p>
                    <p className="text-sm text-gray-900 font-medium mb-1">{metric.label}</p>
                    <p className={`text-xs ${metric.changeColor}`}>{metric.change}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Quick Stats */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
              <h3 className="font-semibold text-gray-900 mb-4">Quick Stats</h3>
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-600">License Type</span>
                  <span className="font-medium text-gray-900">{quickStats.licenseType}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-600">Deployment</span>
                  <span className="font-medium text-gray-900">{quickStats.deployment}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-600">Version</span>
                  <span className="font-medium text-gray-900">{quickStats.version}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-600">Last Updated</span>
                  <span className="font-medium text-gray-900">{quickStats.lastUpdated}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-600">Support Level</span>
                  <Badge className="bg-green-100 text-green-700">{quickStats.supportLevel}</Badge>
                </div>
              </div>
            </div>

            {/* Recent Activity */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
              <h3 className="font-semibold text-gray-900 mb-4">Recent Activity</h3>
              <div className="space-y-3">
                {recentActivity.map((activity, index) => {
                  const Icon = activity.icon;
                  return (
                    <div key={index} className="flex items-start gap-3">
                      <div className={`${activity.bg} p-2 rounded-lg flex-shrink-0`}>
                        <Icon className={`w-4 h-4 ${activity.color}`} />
                      </div>
                      <div className="flex-1">
                        <p className="text-sm font-medium text-gray-900">{activity.label}</p>
                        <p className="text-xs text-gray-500">{activity.time}</p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
