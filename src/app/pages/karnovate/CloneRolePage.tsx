export function CloneRolePage() {
  const roles = [
    { icon: "👨‍💼", name: "Senior Developer", subtitle: "Development Team Lead", users: 24, permissions: 18, status: "Active", color: "bg-blue-100" },
    { icon: "👨‍💼", name: "Project Manager", subtitle: "Project Oversight", users: 12, permissions: 14, status: "Active", color: "bg-purple-100" },
    { icon: "👨‍💻", name: "QA Engineer", subtitle: "Quality Assurance", users: 8, permissions: 10, status: "Active", color: "bg-green-100" },
  ];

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
            <span className="text-gray-900">Clone Role</span>
          </nav>
        </div>
        <button className="px-4 py-2 bg-orange-500 text-white rounded-lg hover:bg-orange-600">
          + New Role
        </button>
      </div>

      {/* All Roles */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200">
        <div className="p-6 border-b border-gray-200 flex items-center justify-between">
          <div>
            <h2 className="font-bold text-gray-900">All Roles</h2>
            <p className="text-sm text-gray-600">Manage system roles and permissions</p>
          </div>
          <div className="flex gap-2">
            <div className="relative">
              <input
                type="text"
                placeholder="Search roles..."
                className="pl-10 pr-4 py-2 border border-gray-300 rounded-lg"
              />
              <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">🔍</span>
            </div>
            <button className="px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50">
              🔍 Filter
            </button>
          </div>
        </div>

        <div className="p-6">
          <div className="grid grid-cols-3 gap-6">
            {roles.map((role, i) => (
              <div key={i} className="border border-gray-200 rounded-lg p-6 hover:shadow-md transition-shadow">
                <div className="flex items-start justify-between mb-4">
                  <div className={`w-12 h-12 ${role.color} rounded-lg flex items-center justify-center text-2xl`}>
                    {role.icon}
                  </div>
                  <button className="text-blue-600 hover:text-blue-700 text-xl">⋯</button>
                </div>

                <h3 className="font-bold text-gray-900 mb-1">{role.name}</h3>
                <p className="text-sm text-gray-600 mb-4">{role.subtitle}</p>

                <div className="space-y-2 mb-4">
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-600">Users</span>
                    <span className="font-bold text-gray-900">{role.users}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-600">Permissions</span>
                    <span className="font-bold text-gray-900">{role.permissions}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-600">Status</span>
                    <span className="px-2 py-1 bg-green-100 text-green-700 rounded text-xs font-medium">
                      {role.status}
                    </span>
                  </div>
                </div>

                <div className="flex gap-2">
                  <button className="flex-1 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 text-sm font-medium">
                    Edit Role
                  </button>
                  <button className="p-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50">
                    👁️
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
