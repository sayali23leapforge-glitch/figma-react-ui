import { Link } from "react-router";

export function TokensAuditLog() {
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
            { name: "Overview", icon: "📊" },
            { name: "Users", icon: "👥" },
            { name: "Roles", icon: "🎭" },
            { name: "Features", icon: "⚡" },
            { name: "Tokens", icon: "🔑", active: true },
          ].map((tab) => (
            <button
              key={tab.name}
              className={`px-4 py-3 text-sm font-medium border-b-2 -mb-px flex items-center gap-2 ${
                tab.active ? "text-blue-600 border-blue-600" : "text-gray-600 border-transparent hover:text-gray-900"
              }`}
            >
              <span>{tab.icon}</span>
              {tab.name}
            </button>
          ))}
        </div>
      </div>

      {/* Audit Log */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h3 className="font-bold text-gray-900">Audit Log</h3>
            <p className="text-sm text-gray-600">Detailed log of all token-related activities and security events</p>
          </div>
          <div className="flex gap-2">
            <button className="px-3 py-1.5 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 text-sm flex items-center gap-2">
              🔽 Filter
            </button>
            <button className="px-3 py-1.5 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 text-sm flex items-center gap-2">
              📤 Export
            </button>
          </div>
        </div>

        {/* Filters */}
        <div className="grid grid-cols-4 gap-4 mb-6">
          <div className="relative">
            <input
              type="text"
              placeholder="Search audit logs..."
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg"
            />
            <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">🔍</span>
          </div>

          <select className="px-4 py-2 border border-gray-300 rounded-lg">
            <option>All Events</option>
            <option>Token Created</option>
            <option>Token Revoked</option>
            <option>Token Used</option>
            <option>Authentication Failed</option>
          </select>

          <select className="px-4 py-2 border border-gray-300 rounded-lg">
            <option>All Users</option>
            <option>Michael Chen</option>
            <option>API Client</option>
          </select>

          <select className="px-4 py-2 border border-gray-300 rounded-lg">
            <option>All Products</option>
            <option>IAM Security</option>
            <option>HRM</option>
          </select>

          <div className="col-span-4">
            <div className="flex gap-2">
              <span className="px-3 py-1.5 bg-blue-100 text-blue-700 rounded-lg text-sm flex items-center gap-2">
                🔹 Product: IAM Security Suite
                <button className="text-blue-900">✕</button>
              </span>
              <select className="px-4 py-2 border border-gray-300 rounded-lg text-sm">
                <option>Last 24 hours</option>
                <option>Last 7 days</option>
                <option>Last 30 days</option>
                <option>Custom Range</option>
              </select>
            </div>
          </div>
        </div>

        {/* Audit Log Table */}
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50 border-b border-gray-200">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-600 uppercase">Timestamp</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-600 uppercase">Event</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-600 uppercase">User</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-600 uppercase">Product</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-600 uppercase">Resource</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-600 uppercase">IP Address</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-600 uppercase">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {/* Token Revoked */}
              <tr className="hover:bg-gray-50">
                <td className="px-6 py-4">
                  <div className="text-sm text-gray-900">Dec 22,</div>
                  <div className="text-sm text-gray-900">2024</div>
                  <div className="text-xs text-gray-500">2:43 PM</div>
                </td>
                <td className="px-6 py-4">
                  <div className="flex items-center gap-2">
                    <div className="w-8 h-8 bg-red-100 rounded flex items-center justify-center text-red-600">
                      🗑️
                    </div>
                    <div>
                      <p className="font-medium text-gray-900">Token Revoked</p>
                      <p className="text-xs text-gray-600">Production API Key deleted</p>
                    </div>
                  </div>
                </td>
                <td className="px-6 py-4">
                  <div className="flex items-center gap-2">
                    <img
                      src="https://i.pravatar.cc/150?img=7"
                      alt="Michael Chen"
                      className="w-8 h-8 rounded-full"
                    />
                    <div>
                      <p className="text-sm font-medium text-gray-900">Michael Chen</p>
                      <p className="text-xs text-gray-600">Super Admin</p>
                    </div>
                  </div>
                </td>
                <td className="px-6 py-4">
                  <div className="flex items-center gap-2">
                    <div className="w-6 h-6 bg-blue-500 rounded flex items-center justify-center text-white text-xs">
                      🔒
                    </div>
                    <div>
                      <p className="text-sm text-gray-900">IAM</p>
                      <p className="text-sm text-gray-900">Security</p>
                      <p className="text-xs text-gray-600">v2.1.0</p>
                    </div>
                  </div>
                </td>
                <td className="px-6 py-4">
                  <div className="text-sm text-gray-900 font-mono">tok_prod_a8f3j2k9lm1n4p7q2</div>
                  <p className="text-xs text-gray-600">Production API Key</p>
                </td>
                <td className="px-6 py-4 text-sm text-gray-700">192.168.1.100</td>
                <td className="px-6 py-4">
                  <span className="px-2 py-1 bg-red-100 text-red-700 rounded text-xs font-medium">Critical</span>
                </td>
              </tr>

              {/* Token Revocation Initiated */}
              <tr className="hover:bg-gray-50">
                <td className="px-6 py-4">
                  <div className="text-sm text-gray-900">Dec 22,</div>
                  <div className="text-sm text-gray-900">2024</div>
                  <div className="text-xs text-gray-500">2:43 PM</div>
                </td>
                <td className="px-6 py-4">
                  <div className="flex items-center gap-2">
                    <div className="w-8 h-8 bg-yellow-100 rounded flex items-center justify-center text-yellow-600">
                      ⚠️
                    </div>
                    <div>
                      <p className="font-medium text-gray-900">Token Revocation Initiated</p>
                      <p className="text-xs text-gray-600">Revocation process started</p>
                    </div>
                  </div>
                </td>
                <td className="px-6 py-4">
                  <div className="flex items-center gap-2">
                    <img
                      src="https://i.pravatar.cc/150?img=7"
                      alt="Michael Chen"
                      className="w-8 h-8 rounded-full"
                    />
                    <div>
                      <p className="text-sm font-medium text-gray-900">Michael Chen</p>
                      <p className="text-xs text-gray-600">Super Admin</p>
                    </div>
                  </div>
                </td>
                <td className="px-6 py-4">
                  <div className="flex items-center gap-2">
                    <div className="w-6 h-6 bg-blue-500 rounded flex items-center justify-center text-white text-xs">
                      🔒
                    </div>
                    <div>
                      <p className="text-sm text-gray-900">IAM</p>
                      <p className="text-sm text-gray-900">Security</p>
                      <p className="text-xs text-gray-600">v2.1.0</p>
                    </div>
                  </div>
                </td>
                <td className="px-6 py-4">
                  <div className="text-sm text-gray-900 font-mono">tok_prod_a8f3j2k9lm1n4p7q2</div>
                  <p className="text-xs text-gray-600">Production API Key</p>
                </td>
                <td className="px-6 py-4 text-sm text-gray-700">192.168.1.100</td>
                <td className="px-6 py-4">
                  <span className="px-2 py-1 bg-yellow-100 text-yellow-700 rounded text-xs font-medium">Warning</span>
                </td>
              </tr>

              {/* Token Used */}
              <tr className="hover:bg-gray-50">
                <td className="px-6 py-4">
                  <div className="text-sm text-gray-900">Dec 22,</div>
                  <div className="text-sm text-gray-900">2024</div>
                  <div className="text-xs text-gray-500">1:12 PM</div>
                </td>
                <td className="px-6 py-4">
                  <div className="flex items-center gap-2">
                    <div className="w-8 h-8 bg-blue-100 rounded flex items-center justify-center text-blue-600">
                      🔑
                    </div>
                    <div>
                      <p className="font-medium text-gray-900">Token Used</p>
                      <p className="text-xs text-gray-600">API request authenticated</p>
                    </div>
                  </div>
                </td>
                <td className="px-6 py-4">
                  <div className="flex items-center gap-2">
                    <div className="w-8 h-8 bg-gray-300 rounded-full flex items-center justify-center text-gray-700">
                      🤖
                    </div>
                    <div>
                      <p className="text-sm font-medium text-gray-900">API Client</p>
                      <p className="text-xs text-gray-600">Automated System</p>
                    </div>
                  </div>
                </td>
                <td className="px-6 py-4">
                  <div className="flex items-center gap-2">
                    <div className="w-6 h-6 bg-blue-500 rounded flex items-center justify-center text-white text-xs">
                      🔒
                    </div>
                    <div>
                      <p className="text-sm text-gray-900">IAM</p>
                      <p className="text-sm text-gray-900">Security</p>
                      <p className="text-xs text-gray-600">v2.1.0</p>
                    </div>
                  </div>
                </td>
                <td className="px-6 py-4">
                  <div className="text-sm text-gray-900 font-mono">tok_prod_a8f3j2k9lm1n4p7q2</div>
                  <p className="text-xs text-gray-600">Production API Key</p>
                </td>
                <td className="px-6 py-4 text-sm text-gray-700">203.0.113.45</td>
                <td className="px-6 py-4">
                  <span className="px-2 py-1 bg-green-100 text-green-700 rounded text-xs font-medium">Success</span>
                </td>
              </tr>

              {/* Authentication Failed */}
              <tr className="hover:bg-gray-50">
                <td className="px-6 py-4">
                  <div className="text-sm text-gray-900">Dec 22,</div>
                  <div className="text-sm text-gray-900">2024</div>
                  <div className="text-xs text-gray-500">11:30 AM</div>
                </td>
                <td className="px-6 py-4">
                  <div className="flex items-center gap-2">
                    <div className="w-8 h-8 bg-red-100 rounded flex items-center justify-center text-red-600">
                      ✕
                    </div>
                    <div>
                      <p className="font-medium text-gray-900">Authentication Failed</p>
                      <p className="text-xs text-gray-600">Invalid token used</p>
                    </div>
                  </div>
                </td>
                <td className="px-6 py-4">
                  <div className="flex items-center gap-2">
                    <div className="w-8 h-8 bg-gray-300 rounded-full flex items-center justify-center text-gray-700">
                      ?
                    </div>
                    <div>
                      <p className="text-sm font-medium text-gray-900">Unknown</p>
                      <p className="text-xs text-gray-600">Unauthorized</p>
                    </div>
                  </div>
                </td>
                <td className="px-6 py-4">
                  <div className="flex items-center gap-2">
                    <div className="w-6 h-6 bg-blue-500 rounded flex items-center justify-center text-white text-xs">
                      🔒
                    </div>
                    <div>
                      <p className="text-sm text-gray-900">IAM</p>
                      <p className="text-sm text-gray-900">Security</p>
                      <p className="text-xs text-gray-600">v2.1.0</p>
                    </div>
                  </div>
                </td>
                <td className="px-6 py-4">
                  <div className="text-sm text-gray-900 font-mono">-</div>
                  <p className="text-xs text-gray-600">No valid token</p>
                </td>
                <td className="px-6 py-4 text-sm text-gray-700">-</td>
                <td className="px-6 py-4">
                  <span className="px-2 py-1 bg-red-100 text-red-700 rounded text-xs font-medium">Failed</span>
                </td>
              </tr>
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        <div className="flex items-center justify-between mt-6 pt-6 border-t border-gray-200">
          <p className="text-sm text-gray-600">Showing 1-4 of 247 events</p>
          <div className="flex items-center gap-2">
            <button className="px-3 py-1 border border-gray-300 text-gray-700 rounded hover:bg-gray-50">
              ‹
            </button>
            <button className="px-3 py-1 bg-blue-600 text-white rounded">1</button>
            <button className="px-3 py-1 border border-gray-300 text-gray-700 rounded hover:bg-gray-50">
              2
            </button>
            <button className="px-3 py-1 border border-gray-300 text-gray-700 rounded hover:bg-gray-50">
              3
            </button>
            <span className="px-2">...</span>
            <button className="px-3 py-1 border border-gray-300 text-gray-700 rounded hover:bg-gray-50">
              25
            </button>
            <button className="px-3 py-1 border border-gray-300 text-gray-700 rounded hover:bg-gray-50">
              ›
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
