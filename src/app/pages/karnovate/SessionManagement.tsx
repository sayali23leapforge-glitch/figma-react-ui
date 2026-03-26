import { Avatar, AvatarFallback, AvatarImage } from "../../components/ui/avatar";

export function SessionManagement() {
  const activeSessions = [
    { user: "Sarah Johnson", email: "sarah.johnson@acme.com", avatar: "https://i.pravatar.cc/150?img=5", device: "Chrome on MacOS", location: "San Francisco, CA", ip: "192.168.1.100", lastActive: "2 min ago", status: "Active" },
    { user: "Michael Chen", email: "michael.chen@acme.com", avatar: "https://i.pravatar.cc/150?img=7", device: "Safari on iPhone", location: "New York, NY", ip: "203.0.113.45", lastActive: "15 min ago", status: "Active" },
    { user: "Emma Davis", email: "emma.davis@acme.com", avatar: "https://i.pravatar.cc/150?img=9", device: "Firefox on Windows", location: "Austin, TX", ip: "198.51.100.25", lastActive: "1 hour ago", status: "Idle" },
  ];

  return (
    <div className="p-6">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Session Management</h1>
          <nav className="flex items-center gap-2 text-sm text-gray-500 mt-1">
            <span className="text-blue-600">Home</span> / <span className="text-blue-600">Security</span> / <span className="text-gray-900">Sessions</span>
          </nav>
        </div>
        <button className="px-4 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600">🔒 Terminate All</button>
      </div>

      <div className="grid grid-cols-4 gap-6 mb-6">
        {[
          { label: "Active Sessions", value: "127", icon: "👥", color: "bg-green-100" },
          { label: "Idle Sessions", value: "23", icon: "⏸️", color: "bg-yellow-100" },
          { label: "Total Users Online", value: "150", icon: "🌐", color: "bg-blue-100" },
          { label: "Avg Session Duration", value: "2.4h", icon: "⏱️", color: "bg-purple-100" },
        ].map((stat, i) => (
          <div key={i} className="bg-white rounded-xl shadow-sm border p-6">
            <div className={`w-12 h-12 ${stat.color} rounded-lg flex items-center justify-center text-2xl mb-2`}>{stat.icon}</div>
            <p className="text-3xl font-bold text-gray-900">{stat.value}</p>
            <p className="text-sm text-gray-600">{stat.label}</p>
          </div>
        ))}
      </div>

      <div className="bg-white rounded-xl shadow-sm border">
        <div className="p-6 border-b flex items-center justify-between">
          <div>
            <h2 className="font-bold text-gray-900">Active Sessions</h2>
            <p className="text-sm text-gray-600">Monitor and manage user sessions</p>
          </div>
          <div className="flex gap-2">
            <input type="text" placeholder="Search sessions..." className="px-4 py-2 border rounded-lg" />
            <button className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50">🔄 Refresh</button>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50 border-b">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">User</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Device</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Location</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">IP Address</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Last Active</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Status</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y">
              {activeSessions.map((session, i) => (
                <tr key={i} className="hover:bg-gray-50">
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <Avatar>
                        <AvatarImage src={session.avatar} />
                        <AvatarFallback>{session.user[0]}</AvatarFallback>
                      </Avatar>
                      <div>
                        <p className="font-medium text-gray-900">{session.user}</p>
                        <p className="text-sm text-gray-500">{session.email}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-gray-900">{session.device}</td>
                  <td className="px-6 py-4 text-gray-900">{session.location}</td>
                  <td className="px-6 py-4 text-gray-900 font-mono text-sm">{session.ip}</td>
                  <td className="px-6 py-4 text-gray-900">{session.lastActive}</td>
                  <td className="px-6 py-4">
                    <span className={`px-3 py-1 rounded text-xs font-medium ${session.status === "Active" ? "bg-green-100 text-green-700" : "bg-yellow-100 text-yellow-700"}`}>
                      {session.status === "Active" ? "● Active" : "⏸ Idle"}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <button className="text-red-600 hover:underline text-sm">Terminate</button>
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
