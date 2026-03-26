export function ComplianceReports() {
  const reports = [
    { name: "SOC 2 Compliance Report", type: "Security", period: "Q4 2024", status: "Completed", compliance: 98, date: "Jan 15, 2025" },
    { name: "GDPR Data Privacy Audit", type: "Privacy", period: "Q4 2024", status: "Completed", compliance: 95, date: "Jan 10, 2025" },
    { name: "ISO 27001 Audit", type: "Security", period: "Q3 2024", status: "In Progress", compliance: 87, date: "Dec 20, 2024" },
    { name: "HIPAA Compliance Check", type: "Healthcare", period: "Q4 2024", status: "Pending", compliance: 0, date: "-" },
  ];

  return (
    <div className="p-6">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Compliance Reports</h1>
          <nav className="flex items-center gap-2 text-sm text-gray-500 mt-1">
            <span className="text-blue-600">Home</span> / <span className="text-blue-600">Compliance</span> / <span className="text-gray-900">Reports</span>
          </nav>
        </div>
        <button className="px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600">+ Generate Report</button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-4 gap-6 mb-6">
        {[
          { label: "Overall Compliance", value: "94%", icon: "✅", color: "bg-green-100" },
          { label: "Active Frameworks", value: "7", icon: "📋", color: "bg-blue-100" },
          { label: "Pending Actions", value: "12", icon: "⚠️", color: "bg-orange-100" },
          { label: "Last Audit", value: "15d ago", icon: "🔍", color: "bg-purple-100" },
        ].map((stat, i) => (
          <div key={i} className="bg-white rounded-xl shadow-sm border p-6">
            <div className={`w-12 h-12 ${stat.color} rounded-lg flex items-center justify-center text-2xl mb-2`}>{stat.icon}</div>
            <p className="text-3xl font-bold text-gray-900">{stat.value}</p>
            <p className="text-sm text-gray-600">{stat.label}</p>
          </div>
        ))}
      </div>

      {/* Reports List */}
      <div className="bg-white rounded-xl shadow-sm border">
        <div className="p-6 border-b flex items-center justify-between">
          <h2 className="font-bold text-gray-900">Compliance Reports</h2>
          <div className="flex gap-2">
            <select className="px-4 py-2 border rounded-lg text-sm">
              <option>All Types</option>
              <option>Security</option>
              <option>Privacy</option>
            </select>
            <button className="px-4 py-2 border rounded-lg hover:bg-gray-50 text-sm">Export All</button>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50 border-b">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Report Name</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Type</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Period</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Compliance</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Status</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Date</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y">
              {reports.map((report, i) => (
                <tr key={i} className="hover:bg-gray-50">
                  <td className="px-6 py-4 font-medium text-gray-900">{report.name}</td>
                  <td className="px-6 py-4">
                    <span className="px-2 py-1 bg-blue-100 text-blue-700 rounded text-xs font-medium">{report.type}</span>
                  </td>
                  <td className="px-6 py-4 text-gray-900">{report.period}</td>
                  <td className="px-6 py-4">
                    {report.compliance > 0 ? (
                      <div className="flex items-center gap-2">
                        <div className="flex-1 bg-gray-200 rounded-full h-2 w-24">
                          <div
                            className={`h-2 rounded-full ${report.compliance >= 95 ? "bg-green-500" : report.compliance >= 80 ? "bg-orange-500" : "bg-red-500"}`}
                            style={{ width: `${report.compliance}%` }}
                          ></div>
                        </div>
                        <span className="font-medium text-gray-900">{report.compliance}%</span>
                      </div>
                    ) : (
                      <span className="text-gray-400">-</span>
                    )}
                  </td>
                  <td className="px-6 py-4">
                    <span className={`px-3 py-1 rounded text-xs font-medium ${report.status === "Completed" ? "bg-green-100 text-green-700" : report.status === "In Progress" ? "bg-blue-100 text-blue-700" : "bg-gray-100 text-gray-700"}`}>
                      {report.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-gray-900">{report.date}</td>
                  <td className="px-6 py-4">
                    <button className="text-blue-600 hover:underline text-sm mr-3">View</button>
                    <button className="text-blue-600 hover:underline text-sm">Download</button>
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
