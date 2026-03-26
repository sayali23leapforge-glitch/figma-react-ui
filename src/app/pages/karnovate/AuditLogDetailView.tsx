import { Avatar, AvatarFallback, AvatarImage } from "../../components/ui/avatar";

export function AuditLogDetailView() {
  const auditEvents = [
    { timestamp: "Dec 22, 2024\n2:45 PM", event: "Token Revoked", desc: "Production API key deleted", user: "Michael Chen", userRole: "Super Admin", avatar: "https://i.pravatar.cc/150?img=7", resource: "tok_prod_a8f3jzk9m1n4p7q2", resourceType: "Production API Key", ip: "192.168.1.100", status: "Critical", statusBadge: "bg-red-100 text-red-700", icon: "🗑️", iconBg: "bg-red-100" },
    { timestamp: "Dec 22, 2024\n2:43 PM", event: "Token Revocation Initiated", desc: "Revocation process started", user: "Michael Chen", userRole: "Super Admin", avatar: "https://i.pravatar.cc/150?img=7", resource: "tok_prod_a8f3jzk9m1n4p7q2", resourceType: "Production API Key", ip: "192.168.1.100", status: "Warning", statusBadge: "bg-yellow-100 text-yellow-700", icon: "⚠️", iconBg: "bg-yellow-100" },
    { timestamp: "Dec 22, 2024\n1:15 PM", event: "Token Used", desc: "API request authenticated", user: "API Client", userRole: "Automated System", avatar: "", resource: "tok_prod_a8f3jzk9m1n4p7q2", resourceType: "Production API Key", ip: "203.0.113.45", status: "Success", statusBadge: "bg-green-100 text-green-700", icon: "🔑", iconBg: "bg-blue-100" },
    { timestamp: "Dec 22, 2024\n11:30 AM", event: "Authentication Failed", desc: "Invalid token used", user: "Unknown", userRole: "Unauthorized", avatar: "", resource: "tok_invalid_xyz123", resourceType: "Invalid Token", ip: "198.51.100.25", status: "Failed", statusBadge: "bg-red-100 text-red-700", icon: "✕", iconBg: "bg-red-100" },
    { timestamp: "Dec 22, 2024\n9:45 AM", event: "Token Created", desc: "New API token generated", user: "Sarah Wilson", userRole: "Developer", avatar: "https://i.pravatar.cc/150?img=5", resource: "tok_dev_b7k2m5n8p1q4r9s6", resourceType: "Development API Key", ip: "192.168.1.150", status: "Success", statusBadge: "bg-green-100 text-green-700", icon: "✓", iconBg: "bg-green-100" },
  ];

  return (
    <div className="p-6">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Audit Log</h1>
          <nav className="flex items-center gap-2 text-sm text-gray-500 mt-1">
            <span className="text-blue-600">Home</span>
            <span>/</span>
            <span className="text-blue-600">IAM</span>
            <span>/</span>
            <span className="text-gray-900">Audit Logs</span>
          </nav>
        </div>
        <div className="flex gap-2">
          <button className="px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50">
            🔍 Filter
          </button>
          <button className="px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50">
            📤 Export
          </button>
        </div>
      </div>

      {/* Product Header */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 mb-6">
        <div className="flex items-center gap-4">
          <div className="w-16 h-16 bg-blue-600 rounded-xl flex items-center justify-center text-white text-2xl">
            🛡️
          </div>
          <div className="flex-1">
            <h2 className="text-xl font-bold text-gray-900">IAM Security Suite</h2>
            <p className="text-sm text-gray-600">Identity and Access Management Platform</p>
            <div className="flex items-center gap-3 mt-2">
              <span className="px-2 py-1 bg-green-100 text-green-700 rounded text-xs font-medium">
                ● Active
              </span>
              <span className="text-sm text-gray-600">Version 2.1.0</span>
              <span className="text-sm text-gray-600">247 Users</span>
            </div>
          </div>
          <div className="flex gap-2">
            <button className="px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50">
              ⚙️ Configure
            </button>
            <button className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700">
              💾 Save
            </button>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200">
        <div className="border-b border-gray-200 px-6">
          <div className="flex gap-6">
            {["Overview", "Users", "Roles", "Features", "Tokens"].map((tab, i) => (
              <button
                key={tab}
                className={`px-4 py-4 text-sm font-medium ${
                  i === 4 ? "text-blue-600 border-b-2 border-blue-600" : "text-gray-600 hover:text-gray-900"
                }`}
              >
                {tab === "Tokens" && "🔑 "}
                {tab}
              </button>
            ))}
          </div>
        </div>

        {/* Audit Log Content */}
        <div className="p-6">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="font-bold text-gray-900">Audit Log</h3>
              <p className="text-sm text-gray-600">Detailed log of all token-related activities and security events</p>
            </div>
            <div className="flex gap-2">
              <button className="px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 text-sm">
                🔍 Filter
              </button>
              <button className="px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 text-sm">
                📤 Export
              </button>
            </div>
          </div>

          <div className="relative mb-4">
            <input
              type="text"
              placeholder="Search audit logs..."
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg"
            />
            <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">🔍</span>
          </div>

          <div className="flex items-center gap-4 mb-4">
            <button className="px-4 py-2 bg-blue-50 border border-blue-200 text-blue-700 rounded-lg text-sm font-medium">
              All Events
            </button>
            <select className="px-4 py-2 border border-gray-300 rounded-lg text-sm">
              <option>All Users</option>
              <option>Michael Chen</option>
              <option>Sarah Wilson</option>
            </select>
            <select className="px-4 py-2 border border-gray-300 rounded-lg text-sm">
              <option>Last 24 hours</option>
              <option>Last 7 days</option>
              <option>Last 30 days</option>
            </select>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50 border-b border-gray-200">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Timestamp</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Event</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">User</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Resource</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">IP Address</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {auditEvents.map((event, i) => (
                  <tr key={i} className="hover:bg-gray-50">
                    <td className="px-6 py-4">
                      <div className="text-sm text-gray-900 whitespace-pre-line">{event.timestamp}</div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        <div className={`w-10 h-10 ${event.iconBg} rounded-lg flex items-center justify-center text-xl`}>
                          {event.icon}
                        </div>
                        <div>
                          <p className="font-medium text-gray-900">{event.event}</p>
                          <p className="text-sm text-gray-600">{event.desc}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-2">
                        {event.avatar ? (
                          <Avatar className="w-8 h-8">
                            <AvatarImage src={event.avatar} />
                            <AvatarFallback>{event.user[0]}</AvatarFallback>
                          </Avatar>
                        ) : (
                          <div className="w-8 h-8 bg-gray-200 rounded-full flex items-center justify-center text-gray-600">
                            ?
                          </div>
                        )}
                        <div>
                          <p className="font-medium text-gray-900 text-sm">{event.user}</p>
                          <p className="text-xs text-gray-600">{event.userRole}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <div>
                        <p className="font-mono text-sm text-gray-900">{event.resource}</p>
                        <p className="text-xs text-gray-600">{event.resourceType}</p>
                      </div>
                    </td>
                    <td className="px-6 py-4 text-gray-900 font-mono text-sm">{event.ip}</td>
                    <td className="px-6 py-4">
                      <span className={`px-3 py-1 rounded text-xs font-medium ${event.statusBadge}`}>
                        {event.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="mt-4 text-sm text-gray-600">
            Showing 1-5 of 247 audit entries
          </div>

          <div className="flex items-center justify-center gap-2 mt-4">
            <button className="px-3 py-1 border border-gray-300 rounded text-sm hover:bg-gray-50">Previous</button>
            <button className="px-3 py-1 bg-blue-500 text-white rounded text-sm">1</button>
            <button className="px-3 py-1 border border-gray-300 rounded text-sm hover:bg-gray-50">2</button>
            <button className="px-3 py-1 border border-gray-300 rounded text-sm hover:bg-gray-50">3</button>
            <span className="px-2">...</span>
            <button className="px-3 py-1 border border-gray-300 rounded text-sm hover:bg-gray-50">50</button>
            <button className="px-3 py-1 border border-gray-300 rounded text-sm hover:bg-gray-50">Next</button>
          </div>
        </div>
      </div>
    </div>
  );
}
