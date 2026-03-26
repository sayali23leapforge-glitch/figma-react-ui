import { useState } from "react";
import { Link } from "react-router";

export function CreateNewRole() {
  const [selectedPermissions, setSelectedPermissions] = useState({
    createUsers: true,
    editUsers: true,
    viewAnalytics: true,
    exportReports: true,
    manageContent: true,
  });

  return (
    <div className="p-6">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Create New Role</h1>
          <nav className="flex items-center gap-2 text-sm text-gray-500 mt-1">
            <Link to="/karnovate" className="text-blue-600 hover:underline">Home</Link>
            <span>/</span>
            <Link to="/karnovate/roles" className="text-blue-600 hover:underline">Roles</Link>
            <span>/</span>
            <span className="text-gray-900">Create</span>
          </nav>
        </div>
        <div className="flex gap-2">
          <Link to="/karnovate/roles" className="px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50">
            Cancel
          </Link>
          <button className="px-4 py-2 bg-orange-500 text-white rounded-lg hover:bg-orange-600">
            Create Role
          </button>
        </div>
      </div>

      <div className="grid grid-cols-3 gap-6">
        {/* Main Form */}
        <div className="col-span-2 space-y-6">
          {/* Basic Information */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center text-blue-600 font-bold">
                1
              </div>
              <div>
                <h3 className="font-bold text-gray-900">Basic Information</h3>
                <p className="text-sm text-gray-600">Define the role name and description</p>
              </div>
            </div>

            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Role Name <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  placeholder="e.g., Content Manager"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg"
                />
                <p className="text-xs text-gray-500 mt-1">Choose a clear, descriptive name for this role</p>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Description</label>
                <textarea
                  rows={3}
                  placeholder="Describe the purpose and responsibilities of this role..."
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Role Type <span className="text-red-500">*</span>
                  </label>
                  <select className="w-full px-4 py-2 border border-gray-300 rounded-lg">
                    <option>Select type</option>
                    <option>System Role</option>
                    <option>Custom Role</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Icon</label>
                  <div className="flex items-center gap-2">
                    <input
                      type="text"
                      placeholder="fa-user-shield"
                      className="flex-1 px-4 py-2 border border-gray-300 rounded-lg"
                    />
                    <button className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50">
                      🔍
                    </button>
                  </div>
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Tenant Assignment</label>
                <select className="w-full px-4 py-2 border border-gray-300 rounded-lg">
                  <option>Global (All Tenants)</option>
                  <option>Specific Tenants</option>
                </select>
              </div>
            </div>
          </div>

          {/* Permissions */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-purple-100 rounded-full flex items-center justify-center text-purple-600 font-bold">
                  2
                </div>
                <div>
                  <h3 className="font-bold text-gray-900">Permissions</h3>
                  <p className="text-sm text-gray-600">Select permissions for this role</p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-sm text-gray-600">24 selected</span>
                <button className="text-blue-600 hover:underline text-sm">Clear All</button>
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

            {/* Permission Categories */}
            <div className="space-y-3">
              {[
                { icon: "👥", name: "User Management", count: 8, expanded: true },
                { icon: "📊", name: "Analytics & Reports", count: 6, expanded: false },
                { icon: "⚙️", name: "System Settings", count: 10, expanded: false },
                { icon: "🔒", name: "Security & Access", count: 10, expanded: false },
              ].map((category, i) => (
                <div key={i} className="border border-gray-200 rounded-lg">
                  <button className="w-full p-4 flex items-center justify-between hover:bg-gray-50">
                    <div className="flex items-center gap-3">
                      <input type="checkbox" defaultChecked className="w-5 h-5 text-blue-600 rounded" />
                      <span className="text-2xl">{category.icon}</span>
                      <div className="text-left">
                        <p className="font-medium text-gray-900">{category.name}</p>
                        <p className="text-sm text-gray-600">{category.count} permissions</p>
                      </div>
                    </div>
                    <span className="text-gray-400">{category.expanded ? "▼" : "▶"}</span>
                  </button>
                  {category.expanded && (
                    <div className="p-4 pt-0 border-t border-gray-200 space-y-2">
                      {["View Users", "Create Users", "Edit Users", "Delete Users"].map((perm, j) => (
                        <label key={j} className="flex items-center gap-2">
                          <input type="checkbox" defaultChecked={j < 2} className="w-4 h-4 text-blue-600 rounded" />
                          <span className="text-sm text-gray-700">{perm}</span>
                          <span className="text-xs text-gray-500">Can view user list and details</span>
                        </label>
                      ))}
                    </div>
                  )}
                </div>
              ))}
            </div>

            <div className="mt-4 p-3 bg-blue-50 border border-blue-200 rounded-lg flex items-center gap-2">
              <span className="text-blue-600">💡</span>
              <p className="text-sm text-blue-900">
                Use templates to quickly assign common permission sets
                <button className="ml-2 text-blue-600 hover:underline font-medium">Browse Templates</button>
              </p>
            </div>
          </div>
        </div>

        {/* Preview Sidebar */}
        <div className="space-y-6">
          {/* Preview */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center text-green-600 font-bold">
                👁️
              </div>
              <div>
                <h3 className="font-bold text-gray-900">Preview</h3>
                <p className="text-sm text-gray-600">How the role will appear</p>
              </div>
            </div>

            <div className="p-4 bg-blue-50 rounded-lg mb-4">
              <div className="flex items-center gap-3 mb-2">
                <div className="w-12 h-12 bg-blue-500 rounded-lg flex items-center justify-center text-white text-2xl">
                  👤
                </div>
                <div>
                  <h4 className="font-bold text-gray-900">Content Manager</h4>
                  <p className="text-sm text-gray-600">Custom Role</p>
                </div>
              </div>
              <p className="text-sm text-gray-700">
                Manages content creation, editing, and publishing across the platform.
              </p>
            </div>

            <div>
              <h4 className="font-bold text-gray-900 mb-3">Selected Permissions</h4>
              <div className="space-y-2">
                {["✓ Create Users", "✓ Edit Users", "✓ View Analytics", "✓ Export Reports", "✓ Manage Content"].map((perm, i) => (
                  <div key={i} className="flex items-center gap-2 text-sm text-gray-700">
                    <span className="text-green-600">{perm.split(" ")[0]}</span>
                    <span>{perm.substring(2)}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Quick Stats */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <h3 className="font-bold text-gray-900 mb-4">Quick Stats</h3>

            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-600">24</span>
                <span className="font-bold text-blue-600 text-2xl">Permissions</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-600">5</span>
                <span className="font-bold text-purple-600 text-2xl">Categories</span>
              </div>
            </div>
          </div>

          {/* Advanced Settings */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <div className="flex items-center gap-2 mb-4">
              <span className="text-xl">⚙️</span>
              <h3 className="font-bold text-gray-900">Advanced Settings</h3>
            </div>
            <p className="text-sm text-gray-600 mb-4">Configure role behavior</p>

            <div className="space-y-4">
              <label className="flex items-center justify-between">
                <div>
                  <p className="font-medium text-gray-900">Active Role</p>
                  <p className="text-sm text-gray-600">Enable this role immediately</p>
                </div>
                <input type="checkbox" defaultChecked className="w-12 h-6 rounded-full" />
              </label>

              <label className="flex items-center justify-between">
                <div>
                  <p className="font-medium text-gray-900">Assignable</p>
                  <p className="text-sm text-gray-600">Allow assigning to users</p>
                </div>
                <input type="checkbox" defaultChecked className="w-12 h-6 rounded-full" />
              </label>

              <label className="flex items-center justify-between">
                <div>
                  <p className="font-medium text-gray-900">Protected</p>
                  <p className="text-sm text-gray-600">Prevent accidental deletion</p>
                </div>
                <input type="checkbox" className="w-12 h-6 rounded-full" />
              </label>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
