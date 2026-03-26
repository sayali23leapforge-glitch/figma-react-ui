export function SecurityAlertsPage() {
  const alerts = [
    { id: "ALT-001", type: "Critical", title: "Multiple Failed Login Attempts", desc: "5 failed login attempts detected from IP 192.168.1.100", user: "sarah.johnson@company.com", time: "2 minutes ago", status: "Active", badge: "bg-red-600 text-white" },
    { id: "ALT-002", type: "Warning", title: "Unusual Access Pattern", desc: "User accessed from new location: Tokyo, Japan", user: "michael.chen@company.com", time: "15 minutes ago", status: "Investigating", badge: "bg-orange-500 text-white" },
    { id: "ALT-003", type: "Info", title: "Password Changed", desc: "User successfully changed their password", user: "emma.davis@company.com", time: "1 hour ago", status: "Resolved", badge: "bg-blue-500 text-white" },
  ];

  return (
    <div className="p-6">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Security Alerts</h1>
          <nav className="flex items-center gap-2 text-sm text-gray-500 mt-1">
            <span className="text-blue-600">Home</span> / <span className="text-blue-600">Security</span> / <span className="text-gray-900">Alerts</span>
          </nav>
        </div>
        <button className="px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600">+ Create Alert Rule</button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-4 gap-6 mb-6">
        {[
          { label: "Active Alerts", value: "8", icon: "⚠️", color: "bg-red-100" },
          { label: "Investigating", value: "3", icon: "🔍", color: "bg-orange-100" },
          { label: "Resolved Today", value: "24", icon: "✅", color: "bg-green-100" },
          { label: "Total This Week", value: "127", icon: "📊", color: "bg-blue-100" },
        ].map((stat, i) => (
          <div key={i} className="bg-white rounded-xl shadow-sm border p-6">
            <div className={`w-12 h-12 ${stat.color} rounded-lg flex items-center justify-center text-2xl mb-2`}>{stat.icon}</div>
            <p className="text-3xl font-bold text-gray-900">{stat.value}</p>
            <p className="text-sm text-gray-600">{stat.label}</p>
          </div>
        ))}
      </div>

      {/* Alerts List */}
      <div className="bg-white rounded-xl shadow-sm border">
        <div className="p-6 border-b flex items-center justify-between">
          <h2 className="font-bold text-gray-900">Recent Alerts</h2>
          <div className="flex gap-2">
            <select className="px-4 py-2 border rounded-lg text-sm">
              <option>All Types</option>
              <option>Critical</option>
              <option>Warning</option>
              <option>Info</option>
            </select>
            <button className="px-4 py-2 border rounded-lg hover:bg-gray-50 text-sm">Filter</button>
          </div>
        </div>

        <div className="divide-y">
          {alerts.map((alert, i) => (
            <div key={i} className={`p-6 ${i === 0 ? "bg-red-50" : "hover:bg-gray-50"}`}>
              <div className="flex items-start gap-4">
                <div className={`w-12 h-12 ${i === 0 ? "bg-red-500" : i === 1 ? "bg-orange-500" : "bg-blue-500"} rounded-lg flex items-center justify-center text-white text-2xl`}>
                  {i === 0 ? "⚠️" : i === 1 ? "🔍" : "ℹ️"}
                </div>
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    <span className="font-bold text-gray-900">{alert.id}</span>
                    <span className={`px-2 py-1 rounded text-xs font-medium ${alert.badge}`}>{alert.type}</span>
                    <span className="px-2 py-1 bg-gray-100 text-gray-700 rounded text-xs font-medium">{alert.status}</span>
                  </div>
                  <h3 className="font-bold text-gray-900 mb-1">{alert.title}</h3>
                  <p className="text-sm text-gray-600 mb-2">{alert.desc}</p>
                  <div className="flex items-center gap-4 text-sm text-gray-500">
                    <span>👤 {alert.user}</span>
                    <span>🕐 {alert.time}</span>
                  </div>
                </div>
                <button className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700">View Details</button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
