import { Avatar, AvatarFallback, AvatarImage } from "../../components/ui/avatar";

export function AdminAssignment() {
  const users = [
    { name: "Sarah Johnson", email: "sarah.johnson@acme.com", dept: "Engineering • Senior Developer", avatar: "https://i.pravatar.cc/150?img=5", status: "Active", checked: false },
    { name: "David Wilson", email: "david.wilson@acme.com", dept: "Marketing • Team Lead", avatar: "https://i.pravatar.cc/150?img=7", status: "Active", checked: true },
    { name: "Emma Davis", email: "emma.davis@acme.com", dept: "Sales • Account Manager", avatar: "https://i.pravatar.cc/150?img=9", status: "Active", checked: true },
    { name: "James Miller", email: "james.miller@acme.com", dept: "Engineering • Backend Developer", avatar: "https://i.pravatar.cc/150?img=11", status: "Pending", checked: false },
  ];

  const roles = [
    { icon: "👑", name: "Tenant Admin", desc: "Full access to tenant settings and user management", color: "bg-purple-100" },
    { icon: "👥", name: "Department Admin", desc: "Manage users within specific departments", color: "bg-blue-100" },
    { icon: "🔒", name: "Security Admin", desc: "Security policies and compliance management", color: "bg-red-100" },
    { icon: "🛟", name: "Support Admin", desc: "User support and issue resolution access", color: "bg-green-100" },
  ];

  return (
    <div className="p-6">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Admin Assignment</h1>
          <nav className="flex items-center gap-2 text-sm text-gray-500 mt-1">
            <span className="text-blue-600">Home</span>
            <span>/</span>
            <span className="text-blue-600">IAM</span>
            <span>/</span>
            <span className="text-blue-600">Tenants</span>
            <span>/</span>
            <span className="text-gray-900">Admin Assignment</span>
          </nav>
        </div>
        <button className="px-4 py-2 bg-orange-500 text-white rounded-lg hover:bg-orange-600">
          Assign Roles
        </button>
      </div>

      {/* Tenant Info */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 mb-6">
        <div className="flex items-center gap-4">
          <div className="w-16 h-16 bg-purple-500 rounded-xl flex items-center justify-center text-white text-2xl font-bold">
            AC
          </div>
          <div className="flex-1">
            <h2 className="text-xl font-bold text-gray-900">Acme Corporation</h2>
            <div className="flex items-center gap-4 mt-2 text-sm text-gray-600">
              <span>Tenant ID: TKT-001</span>
              <span>•</span>
              <span>Domain: acme.example.com</span>
            </div>
            <div className="flex items-center gap-3 mt-3">
              <span className="px-3 py-1 bg-purple-100 text-purple-700 rounded text-xs font-medium">
                Enterprise Plan
              </span>
              <span className="px-3 py-1 bg-green-100 text-green-700 rounded text-xs font-medium">
                ● Active
              </span>
              <span className="text-sm text-gray-600">47 Users • 8 Admins</span>
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-3 gap-6">
        {/* Select Users */}
        <div className="col-span-2 bg-white rounded-xl shadow-sm border border-gray-200">
          <div className="p-6 border-b border-gray-200">
            <h3 className="font-bold text-gray-900">Select Users</h3>
          </div>

          <div className="p-6">
            <div className="relative mb-4">
              <input
                type="text"
                placeholder="Search users by name, email, or department..."
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg"
              />
              <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">🔍</span>
            </div>

            <div className="flex items-center gap-4 mb-4">
              <button className="px-4 py-2 border border-gray-300 rounded-lg text-sm hover:bg-gray-50">
                All Departments
              </button>
              <button className="px-4 py-2 border border-gray-300 rounded-lg text-sm hover:bg-gray-50">
                All Status
              </button>
              <button className="px-4 py-2 text-blue-600 text-sm hover:underline">
                Clear Filters
              </button>
            </div>

            <div className="space-y-3">
              {users.map((user, i) => (
                <div key={i} className={`flex items-center gap-4 p-4 border border-gray-200 rounded-lg ${user.checked ? "bg-blue-50 border-blue-300" : "hover:bg-gray-50"}`}>
                  <input
                    type="checkbox"
                    defaultChecked={user.checked}
                    className="w-5 h-5 text-blue-600 rounded border-gray-300"
                  />
                  <Avatar className="w-12 h-12">
                    <AvatarImage src={user.avatar} />
                    <AvatarFallback>{user.name[0]}</AvatarFallback>
                  </Avatar>
                  <div className="flex-1">
                    <p className="font-medium text-gray-900">{user.name}</p>
                    <p className="text-sm text-gray-600">{user.email}</p>
                    <p className="text-sm text-gray-500">{user.dept}</p>
                  </div>
                  <span className={`px-3 py-1 rounded text-xs font-medium ${user.status === "Active" ? "bg-green-100 text-green-700" : "bg-yellow-100 text-yellow-700"}`}>
                    {user.status === "Active" ? "● Active" : "⏱ Pending"}
                  </span>
                </div>
              ))}
            </div>

            <div className="mt-4 text-sm text-gray-600">
              2 of 47 users selected
              <div className="flex gap-2 mt-2">
                <button className="text-blue-600 hover:underline">Select All</button>
                <span>•</span>
                <button className="text-blue-600 hover:underline">Clear Selection</button>
              </div>
            </div>
          </div>
        </div>

        {/* Assign Roles */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200">
          <div className="p-6 border-b border-gray-200">
            <h3 className="font-bold text-gray-900">Assign Roles</h3>
          </div>

          <div className="p-6">
            <div className="space-y-3 mb-6">
              {roles.map((role, i) => (
                <label key={i} className="flex items-start gap-3 p-4 border-2 border-gray-200 rounded-lg cursor-pointer hover:bg-gray-50">
                  <input
                    type="radio"
                    name="role"
                    defaultChecked={i === 1}
                    className="w-5 h-5 text-blue-600 mt-1"
                  />
                  <div className={`w-10 h-10 ${role.color} rounded-lg flex items-center justify-center text-xl flex-shrink-0`}>
                    {role.icon}
                  </div>
                  <div className="flex-1">
                    <p className="font-bold text-gray-900 text-sm">{role.name}</p>
                    <p className="text-xs text-gray-600 mt-1">{role.desc}</p>
                  </div>
                </label>
              ))}
            </div>

            <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-6">
              <h4 className="font-bold text-gray-900 text-sm mb-3">Assignment Summary</h4>
              <div className="space-y-2">
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 bg-blue-500 rounded-full flex items-center justify-center text-white text-xs font-bold">
                    👥
                  </div>
                  <div className="flex-1">
                    <p className="font-medium text-gray-900 text-sm">Department Admin Role</p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <Avatar className="w-6 h-6">
                    <AvatarImage src={users[1].avatar} />
                    <AvatarFallback>DW</AvatarFallback>
                  </Avatar>
                  <span className="text-sm text-gray-900">David Wilson</span>
                </div>
                <div className="flex items-center gap-2">
                  <Avatar className="w-6 h-6">
                    <AvatarImage src={users[2].avatar} />
                    <AvatarFallback>ED</AvatarFallback>
                  </Avatar>
                  <span className="text-sm text-gray-900">Emma Davis</span>
                </div>
              </div>
            </div>

            <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-3 mb-4">
              <div className="flex items-start gap-2">
                <span className="text-yellow-600">⚠️</span>
                <div>
                  <p className="font-medium text-yellow-900 text-sm">Important</p>
                  <p className="text-xs text-gray-700 mt-1">
                    Users will receive email notifications about their new admin privileges and will need to acknowledge the terms.
                  </p>
                </div>
              </div>
            </div>

            <div className="space-y-2 text-sm mb-4">
              <div className="flex justify-between">
                <span className="text-gray-600">Users to assign:</span>
                <span className="font-bold text-gray-900">2</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Role level:</span>
                <span className="font-bold text-gray-900">Department Admin</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Effective date:</span>
                <span className="font-bold text-gray-900">Immediately</span>
              </div>
            </div>

            <button className="w-full px-4 py-3 bg-orange-500 text-white rounded-lg hover:bg-orange-600 font-medium flex items-center justify-center gap-2">
              ✓ Confirm Assignment
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
