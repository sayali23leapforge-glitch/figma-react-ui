import { Shield, Users, BarChart3, Settings, Zap, Bell, Crown, User, Eye, Pencil, Filter } from "lucide-react";
import { Badge } from "../../components/ui/badge";
import { Button } from "../../components/ui/button";
import { Switch } from "../../components/ui/switch";
import { Checkbox } from "../../components/ui/checkbox";
import { Link } from "react-router";
import { useState } from "react";

export function FeaturePermissionMatrix() {
  const [activeTab, setActiveTab] = useState("features");

  const roles = [
    { id: "super-admin", name: "Super Admin", users: "8 users", icon: Crown, color: "text-red-600" },
    { id: "admin", name: "Admin", users: "24 users", icon: Shield, color: "text-blue-600" },
    { id: "manager", name: "Manager", users: "42 users", icon: Users, color: "text-green-600" },
    { id: "editor", name: "Editor", users: "82 users", icon: Pencil, color: "text-orange-600" },
    { id: "viewer", name: "Viewer", users: "98 users", icon: Eye, color: "text-gray-600" },
  ];

  const [features, setFeatures] = useState([
    {
      id: "user-management",
      icon: Users,
      iconBg: "bg-blue-100",
      iconColor: "text-blue-600",
      name: "User Management",
      description: "Create, edit, delete users",
      permissions: {
        "super-admin": true,
        "admin": true,
        "manager": true,
        "editor": false,
        "viewer": false,
      },
    },
    {
      id: "role-management",
      icon: Shield,
      iconBg: "bg-green-100",
      iconColor: "text-green-600",
      name: "Role Management",
      description: "Define and assign roles",
      permissions: {
        "super-admin": true,
        "admin": true,
        "manager": false,
        "editor": false,
        "viewer": false,
      },
    },
    {
      id: "analytics-reports",
      icon: BarChart3,
      iconBg: "bg-purple-100",
      iconColor: "text-purple-600",
      name: "Analytics & Reports",
      description: "View and generate reports",
      permissions: {
        "super-admin": true,
        "admin": true,
        "manager": true,
        "editor": true,
        "viewer": true,
      },
    },
    {
      id: "system-configuration",
      icon: Settings,
      iconBg: "bg-orange-100",
      iconColor: "text-orange-600",
      name: "System Configuration",
      description: "Configure system settings",
      permissions: {
        "super-admin": true,
        "admin": true,
        "manager": false,
        "editor": false,
        "viewer": false,
      },
    },
    {
      id: "api-access",
      icon: Zap,
      iconBg: "bg-red-100",
      iconColor: "text-red-600",
      name: "API Access",
      description: "Manage API keys and tokens",
      permissions: {
        "super-admin": true,
        "admin": true,
        "manager": false,
        "editor": false,
        "viewer": false,
      },
    },
    {
      id: "notifications",
      icon: Bell,
      iconBg: "bg-blue-100",
      iconColor: "text-blue-600",
      name: "Notifications",
      description: "Send and manage notifications",
      permissions: {
        "super-admin": true,
        "admin": true,
        "manager": true,
        "editor": true,
        "viewer": true,
      },
    },
  ]);

  const handleToggle = (featureId: string, roleId: string) => {
    setFeatures(features.map(feature => {
      if (feature.id === featureId) {
        return {
          ...feature,
          permissions: {
            ...feature.permissions,
            [roleId]: !feature.permissions[roleId as keyof typeof feature.permissions],
          },
        };
      }
      return feature;
    }));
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
              <h3 className="text-xl font-bold text-gray-900">Feature Permission Matrix</h3>
              <p className="text-gray-600">Configure feature access permissions for each role</p>
            </div>
            <div className="flex items-center gap-2">
              <Button variant="outline" size="sm">
                <Shield className="w-4 h-4 mr-2" />
                Export
              </Button>
              <Button variant="outline" size="sm">
                <Filter className="w-4 h-4 mr-2" />
                Filter
              </Button>
              <Button className="bg-blue-600 hover:bg-blue-700 text-white">
                <span className="mr-2">💾</span>
                Save Changes
              </Button>
            </div>
          </div>

          {/* Matrix Table */}
          <div className="overflow-x-auto">
            <table className="w-full border-collapse">
              <thead>
                <tr className="border-b-2 border-gray-200">
                  <th className="text-left py-4 px-4">
                    <Checkbox />
                  </th>
                  <th className="text-left py-4 px-4 font-semibold text-gray-700">Feature</th>
                  {roles.map((role) => {
                    const Icon = role.icon;
                    return (
                      <th key={role.id} className="text-center py-4 px-4">
                        <div className="flex flex-col items-center gap-1">
                          <div className="bg-white p-2 rounded-lg border-2 border-gray-200">
                            <Icon className={`w-5 h-5 ${role.color}`} />
                          </div>
                          <div className="text-sm font-semibold text-gray-900">{role.name}</div>
                          <div className="text-xs text-gray-500">{role.users}</div>
                        </div>
                      </th>
                    );
                  })}
                </tr>
              </thead>
              <tbody>
                {features.map((feature) => {
                  const Icon = feature.icon;
                  return (
                    <tr key={feature.id} className="border-b border-gray-100 hover:bg-gray-50">
                      <td className="py-4 px-4">
                        <Checkbox />
                      </td>
                      <td className="py-4 px-4">
                        <div className="flex items-center gap-3">
                          <div className={`${feature.iconBg} p-2 rounded-lg`}>
                            <Icon className={`w-5 h-5 ${feature.iconColor}`} />
                          </div>
                          <div>
                            <p className="font-medium text-gray-900">{feature.name}</p>
                            <p className="text-sm text-gray-600">{feature.description}</p>
                          </div>
                        </div>
                      </td>
                      {roles.map((role) => (
                        <td key={role.id} className="py-4 px-4 text-center">
                          <div className="flex justify-center">
                            <Switch
                              checked={feature.permissions[role.id as keyof typeof feature.permissions]}
                              onCheckedChange={() => handleToggle(feature.id, role.id)}
                              className="data-[state=checked]:bg-blue-600"
                            />
                          </div>
                        </td>
                      ))}
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>

          {/* Pagination */}
          <div className="flex items-center justify-between mt-6 pt-6 border-t border-gray-200">
            <p className="text-sm text-gray-600">Showing 6 of 8 features</p>
            <div className="flex items-center gap-2">
              <Button variant="outline" size="sm">←</Button>
              <Button variant="outline" size="sm" className="bg-blue-600 text-white">1</Button>
              <Button variant="outline" size="sm">→</Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
