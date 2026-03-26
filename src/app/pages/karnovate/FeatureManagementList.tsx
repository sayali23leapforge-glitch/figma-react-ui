import { Shield, Users, BarChart3, Settings, Zap, Bell, AlertTriangle, Plus, Filter } from "lucide-react";
import { Badge } from "../../components/ui/badge";
import { Button } from "../../components/ui/button";
import { Switch } from "../../components/ui/switch";
import { Link } from "react-router";
import { useState } from "react";

export function FeatureManagementList() {
  const [activeTab, setActiveTab] = useState("features");

  const stats = [
    { icon: Plus, iconBg: "bg-blue-100", iconColor: "text-blue-600", value: "24", label: "Total Features" },
    { icon: Shield, iconBg: "bg-green-100", iconColor: "text-green-600", value: "18", label: "Active" },
    { icon: AlertTriangle, iconBg: "bg-yellow-100", iconColor: "text-yellow-600", value: "4", label: "Beta" },
    { icon: AlertTriangle, iconBg: "bg-red-100", iconColor: "text-red-600", value: "2", label: "Disabled" },
  ];

  const [features, setFeatures] = useState([
    {
      id: "user-management",
      icon: Users,
      iconBg: "bg-blue-100",
      iconColor: "text-blue-600",
      name: "User Management",
      description: "Complete user lifecycle management including creation, modification, and deletion",
      status: "Active",
      statusColor: "bg-green-100 text-green-700",
      usersAffected: "247 users affected",
      lastUpdated: "Last updated 2 hours ago",
      enabled: true,
    },
    {
      id: "role-management",
      icon: Shield,
      iconBg: "bg-green-100",
      iconColor: "text-green-600",
      name: "Role Management",
      description: "Define and manage user roles with granular permission controls",
      status: "Active",
      statusColor: "bg-green-100 text-green-700",
      usersAffected: "15 roles configured",
      lastUpdated: "Last updated 1 day ago",
      enabled: true,
    },
    {
      id: "analytics-reports",
      icon: BarChart3,
      iconBg: "bg-purple-100",
      iconColor: "text-purple-600",
      name: "Analytics & Reports",
      description: "Comprehensive analytics dashboard with custom reporting capabilities",
      status: "Active",
      statusColor: "bg-green-100 text-green-700",
      usersAffected: "12 reports generated today",
      lastUpdated: "Last updated 30 minutes ago",
      enabled: true,
    },
    {
      id: "system-configuration",
      icon: Settings,
      iconBg: "bg-orange-100",
      iconColor: "text-orange-600",
      name: "System Configuration",
      description: "Advanced system settings and configuration management tools",
      status: "Beta",
      statusColor: "bg-yellow-100 text-yellow-700",
      usersAffected: "5 configurations pending",
      lastUpdated: "Last updated 3 hours ago",
      enabled: true,
    },
    {
      id: "audit-logs",
      icon: Shield,
      iconBg: "bg-blue-100",
      iconColor: "text-blue-600",
      name: "Audit Logs",
      description: "Comprehensive audit trail and compliance logging system",
      status: "Active",
      statusColor: "bg-green-100 text-green-700",
      usersAffected: "1,247 events logged today",
      lastUpdated: "Last updated 5 minutes ago",
      enabled: true,
    },
    {
      id: "security-alerts",
      icon: AlertTriangle,
      iconBg: "bg-red-100",
      iconColor: "text-red-600",
      name: "Security Alerts",
      description: "Real-time security monitoring and threat detection system",
      status: "Disabled",
      statusColor: "bg-red-100 text-red-700",
      usersAffected: "Feature temporarily disabled",
      lastUpdated: "Last updated 2 days ago",
      enabled: false,
    },
  ]);

  const handleToggle = (featureId: string) => {
    setFeatures(features.map(feature =>
      feature.id === featureId ? { ...feature, enabled: !feature.enabled } : feature
    ));
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b border-gray-200 px-8 py-6">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Product Access Management</h1>
            <nav className="flex items-center gap-2 text-sm text-gray-500 mt-2">
              <Link to="/karnovate" className="text-blue-600 hover:text-blue-700">Home</Link>
              <span>/</span>
              <Link to="/karnovate/products" className="text-blue-600 hover:text-blue-700">Products</Link>
              <span>/</span>
              <span className="text-gray-900">Access Management</span>
            </nav>
          </div>
          <div className="flex items-center gap-3">
            <div className="relative">
              <div className="absolute -top-1 -right-1 w-5 h-5 bg-red-500 rounded-full flex items-center justify-center">
                <span className="text-white text-xs font-semibold">3</span>
              </div>
              <Button variant="outline" size="icon" className="w-10 h-10">
                <span className="text-xl">🔔</span>
              </Button>
            </div>
            <Button className="bg-orange-500 hover:bg-orange-600 text-white">
              + New Product
            </Button>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto p-8">
        {/* Product Header */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 mb-6">
          <div className="flex items-start justify-between">
            <div className="flex items-center gap-4">
              <div className="bg-blue-600 p-4 rounded-xl">
                <Shield className="w-8 h-8 text-white" />
              </div>
              <div>
                <h2 className="text-2xl font-bold text-gray-900">IAM Security Suite</h2>
                <p className="text-gray-600">Identity and Access Management Platform</p>
                <div className="flex items-center gap-3 mt-2">
                  <div className="flex items-center gap-1">
                    <div className="w-2 h-2 bg-green-500 rounded-full" />
                    <span className="text-sm text-gray-600">Active</span>
                  </div>
                  <span className="text-sm text-gray-400">Version 2.1.0</span>
                  <span className="text-sm text-gray-400">247 Users</span>
                </div>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <Button variant="outline">
                <span className="mr-2">⚙️</span>
                Configure
              </Button>
              <Button className="bg-blue-600 hover:bg-blue-700 text-white">
                <span className="mr-2">💾</span>
                Save Changes
              </Button>
            </div>
          </div>
        </div>

        {/* Tabs */}
        <div className="bg-white rounded-t-xl shadow-sm border border-gray-200 border-b-0">
          <div className="flex items-center gap-8 px-6">
            <button
              onClick={() => setActiveTab("overview")}
              className={`flex items-center gap-2 py-4 border-b-2 transition-colors ${
                activeTab === "overview"
                  ? "border-blue-600 text-blue-600"
                  : "border-transparent text-gray-600 hover:text-gray-900"
              }`}
            >
              <span className="text-lg">ℹ️</span>
              <span className="font-medium">Overview</span>
            </button>
            <button
              onClick={() => setActiveTab("users")}
              className={`flex items-center gap-2 py-4 border-b-2 transition-colors ${
                activeTab === "users"
                  ? "border-blue-600 text-blue-600"
                  : "border-transparent text-gray-600 hover:text-gray-900"
              }`}
            >
              <Users className="w-4 h-4" />
              <span className="font-medium">Users</span>
            </button>
            <button
              onClick={() => setActiveTab("roles")}
              className={`flex items-center gap-2 py-4 border-b-2 transition-colors ${
                activeTab === "roles"
                  ? "border-blue-600 text-blue-600"
                  : "border-transparent text-gray-600 hover:text-gray-900"
              }`}
            >
              <Shield className="w-4 h-4" />
              <span className="font-medium">Roles</span>
            </button>
            <button
              onClick={() => setActiveTab("features")}
              className={`flex items-center gap-2 py-4 border-b-2 transition-colors ${
                activeTab === "features"
                  ? "border-blue-600 text-blue-600"
                  : "border-transparent text-gray-600 hover:text-gray-900"
              }`}
            >
              <Zap className="w-4 h-4" />
              <span className="font-medium">Features</span>
            </button>
            <button
              onClick={() => setActiveTab("access")}
              className={`flex items-center gap-2 py-4 border-b-2 transition-colors ${
                activeTab === "access"
                  ? "border-blue-600 text-blue-600"
                  : "border-transparent text-gray-600 hover:text-gray-900"
              }`}
            >
              <span className="text-lg">🔐</span>
              <span className="font-medium">Access</span>
            </button>
          </div>
        </div>

        {/* Content */}
        <div className="bg-white rounded-b-xl shadow-sm border border-gray-200 p-8">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h3 className="text-xl font-bold text-gray-900">Feature Management</h3>
              <p className="text-gray-600">Configure and manage product features and their availability</p>
            </div>
            <div className="flex items-center gap-2">
              <Button variant="outline" size="sm">
                <Filter className="w-4 h-4 mr-2" />
                Filter
              </Button>
              <Button className="bg-blue-600 hover:bg-blue-700 text-white">
                <Plus className="w-4 h-4 mr-2" />
                Add Feature
              </Button>
            </div>
          </div>

          {/* Stats Cards */}
          <div className="grid grid-cols-4 gap-6 mb-8">
            {stats.map((stat, index) => {
              const Icon = stat.icon;
              return (
                <div key={index} className="bg-gradient-to-br from-gray-50 to-white border border-gray-200 rounded-xl p-4">
                  <div className={`${stat.iconBg} w-10 h-10 rounded-lg flex items-center justify-center mb-3`}>
                    <Icon className={`w-5 h-5 ${stat.iconColor}`} />
                  </div>
                  <h3 className="text-3xl font-bold text-gray-900 mb-1">{stat.value}</h3>
                  <p className="text-sm text-gray-600">{stat.label}</p>
                </div>
              );
            })}
          </div>

          {/* Features List */}
          <div className="space-y-4">
            {features.map((feature) => {
              const Icon = feature.icon;
              return (
                <div
                  key={feature.id}
                  className="border border-gray-200 rounded-xl p-6 hover:border-blue-300 hover:shadow-md transition-all"
                >
                  <div className="flex items-start justify-between">
                    <div className="flex items-start gap-4 flex-1">
                      <div className={`${feature.iconBg} p-3 rounded-xl flex-shrink-0`}>
                        <Icon className={`w-6 h-6 ${feature.iconColor}`} />
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center gap-3 mb-2">
                          <h4 className="font-bold text-gray-900">{feature.name}</h4>
                          <Badge className={feature.statusColor}>{feature.status}</Badge>
                        </div>
                        <p className="text-gray-600 mb-3">{feature.description}</p>
                        <div className="flex items-center gap-6 text-sm text-gray-600">
                          <span>• {feature.usersAffected}</span>
                          <span>• {feature.lastUpdated}</span>
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center gap-3 flex-shrink-0">
                      <Button variant="outline" size="icon">
                        <Settings className="w-4 h-4" />
                      </Button>
                      <Switch
                        checked={feature.enabled}
                        onCheckedChange={() => handleToggle(feature.id)}
                        className="data-[state=checked]:bg-blue-600"
                      />
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Footer */}
      <div className="max-w-7xl mx-auto px-8 pb-8">
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 text-center text-sm text-gray-600">
          © 2024 Karnovate Enterprise Suite. All rights reserved.
        </div>
      </div>
    </div>
  );
}
