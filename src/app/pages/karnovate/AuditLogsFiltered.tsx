export function AuditLogsFiltered() {
  const events = [
    { user: "sarah.johnson@company.com", ip: "192.168.1.100", location: "Unknown", timestamp: "2024-01-15 14:32:15" },
    { user: "sarah.johnson@company.com", ip: "192.168.1.100", location: "Unknown", timestamp: "2024-01-15 14:31:42" },
    { user: "sarah.johnson@company.com", ip: "192.168.1.100", location: "Unknown", timestamp: "2024-01-15 14:30:08" },
    { user: "sarah.johnson@company.com", ip: "192.168.1.100", location: "Unknown", timestamp: "2024-01-15 14:28:53" },
    { user: "sarah.johnson@company.com", ip: "192.168.1.100", location: "Unknown", timestamp: "2024-01-15 14:27:19" },
  ];

  return (
    <div className="p-6">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Audit Logs</h1>
          <nav className="flex items-center gap-2 text-sm text-gray-500 mt-1">
            <span className="text-blue-600">Home</span>
            <span>/</span>
            <span className="text-blue-600">IAM</span>
            <span>/</span>
            <span className="text-gray-900">Audit Logs</span>
          </nav>
        </div>
      </div>

      <div className="grid grid-cols-4 gap-6">
        {/* Main Content */}
        <div className="col-span-3 space-y-6">
          {/* Filter Alert */}
          <div className="bg-red-50 border border-red-200 rounded-xl p-4">
            <div className="flex items-start gap-3 mb-4">
              <div className="w-12 h-12 bg-red-500 rounded-lg flex items-center justify-center text-white text-xl">
                🔗
              </div>
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-2">
                  <h3 className="font-bold text-gray-900">Filtered by Alert</h3>
                  <span className="px-2 py-1 bg-red-600 text-white rounded text-xs font-medium">CRITICAL</span>
                </div>
                <p className="text-sm text-gray-700">
                  Showing audit logs related to: <span className="font-bold">Multiple Failed Login Attempts</span> - sarah.johnson@company.com
                </p>
                <button className="text-blue-600 hover:underline text-sm mt-2">← Back to All Logs</button>
              </div>
            </div>
          </div>

          {/* Active Filters */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-4">
            <h3 className="font-bold text-gray-900 mb-3">Active Filters</h3>
            <div className="flex flex-wrap gap-2">
              {[
                { label: "User: sarah.johnson@company.com", color: "bg-blue-100 text-blue-700" },
                { label: "Event: Authentication Failed", color: "bg-purple-100 text-purple-700" },
                { label: "IP: 192.168.1.100", color: "bg-green-100 text-green-700" },
                { label: "Time: Last 24 hours", color: "bg-orange-100 text-orange-700" },
              ].map((filter, i) => (
                <span key={i} className={`px-3 py-1 rounded-full ${filter.color} text-sm font-medium flex items-center gap-2`}>
                  {filter.label}
                  <button className="hover:opacity-70">✕</button>
                </span>
              ))}
            </div>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-3 gap-4">
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-4">
              <div className="flex items-center gap-3 mb-2">
                <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center text-blue-600 text-xl">
                  📋
                </div>
                <div>
                  <p className="text-2xl font-bold text-gray-900">127</p>
                  <p className="text-sm text-gray-600">Total Events</p>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-4">
              <div className="flex items-center gap-3 mb-2">
                <div className="w-10 h-10 bg-red-100 rounded-lg flex items-center justify-center text-red-600 text-xl">
                  ✕
                </div>
                <div>
                  <p className="text-2xl font-bold text-gray-900">5</p>
                  <p className="text-sm text-gray-600">Failed Attempts</p>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-4">
              <div className="flex items-center gap-3 mb-2">
                <div className="w-10 h-10 bg-purple-100 rounded-lg flex items-center justify-center text-purple-600 text-xl">
                  🌐
                </div>
                <div>
                  <p className="text-2xl font-bold text-gray-900">3</p>
                  <p className="text-sm text-gray-600">Unique IPs</p>
                </div>
              </div>
            </div>
          </div>

          {/* Export Options */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-gray-100 rounded-lg flex items-center justify-center text-gray-600 text-xl">
                📥
              </div>
              <div className="flex-1">
                <h4 className="font-bold text-gray-900">Export Options</h4>
                <p className="text-sm text-gray-600">Download filtered logs in your preferred format</p>
              </div>
              <div className="flex gap-2">
                <button className="px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 text-sm">
                  📄 CSV
                </button>
                <button className="px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 text-sm">
                  📊 PDF
                </button>
              </div>
            </div>
          </div>

          {/* Event Timeline */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-200">
            <div className="p-6 border-b border-gray-200">
              <h3 className="font-bold text-gray-900">Event Timeline</h3>
            </div>

            <div className="p-6">
              <div className="relative mb-4">
                <input
                  type="text"
                  placeholder="Search..."
                  className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg"
                />
                <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">🔍</span>
              </div>

              <div className="space-y-3">
                {events.map((event, i) => (
                  <div key={i} className="bg-red-50 border border-red-200 rounded-lg p-4">
                    <div className="flex items-start gap-3">
                      <div className="w-10 h-10 bg-red-500 rounded-full flex items-center justify-center text-white flex-shrink-0">
                        ✕
                      </div>
                      <div className="flex-1">
                        <p className="font-bold text-gray-900">Authentication Failed</p>
                        <p className="text-sm text-gray-700">Login attempt failed due to incorrect password</p>
                        <div className="grid grid-cols-3 gap-4 mt-3 text-sm">
                          <div>
                            <p className="text-gray-500 text-xs">User</p>
                            <p className="text-gray-900 font-medium">{event.user}</p>
                          </div>
                          <div>
                            <p className="text-gray-500 text-xs">IP Address</p>
                            <p className="text-gray-900 font-medium">{event.ip}</p>
                          </div>
                          <div>
                            <p className="text-gray-500 text-xs">Location</p>
                            <p className="text-gray-900 font-medium">{event.location}</p>
                          </div>
                        </div>
                        <p className="text-xs text-gray-500 mt-2">Timestamp: {event.timestamp}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Event Details Sidebar */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <h3 className="font-bold text-gray-900 mb-4">Event Details</h3>

          <div className="w-12 h-12 bg-red-500 rounded-full flex items-center justify-center text-white text-xl mb-4">
            ✕
          </div>

          <div className="mb-4">
            <h4 className="font-bold text-gray-900 text-lg">Authentication Failed</h4>
            <span className="px-2 py-1 bg-red-600 text-white rounded text-xs font-medium inline-block mt-2">
              FAILED
            </span>
          </div>

          <div className="space-y-4 mb-6">
            <div>
              <h5 className="font-bold text-gray-900 text-sm mb-2">USER INFORMATION</h5>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-gray-600">Email</span>
                  <span className="text-gray-900 font-medium">sarah.johnson@co</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">User ID</span>
                  <span className="text-gray-900 font-medium">USR-12345</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Role</span>
                  <span className="text-gray-900 font-medium">Account Manager</span>
                </div>
              </div>
            </div>

            <div>
              <h5 className="font-bold text-gray-900 text-sm mb-2">SESSION DETAILS</h5>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-gray-600">IP Address</span>
                  <span className="text-gray-900 font-medium">192.168.1.100</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Location</span>
                  <span className="text-gray-900 font-medium">Unknown</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">User Agent</span>
                  <span className="text-gray-900 font-medium">Chrome 98</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Device</span>
                  <span className="text-gray-900 font-medium">Desktop</span>
                </div>
              </div>
            </div>

            <div>
              <h5 className="font-bold text-gray-900 text-sm mb-2">TIMESTAMP</h5>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-gray-600">Occurred</span>
                  <span className="text-gray-900 font-medium">2 minutes ago</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Exact Time</span>
                  <span className="text-gray-900 font-medium">2024-01-15 14:32</span>
                </div>
              </div>
            </div>

            <div>
              <h5 className="font-bold text-gray-900 text-sm mb-2">FAILURE REASON</h5>
              <p className="text-sm text-gray-700 bg-gray-50 p-3 rounded-lg">
                Invalid credentials provided. Password does not match stored hash.
              </p>
            </div>
          </div>

          <button className="w-full px-4 py-3 bg-orange-500 text-white rounded-lg hover:bg-orange-600 font-medium">
            👁️ View User Profile
          </button>
        </div>
      </div>
    </div>
  );
}
