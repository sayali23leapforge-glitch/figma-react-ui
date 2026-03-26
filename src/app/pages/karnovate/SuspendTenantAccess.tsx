export function SuspendTenantAccess() {
  return (
    <div className="p-6">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Tenant Management</h1>
          <nav className="flex items-center gap-2 text-sm text-gray-500 mt-1">
            <span className="text-blue-600">Home</span>
            <span>/</span>
            <span className="text-blue-600">IAM</span>
            <span>/</span>
            <span className="text-blue-600">Tenants</span>
            <span>/</span>
            <span className="text-gray-900">Acme Corporation</span>
          </nav>
        </div>
        <button className="px-4 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600">
          🔒 Suspend Tenant
        </button>
      </div>

      {/* Tenant Header */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 mb-6">
        <div className="flex items-center gap-4">
          <div className="w-16 h-16 bg-purple-500 rounded-xl flex items-center justify-center text-white text-2xl font-bold">
            AC
          </div>
          <div>
            <h2 className="text-xl font-bold text-gray-900">Acme Corporation</h2>
            <p className="text-sm text-gray-600">Tenant ID: TNT-001 • Domain: acme.example.com</p>
            <div className="flex items-center gap-3 mt-2">
              <span className="px-2 py-1 bg-purple-100 text-purple-700 rounded text-xs font-medium">
                👑 Enterprise Plan
              </span>
              <span className="px-2 py-1 bg-green-100 text-green-700 rounded text-xs font-medium">
                ● Active
              </span>
              <span className="text-sm text-gray-600">47 Users</span>
            </div>
          </div>
        </div>
      </div>

      {/* Suspend Warning */}
      <div className="bg-red-50 border-2 border-red-200 rounded-xl p-6 mb-6">
        <div className="flex items-start gap-4 mb-6">
          <div className="w-12 h-12 bg-red-500 rounded-lg flex items-center justify-center text-white text-2xl flex-shrink-0">
            ⚠️
          </div>
          <div className="flex-1">
            <div className="flex items-center gap-2 mb-2">
              <h3 className="font-bold text-gray-900">Suspend Tenant Access</h3>
              <span className="px-2 py-1 bg-red-600 text-white rounded text-xs font-medium">CRITICAL</span>
            </div>
            <p className="text-gray-700 mb-4">
              This action will <span className="font-bold">immediately suspend</span> all access for Acme Corporation and its 47 users. Suspended tenants cannot log in or access any services until reactivated.
            </p>
          </div>
        </div>

        <div className="bg-white rounded-lg p-4 mb-4">
          <h4 className="font-bold text-gray-900 mb-3">Impact of Suspension:</h4>
          <ul className="space-y-2">
            <li className="flex items-start gap-2">
              <span className="text-red-600">•</span>
              <span className="text-gray-700">All 47 users will be <span className="font-bold">immediately logged out</span></span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-red-600">•</span>
              <span className="text-gray-700">Active sessions will be terminated</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-red-600">•</span>
              <span className="text-gray-700">API access will be revoked</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-red-600">•</span>
              <span className="text-gray-700">Data remains intact but inaccessible</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-red-600">•</span>
              <span className="text-gray-700">Billing continues during suspension</span>
            </li>
          </ul>
        </div>

        <div className="flex gap-3">
          <button className="px-6 py-3 bg-red-600 text-white rounded-lg hover:bg-red-700 font-medium">
            🔒 Confirm Suspension
          </button>
          <button className="px-6 py-3 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 font-medium">
            Cancel
          </button>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-3 gap-6 mb-6">
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <div className="flex items-center justify-between mb-2">
            <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center text-blue-600 text-2xl">
              👥
            </div>
          </div>
          <p className="text-3xl font-bold text-gray-900">47</p>
          <p className="text-sm text-gray-600">Active Users</p>
          <p className="text-xs text-gray-500 mt-1">Last login: 5 minutes ago</p>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <div className="flex items-center justify-between mb-2">
            <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center text-green-600 text-2xl">
              🔗
            </div>
          </div>
          <p className="text-3xl font-bold text-gray-900">23</p>
          <p className="text-sm text-gray-600">Active Sessions</p>
          <p className="text-xs text-gray-500 mt-1">Across all platforms</p>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <div className="flex items-center justify-between mb-2">
            <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center text-purple-600 text-2xl">
              🔑
            </div>
          </div>
          <p className="text-3xl font-bold text-gray-900">156</p>
          <p className="text-sm text-gray-600">API Calls Today</p>
          <p className="text-xs text-gray-500 mt-1">Within rate limits</p>
        </div>
      </div>

      {/* Recent Activity */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200">
        <div className="p-6 border-b border-gray-200">
          <h3 className="font-bold text-gray-900">Recent Activity</h3>
        </div>

        <div className="divide-y divide-gray-100">
          {[
            { icon: "👤", event: "New user registration: sarah.wilson@acme.com", time: "2 minutes ago", color: "bg-green-100" },
            { icon: "🔑", event: "Bulk user login from 192.168.1.0/24", time: "15 minutes ago", color: "bg-blue-100" },
            { icon: "⚙️", event: "Settings updated: MFA enforcement enabled", time: "1 hour ago", color: "bg-orange-100" },
          ].map((activity, i) => (
            <div key={i} className="p-6 hover:bg-gray-50">
              <div className="flex items-center gap-4">
                <div className={`w-10 h-10 ${activity.color} rounded-lg flex items-center justify-center text-xl`}>
                  {activity.icon}
                </div>
                <div className="flex-1">
                  <p className="text-gray-900">{activity.event}</p>
                  <p className="text-sm text-gray-500">{activity.time}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
