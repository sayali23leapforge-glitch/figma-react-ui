import { Link } from "react-router";

export function PasswordPolicySaved() {
  return (
    <div className="p-6">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Password Policy Rules Saved</h1>
          <nav className="flex items-center gap-2 text-sm text-gray-500 mt-1">
            <Link to="/karnovate/security-alerts-page" className="text-blue-600 hover:underline">Security Policies</Link>
            <span>/</span>
            <Link to="/karnovate/security-alerts-page" className="text-blue-600 hover:underline">Password Policy</Link>
            <span>/</span>
            <span className="text-gray-900">Rules Saved</span>
          </nav>
        </div>
        <div className="flex gap-2">
          <Link
            to="/karnovate/security-alerts-page"
            className="px-4 py-2 text-gray-700 hover:bg-gray-50 rounded-lg flex items-center gap-2"
          >
            ← Back to Policies
          </Link>
          <button className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700">
            👁️ View Policy
          </button>
        </div>
      </div>

      {/* Success Banner */}
      <div className="bg-green-50 border border-green-200 rounded-lg p-4 mb-6">
        <div className="flex items-center gap-2">
          <span className="text-green-600 text-xl">✓</span>
          <div>
            <h3 className="font-bold text-green-900">Password Policy Rules Successfully Saved</h3>
            <p className="text-sm text-green-900">Changes have been applied and will take effect immediately for new passwords.</p>
          </div>
        </div>
      </div>

      {/* Policy Changes Applied */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 mb-6">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h2 className="text-xl font-bold text-gray-900">Policy Changes Applied</h2>
            <p className="text-gray-600">Summary of changes and impact on user accounts</p>
          </div>
          <span className="px-3 py-1 bg-green-100 text-green-700 rounded-lg text-sm font-medium">● Active</span>
        </div>

        <div className="grid grid-cols-3 gap-4">
          <div className="p-6 bg-red-50 border-l-4 border-red-500 rounded-lg">
            <div className="flex items-center gap-2 mb-2">
              <span className="text-red-600 text-xl">⚠️</span>
              <h3 className="font-bold text-red-900">Immediate Reset Required</h3>
            </div>
            <p className="text-4xl font-bold text-red-600 mb-2">156 users</p>
            <p className="text-sm text-red-900 mb-3">Non-compliant passwords must be reset at next login</p>
            <Link
              to="/karnovate/users"
              className="text-sm text-red-600 hover:underline font-medium"
            >
              View affected users →
            </Link>
          </div>

          <div className="p-6 bg-yellow-50 border-l-4 border-yellow-500 rounded-lg">
            <div className="flex items-center gap-2 mb-2">
              <span className="text-yellow-600 text-xl">⏰</span>
              <h3 className="font-bold text-yellow-900">Grace Period</h3>
            </div>
            <p className="text-4xl font-bold text-yellow-600 mb-2">67 users</p>
            <p className="text-sm text-yellow-900 mb-3">30 days to update passwords voluntarily</p>
            <Link
              to="/karnovate/users"
              className="text-sm text-yellow-600 hover:underline font-medium"
            >
              View affected users →
            </Link>
          </div>

          <div className="p-6 bg-green-50 border-l-4 border-green-500 rounded-lg">
            <div className="flex items-center gap-2 mb-2">
              <span className="text-green-600 text-xl">✓</span>
              <h3 className="font-bold text-green-900">Compliant</h3>
            </div>
            <p className="text-4xl font-bold text-green-600 mb-2">24 users</p>
            <p className="text-sm text-green-900 mb-3">Already meet new requirements</p>
            <Link
              to="/karnovate/users"
              className="text-sm text-green-600 hover:underline font-medium"
            >
              View users →
            </Link>
          </div>
        </div>
      </div>

      {/* New Policy Requirements */}
      <div className="grid grid-cols-2 gap-6 mb-6">
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <div className="flex items-center gap-2 mb-4">
            <span className="text-blue-600">📋</span>
            <h3 className="font-bold text-gray-900">New Policy Requirements</h3>
          </div>

          <div className="space-y-4">
            <div className="p-4 bg-blue-50 rounded-lg">
              <h4 className="font-bold text-gray-900 mb-3">Length Requirements</h4>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-gray-600">Minimum Length:</span>
                  <span className="font-bold text-gray-900">12 characters</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Maximum Length:</span>
                  <span className="font-bold text-gray-900">64 characters</span>
                </div>
              </div>
            </div>

            <div className="p-4 bg-purple-50 rounded-lg">
              <h4 className="font-bold text-gray-900 mb-3">Character Requirements</h4>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-gray-600">Uppercase Letters:</span>
                  <span className="font-bold text-gray-900">2 minimum</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Lowercase Letters:</span>
                  <span className="font-bold text-gray-900">1 minimum</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Numbers:</span>
                  <span className="font-bold text-gray-900">2 minimum</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Special Characters:</span>
                  <span className="font-bold text-gray-900">1 minimum</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <div className="flex items-center gap-2 mb-4">
            <span className="text-orange-600">🔒</span>
            <h3 className="font-bold text-gray-900">Expiration & Security</h3>
          </div>

          <div className="space-y-4">
            <div className="p-4 bg-orange-50 rounded-lg">
              <h4 className="font-bold text-gray-900 mb-3">Password Expiration</h4>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-gray-600">Password Expiration:</span>
                  <span className="font-bold text-gray-900">60 days</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Failed Attempts:</span>
                  <span className="font-bold text-gray-900">3 attempts</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Lockout Duration:</span>
                  <span className="font-bold text-gray-900">1 hour</span>
                </div>
              </div>
            </div>

            <div className="p-4 bg-green-50 rounded-lg">
              <h4 className="font-bold text-gray-900 mb-3">Enforcement</h4>
              <div className="space-y-2 text-sm">
                <div className="flex items-center gap-2">
                  <span className="text-green-600">✓</span>
                  <span className="text-gray-700">Effective Date:</span>
                  <span className="font-bold text-gray-900">Immediate</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-green-600">✓</span>
                  <span className="text-gray-700">Apply to New Passwords:</span>
                  <span className="font-bold text-gray-900">Yes</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-green-600">✓</span>
                  <span className="text-gray-700">Force Reset Non-Compliant:</span>
                  <span className="font-bold text-gray-900">Yes</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Next Steps & Recommendations */}
      <div className="bg-blue-50 border border-blue-200 rounded-xl p-6">
        <div className="flex items-start gap-3 mb-4">
          <div className="w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center text-white flex-shrink-0">
            💡
          </div>
          <div className="flex-1">
            <h3 className="font-bold text-blue-900 mb-3">Next Steps & Recommendations</h3>

            <div className="grid grid-cols-2 gap-4">
              <div className="flex items-start gap-2">
                <div className="w-6 h-6 bg-blue-600 rounded-full flex items-center justify-center text-white text-xs flex-shrink-0">
                  1
                </div>
                <div>
                  <h4 className="font-bold text-blue-900 text-sm mb-1">User Notifications</h4>
                  <p className="text-sm text-blue-800">Send email notifications to affected users about password requirements</p>
                </div>
              </div>

              <div className="flex items-start gap-2">
                <div className="w-6 h-6 bg-blue-600 rounded-full flex items-center justify-center text-white text-xs flex-shrink-0">
                  3
                </div>
                <div>
                  <h4 className="font-bold text-blue-900 text-sm mb-1">Support Documentation</h4>
                  <p className="text-sm text-blue-800">Update help documentation with new password guidelines</p>
                </div>
              </div>

              <div className="flex items-start gap-2">
                <div className="w-6 h-6 bg-blue-600 rounded-full flex items-center justify-center text-white text-xs flex-shrink-0">
                  2
                </div>
                <div>
                  <h4 className="font-bold text-blue-900 text-sm mb-1">Monitor Compliance</h4>
                  <p className="text-sm text-blue-800">Track password reset completion over the next 30 days</p>
                </div>
              </div>

              <div className="flex items-start gap-2">
                <div className="w-6 h-6 bg-blue-600 rounded-full flex items-center justify-center text-white text-xs flex-shrink-0">
                  4
                </div>
                <div>
                  <h4 className="font-bold text-blue-900 text-sm mb-1">Review Impact</h4>
                  <p className="text-sm text-blue-800">Schedule review in 7 days to assess adoption rates</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="flex gap-3 mt-6">
          <button className="px-6 py-3 bg-gray-600 text-white rounded-lg hover:bg-gray-700 flex items-center gap-2">
            📧 Send User Notifications
          </button>
          <button className="px-6 py-3 bg-orange-500 text-white rounded-lg hover:bg-orange-600 flex items-center gap-2">
            📊 View Compliance Report
          </button>
          <Link
            to="/karnovate/security-alerts-page"
            className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 flex items-center gap-2"
            >
            ← Back to Policies
          </Link>
        </div>
      </div>
    </div>
  );
}
