import { Link } from "react-router";

export function EnableProduct() {
  return (
    <div className="p-6">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Enable Product</h1>
          <nav className="flex items-center gap-2 text-sm text-gray-500 mt-1">
            <Link to="/karnovate" className="text-blue-600 hover:underline">Home</Link>
            <span>/</span>
            <Link to="/karnovate/apps" className="text-blue-600 hover:underline">Products & Apps</Link>
            <span>/</span>
            <span className="text-gray-900">Enable Product</span>
          </nav>
        </div>
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 bg-red-500 rounded-full"></span>
          <span className="text-sm text-gray-600">5 notifications</span>
        </div>
      </div>

      <div className="max-w-4xl mx-auto">
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-8">
          {/* Product Header */}
          <div className="flex items-center gap-4 mb-8">
            <div className="w-20 h-20 bg-purple-100 rounded-xl flex items-center justify-center text-purple-600 text-3xl">
              👥
            </div>
            <div>
              <h2 className="text-2xl font-bold text-gray-900">Human Resource Management</h2>
              <p className="text-gray-600">Employee management and HR workflows</p>
              <div className="flex items-center gap-2 mt-2">
                <span className="px-2 py-1 bg-purple-100 text-purple-700 rounded text-xs">Business</span>
                <span className="px-2 py-1 bg-blue-100 text-blue-700 rounded text-xs">HR</span>
                <span className="px-2 py-1 bg-green-100 text-green-700 rounded text-xs">Management</span>
              </div>
            </div>
          </div>

          {/* Product Overview */}
          <div className="mb-8">
            <h3 className="font-bold text-gray-900 mb-4">Product Overview</h3>
            <p className="text-gray-700 mb-6">
              The Human Resource Management system provides comprehensive tools for managing your organization's workforce. It includes employee onboarding, attendance tracking, leave management, performance reviews, and payroll integration capabilities.
            </p>

            <div className="grid grid-cols-2 gap-4">
              {[
                { icon: "👤", title: "Employee Onboarding", desc: "Streamlined hiring process" },
                { icon: "📅", title: "Attendance Tracking", desc: "Real-time monitoring" },
                { icon: "📈", title: "Performance Reviews", desc: "360-degree feedback" },
                { icon: "💰", title: "Payroll Integration", desc: "Automated processing" },
              ].map((feature, i) => (
                <div key={i} className="p-4 bg-gray-50 rounded-lg">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-white rounded-lg flex items-center justify-center text-xl">
                      {feature.icon}
                    </div>
                    <div>
                      <h4 className="font-bold text-gray-900">{feature.title}</h4>
                      <p className="text-sm text-gray-600">{feature.desc}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Configuration Requirements */}
          <div className="mb-8">
            <h3 className="font-bold text-gray-900 mb-4">Configuration Requirements</h3>

            <div className="space-y-3">
              {[
                { icon: "✓", title: "Database Schema", desc: "Required tables will be created automatically", color: "text-green-600" },
                { icon: "✓", title: "Default Permissions", desc: "HR Manager, HR Staff, and Employee roles will be configured", color: "text-green-600" },
                { icon: "✓", title: "Integration Points", desc: "IAM integration for user authentication", color: "text-green-600" },
                { icon: "!", title: "Email Configuration", desc: "SMTP settings required for notifications", color: "text-yellow-600" },
              ].map((req, i) => (
                <div key={i} className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg">
                  <span className={`text-xl ${req.color}`}>{req.icon}</span>
                  <div className="flex-1">
                    <h4 className="font-bold text-gray-900">{req.title}</h4>
                    <p className="text-sm text-gray-600">{req.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Important Notice */}
          <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4 mb-8">
            <div className="flex items-start gap-3">
              <span className="text-yellow-600 text-xl">⚠️</span>
              <div>
                <h4 className="font-bold text-yellow-900 mb-2">Important Notice</h4>
                <p className="text-sm text-yellow-900 mb-3">Enabling this product will:</p>
                <ul className="text-sm text-yellow-900 space-y-1">
                  <li>• Create necessary database tables and schema</li>
                  <li>• Configure default roles and permissions</li>
                  <li>• Enable product-specific features for all tenants</li>
                  <li>• Send activation notifications to administrators</li>
                </ul>
              </div>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex gap-3">
            <Link
              to="/karnovate/apps"
              className="flex-1 px-6 py-3 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 text-center font-medium"
            >
              Cancel
            </Link>
            <Link
              to="/karnovate/product-enabled-success"
              className="flex-1 px-6 py-3 bg-orange-500 text-white rounded-lg hover:bg-orange-600 text-center font-medium flex items-center justify-center gap-2"
            >
              <span>⚡</span>
              Enable Product
            </Link>
          </div>

          {/* Footer Links */}
          <div className="grid grid-cols-2 gap-4 mt-6 pt-6 border-t border-gray-200">
            <div className="p-4 bg-blue-50 rounded-lg">
              <div className="flex items-center gap-2 mb-2">
                <span className="text-blue-600">📚</span>
                <h4 className="font-bold text-gray-900">Documentation</h4>
              </div>
              <p className="text-sm text-gray-600">Learn about HRM features and setup</p>
            </div>

            <div className="p-4 bg-green-50 rounded-lg">
              <div className="flex items-center gap-2 mb-2">
                <span className="text-green-600">💬</span>
                <h4 className="font-bold text-gray-900">Support</h4>
              </div>
              <p className="text-sm text-gray-600">Get help with product enablement</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
