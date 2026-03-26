export function AccessPolicies() {
  const policies = [
    { name: "MFA Enforcement", desc: "Require multi-factor authentication for all users", enabled: true, impact: "High", category: "Security" },
    { name: "Password Complexity", desc: "Enforce strong password requirements", enabled: true, impact: "Medium", category: "Security" },
    { name: "Session Timeout", desc: "Auto logout after 30 minutes of inactivity", enabled: true, impact: "Low", category: "Security" },
    { name: "IP Whitelisting", desc: "Restrict access to approved IP addresses", enabled: false, impact: "High", category: "Network" },
    { name: "Device Trust", desc: "Only allow access from trusted devices", enabled: false, impact: "Medium", category: "Device" },
    { name: "Geo-restriction", desc: "Block access from certain countries", enabled: false, impact: "High", category: "Network" },
  ];

  return (
    <div className="p-6">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Access Policies</h1>
          <nav className="flex items-center gap-2 text-sm text-gray-500 mt-1">
            <span className="text-blue-600">Home</span> / <span className="text-blue-600">Security</span> / <span className="text-gray-900">Access Policies</span>
          </nav>
        </div>
        <button className="px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600">+ New Policy</button>
      </div>

      <div className="grid grid-cols-3 gap-6 mb-6">
        {[
          { label: "Active Policies", value: "3", icon: "✅", color: "bg-green-100" },
          { label: "Inactive Policies", value: "3", icon: "⏸️", color: "bg-gray-100" },
          { label: "High Impact", value: "3", icon: "⚠️", color: "bg-red-100" },
        ].map((stat, i) => (
          <div key={i} className="bg-white rounded-xl shadow-sm border p-6">
            <div className={`w-12 h-12 ${stat.color} rounded-lg flex items-center justify-center text-2xl mb-2`}>{stat.icon}</div>
            <p className="text-3xl font-bold text-gray-900">{stat.value}</p>
            <p className="text-sm text-gray-600">{stat.label}</p>
          </div>
        ))}
      </div>

      <div className="bg-white rounded-xl shadow-sm border">
        <div className="p-6 border-b">
          <h2 className="font-bold text-gray-900">Security Policies</h2>
        </div>

        <div className="divide-y">
          {policies.map((policy, i) => (
            <div key={i} className={`p-6 ${policy.enabled ? "bg-white" : "bg-gray-50"}`}>
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-2">
                    <h3 className="font-bold text-gray-900">{policy.name}</h3>
                    <span className={`px-2 py-1 rounded text-xs font-medium ${policy.impact === "High" ? "bg-red-100 text-red-700" : policy.impact === "Medium" ? "bg-orange-100 text-orange-700" : "bg-blue-100 text-blue-700"}`}>{policy.impact} Impact</span>
                    <span className="px-2 py-1 bg-gray-100 text-gray-700 rounded text-xs font-medium">{policy.category}</span>
                  </div>
                  <p className="text-sm text-gray-600">{policy.desc}</p>
                </div>
                <label className="relative inline-flex items-center cursor-pointer ml-4">
                  <input type="checkbox" className="sr-only peer" defaultChecked={policy.enabled} />
                  <div className="w-14 h-7 bg-gray-200 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-6 after:w-6 after:transition-all peer-checked:bg-blue-600"></div>
                </label>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
