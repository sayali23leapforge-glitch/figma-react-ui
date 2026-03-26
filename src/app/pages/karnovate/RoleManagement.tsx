export function RoleManagement() {
  const roles = [
    { icon: "👑", name: "Super Admin", desc: "Full system access and control", users: 3, permissions: 24, color: "bg-purple-100", badge: "bg-purple-600 text-white" },
    { icon: "👤", name: "Admin", desc: "Administrative access to tenant", users: 12, permissions: 18, color: "bg-blue-100", badge: "bg-blue-600 text-white" },
    { icon: "👥", name: "Manager", desc: "Team and department management", users: 45, permissions: 12, color: "bg-green-100", badge: "bg-green-600 text-white" },
    { icon: "📝", name: "Editor", desc: "Content creation and editing", users: 89, permissions: 8, color: "bg-orange-100", badge: "bg-orange-600 text-white" },
    { icon: "👁️", name: "Viewer", desc: "Read-only access to resources", users: 157, permissions: 4, color: "bg-gray-100", badge: "bg-gray-600 text-white" },
  ];

  return (
    <div className="p-6">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Role Management</h1>
          <nav className="flex items-center gap-2 text-sm text-gray-500 mt-1">
            <span className="text-blue-600">Home</span> / <span className="text-blue-600">IAM</span> / <span className="text-gray-900">Roles</span>
          </nav>
        </div>
        <button className="px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600">+ Create Role</button>
      </div>

      <div className="grid grid-cols-3 gap-6 mb-6">
        <div className="bg-white rounded-xl shadow-sm border p-6">
          <div className="flex items-center justify-between mb-2">
            <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center text-blue-600 text-2xl">🎭</div>
          </div>
          <p className="text-3xl font-bold text-gray-900">5</p>
          <p className="text-sm text-gray-600">Total Roles</p>
        </div>
        <div className="bg-white rounded-xl shadow-sm border p-6">
          <div className="flex items-center justify-between mb-2">
            <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center text-green-600 text-2xl">👥</div>
          </div>
          <p className="text-3xl font-bold text-gray-900">306</p>
          <p className="text-sm text-gray-600">Assigned Users</p>
        </div>
        <div className="bg-white rounded-xl shadow-sm border p-6">
          <div className="flex items-center justify-between mb-2">
            <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center text-purple-600 text-2xl">🔐</div>
          </div>
          <p className="text-3xl font-bold text-gray-900">66</p>
          <p className="text-sm text-gray-600">Total Permissions</p>
        </div>
      </div>

      <div className="bg-white rounded-xl shadow-sm border">
        <div className="p-6 border-b flex items-center justify-between">
          <h2 className="font-bold text-gray-900">Roles</h2>
          <input type="text" placeholder="Search roles..." className="px-4 py-2 border rounded-lg w-64" />
        </div>

        <div className="divide-y">
          {roles.map((role, i) => (
            <div key={i} className="p-6 hover:bg-gray-50">
              <div className="flex items-center gap-4">
                <div className={`w-14 h-14 ${role.color} rounded-xl flex items-center justify-center text-3xl`}>{role.icon}</div>
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    <h3 className="font-bold text-gray-900">{role.name}</h3>
                    <span className={`px-2 py-1 rounded text-xs font-medium ${role.badge}`}>{role.users} users</span>
                  </div>
                  <p className="text-sm text-gray-600">{role.desc}</p>
                  <p className="text-sm text-gray-500 mt-2">{role.permissions} permissions granted</p>
                </div>
                <div className="flex gap-2">
                  <button className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50">Edit</button>
                  <button className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50">View</button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
