import { Users, Shield, Settings, Crown, UserCog, CheckSquare, Eye } from "lucide-react";
import { Badge } from "../../components/ui/badge";
import { Button } from "../../components/ui/button";
import { Checkbox } from "../../components/ui/checkbox";
import { Link } from "react-router";

export function PermissionMatrixSimplified() {
  const roles = [
    { id: "super-admin", name: "SUPER ADMIN", icon: Crown, color: "text-red-600", bg: "bg-red-100" },
    { id: "admin", name: "ADMIN", icon: Users, color: "text-blue-600", bg: "bg-blue-100" },
    { id: "manager", name: "MANAGER", icon: UserCog, color: "text-green-600", bg: "bg-green-100" },
    { id: "user", name: "USER", icon: Users, color: "text-purple-600", bg: "bg-purple-100" },
    { id: "viewer", name: "VIEWER", icon: Eye, color: "text-gray-600", bg: "bg-gray-100" },
  ];

  const permissions = [
    {
      category: "User Management",
      items: [
        { name: "Create Users", superAdmin: true, admin: true, manager: true, user: false, viewer: false },
        { name: "Edit Users", superAdmin: true, admin: true, manager: true, user: false, viewer: false },
        { name: "Delete Users", superAdmin: true, admin: true, manager: false, user: false, viewer: false },
        { name: "View Users", superAdmin: true, admin: true, manager: true, user: true, viewer: true },
      ],
    },
    {
      category: "Roles & Permissions",
      items: [
        { name: "Manage Roles", superAdmin: true, admin: true, manager: false, user: false, viewer: false },
        { name: "Assign Permissions", superAdmin: true, admin: true, manager: false, user: false, viewer: false },
      ],
    },
    {
      category: "System Settings",
      items: [
        { name: "Security Policies", superAdmin: true, admin: false, manager: false, user: false, viewer: false },
        { name: "Audit Logs", superAdmin: true, admin: true, manager: true, user: false, viewer: false },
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
              <Link to="/karnovate/iam" className="hover:text-gray-700">IAM</Link>
              <span>/</span>
              <Link to="/karnovate/roles" className="hover:text-gray-700">Roles & Permissions</Link>
              <span>/</span>
              <span className="text-gray-900">Permission Matrix</span>
            </nav>
          </div>
          <div className="flex gap-3">
            <Button variant="outline">
              Export
            </Button>
            <Button className="bg-blue-600 hover:bg-blue-700 text-white">
              Save Changes
            </Button>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto p-8">
        {/* Page Info */}
        <div className="mb-6">
          <h2 className="text-xl font-semibold text-gray-900 mb-2">Permission Matrix</h2>
          <p className="text-gray-600">Configure role-based permissions across all features and resource</p>
        </div>

        {/* Search */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-4 mb-6">
          <div className="flex items-center gap-4">
            <div className="flex-1 relative">
              <input
                type="text"
                placeholder="Search permissions..."
                className="w-full pl-4 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>
            <Button variant="outline">All Categories</Button>
            <div className="text-sm text-gray-600">3 changes pending</div>
          </div>
        </div>

        {/* Permission Matrix */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
          <table className="w-full">
            <thead className="bg-gray-50 border-b border-gray-200">
              <tr>
                <th className="px-6 py-4 text-left text-sm font-medium text-gray-500 uppercase tracking-wider">
                  FEATURE / PERMISSION
                </th>
                {roles.map((role) => {
                  const Icon = role.icon;
                  return (
                    <th key={role.id} className="px-6 py-4 text-center">
                      <div className="flex flex-col items-center gap-2">
                        <div className={`${role.bg} p-2 rounded-lg`}>
                          <Icon className={`w-5 h-5 ${role.color}`} />
                        </div>
                        <div className="text-xs font-semibold text-gray-900">{role.name}</div>
                      </div>
                    </th>
                  );
                })}
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {permissions.map((section, sectionIdx) => (
                <React.Fragment key={sectionIdx}>
                  {/* Category Header */}
                  <tr className="bg-purple-50">
                    <td colSpan={6} className="px-6 py-3">
                      <div className="flex items-center gap-2">
                        <Users className="w-5 h-5 text-purple-600" />
                        <span className="font-semibold text-gray-900">{section.category}</span>
                      </div>
                    </td>
                  </tr>
                  {/* Permissions */}
                  {section.items.map((item, itemIdx) => (
                    <tr key={itemIdx} className="hover:bg-gray-50">
                      <td className="px-6 py-4 text-sm text-gray-900">{item.name}</td>
                      <td className="px-6 py-4 text-center">
                        <Checkbox checked={item.superAdmin} className="mx-auto data-[state=checked]:bg-blue-600" />
                      </td>
                      <td className="px-6 py-4 text-center">
                        <Checkbox checked={item.admin} className="mx-auto data-[state=checked]:bg-blue-600" />
                      </td>
                      <td className="px-6 py-4 text-center">
                        <Checkbox checked={item.manager} className="mx-auto data-[state=checked]:bg-blue-600" />
                      </td>
                      <td className="px-6 py-4 text-center">
                        <Checkbox checked={item.user} className="mx-auto data-[state=checked]:bg-blue-600" />
                      </td>
                      <td className="px-6 py-4 text-center">
                        <Checkbox checked={item.viewer} className="mx-auto data-[state=checked]:bg-blue-600" />
                      </td>
                    </tr>
                  ))}
                </React.Fragment>
              ))}
            </tbody>
          </table>
        </div>

        {/* Action Buttons */}
        <div className="mt-6 flex items-center justify-between">
          <div className="text-sm text-gray-600">
            Last updated: 2 hours ago by Michael Chen
          </div>
          <div className="flex gap-3">
            <Button variant="outline">Reset Changes</Button>
            <Button className="bg-blue-600 hover:bg-blue-700 text-white">
              Save Changes
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
