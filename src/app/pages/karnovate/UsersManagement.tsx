import { Avatar, AvatarFallback, AvatarImage } from "../../components/ui/avatar";
import { Link } from "react-router";

export function UsersManagement() {
  const users = [
    { name: "Sarah Johnson", email: "sarah.johnson@acme.com", role: "Admin", status: "Active", avatar: "https://i.pravatar.cc/150?img=5", dept: "Engineering", lastLogin: "2 hours ago" },
    { name: "Michael Chen", email: "michael.chen@acme.com", role: "Manager", status: "Active", avatar: "https://i.pravatar.cc/150?img=7", dept: "Marketing", lastLogin: "5 hours ago" },
    { name: "Emma Davis", email: "emma.davis@acme.com", role: "User", status: "Active", avatar: "https://i.pravatar.cc/150?img=9", dept: "Sales", lastLogin: "1 day ago" },
    { name: "James Wilson", email: "james.wilson@acme.com", role: "User", status: "Inactive", avatar: "https://i.pravatar.cc/150?img=11", dept: "Support", lastLogin: "2 weeks ago" },
  ];

  return (
    <div className="p-6">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">User Management</h1>
          <nav className="flex items-center gap-2 text-sm text-gray-500 mt-1">
            <Link to="/karnovate" className="text-blue-600 hover:underline">Home</Link>
            <span>/</span>
            <span className="text-gray-900">Users</span>
          </nav>
        </div>
        <button className="px-4 py-2 bg-orange-500 text-white rounded-lg hover:bg-orange-600">
          + Add User
        </button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-4 gap-6 mb-6">
        {[
          { label: "Total Users", value: "247", icon: "👥", color: "bg-blue-100" },
          { label: "Active Users", value: "234", icon: "✅", color: "bg-green-100" },
          { label: "Inactive Users", value: "13", icon: "⏸️", color: "bg-gray-100" },
          { label: "New This Month", value: "18", icon: "📈", color: "bg-purple-100" },
        ].map((stat, i) => (
          <div key={i} className="bg-white rounded-xl shadow-sm border p-6">
            <div className={`w-12 h-12 ${stat.color} rounded-lg flex items-center justify-center text-2xl mb-2`}>
              {stat.icon}
            </div>
            <p className="text-3xl font-bold text-gray-900">{stat.value}</p>
            <p className="text-sm text-gray-600">{stat.label}</p>
          </div>
        ))}
      </div>

      {/* Users List */}
      <div className="bg-white rounded-xl shadow-sm border">
        <div className="p-6 border-b flex items-center justify-between">
          <div>
            <h2 className="font-bold text-gray-900">Users</h2>
            <p className="text-sm text-gray-600">Manage user accounts and permissions</p>
          </div>
          <div className="flex gap-2">
            <div className="relative">
              <input
                type="text"
                placeholder="Search users..."
                className="pl-10 pr-4 py-2 border border-gray-300 rounded-lg"
              />
              <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">🔍</span>
            </div>
            <select className="px-4 py-2 border border-gray-300 rounded-lg">
              <option>All Roles</option>
              <option>Admin</option>
              <option>Manager</option>
              <option>User</option>
            </select>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50 border-b">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">User</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Department</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Role</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Last Login</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Status</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y">
              {users.map((user, i) => (
                <tr key={i} className="hover:bg-gray-50">
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <Avatar>
                        <AvatarImage src={user.avatar} />
                        <AvatarFallback>{user.name[0]}</AvatarFallback>
                      </Avatar>
                      <div>
                        <p className="font-medium text-gray-900">{user.name}</p>
                        <p className="text-sm text-gray-500">{user.email}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-gray-900">{user.dept}</td>
                  <td className="px-6 py-4">
                    <span className="px-3 py-1 bg-blue-100 text-blue-700 rounded text-sm font-medium">
                      {user.role}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-gray-900">{user.lastLogin}</td>
                  <td className="px-6 py-4">
                    <span className={`px-3 py-1 rounded text-sm font-medium ${user.status === "Active" ? "bg-green-100 text-green-700" : "bg-gray-100 text-gray-700"}`}>
                      {user.status === "Active" ? "● Active" : "⏸ Inactive"}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <button className="text-blue-600 hover:underline text-sm mr-3">Edit</button>
                    <button className="text-gray-600 hover:underline text-sm">View</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
