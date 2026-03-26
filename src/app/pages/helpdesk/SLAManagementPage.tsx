export function SLAManagementPage() {
  const slaPolicies = [
    { icon: "⚠️", iconBg: "bg-red-100", name: "Critical Issues", desc: "System outages & critical bugs", priority: "Critical", priorityBadge: "bg-red-600 text-white", responseTime: "15 minutes", resolutionTime: "2 hours", compliance: 98, complianceColor: "bg-green-500", status: "Active", statusBadge: "bg-green-100 text-green-700" },
    { icon: "🔺", iconBg: "bg-orange-100", name: "High Priority", desc: "Important functionality issues", priority: "High", priorityBadge: "bg-orange-500 text-white", responseTime: "1 hour", resolutionTime: "8 hours", compliance: 92, complianceColor: "bg-green-500", status: "Active", statusBadge: "bg-green-100 text-green-700" },
    { icon: "📊", iconBg: "bg-blue-100", name: "Medium Priority", desc: "General support requests", priority: "Medium", priorityBadge: "bg-blue-500 text-white", responseTime: "4 hours", resolutionTime: "24 hours", compliance: 87, complianceColor: "bg-yellow-500", status: "Active", statusBadge: "bg-green-100 text-green-700" },
    { icon: "⬇️", iconBg: "bg-green-100", name: "Low Priority", desc: "Feature requests & questions", priority: "Low", priorityBadge: "bg-green-500 text-white", responseTime: "8 hours", resolutionTime: "72 hours", compliance: 95, complianceColor: "bg-green-500", status: "Active", statusBadge: "bg-green-100 text-green-700" },
    { icon: "⭐", iconBg: "bg-purple-100", name: "VIP Customer", desc: "Premium customer support", priority: "VIP", priorityBadge: "bg-purple-500 text-white", responseTime: "5 minutes", resolutionTime: "1 hour", compliance: 100, complianceColor: "bg-green-500", status: "Active", statusBadge: "bg-green-100 text-green-700" },
    { icon: "⏸️", iconBg: "bg-gray-100", name: "Legacy Support", desc: "Discontinued product support", priority: "Low", priorityBadge: "bg-gray-500 text-white", responseTime: "24 hours", resolutionTime: "7 days", compliance: 65, complianceColor: "bg-red-500", status: "Inactive", statusBadge: "bg-gray-100 text-gray-700" },
  ];

  return (
    <div className="p-6">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">SLA Management</h1>
          <nav className="flex items-center gap-2 text-sm text-gray-500 mt-1">
            <span className="text-blue-600">Home</span>
            <span>/</span>
            <span className="text-blue-600">Helpdesk</span>
            <span>/</span>
            <span className="text-gray-900">SLA</span>
          </nav>
        </div>
        <button className="px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600">+ New SLA</button>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-4 gap-6 mb-6">
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <div className="flex items-center justify-between mb-3">
            <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center text-blue-600 text-xl">🛡️</div>
          </div>
          <p className="text-3xl font-bold text-gray-900 mb-1">12</p>
          <p className="text-sm text-gray-600">Active SLAs</p>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <div className="flex items-center justify-between mb-3">
            <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center text-green-600 text-xl">✅</div>
          </div>
          <p className="text-3xl font-bold text-gray-900 mb-1">94%</p>
          <p className="text-sm text-gray-600">SLA Compliance</p>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <div className="flex items-center justify-between mb-3">
            <div className="w-12 h-12 bg-red-100 rounded-lg flex items-center justify-center text-red-600 text-xl">⚠️</div>
          </div>
          <p className="text-3xl font-bold text-gray-900 mb-1">8</p>
          <p className="text-sm text-gray-600">Breached SLAs</p>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <div className="flex items-center justify-between mb-3">
            <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center text-purple-600 text-xl">⏱️</div>
          </div>
          <p className="text-3xl font-bold text-gray-900 mb-1">2.3h</p>
          <p className="text-sm text-gray-600">Avg Response Time</p>
        </div>
      </div>

      {/* Search & Filters */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-4 mb-6 flex items-center gap-4">
        <div className="relative flex-1">
          <input
            type="text"
            placeholder="Search SLAs..."
            className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg"
          />
          <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">🔍</span>
        </div>
        <select className="px-4 py-2 border border-gray-300 rounded-lg">
          <option>All Priorities</option>
          <option>Critical</option>
          <option>High</option>
          <option>Medium</option>
          <option>Low</option>
        </select>
        <select className="px-4 py-2 border border-gray-300 rounded-lg">
          <option>All Status</option>
          <option>Active</option>
          <option>Inactive</option>
        </select>
      </div>

      {/* SLA Policies Table */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200">
        <div className="p-6 border-b border-gray-200">
          <h2 className="text-lg font-bold text-gray-900">SLA Policies</h2>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50 border-b border-gray-200">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">SLA Name</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Priority</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Response Time</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Resolution Time</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Compliance</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Status</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {slaPolicies.map((policy, i) => (
                <tr key={i} className="hover:bg-gray-50">
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <div className={`w-10 h-10 ${policy.iconBg} rounded-lg flex items-center justify-center text-xl`}>
                        {policy.icon}
                      </div>
                      <div>
                        <p className="font-medium text-gray-900">{policy.name}</p>
                        <p className="text-sm text-gray-500">{policy.desc}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <span className={`px-3 py-1 rounded text-xs font-medium ${policy.priorityBadge}`}>
                      {policy.priority}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-gray-900">{policy.responseTime}</td>
                  <td className="px-6 py-4 text-gray-900">{policy.resolutionTime}</td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-2">
                      <div className="flex-1 bg-gray-200 rounded-full h-2 w-24">
                        <div
                          className={`h-2 rounded-full ${policy.complianceColor}`}
                          style={{ width: `${policy.compliance}%` }}
                        ></div>
                      </div>
                      <span className="font-medium text-gray-900">{policy.compliance}%</span>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <span className={`px-3 py-1 rounded text-xs font-medium ${policy.statusBadge}`}>
                      {policy.status}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex gap-2">
                      <button className="text-blue-600 hover:underline text-sm">Edit</button>
                      <button className="text-red-600 hover:underline text-sm">Delete</button>
                    </div>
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
