import { Link } from "react-router";

export function UserProfilePage() {
  return (
    <div className="p-6">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">User Profile</h1>
          <nav className="flex items-center gap-2 text-sm text-gray-500 mt-1">
            <Link to="/karnovate" className="text-blue-600 hover:underline">Home</Link>
            <span>/</span>
            <Link to="/karnovate/users" className="text-blue-600 hover:underline">Users</Link>
            <span>/</span>
            <span className="text-gray-900">Profile</span>
          </nav>
        </div>
        <button className="px-4 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600 flex items-center gap-2">
          👤 Deactivate User
        </button>
      </div>

      {/* User Header */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 mb-6">
        <div className="flex items-start gap-6">
          <div className="relative">
            <img
              src="https://i.pravatar.cc/150?img=5"
              alt="Sarah Johnson"
              className="w-24 h-24 rounded-full"
            />
            <div className="absolute -bottom-1 -right-1 w-6 h-6 bg-green-500 rounded-full border-2 border-white"></div>
          </div>

          <div className="flex-1">
            <div className="flex items-start justify-between mb-2">
              <div>
                <h2 className="text-2xl font-bold text-gray-900">Sarah Johnson</h2>
                <p className="text-gray-600">sarah.johnson@company.com</p>
                <div className="flex items-center gap-2 mt-2">
                  <span className="px-2 py-1 bg-green-100 text-green-700 rounded text-xs font-medium">
                    ● Active
                  </span>
                  <span className="px-2 py-1 bg-blue-100 text-blue-700 rounded text-xs font-medium">
                    Marketing Manager
                  </span>
                </div>
              </div>
              <div className="flex gap-4 text-center">
                <div>
                  <p className="text-3xl font-bold text-gray-900">156</p>
                  <p className="text-sm text-gray-600">Login Sessions</p>
                </div>
                <div>
                  <p className="text-3xl font-bold text-gray-900">24</p>
                  <p className="text-sm text-gray-600">Active Devices</p>
                </div>
                <div>
                  <p className="text-3xl font-bold text-gray-900">12</p>
                  <p className="text-sm text-gray-600">Permissions</p>
                </div>
                <div>
                  <p className="text-3xl font-bold text-green-600">98.5%</p>
                  <p className="text-sm text-gray-600">Uptime</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-3 gap-6">
        {/* Main Content */}
        <div className="col-span-2 space-y-6">
          {/* User Details */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <h3 className="font-bold text-gray-900 mb-4">User Details</h3>

            <div className="grid grid-cols-2 gap-6">
              <div>
                <label className="block text-sm text-gray-600 mb-1">First Name</label>
                <p className="font-medium text-gray-900">Sarah</p>
              </div>

              <div>
                <label className="block text-sm text-gray-600 mb-1">Last Name</label>
                <p className="font-medium text-gray-900">Johnson</p>
              </div>

              <div>
                <label className="block text-sm text-gray-600 mb-1">Email</label>
                <p className="font-medium text-gray-900">sarah.johnson@company.com</p>
              </div>

              <div>
                <label className="block text-sm text-gray-600 mb-1">Phone</label>
                <p className="font-medium text-gray-900">+1 (555) 123-4567</p>
              </div>

              <div>
                <label className="block text-sm text-gray-600 mb-1">Department</label>
                <p className="font-medium text-gray-900">Marketing</p>
              </div>

              <div>
                <label className="block text-sm text-gray-600 mb-1">Employee ID</label>
                <p className="font-medium text-gray-900">EMP-2024-1247</p>
              </div>

              <div>
                <label className="block text-sm text-gray-600 mb-1">Join Date</label>
                <p className="font-medium text-gray-900">January 15, 2023</p>
              </div>

              <div>
                <label className="block text-sm text-gray-600 mb-1">Last Login</label>
                <p className="font-medium text-gray-900">February 21, 2024 14:32</p>
              </div>
            </div>
          </div>

          {/* Recent Activity */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-200">
            <div className="p-6 border-b border-gray-200">
              <h3 className="font-bold text-gray-900">Recent Activity</h3>
            </div>

            <div className="divide-y divide-gray-100">
              {[
                { icon: "✅", event: "Successful Login", time: "February 21, 2024 at 2:32 PM", ip: "10.0.0.45", color: "bg-green-100" },
                { icon: "📝", event: "Profile Updated", time: "February 20, 2024 at 11:15 AM", ip: "Web App", color: "bg-blue-100" },
                { icon: "🔐", event: "Permission Changed", time: "February 19, 2024 at 3:45 PM", ip: "Admin", color: "bg-purple-100" },
              ].map((activity, i) => (
                <div key={i} className="p-6 hover:bg-gray-50">
                  <div className="flex items-center gap-4">
                    <div className={`w-10 h-10 ${activity.color} rounded-lg flex items-center justify-center text-xl`}>
                      {activity.icon}
                    </div>
                    <div className="flex-1">
                      <p className="font-medium text-gray-900">{activity.event}</p>
                      <p className="text-sm text-gray-600">{activity.time}</p>
                    </div>
                    <span className="text-sm text-gray-600">{activity.ip}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Active Sessions */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-200">
            <div className="p-6 border-b border-gray-200">
              <h3 className="font-bold text-gray-900">Active Sessions</h3>
            </div>

            <div className="divide-y divide-gray-100">
              {[
                { device: "Windows Desktop", browser: "Chrome • 10.0.0.45", time: "Active now", color: "bg-blue-100" },
                { device: "iPhone 13 Pro", browser: "Safari • 192.168.1.105", time: "2 hours ago", color: "bg-purple-100" },
                { device: "MacBook Pro", browser: "Firefox • 10.0.0.78", time: "1 day ago", color: "bg-orange-100" },
              ].map((session, i) => (
                <div key={i} className="p-6 hover:bg-gray-50">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-4">
                      <div className={`w-10 h-10 ${session.color} rounded-lg flex items-center justify-center text-xl`}>
                        💻
                      </div>
                      <div>
                        <p className="font-medium text-gray-900">{session.device}</p>
                        <p className="text-sm text-gray-600">{session.browser}</p>
                        <p className="text-xs text-gray-500">{session.time}</p>
                      </div>
                    </div>
                    <button className="text-red-600 hover:text-red-700 text-sm font-medium">Revoke</button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          {/* Quick Actions */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <h3 className="font-bold text-gray-900 mb-4">Quick Actions</h3>

            <div className="space-y-2">
              <Link
                to="/karnovate/user-management-detail"
                className="w-full px-4 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 flex items-center gap-2 text-sm font-medium"
              >
                <span>✏️</span>
                <span>Edit Profile</span>
              </Link>
              <button className="w-full px-4 py-3 bg-orange-500 text-white rounded-lg hover:bg-orange-600 flex items-center gap-2 text-sm font-medium">
                <span>🔑</span>
                <span>Reset Password</span>
              </button>
              <button className="w-full px-4 py-3 bg-purple-500 text-white rounded-lg hover:bg-purple-600 flex items-center gap-2 text-sm font-medium">
                <span>🔐</span>
                <span>Manage Permissions</span>
              </button>
              <button className="w-full px-4 py-3 bg-yellow-500 text-white rounded-lg hover:bg-yellow-600 flex items-center gap-2 text-sm font-medium">
                <span>⏸</span>
                <span>Suspend Account</span>
              </button>
              <Link
                to="/karnovate/user-deactivated-modal"
                className="w-full px-4 py-3 bg-red-500 text-white rounded-lg hover:bg-red-600 flex items-center gap-2 text-sm font-medium"
              >
                <span>👤</span>
                <span>Deactivate User</span>
              </Link>
            </div>
          </div>

          {/* Security Status */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <h3 className="font-bold text-gray-900 mb-4">Security Status</h3>

            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-700">Two-Factor Auth</span>
                <span className="px-2 py-1 bg-green-100 text-green-700 rounded text-xs font-medium">Enabled</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-700">Password Strength</span>
                <span className="px-2 py-1 bg-green-100 text-green-700 rounded text-xs font-medium">Strong</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-700">Risk Score</span>
                <span className="px-2 py-1 bg-green-100 text-green-700 rounded text-xs font-medium">Low</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-700">Compliance</span>
                <span className="px-2 py-1 bg-green-100 text-green-700 rounded text-xs font-medium">Compliant</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
