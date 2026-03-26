import { Link } from "react-router";

export function ProductAccessDetail() {
  return (
    <div className="p-6">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Product Access Management</h1>
          <nav className="flex items-center gap-2 text-sm text-gray-500 mt-1">
            <Link to="/karnovate" className="text-blue-600 hover:underline">Home</Link>
            <span>/</span>
            <Link to="/karnovate/product-access-management" className="text-blue-600 hover:underline">Products</Link>
            <span>/</span>
            <span className="text-gray-900">Access Management</span>
          </nav>
        </div>
        <button className="px-4 py-2 bg-orange-500 text-white rounded-lg hover:bg-orange-600">
          + New Product
        </button>
      </div>

      {/* Product Header */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 mb-6">
        <div className="flex items-center gap-4">
          <div className="w-16 h-16 bg-blue-500 rounded-xl flex items-center justify-center text-white text-2xl">
            🔒
          </div>
          <div className="flex-1">
            <h2 className="text-xl font-bold text-gray-900">IAM Security Suite</h2>
            <p className="text-gray-600">Identity and Access Management Platform</p>
            <div className="flex items-center gap-4 mt-2 text-sm">
              <span className="px-2 py-1 bg-green-100 text-green-700 rounded">● Active</span>
              <span className="text-gray-600">Version 3.1.0</span>
              <span className="text-gray-600">247 Users</span>
            </div>
          </div>
        </div>

        {/* Tabs */}
        <div className="flex gap-6 mt-6 border-b border-gray-200">
          {["Overview", "Users", "Roles", "Features", "Access"].map((tab, i) => (
            <button
              key={tab}
              className={`px-4 py-2 text-sm font-medium border-b-2 -mb-px ${
                i === 4 ? "text-blue-600 border-blue-600" : "text-gray-600 border-transparent hover:text-gray-900"
              }`}
            >
              {tab}
            </button>
          ))}
        </div>
      </div>

      {/* Effective Access Analysis */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 mb-6">
        <div className="flex items-center justify-between mb-6">
          <h3 className="font-bold text-gray-900">Effective Access Analysis</h3>
          <button className="px-3 py-1.5 text-blue-600 hover:bg-blue-50 rounded-lg text-sm flex items-center gap-2">
            📊 Export Report
          </button>
        </div>

        <div className="grid grid-cols-2 gap-6 mb-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Select User</label>
            <div className="relative">
              <input
                type="text"
                placeholder="Sarah Johnson - sarah.johnson@company.com"
                defaultValue="Sarah Johnson - sarah.johnson@company.com"
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg"
              />
              <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">🔍</span>
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Filter by Permission Type</label>
            <select className="w-full px-4 py-2 border border-gray-300 rounded-lg">
              <option>All Permissions</option>
              <option>Read Only</option>
              <option>Write Access</option>
              <option>Admin Access</option>
            </select>
          </div>
        </div>

        {/* User Access Card */}
        <div className="p-6 bg-blue-50 border border-blue-200 rounded-lg">
          <div className="flex items-center gap-4 mb-6">
            <img
              src="https://i.pravatar.cc/150?img=5"
              alt="Sarah Johnson"
              className="w-16 h-16 rounded-full"
            />
            <div className="flex-1">
              <div className="flex items-center gap-2 mb-1">
                <h4 className="font-bold text-gray-900">Sarah Johnson</h4>
                <span className="px-2 py-1 bg-green-100 text-green-700 rounded text-xs">Active User</span>
                <span className="px-2 py-1 bg-blue-100 text-blue-700 rounded text-xs">Verified</span>
              </div>
              <p className="text-gray-600">sarah.johnson@company.com</p>
            </div>
          </div>

          <div className="grid grid-cols-4 gap-4">
            <div>
              <p className="text-sm text-gray-600 mb-1">Assigned Roles</p>
              <p className="text-2xl font-bold text-gray-900">3</p>
            </div>
            <div>
              <p className="text-sm text-gray-600 mb-1">Total Permissions</p>
              <p className="text-2xl font-bold text-blue-600">47</p>
            </div>
            <div>
              <p className="text-sm text-gray-600 mb-1">Access Level</p>
              <p className="text-2xl font-bold text-purple-600">12</p>
            </div>
            <div>
              <p className="text-sm text-gray-600 mb-1">Last Login</p>
              <p className="text-sm font-bold text-gray-900">2 hours ago</p>
            </div>
          </div>
        </div>
      </div>

      {/* Assigned Roles Summary */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 mb-6">
        <h3 className="font-bold text-gray-900 mb-4">Assigned Roles Summary</h3>

        <div className="grid grid-cols-3 gap-4">
          {[
            { icon: "👤", name: "Administrator", desc: "Full system management access", perms: 42, color: "purple" },
            { icon: "👨‍💼", name: "Team Lead", desc: "Project management features", perms: 22, color: "orange" },
            { icon: "👁️", name: "Finance Viewer", desc: "Read-only financial data", perms: 8, color: "blue" },
          ].map((role, i) => (
            <div key={i} className={`p-4 bg-${role.color}-50 border border-${role.color}-200 rounded-lg`}>
              <div className="flex items-center gap-3 mb-3">
                <div className={`w-10 h-10 bg-${role.color}-500 rounded-lg flex items-center justify-center text-white text-xl`}>
                  {role.icon}
                </div>
                <div className="flex-1">
                  <h4 className="font-bold text-gray-900">{role.name}</h4>
                  <p className="text-xs text-gray-600">{role.desc}</p>
                </div>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-600">Permissions:</span>
                <span className="font-bold text-gray-900">{role.perms}</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Detailed Permissions Breakdown */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
        <div className="flex items-center justify-between mb-6">
          <h3 className="font-bold text-gray-900">Detailed Permissions Breakdown</h3>
          <div className="flex gap-2">
            <button className="px-3 py-1.5 text-gray-600 hover:bg-gray-50 rounded-lg text-sm">All</button>
            <button className="px-3 py-1.5 text-gray-600 hover:bg-gray-50 rounded-lg text-sm">Read</button>
            <button className="px-3 py-1.5 text-gray-600 hover:bg-gray-50 rounded-lg text-sm">Write</button>
            <button className="px-3 py-1.5 text-gray-600 hover:bg-gray-50 rounded-lg text-sm">Admin</button>
          </div>
        </div>

        <div className="space-y-4">
          {/* User Management */}
          <div className="border border-gray-200 rounded-lg">
            <div className="p-4 bg-green-50 border-b border-green-200">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-green-500 rounded-lg flex items-center justify-center text-white text-xl">
                    👥
                  </div>
                  <div>
                    <h4 className="font-bold text-gray-900">User Management</h4>
                    <p className="text-sm text-gray-600">Create, update, delete, and manage user accounts</p>
                  </div>
                </div>
                <span className="px-2 py-1 bg-green-600 text-white rounded text-xs font-medium">Full Access</span>
              </div>
            </div>
            <div className="p-4">
              <div className="grid grid-cols-2 gap-3">
                {["Create Users", "Edit Users", "Delete Users", "View Users"].map((perm, i) => (
                  <div key={i} className="flex items-center gap-2 text-sm">
                    <span className="text-green-600">✓</span>
                    <span className="text-gray-700">{perm}</span>
                    <span className="text-xs text-gray-500">Source: Administrator / Team Lead</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Project Management */}
          <div className="border border-gray-200 rounded-lg">
            <div className="p-4 bg-blue-50 border-b border-blue-200">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-blue-500 rounded-lg flex items-center justify-center text-white text-xl">
                    📊
                  </div>
                  <div>
                    <h4 className="font-bold text-gray-900">Project Management</h4>
                    <p className="text-sm text-gray-600">Manage projects, tasks, and team workflows</p>
                  </div>
                </div>
                <span className="px-2 py-1 bg-blue-600 text-white rounded text-xs font-medium">Full Access</span>
              </div>
            </div>
            <div className="p-4">
              <div className="grid grid-cols-2 gap-3">
                {["Create Projects", "Edit Projects", "Delete Projects", "Assign Tasks"].map((perm, i) => (
                  <div key={i} className="flex items-center gap-2 text-sm">
                    <span className="text-green-600">✓</span>
                    <span className="text-gray-700">{perm}</span>
                    <span className="text-xs text-gray-500">Source: Team Lead</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Analytics & Reporting */}
          <div className="border border-gray-200 rounded-lg">
            <div className="p-4 bg-purple-50 border-b border-purple-200">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-purple-500 rounded-lg flex items-center justify-center text-white text-xl">
                    📈
                  </div>
                  <div>
                    <h4 className="font-bold text-gray-900">Analytics & Reporting</h4>
                    <p className="text-sm text-gray-600">View and generate system analytics and reports</p>
                  </div>
                </div>
                <span className="px-2 py-1 bg-purple-600 text-white rounded text-xs font-medium">Full Access</span>
              </div>
            </div>
            <div className="p-4">
              <div className="grid grid-cols-2 gap-3">
                {["View Reports", "Create Reports", "Export Data", "Schedule Reports"].map((perm, i) => (
                  <div key={i} className="flex items-center gap-2 text-sm">
                    <span className="text-green-600">✓</span>
                    <span className="text-gray-700">{perm}</span>
                    <span className="text-xs text-gray-500">Source: Administrator</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Financial Data */}
          <div className="border border-gray-200 rounded-lg">
            <div className="p-4 bg-yellow-50 border-b border-yellow-200">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-yellow-500 rounded-lg flex items-center justify-center text-white text-xl">
                    💰
                  </div>
                  <div>
                    <h4 className="font-bold text-gray-900">Financial Data</h4>
                    <p className="text-sm text-gray-600">Access to financial reports and transactions</p>
                  </div>
                </div>
                <span className="px-2 py-1 bg-yellow-600 text-white rounded text-xs font-medium">Read Only</span>
              </div>
            </div>
            <div className="p-4">
              <div className="grid grid-cols-2 gap-3">
                {[
                  { name: "View Reports", allowed: true },
                  { name: "View Transactions", allowed: true },
                  { name: "Edit Financial Data", allowed: false },
                  { name: "Delete Records", allowed: false },
                ].map((perm, i) => (
                  <div key={i} className="flex items-center gap-2 text-sm">
                    <span className={perm.allowed ? "text-green-600" : "text-gray-400"}>
                      {perm.allowed ? "✓" : "○"}
                    </span>
                    <span className={perm.allowed ? "text-gray-700" : "text-gray-400"}>{perm.name}</span>
                    {perm.allowed && <span className="text-xs text-gray-500">Source: Finance Viewer</span>}
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* System Settings */}
          <div className="border border-gray-200 rounded-lg">
            <div className="p-4 bg-red-50 border-b border-red-200">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-red-500 rounded-lg flex items-center justify-center text-white text-xl">
                    ⚙️
                  </div>
                  <div>
                    <h4 className="font-bold text-gray-900">System Settings</h4>
                    <p className="text-sm text-gray-600">Configure global settings and preferences</p>
                  </div>
                </div>
                <span className="px-2 py-1 bg-red-600 text-white rounded text-xs font-medium">Full Access</span>
              </div>
            </div>
            <div className="p-4">
              <div className="grid grid-cols-2 gap-3">
                {["View Settings", "Edit Settings", "Manage Integrations", "Security Config"].map((perm, i) => (
                  <div key={i} className="flex items-center gap-2 text-sm">
                    <span className="text-green-600">✓</span>
                    <span className="text-gray-700">{perm}</span>
                    <span className="text-xs text-gray-500">Source: Administrator</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Recent Access Changes */}
        <div className="mt-6 pt-6 border-t border-gray-200">
          <h4 className="font-bold text-gray-900 mb-4">Recent Access Changes</h4>

          <div className="space-y-2">
            {[
              { action: "Role Added: Team Lead", by: "Michael Chen", time: "2 days ago", icon: "➕" },
              { action: "Permission Modified", by: "System", time: "5 days ago", icon: "✏️" },
              { action: "Security Review Completed", by: "Security Team", time: "1 week ago", icon: "✓" },
            ].map((change, i) => (
              <div key={i} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                <div className="flex items-center gap-3">
                  <span className="text-xl">{change.icon}</span>
                  <div>
                    <p className="text-sm font-medium text-gray-900">{change.action}</p>
                    <p className="text-xs text-gray-600">Added by {change.by}</p>
                  </div>
                </div>
                <span className="text-xs text-gray-500">{change.time}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
