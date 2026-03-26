import { useState } from "react";

export function PreviewPermissionChanges() {
  const [showSuccessMessage, setShowSuccessMessage] = useState(false);

  const handleConfirm = () => {
    setShowSuccessMessage(true);
    setTimeout(() => {
      setShowSuccessMessage(false);
    }, 3000);
  };

  return (
    <div className="p-6">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Product Access Management</h1>
          <nav className="flex items-center gap-2 text-sm text-gray-500 mt-1">
            <span className="text-blue-600">Home</span>
            <span>/</span>
            <span className="text-blue-600">Products</span>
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
          <div className="w-16 h-16 bg-blue-600 rounded-xl flex items-center justify-center text-white text-2xl">
            🛡️
          </div>
          <div className="flex-1">
            <h2 className="text-xl font-bold text-gray-900">IAM Security Suite</h2>
            <p className="text-sm text-gray-600">Identity and Access Management Platform</p>
            <div className="flex items-center gap-3 mt-2">
              <span className="px-2 py-1 bg-green-100 text-green-700 rounded text-xs font-medium">
                ● Active
              </span>
              <span className="text-sm text-gray-600">Version 2.1.0</span>
              <span className="text-sm text-gray-600">247 Users</span>
            </div>
          </div>
          <div className="flex gap-2">
            <button className="px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50">
              ⚙️ Configure
            </button>
            <button className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700">
              💾 Save Changes
            </button>
          </div>
        </div>
      </div>

      {/* Permissions Grid */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200">
        <div className="p-6 border-b border-gray-200 flex items-center justify-between">
          <h3 className="font-bold text-gray-900">Permissions</h3>
          <div className="flex gap-2">
            <button className="px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50">
              Reset Changes
            </button>
            <button className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700">
              Preview Changes
            </button>
          </div>
        </div>

        <div className="p-6">
          <table className="w-full">
            <thead className="border-b border-gray-200">
              <tr>
                <th className="pb-3 text-left text-sm font-medium text-gray-700">Features</th>
                <th className="pb-3 text-center text-sm font-medium text-gray-700">Manager</th>
                <th className="pb-3 text-center text-sm font-medium text-gray-700">Power User</th>
                <th className="pb-3 text-center text-sm font-medium text-gray-700">Standard User</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {[
                { icon: "👥", name: "User Management", desc: "Create and manage user accounts", manager: true, power: false, standard: false },
                { icon: "🎭", name: "Role Management", desc: "Create and assign roles", manager: true, power: false, standard: false },
                { icon: "📊", name: "Analytics & Reports", desc: "View and export analytics", manager: true, power: true, standard: false },
                { icon: "⚙️", name: "System Configuration", desc: "Modify system-wide settings", manager: false, power: false, standard: false },
                { icon: "🔍", name: "Audit Logs", desc: "Access system audit trails", manager: true, power: false, standard: false },
              ].map((feature, i) => (
                <tr key={i}>
                  <td className="py-4">
                    <div className="flex items-center gap-3">
                      <span className="text-2xl">{feature.icon}</span>
                      <div>
                        <p className="font-medium text-gray-900">{feature.name}</p>
                        <p className="text-sm text-gray-600">{feature.desc}</p>
                      </div>
                    </div>
                  </td>
                  <td className="py-4 text-center">
                    <input type="checkbox" defaultChecked={feature.manager} className="w-5 h-5 text-blue-600 rounded" />
                  </td>
                  <td className="py-4 text-center">
                    <input type="checkbox" defaultChecked={feature.power} className="w-5 h-5 text-blue-600 rounded" />
                  </td>
                  <td className="py-4 text-center">
                    <input type="checkbox" defaultChecked={feature.standard} className="w-5 h-5 text-blue-600 rounded" />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Preview Permission Changes Modal */}
      <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
        <div className="bg-white rounded-xl shadow-xl w-full max-w-2xl max-h-[90vh] overflow-y-auto">
          <div className="p-6 border-b border-gray-200 flex items-center justify-between">
            <h2 className="text-xl font-bold text-gray-900">Preview Permission Changes</h2>
            <button className="text-gray-400 hover:text-gray-600">✕</button>
          </div>

          <div className="p-6">
            {/* Changes Summary */}
            <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-6">
              <div className="flex items-start gap-3">
                <div className="w-6 h-6 bg-blue-600 rounded-full flex items-center justify-center text-white flex-shrink-0">
                  ℹ️
                </div>
                <div>
                  <h3 className="font-bold text-gray-900 mb-2">Changes Summary</h3>
                  <p className="text-sm text-gray-700">
                    The following permissions will be updated when you save these changes.
                  </p>
                </div>
              </div>
            </div>

            {/* Role: Manager */}
            <div className="mb-6">
              <h4 className="font-bold text-gray-900 mb-3">Role: Manager</h4>
              <div className="space-y-2">
                <div className="flex items-center gap-2 text-sm">
                  <span className="text-green-600">✓</span>
                  <span className="text-gray-700">Role Management</span>
                  <span className="text-green-600 font-medium">Access Granted</span>
                </div>
                <div className="flex items-center gap-2 text-sm">
                  <span className="text-green-600">✓</span>
                  <span className="text-gray-700">Audit Logs</span>
                  <span className="text-green-600 font-medium">Access Granted</span>
                </div>
              </div>
            </div>

            {/* Role: Power User */}
            <div className="mb-6">
              <h4 className="font-bold text-gray-900 mb-3">Role: Power User</h4>
              <div className="space-y-2">
                <div className="flex items-center gap-2 text-sm">
                  <span className="text-green-600">✓</span>
                  <span className="text-gray-700">Analytics & Reports</span>
                  <span className="text-green-600 font-medium">Access Granted</span>
                </div>
              </div>
            </div>

            {/* Impact Assessment */}
            <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4 mb-6">
              <div className="flex items-start gap-3">
                <span className="text-yellow-600 text-xl">⚠️</span>
                <div>
                  <h4 className="font-bold text-gray-900 mb-2">Impact Assessment</h4>
                  <p className="text-sm text-gray-700">
                    These changes will affect 70 users across 2 roles. Changes will take effect immediately after saving.
                  </p>
                </div>
              </div>
            </div>

            <div className="flex justify-end gap-3">
              <button className="px-6 py-3 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 font-medium">
                Cancel
              </button>
              <button
                onClick={handleConfirm}
                className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 font-medium"
              >
                Confirm & Save
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Success Message */}
      {showSuccessMessage && (
        <div className="fixed bottom-6 left-1/2 -translate-x-1/2 bg-green-600 text-white px-6 py-4 rounded-lg shadow-xl flex items-center gap-3 z-50">
          <div className="w-6 h-6 bg-white rounded-full flex items-center justify-center text-green-600">
            ✓
          </div>
          <div>
            <p className="font-bold">Changes Saved Successfully</p>
            <p className="text-sm text-green-100">
              Permission matrix has been updated and all affected users have been notified of the changes.
            </p>
          </div>
          <button onClick={() => setShowSuccessMessage(false)} className="text-white hover:text-green-100 ml-4">
            ✕
          </button>
        </div>
      )}
    </div>
  );
}
