import { Shield, Users, Crown, Eye, User, Settings, Edit } from "lucide-react";
import { Badge } from "../../components/ui/badge";
import { Button } from "../../components/ui/button";
import { Switch } from "../../components/ui/switch";
import { Link } from "react-router";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../../components/ui/select";

export function ProductAccessRoles() {
  const tabs = [
    { id: "overview", label: "Product Overview" },
    { id: "users", label: "Users" },
    { id: "roles", label: "Roles", active: true },
    { id: "features", label: "Features" },
    { id: "access", label: "Effective Access" },
  ];

  const stats = [
    { label: "Total Roles", value: "12", color: "text-blue-600" },
    { label: "Active", value: "9", color: "text-green-600" },
    { label: "System", value: "5", color: "text-purple-600" },
    { label: "Custom", value: "7", color: "text-orange-600" },
  ];

  const roles = [
    {
      id: "super-admin",
      name: "Super Admin",
      type: "System Role",
      typeColor: "bg-red-100 text-red-700",
      description: "Complete system access with full administrative privileges",
      icon: Crown,
      iconBg: "bg-red-100",
      iconColor: "text-red-600",
      users: 8,
      permissions: "All",
      enabled: true,
    },
    {
      id: "administrator",
      name: "Administrator",
      type: "System Role",
      typeColor: "bg-blue-100 text-blue-700",
      description: "Full access to manage users, roles, and system settings",
      icon: Shield,
      iconBg: "bg-blue-100",
      iconColor: "text-blue-600",
      users: 15,
      permissions: "45",
      enabled: true,
    },
    {
      id: "manager",
      name: "Manager",
      type: "System Role",
      typeColor: "bg-green-100 text-green-700",
      description: "Manage team members and oversee project workflows",
      icon: Users,
      iconBg: "bg-green-100",
      iconColor: "text-green-600",
      users: 42,
      permissions: "28",
      enabled: true,
    },
    {
      id: "power-user",
      name: "Power User",
      type: "Custom Role",
      typeColor: "bg-purple-100 text-purple-700",
      description: "Advanced user with extended permissions and features",
      icon: User,
      iconBg: "bg-purple-100",
      iconColor: "text-purple-600",
      users: 67,
      permissions: "22",
      enabled: true,
    },
    {
      id: "standard-user",
      name: "Standard User",
      type: "System Role",
      typeColor: "bg-yellow-100 text-yellow-700",
      description: "Basic access to core features and functionalities",
      icon: User,
      iconBg: "bg-yellow-100",
      iconColor: "text-yellow-600",
      users: 115,
      permissions: "12",
      enabled: true,
    },
    {
      id: "viewer",
      name: "Viewer",
      type: "System Role",
      typeColor: "bg-gray-100 text-gray-700",
      description: "Read-only access to view data and reports",
      icon: Eye,
      iconBg: "bg-gray-100",
      iconColor: "text-gray-600",
      users: 0,
      permissions: "5",
      enabled: false,
    },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b border-gray-200 px-8 py-6">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Product Access Management</h1>
            <nav className="flex items-center gap-2 text-sm text-gray-500 mt-2">
              <Link to="/karnovate" className="hover:text-gray-700">Home</Link>
              <span>/</span>
              <Link to="/karnovate/products" className="hover:text-gray-700">Products</Link>
              <span>/</span>
              <span className="text-gray-900">Access Management</span>
            </nav>
          </div>
          <div className="flex gap-2">
            <Badge className="bg-red-100 text-red-700">
              <div className="w-2 h-2 bg-red-600 rounded-full mr-2" />
              3
            </Badge>
            <Button className="bg-orange-500 hover:bg-orange-600 text-white">
              + New Product
            </Button>
          </div>
        </div>
      </div>

      <div className="p-8">
        {/* Product Header */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 mb-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="bg-blue-600 p-4 rounded-xl">
                <Shield className="w-8 h-8 text-white" />
              </div>
              <div>
                <h2 className="text-2xl font-bold text-gray-900">IAM Security Suite</h2>
                <p className="text-gray-600">Identity and Access Management Platform</p>
                <div className="flex items-center gap-3 mt-2">
                  <Badge className="bg-green-100 text-green-700">Active</Badge>
                  <span className="text-sm text-gray-600">Version 2.1.0</span>
                  <span className="text-sm text-gray-600">•</span>
                  <span className="text-sm text-gray-600">247 Users</span>
                </div>
              </div>
            </div>
            <div className="flex gap-2">
              <Button variant="outline">
                <Settings className="w-4 h-4 mr-2" />
                Configure
              </Button>
              <Button className="bg-blue-600 hover:bg-blue-700 text-white">
                Save Changes
              </Button>
            </div>
          </div>
        </div>

        {/* Tabs */}
        <div className="bg-white rounded-t-xl shadow-sm border border-gray-200 border-b-0">
          <div className="flex items-center gap-1 px-6">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                className={`px-4 py-3 text-sm font-medium transition-colors ${
                  tab.active
                    ? "text-blue-600 border-b-2 border-blue-600"
                    : "text-gray-600 hover:text-gray-900"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* Role Management Content */}
        <div className="bg-white rounded-b-xl shadow-sm border border-gray-200 p-6">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h3 className="text-lg font-semibold text-gray-900">Role Management</h3>
              <p className="text-sm text-gray-600">Configure role-based access control for IAM Security Suite</p>
            </div>
            <Button className="bg-blue-600 hover:bg-blue-700 text-white">
              + Create New Role
            </Button>
          </div>

          {/* Search & Filter */}
          <div className="flex items-center gap-4 mb-6">
            <div className="flex-1 relative">
              <input
                type="text"
                placeholder="Search roles by name or description..."
                className="w-full pl-4 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>
            <Select defaultValue="all-types">
              <SelectTrigger className="w-[180px]">
                <SelectValue placeholder="All Types" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all-types">All Types</SelectItem>
                <SelectItem value="system">System</SelectItem>
                <SelectItem value="custom">Custom</SelectItem>
              </SelectContent>
            </Select>
            <Select defaultValue="all-status">
              <SelectTrigger className="w-[180px]">
                <SelectValue placeholder="All Status" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all-status">All Status</SelectItem>
                <SelectItem value="active">Active</SelectItem>
                <SelectItem value="inactive">Inactive</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-4 gap-6 mb-6">
            {stats.map((stat, index) => (
              <div key={index} className="bg-gray-50 rounded-lg p-4 text-center">
                <p className={`text-3xl font-bold ${stat.color} mb-1`}>{stat.value}</p>
                <p className="text-sm text-gray-600">{stat.label}</p>
              </div>
            ))}
          </div>

          {/* Roles Grid */}
          <div className="grid grid-cols-2 gap-6">
            {roles.map((role) => {
              const Icon = role.icon;
              return (
                <div key={role.id} className="border border-gray-200 rounded-lg p-6 hover:border-blue-300 transition-colors">
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex items-center gap-3">
                      <div className={`${role.iconBg} p-3 rounded-lg`}>
                        <Icon className={`w-6 h-6 ${role.iconColor}`} />
                      </div>
                      <div>
                        <h4 className="font-semibold text-gray-900">{role.name}</h4>
                        <Badge className={`${role.typeColor} text-xs mt-1`}>{role.type}</Badge>
                      </div>
                    </div>
                    <Switch checked={role.enabled} className="data-[state=checked]:bg-blue-600" />
                  </div>
                  <p className="text-sm text-gray-600 mb-4">{role.description}</p>
                  <div className="flex items-center justify-between text-sm">
                    <div>
                      <span className="text-gray-600">Users:</span>
                      <span className="font-semibold text-gray-900 ml-2">{role.users}</span>
                    </div>
                    <div>
                      <span className="text-gray-600">Permissions:</span>
                      <span className="font-semibold text-gray-900 ml-2">{role.permissions}</span>
                    </div>
                  </div>
                  <div className="flex items-center gap-2 mt-4 pt-4 border-t border-gray-200">
                    <Button variant="link" size="sm" className="text-blue-600 flex-1">
                      <Edit className="w-4 h-4 mr-2" />
                      Edit
                    </Button>
                    <Button variant="link" size="sm" className="text-gray-600 flex-1">
                      <Eye className="w-4 h-4 mr-2" />
                      View
                    </Button>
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
