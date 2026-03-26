import { Shield, Users, Key, AlertTriangle, Download, Filter, Maximize2, Crown, User, Eye } from "lucide-react";
import { Badge } from "../../components/ui/badge";
import { Button } from "../../components/ui/button";
import { Link } from "react-router";
import { Avatar, AvatarFallback, AvatarImage } from "../../components/ui/avatar";

export function PermissionMatrixTable() {
  const stats = [
    { icon: Users, iconBg: "bg-blue-100", iconColor: "text-blue-600", value: "12", label: "Active Roles" },
    { icon: Key, iconBg: "bg-green-100", iconColor: "text-green-600", value: "156", label: "Permissions" },
    { icon: Users, iconBg: "bg-purple-100", iconColor: "text-purple-600", value: "1,247", label: "Users Assigned" },
    { icon: AlertTriangle, iconBg: "bg-orange-100", iconColor: "text-orange-600", value: "3", label: "Conflicts" },
  ];

  const permissions = [
    "User Management",
    "Tenant Management",
    "Role Management",
    "Security Policies",
    "Audit Logs",
    "Reports",
    "System Config",
    "Actions",
  ];

  const roles = [
    {
      name: "Super Admin",
      type: "Full system access",
      icon: Crown,
      iconBg: "bg-red-100",
      iconColor: "text-red-600",
      permissions: [
        { type: "full", color: "bg-green-500" },
        { type: "full", color: "bg-green-500" },
        { type: "full", color: "bg-green-500" },
        { type: "full", color: "bg-green-500" },
        { type: "full", color: "bg-green-500" },
        { type: "full", color: "bg-green-500" },
        { type: "full", color: "bg-green-500" },
        { type: "dots", color: "bg-gray-300" },
      ],
    },
    {
      name: "Admin",
      type: "Administrative access",
      icon: Shield,
      iconBg: "bg-blue-100",
      iconColor: "text-blue-600",
      permissions: [
        { type: "full", color: "bg-green-500" },
        { type: "full", color: "bg-green-500" },
        { type: "partial", color: "bg-yellow-500" },
        { type: "full", color: "bg-green-500" },
        { type: "full", color: "bg-green-500" },
        { type: "full", color: "bg-green-500" },
        { type: "none", color: "bg-red-500" },
        { type: "dots", color: "bg-gray-300" },
      ],
    },
    {
      name: "User Manager",
      type: "User management only",
      icon: Users,
      iconBg: "bg-green-100",
      iconColor: "text-green-600",
      permissions: [
        { type: "full", color: "bg-green-500" },
        { type: "none", color: "bg-red-500" },
        { type: "none", color: "bg-red-500" },
        { type: "none", color: "bg-red-500" },
        { type: "partial", color: "bg-yellow-500" },
        { type: "partial", color: "bg-yellow-500" },
        { type: "none", color: "bg-red-500" },
        { type: "dots", color: "bg-gray-300" },
      ],
    },
    {
      name: "Viewer",
      type: "Read-only access",
      icon: Eye,
      iconBg: "bg-purple-100",
      iconColor: "text-purple-600",
      permissions: [
        { type: "partial", color: "bg-yellow-500" },
        { type: "partial", color: "bg-yellow-500" },
        { type: "partial", color: "bg-yellow-500" },
        { type: "none", color: "bg-red-500" },
        { type: "partial", color: "bg-yellow-500" },
        { type: "partial", color: "bg-yellow-500" },
        { type: "none", color: "bg-red-500" },
        { type: "dots", color: "bg-gray-300" },
      ],
    },
    {
      name: "Basic User",
      type: "Limited access",
      icon: User,
      iconBg: "bg-orange-100",
      iconColor: "text-orange-600",
      permissions: [
        { type: "none", color: "bg-red-500" },
        { type: "none", color: "bg-red-500" },
        { type: "none", color: "bg-red-500" },
        { type: "none", color: "bg-red-500" },
        { type: "none", color: "bg-red-500" },
        { type: "none", color: "bg-red-500" },
        { type: "none", color: "bg-red-500" },
        { type: "dots", color: "bg-gray-300" },
      ],
    },
  ];

  const recentChanges = [
    {
      icon: Shield,
      iconBg: "bg-blue-100",
      iconColor: "text-blue-600",
      title: "Admin role updated",
      description: "2 hours ago by Michael Chen",
    },
    {
      icon: Users,
      iconBg: "bg-green-100",
      iconColor: "text-green-600",
      title: "New role created: Content Editor",
      description: "5 hours ago by Sarah Johnson",
    },
    {
      icon: AlertTriangle,
      iconBg: "bg-yellow-100",
      iconColor: "text-yellow-600",
      title: "Permission conflict resolved",
      description: "Yesterday by System",
    },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b border-gray-200 px-8 py-6">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Permission Matrix</h1>
            <nav className="flex items-center gap-2 text-sm text-gray-500 mt-2">
              <Link to="/karnovate" className="text-blue-600 hover:text-blue-700">Home</Link>
              <span>/</span>
              <Link to="/karnovate/iam" className="text-blue-600 hover:text-blue-700">IAM</Link>
              <span>/</span>
              <Link to="/karnovate/roles" className="text-blue-600 hover:text-blue-700">Roles & Permissions</Link>
              <span>/</span>
              <span className="text-gray-900">Permission Matrix</span>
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
              + New Role
            </Button>
          </div>
        </div>
      </div>

      <div className="p-8">
        {/* Page Header */}
        <div className="mb-6">
          <h2 className="text-2xl font-bold text-gray-900 mb-2">Permission Matrix</h2>
          <p className="text-gray-600">Manage role-based permissions across all system modules</p>
        </div>

        <div className="flex items-center gap-4 mb-6">
          <input
            type="text"
            placeholder="Search roles..."
            className="flex-1 max-w-md px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          />
          <Button variant="outline">All Modules</Button>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-4 gap-6 mb-6">
          {stats.map((stat, index) => {
            const Icon = stat.icon;
            return (
              <div key={index} className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
                <div className={`${stat.iconBg} w-12 h-12 rounded-lg flex items-center justify-center mb-3`}>
                  <Icon className={`w-6 h-6 ${stat.iconColor}`} />
                </div>
                <h3 className="text-3xl font-bold text-gray-900 mb-1">{stat.value}</h3>
                <p className="text-sm text-gray-600">{stat.label}</p>
              </div>
            );
          })}
        </div>

        <div className="grid grid-cols-3 gap-6">
          {/* Permission Matrix */}
          <div className="col-span-2 bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-lg font-semibold text-gray-900">Role Permission Matrix</h3>
              <div className="flex items-center gap-2">
                <Button variant="outline" size="icon">
                  <Download className="w-4 h-4" />
                </Button>
                <Button variant="outline" size="icon">
                  <Filter className="w-4 h-4" />
                </Button>
                <Button variant="outline" size="icon">
                  <Maximize2 className="w-4 h-4" />
                </Button>
              </div>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-gray-200">
                    <th className="text-left py-3 px-4 font-medium text-gray-700">Role / Permission</th>
                    {permissions.map((permission, index) => (
                      <th key={index} className="text-center py-3 px-2">
                        <div className="text-xs font-medium text-gray-700 transform -rotate-0 whitespace-nowrap">
                          {permission}
                        </div>
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {roles.map((role, roleIndex) => {
                    const Icon = role.icon;
                    return (
                      <tr key={roleIndex} className="border-b border-gray-100 hover:bg-gray-50">
                        <td className="py-4 px-4">
                          <div className="flex items-center gap-3">
                            <div className={`${role.iconBg} p-2 rounded-lg`}>
                              <Icon className={`w-5 h-5 ${role.iconColor}`} />
                            </div>
                            <div>
                              <p className="font-medium text-gray-900">{role.name}</p>
                              <p className="text-xs text-gray-600">{role.type}</p>
                            </div>
                          </div>
                        </td>
                        {role.permissions.map((permission, permIndex) => (
                          <td key={permIndex} className="py-4 px-2 text-center">
                            {permission.type === "dots" ? (
                              <button className="text-gray-400 hover:text-gray-600">
                                <span className="text-xl">•••</span>
                              </button>
                            ) : permission.type === "full" ? (
                              <div className={`w-6 h-6 ${permission.color} rounded-full mx-auto flex items-center justify-center`}>
                                <span className="text-white text-xs">✓</span>
                              </div>
                            ) : permission.type === "partial" ? (
                              <div className={`w-6 h-6 ${permission.color} rounded-full mx-auto flex items-center justify-center`}>
                                <span className="text-white text-xs">○</span>
                              </div>
                            ) : (
                              <div className={`w-6 h-6 ${permission.color} rounded-full mx-auto flex items-center justify-center`}>
                                <span className="text-white text-xs">✕</span>
                              </div>
                            )}
                          </td>
                        ))}
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>

            {/* Legend */}
            <div className="mt-6 pt-6 border-t border-gray-200">
              <h4 className="font-semibold text-gray-900 mb-3">Permission Legend</h4>
              <div className="space-y-2">
                <div className="flex items-center gap-3">
                  <div className="w-4 h-4 bg-green-500 rounded-full flex items-center justify-center">
                    <span className="text-white text-xs">✓</span>
                  </div>
                  <span className="text-sm text-gray-700">Full Access - Create, Read, Update, Delete</span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-4 h-4 bg-yellow-500 rounded-full flex items-center justify-center">
                    <span className="text-white text-xs">○</span>
                  </div>
                  <span className="text-sm text-gray-700">Read Only - View permissions only</span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-4 h-4 bg-red-500 rounded-full flex items-center justify-center">
                    <span className="text-white text-xs">✕</span>
                  </div>
                  <span className="text-sm text-gray-700">No Access - Permission denied</span>
                </div>
              </div>
            </div>
          </div>

          {/* Recent Changes */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Recent Changes</h3>
            <div className="space-y-4">
              {recentChanges.map((change, index) => {
                const Icon = change.icon;
                return (
                  <div key={index} className="flex items-start gap-3 p-3 bg-gray-50 rounded-lg">
                    <div className={`${change.iconBg} p-2 rounded-lg flex-shrink-0`}>
                      <Icon className={`w-4 h-4 ${change.iconColor}`} />
                    </div>
                    <div>
                      <p className="font-medium text-gray-900 text-sm">{change.title}</p>
                      <p className="text-xs text-gray-600 mt-1">{change.description}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
