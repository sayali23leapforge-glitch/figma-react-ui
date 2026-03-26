export function SeniorDeveloperRole() {
  return (
    <div className="p-6">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Role Management</h1>
          <nav className="flex items-center gap-2 text-sm text-gray-500 mt-1">
            <span className="text-blue-600">Home</span>
            <span>/</span>
            <span className="text-blue-600">IAM</span>
            <span>/</span>
            <span className="text-blue-600">Roles</span>
            <span>/</span>
            <span className="text-gray-900">Edit Role</span>
          </nav>
        </div>
        <button className="px-4 py-2 bg-orange-500 text-white rounded-lg hover:bg-orange-600">
          + New Role
        </button>
      </div>

      <div className="grid grid-cols-3 gap-6">
        {/* Main Content */}
        <div className="col-span-2">
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <div className="flex items-center gap-4 mb-6">
              <div className="w-16 h-16 bg-blue-500 rounded-xl flex items-center justify-center text-white text-2xl">
                🛡️
              </div>
              <div>
                <h2 className="text-xl font-bold text-gray-900">Senior Developer Role</h2>
                <p className="text-sm text-gray-600">Modify permissions and access controls</p>
              </div>
              <div className="ml-auto flex items-center gap-2">
                <span className="px-3 py-1 bg-green-100 text-green-700 rounded font-medium text-sm">
                  Active
                </span>
                <button className="text-gray-400 hover:text-gray-600">⋯</button>
              </div>
            </div>

            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Role Name</label>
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
                  defaultValue="Senior development role with elevated permissions for code review, deployment, and team leadership responsibilities."
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Role Statistics Sidebar */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <h3 className="font-bold text-gray-900 mb-4">Role Statistics</h3>

          <div className="space-y-4">
            <div>
              <label className="block text-sm text-gray-600 mb-1">Assigned Users</label>
              <p className="text-3xl font-bold text-gray-900">24</p>
            </div>

            <div>
              <label className="block text-sm text-gray-600 mb-1">Permissions</label>
              <p className="text-3xl font-bold text-gray-900">18</p>
            </div>

            <div>
              <label className="block text-sm text-gray-600 mb-1">Last Modified</label>
              <p className="font-medium text-gray-900">2 days ago</p>
            </div>
          </div>

          <button className="w-full mt-6 px-4 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 font-medium">
            Modify Permissions
          </button>
        </div>
      </div>
    </div>
  );
}
