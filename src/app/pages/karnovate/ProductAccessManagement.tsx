import { Link } from "react-router";

export function ProductAccessManagement() {
  return (
    <div className="p-6">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Product Access Management</h1>
          <nav className="flex items-center gap-2 text-sm text-gray-500 mt-1">
            <Link to="/karnovate" className="text-blue-600 hover:underline">Home</Link>
            <span>/</span>
            <Link to="/karnovate/apps" className="text-blue-600 hover:underline">Products</Link>
            <span>/</span>
            <span className="text-gray-900">Access Management</span>
          </nav>
        </div>
        <Link
          to="/karnovate/enable-product"
          className="px-4 py-2 bg-orange-500 text-white rounded-lg hover:bg-orange-600 flex items-center gap-2"
        >
          + New Product
        </Link>
      </div>

      {/* Product Header */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 mb-6">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 bg-blue-500 rounded-xl flex items-center justify-center text-white text-2xl">
              🔒
            </div>
            <div className="flex-1">
              <h2 className="text-xl font-bold text-gray-900">IAM Security Suite</h2>
              <p className="text-gray-600">Identity and Access Management Platform</p>
              <div className="flex items-center gap-4 mt-2 text-sm">
                <span className="px-2 py-1 bg-green-100 text-green-700 rounded flex items-center gap-1">
                  ● Active
                </span>
                <span className="text-gray-600">Version 2.1.0</span>
                <span className="text-gray-600">247 Users</span>
              </div>
            </div>
          </div>
          <div className="flex gap-2">
            <button className="px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 flex items-center gap-2">
              ⚙️ Configure
            </button>
            <button className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700">
              Save
            </button>
          </div>
        </div>

        {/* Tabs */}
        <div className="flex gap-6 mt-6 border-b border-gray-200">
          {[
            { name: "Overview", icon: "📊", path: "/karnovate/product-access-management" },
            { name: "Users", icon: "👥", path: "/karnovate/product-access-management" },
            { name: "Roles", icon: "🎭", path: "/karnovate/product-access-management" },
            { name: "Features", icon: "⚡", path: "/karnovate/product-access-management" },
            { name: "Access", icon: "🔐", path: "/karnovate/product-access-detail" },
          ].map((tab, i) => (
            <Link
              key={tab.name}
              to={tab.path}
              className={`px-4 py-3 text-sm font-medium border-b-2 -mb-px flex items-center gap-2 ${
                i === 0 ? "text-blue-600 border-blue-600" : "text-gray-600 border-transparent hover:text-gray-900"
              }`}
            >
              <span>{tab.icon}</span>
              {tab.name}
            </Link>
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

        <p className="text-gray-600 mb-6">View comprehensive permissions for a specific user across all roles</p>

        <div className="grid grid-cols-2 gap-6 mb-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Select User</label>
            <div className="relative">
              <input
                type="text"
                placeholder="Search users..."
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
        <div className="p-6 bg-blue-50 border border-blue-200 rounded-lg mb-6">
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

        {/* Assigned Roles Summary */}
        <h3 className="font-bold text-gray-900 mb-4">Assigned Roles Summary</h3>

        <div className="grid grid-cols-3 gap-4">
          {[
            { icon: "👤", name: "Administrator", desc: "Full system management access", perms: 42, color: "bg-purple-50 border-purple-200" },
            { icon: "👨‍💼", name: "Team Lead", desc: "Project management features", perms: 22, color: "bg-orange-50 border-orange-200" },
            { icon: "👁️", name: "Finance Viewer", desc: "Read-only financial data", perms: 8, color: "bg-blue-50 border-blue-200" },
          ].map((role, i) => (
            <div key={i} className={`p-4 border rounded-lg ${role.color}`}>
              <div className="flex items-center gap-3 mb-3">
                <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-purple-500 rounded-lg flex items-center justify-center text-white text-xl">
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

      {/* Quick Actions */}
      <div className="grid grid-cols-3 gap-4">
        <Link
          to="/karnovate/product-access-detail"
          className="p-4 bg-white border border-gray-200 rounded-lg hover:shadow-md transition-shadow"
        >
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center text-blue-600">
              📋
            </div>
            <div>
              <h4 className="font-bold text-gray-900">View Detailed Breakdown</h4>
              <p className="text-xs text-gray-600">See all permissions by category</p>
            </div>
          </div>
        </Link>

        <Link
          to="/karnovate/edit-user-profile"
          className="p-4 bg-white border border-gray-200 rounded-lg hover:shadow-md transition-shadow"
        >
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center text-green-600">
              ✏️
            </div>
            <div>
              <h4 className="font-bold text-gray-900">Modify User Access</h4>
              <p className="text-xs text-gray-600">Edit roles and permissions</p>
            </div>
          </div>
        </Link>

        <Link
          to="/karnovate/audit-logs-filtered"
          className="p-4 bg-white border border-gray-200 rounded-lg hover:shadow-md transition-shadow"
        >
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-purple-100 rounded-lg flex items-center justify-center text-purple-600">
              📜
            </div>
            <div>
              <h4 className="font-bold text-gray-900">View Activity Log</h4>
              <p className="text-xs text-gray-600">Recent access changes</p>
            </div>
          </div>
        </Link>
      </div>
    </div>
  );
}
