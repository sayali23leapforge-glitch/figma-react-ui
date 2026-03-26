export function EditRolePage() {
  return (
    <div className="p-6">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Edit Role</h1>
          <nav className="flex items-center gap-2 text-sm text-gray-500 mt-1">
            <span className="text-blue-600">Home</span>
            <span>/</span>
            <span className="text-blue-600">Roles</span>
            <span>/</span>
            <span className="text-blue-600">Super Admin</span>
            <span>/</span>
            <span className="text-gray-900">Edit</span>
          </nav>
        </div>
        <div className="flex gap-2">
          <button className="px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50">
            Cancel
          </button>
          <button className="px-4 py-2 bg-orange-500 text-white rounded-lg hover:bg-orange-600">
            💾 Save Changes
          </button>
        </div>
      </div>

      <div className="grid grid-cols-3 gap-6">
        {/* Main Content */}
        <div className="col-span-2 space-y-6">
          {/* Basic Information */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <h3 className="font-bold text-gray-900 mb-4">Basic Information</h3>

            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Role Name</label>
                <input
                  type="text"
                  defaultValue="Super Admin"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Role Type</label>
                <select className="w-full px-4 py-2 border border-gray-300 rounded-lg">
                  <option>System Role</option>
                  <option>Custom Role</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Description</label>
                <textarea
                  rows={3}
                  defaultValue="Full system access with all permissions for administrative tasks and user management across all tenants."
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg"
                />
              </div>
            </div>
          </div>

          {/* Permissions Management */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <div className="flex items-center justify-between mb-4">
              <div>
                <h3 className="font-bold text-gray-900">Permissions Management</h3>
                <p className="text-sm text-gray-600">Configure role permissions across all categories</p>
              </div>
              <div className="flex gap-2">
                <button className="px-4 py-2 text-blue-600 hover:underline text-sm">✓ Select All</button>
                <button className="px-4 py-2 text-blue-600 hover:underline text-sm">Clear All</button>
              </div>
            </div>

            <div className="relative mb-4">
              <input
                type="text"
                placeholder="Search permissions..."
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg"
              />
              <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">🔍</span>
            </div>

            <select className="w-full px-4 py-2 border border-gray-300 rounded-lg mb-4">
              <option>All Categories</option>
              <option>User Management</option>
              <option>Role Management</option>
              <option>Security & Audit</option>
            </select>

            {/* Permission Categories */}
            <div className="space-y-4">
              {[
                {
                  icon: "👥",
                  name: "User Management",
                  desc: "Control user lifecycle and access",
                  color: "bg-blue-100",
                  permissions: ["Create Users", "Edit Users", "Delete Users", "Manage User Roles", "Reset Passwords", "Impersonate Users"],
                  selected: "Select All (6)"
                },
                {
                  icon: "🎭",
                  name: "Role Management",
                  desc: "Manage roles and assign permissions",
                  color: "bg-purple-100",
                  permissions: ["Create Roles", "Edit Roles", "Delete Roles", "View Roles", "Clone Roles", "Role Hierarchy", "Assign Roles"],
                  selected: "Select All (7)"
                },
                {
                  icon: "🏢",
                  name: "Tenant Management",
                  desc: "Manage tenants and organizations",
                  color: "bg-green-100",
                  permissions: ["Create Tenants", "Edit Tenants", "View Tenants", "Delete Tenants", "Manage Tenant Settings", "Tenant Billing"],
                  selected: "Select All (6)"
                },
                {
                  icon: "🔒",
                  name: "Security & Audit",
                  desc: "Security policies and compliance",
                  color: "bg-red-100",
                  permissions: ["View Audit Logs", "Export Logs", "Security Policies", "Ticket Management", "Compliance Reports", "MFA Settings"],
                  selected: "Select All (10)"
                },
                {
                  icon: "⚙️",
                  name: "System Administration",
                  desc: "Core system configuration and settings",
                  color: "bg-orange-100",
                  permissions: ["System Settings", "Email Templates", "Global Templates", "Integrations Settings", "API Management", "Backup & Restore", "Database Management", "System Monitoring"],
                  selected: "Select All (8)"
                },
              ].map((category, i) => (
                <div key={i} className="border border-gray-200 rounded-lg p-4">
                  <div className="flex items-start justify-between mb-3">
                    <div className="flex items-center gap-3">
                      <div className={`w-12 h-12 ${category.color} rounded-lg flex items-center justify-center text-2xl`}>
                        {category.icon}
                      </div>
                      <div>
                        <p className="font-bold text-gray-900">{category.name}</p>
                        <p className="text-sm text-gray-600">{category.desc}</p>
                      </div>
                    </div>
                    <button className="px-3 py-1 bg-blue-600 text-white rounded text-sm font-medium">
                      {category.selected}
                    </button>
                  </div>

                  <div className="grid grid-cols-3 gap-3">
                    {category.permissions.map((perm, j) => (
                      <label key={j} className="flex items-center gap-2">
                        <input type="checkbox" defaultChecked className="w-4 h-4 text-blue-600 rounded" />
                        <span className="text-sm text-gray-700">{perm}</span>
                      </label>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Advanced Settings */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <h3 className="font-bold text-gray-900 mb-4">Advanced Settings</h3>

            <div className="space-y-4">
              <label className="flex items-start gap-3">
                <input type="checkbox" defaultChecked className="w-5 h-5 text-blue-600 rounded mt-0.5" />
                <div>
                  <p className="font-medium text-gray-900">Active Role</p>
                  <p className="text-sm text-gray-600">This role can be assigned to users and is active in the system</p>
                </div>
              </label>

              <label className="flex items-start gap-3">
                <input type="checkbox" className="w-5 h-5 text-blue-600 rounded mt-0.5" />
                <div>
                  <p className="font-medium text-gray-900">System Protected</p>
                  <p className="text-sm text-gray-600">Prevent role from being deleted or modified by non-super admins</p>
                </div>
              </label>

              <label className="flex items-start gap-3">
                <input type="checkbox" defaultChecked className="w-5 h-5 text-blue-600 rounded mt-0.5" />
                <div>
                  <p className="font-medium text-gray-900">Inheritable</p>
                  <p className="text-sm text-gray-600">Allow this role to be inherited by child tenants</p>
                </div>
              </label>
            </div>
          </div>
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <h3 className="font-bold text-gray-900 mb-4">Role Statistics</h3>

            <div className="space-y-4">
              <div>
                <label className="block text-sm text-gray-600 mb-1">Assigned Users</label>
                <p className="text-2xl font-bold text-gray-900">24</p>
              </div>

              <div>
                <label className="block text-sm text-gray-600 mb-1">Permissions</label>
                <p className="text-2xl font-bold text-gray-900">18</p>
              </div>

              <div>
                <label className="block text-sm text-gray-600 mb-1">Last Modified</label>
                <p className="font-medium text-gray-900">2 days ago</p>
              </div>
            </div>

            <button className="w-full mt-6 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 font-medium">
              Modify Permissions
            </button>
          </div>

          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <h3 className="font-bold text-gray-900 mb-4">Quick Actions</h3>

            <div className="space-y-2">
              <button className="w-full px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 text-sm flex items-center gap-2">
                <span>👥</span>
                <span>View Assigned Users</span>
              </button>
              <button className="w-full px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 text-sm flex items-center gap-2">
                <span>📋</span>
                <span>Clone Role</span>
              </button>
              <button className="w-full px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 text-sm flex items-center gap-2">
                <span>📤</span>
                <span>Export Config</span>
              </button>
              <button className="w-full px-4 py-2 border border-red-300 text-red-700 rounded-lg hover:bg-red-50 text-sm flex items-center gap-2">
                <span>🗑️</span>
                <span>Delete Role</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
