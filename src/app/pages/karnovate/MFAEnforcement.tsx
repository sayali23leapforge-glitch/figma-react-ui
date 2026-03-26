import { Link } from "react-router";

export function MFAEnforcement() {
  return (
    <div className="p-6">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">MFA Enforcement</h1>
          <nav className="flex items-center gap-2 text-sm text-gray-500 mt-1">
            <Link to="/karnovate" className="text-blue-600 hover:underline">Home</Link>
            <span>/</span>
            <Link to="/karnovate/security-alerts-page" className="text-blue-600 hover:underline">Security</Link>
            <span>/</span>
            <span className="text-gray-900">MFA Enforcement</span>
          </nav>
        </div>
        <button className="px-4 py-2 bg-orange-500 text-white rounded-lg hover:bg-orange-600 flex items-center gap-2">
          + New Policy
        </button>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-4 gap-6 mb-6">
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <div className="flex items-center justify-between mb-3">
            <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center text-green-600 text-2xl">
              🔒
            </div>
            <span className="px-2 py-1 bg-green-100 text-green-700 rounded text-xs font-medium">+15%</span>
          </div>
          <p className="text-3xl font-bold text-gray-900">847</p>
          <p className="text-sm text-gray-600">MFA Enabled Users</p>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <div className="flex items-center justify-between mb-3">
            <div className="w-12 h-12 bg-red-100 rounded-lg flex items-center justify-center text-red-600 text-2xl">
              ⚠️
            </div>
            <span className="px-2 py-1 bg-red-100 text-red-700 rounded text-xs font-medium">-8%</span>
          </div>
          <p className="text-3xl font-bold text-gray-900">124</p>
          <p className="text-sm text-gray-600">Pending MFA Setup</p>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <div className="flex items-center justify-between mb-3">
            <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center text-blue-600 text-2xl">
              📱
            </div>
            <span className="px-2 py-1 bg-blue-100 text-blue-700 rounded text-xs font-medium">92%</span>
          </div>
          <p className="text-3xl font-bold text-gray-900">784</p>
          <p className="text-sm text-gray-600">App-based MFA</p>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <div className="flex items-center justify-between mb-3">
            <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center text-purple-600 text-2xl">
              🔑
            </div>
            <span className="px-2 py-1 bg-purple-100 text-purple-700 rounded text-xs font-medium">8%</span>
          </div>
          <p className="text-3xl font-bold text-gray-900">63</p>
          <p className="text-sm text-gray-600">Hardware Keys</p>
        </div>
      </div>

      <div className="grid grid-cols-3 gap-6">
        {/* Enforcement Rules */}
        <div className="col-span-2 bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <h3 className="font-bold text-gray-900 mb-6">Enforcement Rules</h3>

          <div className="space-y-4 mb-6">
            {/* Global MFA Requirement */}
            <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
              <div className="flex-1">
                <h4 className="font-bold text-gray-900 mb-1">Global MFA Requirement</h4>
                <p className="text-sm text-gray-600">Require MFA for all users across all tenants</p>
              </div>
              <label className="relative inline-flex items-center cursor-pointer">
                <input type="checkbox" className="sr-only peer" defaultChecked />
                <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
              </label>
            </div>

            {/* Admin Role MFA */}
            <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
              <div className="flex-1">
                <h4 className="font-bold text-gray-900 mb-1">Admin Role MFA</h4>
                <p className="text-sm text-gray-600">Require MFA for admin and super admin roles</p>
              </div>
              <label className="relative inline-flex items-center cursor-pointer">
                <input type="checkbox" className="sr-only peer" defaultChecked />
                <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
              </label>
            </div>

            {/* Grace Period */}
            <div className="p-4 bg-gray-50 rounded-lg">
              <div className="flex items-center justify-between mb-3">
                <div className="flex-1">
                  <h4 className="font-bold text-gray-900 mb-1">Grace Period</h4>
                  <p className="text-sm text-gray-600">Time allowed for users to set up MFA before access is restricted</p>
                </div>
                <span className="font-bold text-blue-600">7 days</span>
              </div>
              <input
                type="range"
                min="0"
                max="30"
                defaultValue="7"
                className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer"
              />
              <div className="flex justify-between text-xs text-gray-500 mt-1">
                <span>0 days</span>
                <span>30 days</span>
              </div>
            </div>

            {/* Remember Trusted Devices */}
            <div className="p-4 bg-gray-50 rounded-lg">
              <h4 className="font-bold text-gray-900 mb-3">Remember Trusted Devices</h4>
              <p className="text-sm text-gray-600 mb-3">Allow users to trust devices for 30 days</p>
            </div>
          </div>

          <button className="w-full px-6 py-3 bg-orange-500 text-white rounded-lg hover:bg-orange-600 font-medium">
            Update Enforcement Settings
          </button>
        </div>

        {/* Available MFA Methods */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <h3 className="font-bold text-gray-900 mb-6">Available MFA Methods</h3>

          <div className="space-y-4">
            {/* Authenticator Apps */}
            <div className="p-4 border border-gray-200 rounded-lg">
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center text-blue-600">
                    📱
                  </div>
                  <div>
                    <h4 className="font-bold text-gray-900">Authenticator Apps</h4>
                    <p className="text-xs text-gray-600">Google Auth, Microsoft Auth, Authy</p>
                  </div>
                </div>
              </div>
              <div className="flex items-center justify-between">
                <span className="px-2 py-1 bg-green-100 text-green-700 rounded text-xs">Enabled</span>
                <label className="relative inline-flex items-center cursor-pointer">
                  <input type="checkbox" className="sr-only peer" defaultChecked />
                  <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
                </label>
              </div>
            </div>

            {/* SMS/Voice */}
            <div className="p-4 border border-gray-200 rounded-lg">
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center text-green-600">
                    💬
                  </div>
                  <div>
                    <h4 className="font-bold text-gray-900">SMS/Voice</h4>
                    <p className="text-xs text-gray-600">Text message or voice call verification</p>
                  </div>
                </div>
              </div>
              <div className="flex items-center justify-between">
                <span className="px-2 py-1 bg-green-100 text-green-700 rounded text-xs">Enabled</span>
                <label className="relative inline-flex items-center cursor-pointer">
                  <input type="checkbox" className="sr-only peer" defaultChecked />
                  <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
                </label>
              </div>
            </div>

            {/* Hardware Security Keys */}
            <div className="p-4 border border-gray-200 rounded-lg">
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-purple-100 rounded-lg flex items-center justify-center text-purple-600">
                    🔑
                  </div>
                  <div>
                    <h4 className="font-bold text-gray-900">Hardware Security Keys</h4>
                    <p className="text-xs text-gray-600">YubiKey, FIDO2 compatible devices</p>
                  </div>
                </div>
              </div>
              <div className="flex items-center justify-between">
                <span className="px-2 py-1 bg-green-100 text-green-700 rounded text-xs">Enabled</span>
                <label className="relative inline-flex items-center cursor-pointer">
                  <input type="checkbox" className="sr-only peer" defaultChecked />
                  <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
                </label>
              </div>
            </div>

            {/* Email Verification */}
            <div className="p-4 border border-gray-200 rounded-lg">
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-orange-100 rounded-lg flex items-center justify-center text-orange-600">
                    📧
                  </div>
                  <div>
                    <h4 className="font-bold text-gray-900">Email Verification</h4>
                    <p className="text-xs text-gray-600">Email-based backup verification</p>
                  </div>
                </div>
              </div>
              <div className="flex items-center justify-between">
                <span className="px-2 py-1 bg-gray-100 text-gray-700 rounded text-xs">Disabled</span>
                <label className="relative inline-flex items-center cursor-pointer">
                  <input type="checkbox" className="sr-only peer" />
                  <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
                </label>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* User MFA Status */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 mt-6">
        <div className="flex items-center justify-between mb-6">
          <h3 className="font-bold text-gray-900">User MFA Status</h3>
          <div className="relative">
            <input
              type="text"
              placeholder="Search users..."
              className="pl-10 pr-4 py-2 border border-gray-300 rounded-lg"
            />
            <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">🔍</span>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50 border-b border-gray-200">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-600 uppercase">User</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-600 uppercase">Department</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-600 uppercase">MFA Status</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-600 uppercase">Method</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-600 uppercase">Last Verified</th>
                <th className="px-6 py-3 text-right text-xs font-medium text-gray-600 uppercase">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {[
                { name: "Sarah Johnson", dept: "Engineering", status: "Enabled", method: "Authenticator App", time: "2 hours ago", avatar: 5 },
                { name: "Michael Chen", dept: "Product", status: "Enabled", method: "Hardware Key", time: "1 day ago", avatar: 7 },
                { name: "Emily Davis", dept: "Design", status: "Pending", method: "Not configured", time: "Never", avatar: 9 },
              ].map((user, i) => (
                <tr key={i} className="hover:bg-gray-50">
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <img
                        src={`https://i.pravatar.cc/150?img=${user.avatar}`}
                        alt={user.name}
                        className="w-10 h-10 rounded-full"
                      />
                      <span className="font-medium text-gray-900">{user.name}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-gray-700">{user.dept}</td>
                  <td className="px-6 py-4">
                    <span className={`px-2 py-1 rounded text-xs font-medium ${
                      user.status === "Enabled" ? "bg-green-100 text-green-700" : "bg-yellow-100 text-yellow-700"
                    }`}>
                      {user.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-gray-700">{user.method}</td>
                  <td className="px-6 py-4 text-gray-700">{user.time}</td>
                  <td className="px-6 py-4 text-right">
                    <button className="text-gray-400 hover:text-gray-600">⋮</button>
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
