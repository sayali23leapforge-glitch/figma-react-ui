import { Link } from "react-router";

export function ProductEnabledSuccess() {
  return (
    <div className="p-6">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Product Enabled Successfully</h1>
          <nav className="flex items-center gap-2 text-sm text-gray-500 mt-1">
            <Link to="/karnovate" className="text-blue-600 hover:underline">Home</Link>
            <span>/</span>
            <Link to="/karnovate/apps" className="text-blue-600 hover:underline">Products & Apps</Link>
            <span>/</span>
            <span className="text-gray-900">Product Enabled</span>
          </nav>
        </div>
        <Link
          to="/karnovate/apps"
          className="px-4 py-2 text-gray-700 hover:bg-gray-50 rounded-lg flex items-center gap-2"
        >
          ← Back to Products
        </Link>
      </div>

      <div className="max-w-4xl mx-auto">
        {/* Success Banner */}
        <div className="bg-green-50 border border-green-200 rounded-lg p-6 mb-6">
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 bg-green-500 rounded-full flex items-center justify-center text-white text-3xl">
              ✓
            </div>
            <div className="flex-1">
              <h2 className="font-bold text-green-900 text-xl mb-1">Product Enabled Successfully!</h2>
              <p className="text-green-800">Human Resource Management has been activated for your organization.</p>
            </div>
          </div>
        </div>

        {/* Product Card */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 mb-6">
          <div className="flex items-center gap-4 mb-6">
            <div className="w-20 h-20 bg-purple-100 rounded-xl flex items-center justify-center text-purple-600 text-3xl">
              👥
            </div>
            <div className="flex-1">
              <h3 className="text-2xl font-bold text-gray-900">Human Resource Management</h3>
              <p className="text-gray-600">Employee management and HR workflows</p>
              <div className="flex items-center gap-2 mt-2">
                <span className="px-2 py-1 bg-green-100 text-green-700 rounded text-xs flex items-center gap-1">
                  ● Active
                </span>
                <span className="text-sm text-gray-600">Version 1.0.0</span>
                <span className="text-sm text-gray-600">Just enabled</span>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-3 gap-4">
            <div className="p-4 bg-blue-50 rounded-lg">
              <p className="text-sm text-blue-900 mb-1">Database Tables</p>
              <p className="text-2xl font-bold text-blue-600">12</p>
              <p className="text-xs text-blue-700">Successfully created</p>
            </div>

            <div className="p-4 bg-purple-50 rounded-lg">
              <p className="text-sm text-purple-900 mb-1">Default Roles</p>
              <p className="text-2xl font-bold text-purple-600">5</p>
              <p className="text-xs text-purple-700">Configured</p>
            </div>

            <div className="p-4 bg-green-50 rounded-lg">
              <p className="text-sm text-green-900 mb-1">Features</p>
              <p className="text-2xl font-bold text-green-600">8</p>
              <p className="text-xs text-green-700">Enabled</p>
            </div>
          </div>
        </div>

        {/* Configuration Summary */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 mb-6">
          <h3 className="font-bold text-gray-900 mb-4">Configuration Summary</h3>

          <div className="space-y-3">
            {[
              { icon: "✓", title: "Database Schema Created", desc: "12 tables initialized successfully", color: "text-green-600" },
              { icon: "✓", title: "Default Permissions Set", desc: "HR Manager, HR Staff, and Employee roles configured", color: "text-green-600" },
              { icon: "✓", title: "IAM Integration Complete", desc: "User authentication and SSO enabled", color: "text-green-600" },
              { icon: "✓", title: "Email Notifications Active", desc: "SMTP configured and tested", color: "text-green-600" },
              { icon: "✓", title: "Admin Notifications Sent", desc: "247 administrators notified", color: "text-green-600" },
            ].map((item, i) => (
              <div key={i} className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg">
                <span className={`text-xl ${item.color}`}>{item.icon}</span>
                <div className="flex-1">
                  <h4 className="font-bold text-gray-900">{item.title}</h4>
                  <p className="text-sm text-gray-600">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Next Steps */}
        <div className="bg-blue-50 border border-blue-200 rounded-xl p-6 mb-6">
          <div className="flex items-start gap-3 mb-4">
            <div className="w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center text-white flex-shrink-0">
              💡
            </div>
            <div className="flex-1">
              <h3 className="font-bold text-blue-900 mb-3">Next Steps</h3>

              <div className="grid grid-cols-2 gap-4">
                {[
                  { num: 1, title: "Configure Product Settings", desc: "Customize features for your organization" },
                  { num: 2, title: "Assign User Roles", desc: "Give employees access to HRM features" },
                  { num: 3, title: "Import Employee Data", desc: "Bulk import existing employee records" },
                  { num: 4, title: "Set Up Workflows", desc: "Configure leave, payroll, and review processes" },
                ].map((step) => (
                  <div key={step.num} className="flex items-start gap-2">
                    <div className="w-6 h-6 bg-blue-600 rounded-full flex items-center justify-center text-white text-xs flex-shrink-0">
                      {step.num}
                    </div>
                    <div>
                      <h4 className="font-bold text-blue-900 text-sm mb-1">{step.title}</h4>
                      <p className="text-sm text-blue-800">{step.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="grid grid-cols-3 gap-4">
          <Link
            to="/karnovate/product-access-management"
            className="p-4 bg-white border border-gray-200 rounded-lg hover:shadow-md transition-shadow"
          >
            <div className="flex items-center gap-3 mb-3">
              <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center text-blue-600">
                ⚙️
              </div>
              <h4 className="font-bold text-gray-900">Configure Settings</h4>
            </div>
            <p className="text-sm text-gray-600">Customize product features and permissions</p>
          </Link>

          <Link
            to="/karnovate/users"
            className="p-4 bg-white border border-gray-200 rounded-lg hover:shadow-md transition-shadow"
          >
            <div className="flex items-center gap-3 mb-3">
              <div className="w-10 h-10 bg-purple-100 rounded-lg flex items-center justify-center text-purple-600">
                👥
              </div>
              <h4 className="font-bold text-gray-900">Manage Users</h4>
            </div>
            <p className="text-sm text-gray-600">Assign roles and permissions to users</p>
          </Link>

          <Link
            to="/karnovate/hrm-dashboard"
            className="p-4 bg-white border border-gray-200 rounded-lg hover:shadow-md transition-shadow"
          >
            <div className="flex items-center gap-3 mb-3">
              <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center text-green-600">
                📊
              </div>
              <h4 className="font-bold text-gray-900">Go to HRM Dashboard</h4>
            </div>
            <p className="text-sm text-gray-600">Start managing your workforce</p>
          </Link>
        </div>

        {/* Footer Actions */}
        <div className="flex gap-3 mt-6">
          <Link
            to="/karnovate/apps"
            className="flex-1 px-6 py-3 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 text-center font-medium"
          >
            Back to Products
          </Link>
          <Link
            to="/karnovate/hrm-dashboard"
            className="flex-1 px-6 py-3 bg-orange-500 text-white rounded-lg hover:bg-orange-600 text-center font-medium"
          >
            Get Started
          </Link>
        </div>
      </div>
    </div>
  );
}
