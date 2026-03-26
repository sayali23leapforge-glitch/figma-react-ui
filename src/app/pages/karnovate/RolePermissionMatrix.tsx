import { Shield, Users, Crown, Eye, BarChart3, AlertCircle, CheckCircle, XCircle, Download, Filter, Maximize2 } from "lucide-react";
import { Badge } from "../../components/ui/badge";
import { Button } from "../../components/ui/button";
import { Link } from "react-router";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../../components/ui/select";

export function RolePermissionMatrix() {
  const stats = [
    { label: "Active Roles", value: "12", color: "text-blue-600", bg: "bg-blue-50" },
    { label: "Permissions", value: "156", color: "text-green-600", bg: "bg-green-50" },
    { label: "Users Assigned", value: "1,247", color: "text-purple-600", bg: "bg-purple-50" },
    { label: "Conflicts", value: "3", color: "text-orange-600", bg: "bg-orange-50" },
  ];

  const roles = [
    {
      id: "super-admin",
      name: "Super Admin",
      description: "Full system access",
      icon: Crown,
      iconBg: "bg-red-100",
      iconColor: "text-red-600",
    },
    {
      id: "admin",
      name: "Admin",
      description: "Administrative access",
      icon: Shield,
      iconBg: "bg-blue-100",
      iconColor: "text-blue-600",
    },
    {
      id: "user-manager",
      name: "User Manager",
      description: "User management only",
      icon: Users,
      iconBg: "bg-green-100",
      iconColor: "text-green-600",
    },
    {
      id: "security-officer",
      name: "Security Officer",
      description: "Security & audit access",
      icon: Shield,
      iconBg: "bg-purple-100",
      iconColor: "text-purple-600",
    },
    {
      id: "analyst",
      name: "Analyst",
      description: "Reports & analytics",
      icon: BarChart3,
      iconBg: "bg-orange-100",
      iconColor: "text-orange-600",
    },
    {
      id: "viewer",
      name: "Viewer",
      description: "Read-only access",
      icon: Eye,
      iconBg: "bg-gray-100",
      iconColor: "text-gray-600",
    },
  ];

  const permissions = [
    { id: "user-management", name: "User Management" },
    { id: "tenant-management", name: "Tenant Management" },
    { id: "role-management", name: "Role Management" },
    { id: "security-policies", name: "Security Policies" },
    { id: "audit-logs", name: "Audit Logs" },
    { id: "reports", name: "Reports" },
    { id: "system-config", name: "System Config" },
    { id: "api-access", name: "API Access" },
  ];

  // Access levels: full = green checkmark, read = yellow circle, none = red X
  const accessMatrix = {
    "super-admin": ["full", "full", "full", "full", "full", "full", "full", "full"],
    "admin": ["full", "full", "read", "full", "full", "full", "none", "none"],
    "user-manager": ["full", "none", "none", "none", "read", "read", "none", "none"],
    "security-officer": ["read", "read", "none", "full", "full", "full", "none", "none"],
    "analyst": ["read", "read", "none", "none", "read", "full", "none", "none"],
    "viewer": ["read", "read", "read", "read", "read", "read", "none", "none"],
  };

  const getAccessIcon = (level: string) => {
    if (level === "full") {
      return <div className="w-8 h-8 bg-green-500 rounded-full flex items-center justify-center">
        <CheckCircle className="w-5 h-5 text-white" />
      </div>;
    } else if (level === "read") {
      return <div className="w-8 h-8 bg-yellow-500 rounded-full flex items-center justify-center">
        <AlertCircle className="w-5 h-5 text-white" />
      </div>;
    } else {
      return <div className="w-8 h-8 bg-red-500 rounded-full flex items-center justify-center">
        <XCircle className="w-5 h-5 text-white" />
      </div>;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b border-gray-200 px-8 py-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Permission Matrix</h1>
            <nav className="flex items-center gap-2 text-sm text-gray-500 mt-2">
              <Link to="/karnovate" className="hover:text-gray-700">Home</Link>
              <span>/</span>
              <Link to="/karnovate/iam" className="hover:text-gray-700">IAM</Link>
              <span>/</span>
              <Link to="/karnovate/roles" className="hover:text-gray-700">Roles & Permissions</Link>
              <span>/</span>
              <span className="text-gray-900">Permission Matrix</span>
            </nav>
          </div>
          <Button className="bg-orange-500 hover:bg-orange-600 text-white">
            + New Role
          </Button>
        </div>
      </div>

      <div className="p-8">
        {/* Page Info */}
        <div className="mb-6">
          <h2 className="text-xl font-semibold text-gray-900 mb-2">Permission Matrix</h2>
          <p className="text-gray-600">Manage role-based permissions across all system modules</p>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-4 gap-6 mb-6">
          {stats.map((stat, index) => (
            <div key={index} className={`${stat.bg} rounded-xl shadow-sm border border-gray-200 p-6`}>
              <h3 className="text-3xl font-bold text-gray-900 mb-1">{stat.value}</h3>
              <p className="text-sm text-gray-600">{stat.label}</p>
            </div>
          ))}
        </div>

        {/* Search & Filter */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-4 mb-6">
          <div className="flex items-center gap-4">
            <div className="flex-1 relative">
              <input
                type="text"
                placeholder="Search roles..."
                className="w-full pl-4 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>
            <Select defaultValue="all-modules">
              <SelectTrigger className="w-[180px]">
                <SelectValue placeholder="All Modules" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all-modules">All Modules</SelectItem>
                <SelectItem value="iam">IAM</SelectItem>
                <SelectItem value="hrm">HRM</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>

        {/* Role Permission Matrix */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
          <div className="px-6 py-4 border-b border-gray-200 flex items-center justify-between">
            <h3 className="font-semibold text-gray-900">Role Permission Matrix</h3>
            <div className="flex gap-2">
              <Button variant="outline" size="sm">
                <Download className="w-4 h-4 mr-2" />
                Export
              </Button>
              <Button variant="outline" size="sm">
                <Filter className="w-4 h-4 mr-2" />
                Filter
              </Button>
              <Button variant="outline" size="sm">
                <Maximize2 className="w-4 h-4" />
              </Button>
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50 border-b border-gray-200">
                <tr>
                  <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider sticky left-0 bg-gray-50">
                    Role / Permission
                  </th>
                  {permissions.map((permission) => (
                    <th key={permission.id} className="px-6 py-4 text-center text-xs font-medium text-gray-500 uppercase tracking-wider">
                      {permission.name}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {roles.map((role, roleIdx) => {
                  const Icon = role.icon;
                  return (
                    <tr key={role.id} className="hover:bg-gray-50">
                      <td className="px-6 py-4 sticky left-0 bg-white">
                        <div className="flex items-center gap-3">
                          <div className={`${role.iconBg} p-2 rounded-lg`}>
                            <Icon className={`w-5 h-5 ${role.iconColor}`} />
                          </div>
                          <div>
                            <div className="font-medium text-gray-900">{role.name}</div>
                            <div className="text-sm text-gray-500">{role.description}</div>
                          </div>
                        </div>
                      </td>
                      {accessMatrix[role.id as keyof typeof accessMatrix].map((level, idx) => (
                        <td key={idx} className="px-6 py-4 text-center">
                          <div className="flex items-center justify-center">
                            {getAccessIcon(level)}
                          </div>
                        </td>
                      ))}
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>

          {/* Legend */}
          <div className="px-6 py-4 bg-gray-50 border-t border-gray-200">
            <div className="flex items-center gap-6">
              <h4 className="font-semibold text-gray-900">Permission Legend</h4>
              <div className="flex items-center gap-2">
                <div className="w-6 h-6 bg-green-500 rounded-full flex items-center justify-center">
                  <CheckCircle className="w-4 h-4 text-white" />
                </div>
                <span className="text-sm text-gray-700">Full Access</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-6 h-6 bg-yellow-500 rounded-full flex items-center justify-center">
                  <AlertCircle className="w-4 h-4 text-white" />
                </div>
                <span className="text-sm text-gray-700">Read Only</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-6 h-6 bg-red-500 rounded-full flex items-center justify-center">
                  <XCircle className="w-4 h-4 text-white" />
                </div>
                <span className="text-sm text-gray-700">No Access</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
