import { Link } from "react-router";

export function RolesPage() {
  const roles = [
    { icon: "👑", name: "Super Admin", desc: "Full system access", users: 3, permissions: 24, color: "bg-purple-100" },
    { icon: "👤", name: "Admin", desc: "Administrative access", users: 12, permissions: 18, color: "bg-blue-100" },
    { icon: "👥", name: "Manager", desc: "Team management", users: 45, permissions: 12, color: "bg-green-100" },
    { icon: "📝", name: "Editor", desc: "Content management", users: 89, permissions: 8, color: "bg-orange-100" },
    { icon: "👁️", name: "Viewer", desc: "Read-only access", users: 157, permissions: 4, color: "bg-gray-100" },
  ];

  return (
    <div className="p-6">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Roles & Permissions</h1>
          <p className="text-gray-600">Manage user roles and access controls</p>
        </div>
        <Link
          to="/karnovate/create-new-role"
          className="px-4 py-2 bg-orange-500 text-white rounded-lg hover:bg-orange-600 flex items-center gap-2"
        >
          + Create New Role
        </Link>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-3 gap-6 mb-6">
        <div className="bg-white rounded-xl shadow-sm border p-6">
          <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center text-blue-600 text-2xl mb-2">
            🎭
          </div>
          <p className="text-3xl font-bold text-gray-900">5</p>
          <p className="text-sm text-gray-600">Total Roles</p>
        </div>
        <div className="bg-white rounded-xl shadow-sm border p-6">
          <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center text-green-600 text-2xl mb-2">
            👥
          </div>
          <p className="text-3xl font-bold text-gray-900">306</p>
          <p className="text-sm text-gray-600">Assigned Users</p>
        </div>
        <div className="bg-white rounded-xl shadow-sm border p-6">
          <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center text-purple-600 text-2xl mb-2">
            🔐
          </div>
          <p className="text-3xl font-bold text-gray-900">66</p>
          <p className="text-sm text-gray-600">Total Permissions</p>
        </div>
      </div>

      {/* Roles Grid */}
      <div className="bg-white rounded-xl shadow-sm border">
        <div className="p-6 border-b">
          <div className="flex items-center justify-between">
            <h2 className="font-bold text-gray-900">Roles</h2>
            <div className="flex gap-2">
              <input
                type="text"
                placeholder="Search roles..."
                className="px-4 py-2 border rounded-lg"
              />
              <Link
                to="/karnovate/permission-matrix"
                className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 text-sm"
              >
                View Permission Matrix
              </Link>
            </div>
          </div>
        </div>

        <div className="divide-y">
          {roles.map((role, i) => (
            <div key={i} className="p-6 hover:bg-gray-50">
              <div className="flex items-center gap-4">
                <div className={`w-14 h-14 ${role.color} rounded-xl flex items-center justify-center text-3xl`}>
                  {role.icon}
                </div>
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    <h3 className="font-bold text-gray-900">{role.name}</h3>
                    <span className="px-2 py-1 bg-blue-100 text-blue-700 rounded text-xs font-medium">
                      {role.users} users
                    </span>
                  </div>
                  <p className="text-sm text-gray-600">{role.desc}</p>
                  <p className="text-sm text-gray-500 mt-2">{role.permissions} permissions granted</p>
                </div>
                <div className="flex gap-2">
                  <Link
                    to="/karnovate/edit-role-page"
                    className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50"
                  >
                    Edit
                  </Link>
                  <button className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50">
                    View
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}