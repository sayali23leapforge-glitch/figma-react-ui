import { Link } from "react-router";

export function EditRoleDetail() {
  return (
    <div className="p-6">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Edit Role</h1>
          <nav className="flex items-center gap-2 text-sm text-gray-500 mt-1">
            <Link to="/karnovate" className="text-blue-600 hover:underline">Home</Link>
            <span>/</span>
            <Link to="/karnovate" className="text-blue-600 hover:underline">IAM</Link>
            <span>/</span>
            <Link to="/karnovate/roles" className="text-blue-600 hover:underline">Roles</Link>
            <span>/</span>
            <span className="text-gray-900">Edit Role</span>
          </nav>
        </div>
        <div className="flex gap-2">
          <button className="px-4 py-2 text-blue-600 hover:bg-blue-50 rounded-lg flex items-center gap-2">
            🔄 View History
          </button>
          <Link
            to="/karnovate/roles"
            className="px-4 py-2 text-gray-700 hover:bg-gray-50 rounded-lg flex items-center gap-2"
          >
            ← Back to Roles
          </Link>
        </div>
      </div>

      <div className="grid grid-cols-3 gap-6">
        {/* Main Content */}
        <div className="col-span-2">
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <h2 className="text-xl font-bold text-gray-900 mb-2">Role Details</h2>
            <p className="text-gray-600 mb-6">Editing: Senior Developer</p>

            <div className="space-y-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Role Name <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  defaultValue="Senior Developer"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Description</label>
                <textarea
                  rows={3}
                  defaultValue="Elevated permissions for code review, deployment, and team leadership responsibilities. Manages development workflows and code quality standards."
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Department</label>
                  <input
                    type="text"
                    defaultValue="Engineering"
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Status</label>
                  <input
                    type="text"
                    defaultValue="Active"
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg"
                  />
                </div>
              </div>

              <div className="pt-6 border-t border-gray-200">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="font-bold text-gray-900">Permissions</h3>
                  <button className="px-3 py-1.5 bg-blue-600 text-white rounded-lg hover:bg-blue-700 text-sm flex items-center gap-2">
                    ✏️ Modify Permissions
                  </button>
                </div>

                <div className="space-y-4">
                  {/* User Management */}
                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <h4 className="font-medium text-gray-900">User Management</h4>
                      <span className="text-sm text-gray-600">3 of 4 permissions</span>
                    </div>
                    <div className="grid grid-cols-2 gap-3">
                      <div className="flex items-center gap-2 text-sm">
                        <span className="text-green-600">✓</span>
                        <span className="text-gray-700">View Users</span>
                      </div>
                      <div className="flex items-center gap-2 text-sm">
                        <span className="text-green-600">✓</span>
                        <span className="text-gray-700">Create Users</span>
                      </div>
                      <div className="flex items-center gap-2 text-sm">
                        <span className="text-green-600">✓</span>
                        <span className="text-gray-700">Edit Users</span>
                      </div>
                      <div className="flex items-center gap-2 text-sm">
                        <span className="text-gray-400">○</span>
                        <span className="text-gray-400">Delete Users</span>
                      </div>
                    </div>
                  </div>

                  {/* Repository Access */}
                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <h4 className="font-medium text-gray-900">Repository Access</h4>
                      <span className="text-sm text-gray-600">4 of 4 permissions</span>
                    </div>
                    <div className="grid grid-cols-2 gap-3">
                      <div className="flex items-center gap-2 text-sm">
                        <span className="text-green-600">✓</span>
                        <span className="text-gray-700">Read Repository</span>
                      </div>
                      <div className="flex items-center gap-2 text-sm">
                        <span className="text-green-600">✓</span>
                        <span className="text-gray-700">Write Repository</span>
                      </div>
                      <div className="flex items-center gap-2 text-sm">
                        <span className="text-green-600">✓</span>
                        <span className="text-gray-700">Code Review</span>
                      </div>
                      <div className="flex items-center gap-2 text-sm">
                        <span className="text-green-600">✓</span>
                        <span className="text-gray-700 flex items-center gap-2">
                          Merge to Main
                          <span className="px-1.5 py-0.5 bg-orange-100 text-orange-700 rounded text-xs">Elevated</span>
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Deployment */}
                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <h4 className="font-medium text-gray-900">Deployment</h4>
                      <span className="text-sm text-gray-600">2 of 4 permissions</span>
                    </div>
                    <div className="grid grid-cols-2 gap-3">
                      <div className="flex items-center gap-2 text-sm">
                        <span className="text-green-600">✓</span>
                        <span className="text-gray-700">View Deployments</span>
                      </div>
                      <div className="flex items-center gap-2 text-sm">
                        <span className="text-gray-400">○</span>
                        <span className="text-gray-400">Deploy to Staging</span>
                      </div>
                      <div className="flex items-center gap-2 text-sm">
                        <span className="text-gray-400">○</span>
                        <span className="text-gray-400">Deploy to Production</span>
                      </div>
                      <div className="flex items-center gap-2 text-sm">
                        <span className="text-green-600">✓</span>
                        <span className="text-gray-700">Rollback</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="pt-6 border-t border-gray-200">
                <button className="px-4 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600 flex items-center gap-2">
                  🗑️ Delete Role
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          {/* Current Status */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <h3 className="font-bold text-gray-900 mb-4">Current Status</h3>

            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-600">Assigned Users</span>
                <span className="font-bold text-blue-600 text-xl">24</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-600">Total Permissions</span>
                <span className="font-bold text-purple-600 text-xl">18</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-600">Created</span>
                <span className="text-sm text-gray-900">Jan 15, 2024</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-600">Last Modified</span>
                <span className="text-sm text-gray-900">Mar 8, 2024</span>
              </div>
            </div>
          </div>

          {/* Assigned Users */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <h3 className="font-bold text-gray-900 mb-4">Assigned Users</h3>

            <div className="space-y-3 mb-4">
              {[
                { name: "John Smith", email: "john.smith@company.com", avatar: 12 },
                { name: "Sarah Johnson", email: "sarah.johnson@company.com", avatar: 5 },
                { name: "Mike Chen", email: "mike.chen@company.com", avatar: 7 },
              ].map((user, i) => (
                <div key={i} className="flex items-center gap-2">
                  <img
                    src={`https://i.pravatar.cc/150?img=${user.avatar}`}
                    alt={user.name}
                    className="w-8 h-8 rounded-full"
                  />
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-gray-900 truncate">{user.name}</p>
                    <p className="text-xs text-gray-600 truncate">{user.email}</p>
                  </div>
                </div>
              ))}
            </div>

            <Link
              to="/karnovate/users"
              className="text-sm text-blue-600 hover:underline flex items-center gap-1"
            >
              View All 24 Users →
            </Link>
          </div>

          {/* Warning */}
          <div className="bg-yellow-50 border border-yellow-200 rounded-xl p-4">
            <div className="flex items-start gap-2 mb-2">
              <span className="text-yellow-600">⚠️</span>
              <h4 className="font-bold text-yellow-900">Warning</h4>
            </div>
            <p className="text-sm text-yellow-900">
              Modifying this role will affect 24 users. Changes will be logged in the audit trail.
            </p>
          </div>
        </div>
      </div>

      <div className="flex justify-end gap-3 mt-6">
        <button className="px-6 py-3 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 font-medium">
          Cancel
        </button>
        <button className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 font-medium">
          Save Changes
        </button>
      </div>
    </div>
  );
}
