import { Users, Key, Layers, CheckCircle, Shield, FileText, BarChart3, Settings, Crown, UserCog, Eye, Database } from "lucide-react";
import { Badge } from "../../components/ui/badge";
import { Button } from "../../components/ui/button";
import { Checkbox } from "../../components/ui/checkbox";
import { Link } from "react-router";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../../components/ui/select";

export function PermissionMatrixDetailed() {
  const stats = [
    { icon: Users, label: "Total Roles", value: "12", badge: "Active", badgeColor: "bg-green-100 text-green-700" },
    { icon: Key, label: "Permissions", value: "87", badge: "Updated", badgeColor: "bg-blue-100 text-blue-700" },
    { icon: Layers, label: "Categories", value: "18", badge: "8 Groups", badgeColor: "bg-orange-100 text-orange-700" },
    { icon: CheckCircle, label: "Assignments", value: "1,044", badge: "98%", badgeColor: "bg-green-100 text-green-700" },
  ];

  const roles = [
    { id: "super-admin", name: "Super Admin", type: "System", icon: Crown, color: "bg-red-100", iconColor: "text-red-600" },
    { id: "admin", name: "Admin", type: "System", icon: Users, color: "bg-blue-100", iconColor: "text-blue-600" },
    { id: "editor", name: "Editor", type: "Custom", icon: FileText, color: "bg-purple-100", iconColor: "text-purple-600" },
    { id: "viewer", name: "Viewer", type: "Custom", icon: Eye, color: "bg-green-100", iconColor: "text-green-600" },
    { id: "analyst", name: "Analyst", type: "Custom", icon: BarChart3, color: "bg-orange-100", iconColor: "text-orange-600" },
    { id: "support", name: "Support", type: "Custom", icon: UserCog, color: "bg-teal-100", iconColor: "text-teal-600" },
  ];

  const permissionCategories = [
    {
      id: "user-management",
      name: "User Management",
      icon: Users,
      permissionCount: 8,
      permissions: [
        { id: "view-users", name: "View Users", description: "Can view user list", superAdmin: true, admin: true, editor: true, viewer: true, analyst: false, support: true },
        { id: "create-users", name: "Create Users", description: "Can create new users", superAdmin: true, admin: true, editor: false, viewer: false, analyst: false, support: false },
        { id: "edit-users", name: "Edit Users", description: "Can modify user data", superAdmin: true, admin: true, editor: true, viewer: false, analyst: false, support: false },
        { id: "delete-users", name: "Delete Users", description: "Can remove users", superAdmin: true, admin: true, editor: false, viewer: false, analyst: false, support: false },
      ],
    },
    {
      id: "content-management",
      name: "Content Management",
      icon: FileText,
      permissionCount: 6,
      permissions: [
        { id: "view-content", name: "View Content", description: "Can view all content", superAdmin: true, admin: true, editor: true, viewer: true, analyst: true, support: false },
        { id: "create-content", name: "Create Content", description: "Can create new content", superAdmin: true, admin: true, editor: true, viewer: false, analyst: false, support: false },
        { id: "publish-content", name: "Publish Content", description: "Can publish to live", superAdmin: true, admin: true, editor: false, viewer: false, analyst: false, support: false },
      ],
    },
    {
      id: "analytics-reports",
      name: "Analytics & Reports",
      icon: BarChart3,
      permissionCount: 5,
      permissions: [
        { id: "view-analytics", name: "View Analytics", description: "Can view dashboards", superAdmin: true, admin: true, editor: false, viewer: false, analyst: true, support: false },
        { id: "export-reports", name: "Export Reports", description: "Can download reports", superAdmin: true, admin: true, editor: false, viewer: false, analyst: true, support: false },
      ],
    },
  ];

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
              <Link to="/karnovate/roles" className="hover:text-gray-700">Roles & Permissions</Link>
              <span>/</span>
              <span className="text-gray-900">Matrix</span>
            </nav>
          </div>
          <div className="flex gap-3">
            <Button variant="outline">
              Export
            </Button>
            <Button className="bg-orange-500 hover:bg-orange-600 text-white">
              Save Changes
            </Button>
          </div>
        </div>
      </div>

      <div className="p-8">
        {/* Stats Cards */}
        <div className="grid grid-cols-4 gap-6 mb-6">
          {stats.map((stat, index) => {
            const Icon = stat.icon;
            return (
              <div key={index} className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
                <div className="flex items-start justify-between mb-3">
                  <div className="bg-blue-100 p-3 rounded-lg">
                    <Icon className="w-6 h-6 text-blue-600" />
                  </div>
                  {stat.badge && (
                    <Badge className={stat.badgeColor}>{stat.badge}</Badge>
                  )}
                </div>
                <h3 className="text-3xl font-bold text-gray-900 mb-1">{stat.value}</h3>
                <p className="text-sm text-gray-600">{stat.label}</p>
              </div>
            );
          })}
        </div>

        {/* Filters */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-4 mb-6">
          <div className="flex items-center gap-4">
            <div className="flex-1 relative">
              <input
                type="text"
                placeholder="Search roles or permissions..."
                className="w-full pl-4 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>
            <Select defaultValue="all-categories">
              <SelectTrigger className="w-[180px]">
                <SelectValue placeholder="All Categories" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all-categories">All Categories</SelectItem>
                <SelectItem value="user-management">User Management</SelectItem>
                <SelectItem value="content">Content</SelectItem>
                <SelectItem value="analytics">Analytics</SelectItem>
              </SelectContent>
            </Select>
            <Select defaultValue="all-tenants">
              <SelectTrigger className="w-[180px]">
                <SelectValue placeholder="All Tenants" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all-tenants">All Tenants</SelectItem>
                <SelectItem value="acme">Acme Corp</SelectItem>
                <SelectItem value="techno">TechnoLogic</SelectItem>
              </SelectContent>
            </Select>
            <Button variant="outline">
              <Settings className="w-4 h-4 mr-2" />
              Filters
            </Button>
            <Button variant="outline">
              Reset
            </Button>
          </div>
        </div>

        {/* Permission Matrix Table */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50 border-b border-gray-200">
                <tr>
                  <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    <Checkbox />
                  </th>
                  <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Permission
                  </th>
                  {roles.map((role) => {
                    const Icon = role.icon;
                    return (
                      <th key={role.id} className="px-6 py-4 text-center">
                        <div className="flex flex-col items-center gap-2">
                          <div className={`${role.color} p-2 rounded-lg`}>
                            <Icon className={`w-5 h-5 ${role.iconColor}`} />
                          </div>
                          <div className="text-xs font-medium text-gray-900">{role.name}</div>
                          <Badge className="text-xs">{role.type}</Badge>
                        </div>
                      </th>
                    );
                  })}
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {permissionCategories.map((category) => {
                  const CategoryIcon = category.icon;
                  return (
                    <React.Fragment key={category.id}>
                      {/* Category Header */}
                      <tr className="bg-gray-50">
                        <td colSpan={8} className="px-6 py-3">
                          <div className="flex items-center gap-2">
                            <CategoryIcon className="w-5 h-5 text-gray-600" />
                            <span className="font-semibold text-gray-900">{category.name}</span>
                            <Badge className="bg-gray-100 text-gray-700">
                              {category.permissionCount} permissions
                            </Badge>
                          </div>
                        </td>
                      </tr>
                      {/* Permissions */}
                      {category.permissions.map((permission) => (
                        <tr key={permission.id} className="hover:bg-gray-50">
                          <td className="px-6 py-4">
                            <Checkbox />
                          </td>
                          <td className="px-6 py-4">
                            <div>
                              <div className="font-medium text-gray-900">{permission.name}</div>
                              <div className="text-sm text-gray-500">{permission.description}</div>
                            </div>
                          </td>
                          <td className="px-6 py-4 text-center">
                            <Checkbox checked={permission.superAdmin} className="mx-auto" />
                          </td>
                          <td className="px-6 py-4 text-center">
                            <Checkbox checked={permission.admin} className="mx-auto" />
                          </td>
                          <td className="px-6 py-4 text-center">
                            <Checkbox checked={permission.editor} className="mx-auto" />
                          </td>
                          <td className="px-6 py-4 text-center">
                            <Checkbox checked={permission.viewer} className="mx-auto" />
                          </td>
                          <td className="px-6 py-4 text-center">
                            <Checkbox checked={permission.analyst} className="mx-auto" />
                          </td>
                          <td className="px-6 py-4 text-center">
                            <Checkbox checked={permission.support} className="mx-auto" />
                          </td>
                        </tr>
                      ))}
                    </React.Fragment>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}
