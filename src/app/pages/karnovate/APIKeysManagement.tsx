export function APIKeysManagement() {
  const apiKeys = [
    { name: "Production API Key", key: "sk_live_abc123...", created: "Jan 15, 2024", lastUsed: "2 hours ago", status: "Active", requests: "1.2M" },
    { name: "Development API Key", key: "sk_dev_xyz789...", created: "Dec 10, 2023", lastUsed: "5 minutes ago", status: "Active", requests: "450K" },
    { name: "Testing API Key", key: "sk_test_def456...", created: "Nov 22, 2023", lastUsed: "Never", status: "Inactive", requests: "0" },
  ];

  return (
    <div className="p-6">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">API Keys Management</h1>
          <nav className="flex items-center gap-2 text-sm text-gray-500 mt-1">
            <span className="text-blue-600">Home</span> / <span className="text-blue-600">Security</span> / <span className="text-gray-900">API Keys</span>
          </nav>
        </div>
        <button className="px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600">+ Generate New Key</button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-4 gap-6 mb-6">
        {[
          { label: "Total Keys", value: "12", icon: "🔑", color: "bg-blue-100" },
          { label: "Active Keys", value: "8", icon: "✅", color: "bg-green-100" },
          { label: "API Calls Today", value: "45.2K", icon: "📊", color: "bg-purple-100" },
          { label: "Rate Limit Usage", value: "67%", icon: "⚡", color: "bg-orange-100" },
        ].map((stat, i) => (
          <div key={i} className="bg-white rounded-xl shadow-sm border p-6">
            <div className={`w-12 h-12 ${stat.color} rounded-lg flex items-center justify-center text-2xl mb-2`}>{stat.icon}</div>
            <p className="text-3xl font-bold text-gray-900">{stat.value}</p>
            <p className="text-sm text-gray-600">{stat.label}</p>
          </div>
        ))}
      </div>

      {/* API Keys List */}
      <div className="bg-white rounded-xl shadow-sm border">
        <div className="p-6 border-b">
          <h2 className="font-bold text-gray-900">API Keys</h2>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50 border-b">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Key Name</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">API Key</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Created</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Last Used</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Requests</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Status</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y">
              {apiKeys.map((key, i) => (
                <tr key={i} className="hover:bg-gray-50">
                  <td className="px-6 py-4 font-medium text-gray-900">{key.name}</td>
                  <td className="px-6 py-4">
                    <code className="px-2 py-1 bg-gray-100 rounded text-sm font-mono">{key.key}</code>
                  </td>
                  <td className="px-6 py-4 text-gray-900">{key.created}</td>
                  <td className="px-6 py-4 text-gray-900">{key.lastUsed}</td>
                  <td className="px-6 py-4 text-gray-900">{key.requests}</td>
                  <td className="px-6 py-4">
                    <span className={`px-3 py-1 rounded text-xs font-medium ${key.status === "Active" ? "bg-green-100 text-green-700" : "bg-gray-100 text-gray-700"}`}>
                      {key.status}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <button className="text-blue-600 hover:underline text-sm mr-3">View</button>
                    <button className="text-red-600 hover:underline text-sm">Revoke</button>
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
