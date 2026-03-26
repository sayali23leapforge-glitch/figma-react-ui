import { Link } from "react-router";

export function EditRoleSuperAdmin() {
  return (
    <div className="p-6">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Edit Role</h1>
          <nav className="flex items-center gap-2 text-sm text-gray-500 mt-1">
            <Link to="/karnovate" className="text-blue-600 hover:underline">Home</Link>
            <span>/</span>
            <Link to="/karnovate/roles" className="text-blue-600 hover:underline">Roles</Link>
            <span>/</span>
            <Link to="/karnovate/senior-developer-role" className="text-blue-600 hover:underline">Super Admin</Link>
            <span>/</span>
            <span className="text-gray-900">Edit</span>
          </nav>
        </div>
        <div className="flex gap-2">
          <button className="px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50">
            ✕ Cancel
          </button>
          <button className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700">
            👁️ Preview Changes
          </button>
          <button className="px-4 py-2 bg-orange-500 text-white rounded-lg hover:bg-orange-600">
            💾 Save Changes
          </button>
        </div>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
        <h2 className="text-xl font-bold text-gray-900 mb-6">Basic Information</h2>

        <div className="grid grid-cols-2 gap-6 mb-8">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Role Name <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              defaultValue="Super Admin"
              className="w-full px-4 py-2 border border-gray-300 rounded-lg"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Role Type</label>
            <input
              type="text"
              defaultValue="System Role"
              disabled
              className="w-full px-4 py-2 border border-gray-300 rounded-lg bg-gray-50"
            />
          </div>

          <div className="col-span-2">
            <label className="block text-sm font-medium text-gray-700 mb-2">Description</label>
            <textarea
              rows={2}
              defaultValue="Full system access with all permissions for administrative tasks and user management across all tenants."
              className="w-full px-4 py-2 border border-gray-300 rounded-lg"
            />
          </div>
        </div>

        <div className="border-t border-gray-200 pt-6">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h3 className="font-bold text-gray-900">Permissions Management</h3>
              <p className="text-sm text-gray-600">Configure granular access controls for this role</p>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-blue-600 font-medium">42 Selected</span>
              <button className="px-3 py-1.5 text-blue-600 hover:bg-blue-50 rounded-lg text-sm">
                Select All
              </button>
              <button className="px-3 py-1.5 text-gray-600 hover:bg-gray-50 rounded-lg text-sm">
                Clear All
              </button>
            </div>
          </div>

          <div className="relative mb-6">
            <input
              type="text"
              placeholder="Search permissions..."
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg"
            />
            <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">🔍</span>
            <button className="absolute right-3 top-1/2 -translate-y-1/2 px-3 py-1 bg-gray-100 text-gray-700 rounded text-sm">
              All Categories
            </button>
          </div>

          <div className="space-y-6">
            {/* User Management */}
            <div className="border border-gray-200 rounded-lg">
              <div className="p-4 bg-blue-50 border-b border-blue-200">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-blue-500 rounded-lg flex items-center justify-center text-white text-xl">
                    👥
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center gap-2">
                      <h4 className="font-bold text-gray-900">User Management</h4>
                      <button className="px-2 py-0.5 bg-blue-600 text-white rounded text-xs font-medium">
                        Select All (8)
                      </button>
                    </div>
                    <p className="text-sm text-gray-600">Control user lifecycle and user access</p>
                  </div>
                </div>
              </div>
              <div className="p-4">
                <div className="grid grid-cols-3 gap-4">
                  {[
                    "Create Users", "Edit Users", "Delete Users",
                    "View Users", "Manage User Status", "Reset Passwords",
                    "Assign Roles", "Export User Data"
                  ].map((perm, i) => (
                    <label key={i} className="flex items-center gap-2">
                      <input type="checkbox" defaultChecked className="w-4 h-4 text-blue-600 rounded" />
                      <span className="text-sm text-gray-700">{perm}</span>
                    </label>
                  ))}
                </div>
              </div>
            </div>

            {/* Role Management */}
            <div className="border border-gray-200 rounded-lg">
              <div className="p-4 bg-purple-50 border-b border-purple-200">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-purple-500 rounded-lg flex items-center justify-center text-white text-xl">
                    🎭
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center gap-2">
                      <h4 className="font-bold text-gray-900">Role Management</h4>
                      <button className="px-2 py-0.5 bg-purple-600 text-white rounded text-xs font-medium">
                        Select All (7)
                      </button>
                    </div>
                    <p className="text-sm text-gray-600">Manage roles and permissions</p>
                  </div>
                </div>
              </div>
              <div className="p-4">
                <div className="grid grid-cols-3 gap-4">
                  {[
                    "Create Roles", "Edit Roles", "Delete Roles",
                    "View Roles", "Assign Permissions", "Clone Roles",
                    "Manage Permissions"
                  ].map((perm, i) => (
                    <label key={i} className="flex items-center gap-2">
                      <input type="checkbox" defaultChecked className="w-4 h-4 text-blue-600 rounded" />
                      <span className="text-sm text-gray-700">{perm}</span>
                    </label>
                  ))}
                </div>
              </div>
            </div>

            {/* Tenant Management */}
            <div className="border border-gray-200 rounded-lg">
              <div className="p-4 bg-green-50 border-b border-green-200">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-green-500 rounded-lg flex items-center justify-center text-white text-xl">
                    🏢
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center gap-2">
                      <h4 className="font-bold text-gray-900">Tenant Management</h4>
                      <button className="px-2 py-0.5 bg-green-600 text-white rounded text-xs font-medium">
                        Select All (8)
                      </button>
                    </div>
                    <p className="text-sm text-gray-600">Multi-tenant provisioning</p>
                  </div>
                </div>
              </div>
              <div className="p-4">
                <div className="grid grid-cols-3 gap-4">
                  {[
                    "Create Tenants", "Edit Tenants", "Delete Tenants",
                    "View Tenants", "Manage Subscriptions", "Configure Settings",
                    "Billing Management", "Tenant Analytics"
                  ].map((perm, i) => (
                    <label key={i} className="flex items-center gap-2">
                      <input type="checkbox" defaultChecked className="w-4 h-4 text-blue-600 rounded" />
                      <span className="text-sm text-gray-700">{perm}</span>
                    </label>
                  ))}
                </div>
              </div>
            </div>

            {/* Security & Audit */}
            <div className="border border-gray-200 rounded-lg">
              <div className="p-4 bg-red-50 border-b border-red-200">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-red-500 rounded-lg flex items-center justify-center text-white text-xl">
                    🔒
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center gap-2">
                      <h4 className="font-bold text-gray-900">Security & Audit</h4>
                      <button className="px-2 py-0.5 bg-red-600 text-white rounded text-xs font-medium">
                        Select All (6)
                      </button>
                    </div>
                    <p className="text-sm text-gray-600">Security monitoring and logs</p>
                  </div>
                </div>
              </div>
              <div className="p-4">
                <div className="grid grid-cols-3 gap-4">
                  {[
                    "View Audit Logs", "Export Logs", "Security Alerts",
                    "Manage Policies", "Backup & Restore", "Audit Reports"
                  ].map((perm, i) => (
                    <label key={i} className="flex items-center gap-2">
                      <input type="checkbox" defaultChecked={i < 4} className="w-4 h-4 text-blue-600 rounded" />
                      <span className="text-sm text-gray-700">{perm}</span>
                    </label>
                  ))}
                </div>
              </div>
            </div>

            {/* System Administration */}
            <div className="border border-gray-200 rounded-lg">
              <div className="p-4 bg-gray-50 border-b border-gray-200">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-gray-500 rounded-lg flex items-center justify-center text-white text-xl">
                    ⚙️
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center gap-2">
                      <h4 className="font-bold text-gray-900">System Administration</h4>
                      <button className="px-2 py-0.5 bg-gray-600 text-white rounded text-xs font-medium">
                        Select All (4)
                      </button>
                    </div>
                    <p className="text-sm text-gray-600">System-level configuration and management</p>
                  </div>
                </div>
              </div>
              <div className="p-4">
                <div className="grid grid-cols-3 gap-4">
                  {[
                    "System Configuration", "Database Management", "Email Templates",
                    "System Monitoring", "Notification Settings", "Backup & Restore"
                  ].map((perm, i) => (
                    <label key={i} className="flex items-center gap-2">
                      <input type="checkbox" defaultChecked={i < 3} className="w-4 h-4 text-blue-600 rounded" />
                      <span className="text-sm text-gray-700">{perm}</span>
                    </label>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
