import { useState } from "react";
import { Link } from "react-router";
import {
  Bell, User, Plus, Search, ChevronDown, Settings, Server, Shield,
  FileText, Activity, HelpCircle, Headphones, RotateCw, Download, Eye, Copy
} from "lucide-react";

export function RolesPermissionsDesktopFull() {
  const [changesCount, setChangesCount] = useState(3);

  const roles = [
    { id: "super-admin", name: "Super Admin", type: "System", desc: "Full system access and control", users: 2 },
    { id: "admin", name: "Admin", type: "System", desc: "Administrative access with limitations", users: 15 },
    { id: "manager", name: "Manager", type: "Custom", desc: "Team and project management", users: 45 },
    { id: "editor", name: "Editor", type: "Custom", desc: "Content creation and editing", users: 78 },
    { id: "viewer", name: "Viewer", type: "System", desc: "Read-only access", users: 107 },
  ];

  const permissions = {
    "USER MANAGEMENT": [
      { name: "Users", view: true, create: true, update: true, delete: true, admin: true },
      { name: "Roles", view: true, create: true, update: true, delete: true, admin: true },
      { name: "Groups", view: true, create: true, update: true, delete: true, admin: true },
    ],
    "SYSTEM SETTINGS": [
      { name: "Security Policies", view: true, create: true, update: true, delete: true, admin: true },
      { name: "Audit Logs", view: true, create: false, update: false, delete: false, admin: true },
      { name: "System Configuration", view: true, create: false, update: true, delete: false, admin: true },
    ],
    "CONTENT MANAGEMENT": [
      { name: "Documents", view: true, create: true, update: true, delete: true, admin: false },
      { name: "Media Files", view: true, create: true, update: true, delete: false, admin: false },
      { name: "Templates", view: true, create: false, update: true, delete: false, admin: false },
    ],
    "ANALYTICS": [
      { name: "Reports", view: true, create: true, update: false, delete: false, admin: true },
      { name: "Dashboards", view: true, create: false, update: false, delete: false, admin: false },
    ],
  };

  return (
    <div className="flex min-h-screen bg-gray-50">
      {/* Sidebar - Same as previous */}
      <div className="w-64 bg-slate-800 text-white flex flex-col">
        <div className="p-4 border-b border-slate-700">
          <div className="flex items-center gap-2 mb-4">
            <div className="w-10 h-10 bg-orange-500 rounded-lg flex items-center justify-center">
              <span className="text-xl">K</span>
            </div>
            <div>
              <h1 className="font-semibold">Karnovate</h1>
              <p className="text-xs text-gray-400">Enterprise Suite</p>
            </div>
          </div>
          <div className="flex items-center gap-2 px-3 py-2 bg-green-500/20 rounded-md">
            <div className="w-2 h-2 bg-green-500 rounded-full"></div>
            <span className="text-sm text-green-400">Production</span>
          </div>
        </div>

        <div className="p-4 border-b border-slate-700">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 bg-orange-500 rounded-full flex items-center justify-center">
              <span className="text-sm">IA</span>
            </div>
            <div className="flex-1">
              <p className="text-sm font-medium">IAM Admin</p>
              <p className="text-xs text-gray-400">Identity & Access</p>
            </div>
            <ChevronDown className="w-4 h-4" />
          </div>
        </div>

        <nav className="flex-1 py-4">
          <Link to="/karnovate" className="flex items-center gap-3 px-4 py-2.5 text-gray-300 hover:bg-slate-700">
            <Activity className="w-5 h-5" />
            <span>Dashboard</span>
            <span className="ml-auto text-xs bg-blue-600 px-2 py-0.5 rounded-full">12</span>
          </Link>

          <div className="mt-6 px-4 text-xs font-semibold text-gray-500 mb-2">CORE MANAGEMENT</div>

          <Link to="/karnovate/roles" className="flex items-center gap-3 px-4 py-2.5 bg-slate-700 text-white border-l-4 border-orange-500">
            <Shield className="w-5 h-5" />
            <span>Roles & Permissions</span>
            <ChevronDown className="w-4 h-4 ml-auto rotate-180" />
          </Link>

          <div className="ml-8 mt-1 space-y-1">
            <Link to="/karnovate/roles/management" className="block px-4 py-2 text-sm text-gray-300 hover:text-white">
              Role Management
            </Link>
            <Link to="/karnovate/roles/matrix" className="block px-4 py-2 text-sm text-white bg-slate-600 rounded">
              Permission Matrix
            </Link>
            <Link to="/karnovate/roles/policies" className="block px-4 py-2 text-sm text-gray-300 hover:text-white">
              Access Policies
            </Link>
          </div>

          <Link to="/karnovate/products" className="flex items-center gap-3 px-4 py-2.5 text-gray-300 hover:bg-slate-700">
            <Settings className="w-5 h-5" />
            <span>Products & Apps</span>
          </Link>

          <div className="mt-6 px-4 text-xs font-semibold text-gray-500 mb-2">SECURITY</div>

          <Link to="/karnovate/audit" className="flex items-center gap-3 px-4 py-2.5 text-gray-300 hover:bg-slate-700">
            <FileText className="w-5 h-5" />
            <span>Audit Logs</span>
            <div className="w-2 h-2 bg-red-500 rounded-full ml-auto"></div>
          </Link>
        </nav>

        <div className="p-4 border-t border-slate-700">
          <div className="flex items-center gap-3">
            <img
              src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop"
              alt="User"
              className="w-10 h-10 rounded-full"
            />
            <div className="flex-1">
              <p className="text-sm font-medium">Michael Chen</p>
              <p className="text-xs text-gray-400">Super Admin</p>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1">
        <div className="bg-white border-b px-8 py-4">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-semibold text-gray-900">Roles & Permissions</h1>
              <div className="flex items-center gap-2 text-sm text-gray-500 mt-1">
                <Link to="/" className="hover:text-gray-700">Home</Link>
                <span>/</span>
                <Link to="/karnovate" className="hover:text-gray-700">IAM</Link>
                <span>/</span>
                <span className="text-gray-900">Roles & Permissions</span>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <button className="flex items-center gap-2 px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50">
                <Download className="w-4 h-4" />
                <span>Export</span>
              </button>
              <button className="flex items-center gap-2 px-4 py-2 bg-orange-500 text-white rounded-lg hover:bg-orange-600">
                <Plus className="w-4 h-4" />
                <span>Create Role</span>
              </button>
            </div>
          </div>
        </div>

        <div className="flex h-[calc(100vh-80px)]">
          {/* Roles List */}
          <div className="w-80 bg-white border-r p-6">
            <div className="mb-6">
              <h2 className="font-semibold text-gray-900 mb-1">Roles</h2>
              <p className="text-sm text-gray-500 mb-4">8 total</p>
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                <input
                  type="text"
                  placeholder="Search roles..."
                  className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
            </div>

            <div className="mb-4 text-xs font-semibold text-gray-500 uppercase tracking-wider">SYSTEM ROLES</div>
            <div className="space-y-2 mb-6">
              {roles.filter((r) => r.type === "System").map((role) => (
                <div key={role.id} className="p-3 border border-gray-200 rounded-lg bg-blue-50/50">
                  <div className="flex items-start justify-between mb-2">
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-1">
                        <h3 className="font-semibold text-gray-900 text-sm">{role.name}</h3>
                        <span className="px-2 py-0.5 text-xs bg-red-100 text-red-700 rounded">System</span>
                      </div>
                      <p className="text-xs text-gray-600">{role.desc}</p>
                    </div>
                    <button className="p-1 hover:bg-gray-200 rounded">
                      <Copy className="w-3.5 h-3.5 text-gray-500" />
                    </button>
                  </div>
                  <div className="flex items-center gap-1 text-xs text-gray-500">
                    <User className="w-3 h-3" />
                    <span>{role.users} users</span>
                  </div>
                </div>
              ))}
            </div>

            <div className="mb-4 text-xs font-semibold text-gray-500 uppercase tracking-wider">CUSTOM ROLES</div>
            <div className="space-y-2">
              {roles.filter((r) => r.type === "Custom").map((role) => (
                <div key={role.id} className="p-3 border border-gray-200 rounded-lg hover:bg-gray-50">
                  <div className="flex items-start justify-between mb-2">
                    <div className="flex-1">
                      <h3 className="font-semibold text-gray-900 text-sm mb-1">{role.name}</h3>
                      <p className="text-xs text-gray-600">{role.desc}</p>
                    </div>
                    <button className="p-1 hover:bg-gray-200 rounded">
                      <Copy className="w-3.5 h-3.5 text-gray-500" />
                    </button>
                  </div>
                  <div className="flex items-center gap-1 text-xs text-gray-500">
                    <User className="w-3 h-3" />
                    <span>{role.users} users</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Permission Matrix */}
          <div className="flex-1 p-8 overflow-y-auto">
            <div className="mb-6 flex items-center justify-between">
              <div>
                <h2 className="text-xl font-semibold text-gray-900">Permissions Matrix</h2>
                <p className="text-sm text-gray-500 mt-1">Configure permissions for Super Admin role</p>
              </div>
              <button className="flex items-center gap-2 px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50">
                <RotateCw className="w-4 h-4" />
                <span>Reset to Default</span>
              </button>
            </div>

            <div className="bg-white border border-gray-200 rounded-lg overflow-hidden mb-6">
              <table className="w-full">
                <thead>
                  <tr className="bg-gray-50 border-b">
                    <th className="px-6 py-4 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">Feature</th>
                    <th className="px-6 py-4 text-center text-xs font-semibold text-gray-700 uppercase tracking-wider">View</th>
                    <th className="px-6 py-4 text-center text-xs font-semibold text-gray-700 uppercase tracking-wider">Create</th>
                    <th className="px-6 py-4 text-center text-xs font-semibold text-gray-700 uppercase tracking-wider">Update</th>
                    <th className="px-6 py-4 text-center text-xs font-semibold text-gray-700 uppercase tracking-wider">Delete</th>
                    <th className="px-6 py-4 text-center text-xs font-semibold text-gray-700 uppercase tracking-wider">Admin</th>
                  </tr>
                </thead>
                <tbody>
                  {Object.entries(permissions).map(([section, items]) => (
                    <>
                      <tr key={section} className="border-b bg-gray-50">
                        <td colSpan={6} className="px-6 py-3 text-sm font-semibold text-gray-700 uppercase tracking-wide">
                          {section}
                        </td>
                      </tr>
                      {items.map((item, idx) => (
                        <tr key={idx} className="border-b hover:bg-gray-50">
                          <td className="px-6 py-4 text-sm text-gray-900">{item.name}</td>
                          <td className="px-6 py-4 text-center">
                            <input type="checkbox" checked={item.view} className="w-4 h-4 text-blue-600 rounded" />
                          </td>
                          <td className="px-6 py-4 text-center">
                            <input type="checkbox" checked={item.create} className="w-4 h-4 text-blue-600 rounded" />
                          </td>
                          <td className="px-6 py-4 text-center">
                            <input type="checkbox" checked={item.update} className="w-4 h-4 text-blue-600 rounded" />
                          </td>
                          <td className="px-6 py-4 text-center">
                            <input type="checkbox" checked={item.delete} className="w-4 h-4 text-blue-600 rounded" />
                          </td>
                          <td className="px-6 py-4 text-center">
                            <input type="checkbox" checked={item.admin} className="w-4 h-4 text-blue-600 rounded" />
                          </td>
                        </tr>
                      ))}
                    </>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="bg-white border border-gray-200 rounded-lg p-4 flex items-center justify-between">
              <p className="text-sm text-gray-600">{changesCount} changes made to permissions</p>
              <div className="flex items-center gap-3">
                <button className="px-4 py-2 text-gray-700 hover:bg-gray-100 rounded-lg">Cancel</button>
                <button className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 flex items-center gap-2">
                  <Eye className="w-4 h-4" />
                  <span>Preview Changes</span>
                </button>
                <button className="px-4 py-2 bg-orange-500 text-white rounded-lg hover:bg-orange-600 flex items-center gap-2">
                  <Download className="w-4 h-4" />
                  <span>Save Changes</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
