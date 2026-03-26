import { Avatar, AvatarFallback, AvatarImage } from "../../components/ui/avatar";

export function AssignTenantAdmin() {
  const users = [
    { name: "Sarah Johnson", email: "sarah.johnson@acme.com", status: "Active", role: "Manager", avatar: "https://i.pravatar.cc/150?img=5", selected: true },
    { name: "David Wilson", email: "david.wilson@acme.com", status: "Active", role: "Employee", avatar: "https://i.pravatar.cc/150?img=7", selected: false },
    { name: "Emily Chen", email: "emily.chen@acme.com", status: "Active", role: "Lead", avatar: "https://i.pravatar.cc/150?img=9", selected: false },
    { name: "Robert Brown", email: "robert.brown@acme.com", status: "Active", role: "Developer", avatar: "https://i.pravatar.cc/150?img=11", selected: false },
  ];

  const permissions = [
    { name: "User Management", desc: "Create, edit, and delete users", enabled: true },
    { name: "Role Management", desc: "Assign and modify user roles", enabled: true },
    { name: "Security Settings", desc: "Configure security policies", enabled: true },
    { name: "Billing Access", desc: "View and manage billing information", enabled: false },
    { name: "Audit Logs", desc: "Access to audit logs and reports", enabled: true },
    { name: "System Configuration", desc: "Modify system-wide settings", enabled: false },
  ];

  return (
    <div className="p-6">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Assign Tenant Admin</h1>
          <nav className="flex items-center gap-2 text-sm text-gray-500 mt-1">
            <span className="text-blue-600">Home</span>
            <span>/</span>
            <span className="text-blue-600">IAM</span>
            <span>/</span>
            <span className="text-blue-600">Tenants</span>
            <span>/</span>
            <span className="text-blue-600">Acme Corporation</span>
            <span>/</span>
            <span className="text-gray-900">Assign Admin</span>
          </nav>
        </div>
        <button className="px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50">
          Cancel
        </button>
      </div>

      {/* Tenant Info */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 mb-6">
        <div className="flex items-center gap-4">
          <div className="w-16 h-16 bg-purple-500 rounded-xl flex items-center justify-center text-white text-2xl font-bold">
            AC
          </div>
          <div>
            <h2 className="text-xl font-bold text-gray-900">Acme Corporation</h2>
            <p className="text-sm text-gray-600">Assigning administrator privileges</p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-3 gap-6">
        {/* Select User */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200">
          <div className="p-6 border-b border-gray-200">
            <h3 className="font-bold text-gray-900">Select User</h3>
          </div>

          <div className="p-6">
            <div className="relative mb-4">
              <input
                type="text"
                placeholder="Search users by name or email..."
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg"
              />
              <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">🔍</span>
            </div>

            <div className="space-y-2">
              {users.map((user, i) => (
                <div
                  key={i}
                  className={`flex items-center gap-3 p-3 rounded-lg border-2 cursor-pointer ${
                    user.selected ? "bg-blue-50 border-blue-500" : "border-gray-200 hover:bg-gray-50"
                  }`}
                >
                  <Avatar className="w-10 h-10">
                    <AvatarImage src={user.avatar} />
                    <AvatarFallback>{user.name[0]}</AvatarFallback>
                  </Avatar>
                  <div className="flex-1">
                    <p className="font-medium text-gray-900 text-sm">{user.name}</p>
                    <p className="text-xs text-gray-600">{user.email}</p>
                  </div>
                  {user.selected && (
                    <div className="w-6 h-6 bg-blue-500 rounded-full flex items-center justify-center text-white">
                      ✓
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Admin Permissions */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200">
          <div className="p-6 border-b border-gray-200">
            <h3 className="font-bold text-gray-900">Admin Permissions</h3>
          </div>

          <div className="p-6">
            <div className="space-y-4">
              {permissions.map((permission, i) => (
                <div key={i} className="flex items-start justify-between">
                  <div className="flex-1">
                    <p className="font-medium text-gray-900 text-sm">{permission.name}</p>
                    <p className="text-xs text-gray-600 mt-1">{permission.desc}</p>
                  </div>
                  <label className="relative inline-flex items-center cursor-pointer ml-4">
                    <input type="checkbox" className="sr-only peer" defaultChecked={permission.enabled} />
                    <div className="w-11 h-6 bg-gray-200 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
                  </label>
                </div>
              ))}
            </div>

            <div className="mt-6 pt-6 border-t border-gray-200">
              <p className="text-sm text-green-600 font-medium mb-2">
                ✓ {permissions.filter(p => p.enabled).length} permissions will be granted
              </p>
            </div>
          </div>
        </div>

        {/* Selected User & Actions */}
        <div className="space-y-6">
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <h3 className="font-bold text-gray-900 mb-4">Selected User</h3>

            <div className="flex flex-col items-center mb-6">
              <Avatar className="w-20 h-20 mb-4">
                <AvatarImage src={users[0].avatar} />
                <AvatarFallback>SJ</AvatarFallback>
              </Avatar>
              <h4 className="font-bold text-gray-900 text-lg">{users[0].name}</h4>
              <p className="text-sm text-gray-600">{users[0].email}</p>
              <div className="flex items-center gap-2 mt-3">
                <span className="px-2 py-1 bg-green-100 text-green-700 rounded text-xs font-medium">
                  ● Active
                </span>
                <span className="px-2 py-1 bg-blue-100 text-blue-700 rounded text-xs font-medium">
                  Manager
                </span>
              </div>
            </div>

            <div className="space-y-3 mb-6">
              <div>
                <label className="block text-sm text-gray-600 mb-1">Joined</label>
                <p className="text-gray-900 font-medium">Jan 20, 2024</p>
              </div>
              <div>
                <label className="block text-sm text-gray-600 mb-1">Last Login</label>
                <p className="text-gray-900 font-medium">2 hours ago</p>
              </div>
              <div>
                <label className="block text-sm text-gray-600 mb-1">Department</label>
                <p className="text-gray-900 font-medium">Operations</p>
              </div>
            </div>

            <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-4">
              <h5 className="font-bold text-gray-900 text-sm mb-3">Permission Summary</h5>
              <div className="space-y-2">
                {permissions.filter(p => p.enabled).map((p, i) => (
                  <div key={i} className="flex items-start gap-2">
                    <span className="text-green-600 text-sm">✓</span>
                    <span className="text-sm text-gray-700">{p.name}</span>
                  </div>
                ))}
                {permissions.filter(p => !p.enabled).map((p, i) => (
                  <div key={i} className="flex items-start gap-2 opacity-50">
                    <span className="text-gray-400 text-sm">○</span>
                    <span className="text-sm text-gray-500">{p.name}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <h3 className="font-bold text-gray-900 mb-4">Actions</h3>

            <div className="space-y-3">
              <button className="w-full px-4 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 font-medium flex items-center justify-center gap-2">
                <span>👤</span>
                <span>Assign Admin Role</span>
              </button>
              <button className="w-full px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 flex items-center justify-center gap-2">
                <span>📧</span>
                <span>Send Notification</span>
              </button>
              <button className="w-full px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 flex items-center justify-center gap-2">
                <span>👁️</span>
                <span>Preview Changes</span>
              </button>
            </div>

            <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-3 mt-4">
              <div className="flex items-start gap-2">
                <span className="text-yellow-600">⚠️</span>
                <div>
                  <p className="font-medium text-yellow-900 text-xs">Important</p>
                  <p className="text-xs text-gray-700 mt-1">
                    Admin privileges will be effective immediately. The user will receive an email notification.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
