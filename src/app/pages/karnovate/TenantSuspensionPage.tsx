import { useState } from "react";
import { Link } from "react-router";
import { AlertTriangle, Users, Activity, Key, FileText, DollarSign } from "lucide-react";

export function TenantSuspensionPage() {
  const [confirmText, setConfirmText] = useState("");

  const impactItems = [
    "All 47 users will be immediately logged out",
    "Active sessions will be terminated",
    "API access will be revoked",
    "Data remains intact but inaccessible",
    "Billing continues during suspension",
  ];

  const stats = [
    {
      label: "Active Users",
      value: "47",
      subtext: "Last login: 5 minutes ago",
      icon: Users,
      color: "bg-blue-50 text-blue-600",
    },
    {
      label: "Active Sessions",
      value: "23",
      subtext: "Across all platforms",
      icon: Activity,
      color: "bg-green-50 text-green-600",
    },
    {
      label: "API Calls Today",
      value: "156",
      subtext: "Within rate limits",
      icon: Key,
      color: "bg-purple-50 text-purple-600",
    },
  ];

  const recentActivity = [
    {
      icon: Users,
      iconColor: "text-green-600",
      title: "New user registration: sarah.wilson@acme.com",
      time: "2 minutes ago",
    },
    {
      icon: Activity,
      iconColor: "text-blue-600",
      title: "Bulk user login from 192.188.1.0/24",
      time: "15 minutes ago",
    },
    {
      icon: Key,
      iconColor: "text-orange-600",
      title: "Settings updated: MFA enforcement enabled",
      time: "1 hour ago",
    },
  ];

  const isConfirmValid = confirmText === "CONFIRM SUSPENSION";

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b border-gray-200 px-8 py-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-semibold text-gray-900">Tenant Management</h1>
            <div className="flex items-center gap-2 mt-1 text-sm text-gray-500">
              <Link to="/karnovate" className="hover:text-blue-600">Home</Link>
              <span>/</span>
              <span>IAM</span>
              <span>/</span>
              <Link to="/karnovate/tenants-list-view" className="hover:text-blue-600">Tenants</Link>
              <span>/</span>
              <span className="text-gray-900">Acme Corporation</span>
            </div>
          </div>
          <button className="flex items-center gap-2 px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700">
            <AlertTriangle className="w-4 h-4" />
            Suspend Tenant
          </button>
        </div>
      </div>

      <div className="px-8 py-6">
        {/* Tenant Header */}
        <div className="bg-white rounded-lg border border-gray-200 p-6 mb-6">
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 bg-blue-500 rounded-xl flex items-center justify-center text-white text-2xl font-bold">
              AC
            </div>
            <div>
              <h2 className="text-2xl font-semibold text-gray-900">Acme Corporation</h2>
              <p className="text-gray-600 mt-1">Tenant ID: TNT-001 • Domain: acme.example.com</p>
              <div className="flex items-center gap-2 mt-2">
                <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-purple-100 text-purple-700">
                  ⚙️ Enterprise Plan
                </span>
                <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-700">
                  ● Active
                </span>
                <span className="text-sm text-gray-600">47 Users</span>
              </div>
            </div>
          </div>
        </div>

        {/* Warning Box */}
        <div className="bg-red-50 border-2 border-red-200 rounded-lg p-6 mb-6">
          <div className="flex items-start gap-4">
            <div className="w-12 h-12 bg-red-100 rounded-lg flex items-center justify-center flex-shrink-0">
              <AlertTriangle className="w-6 h-6 text-red-600" />
            </div>
            <div className="flex-1">
              <h3 className="text-lg font-semibold text-red-900 mb-2">Suspend Tenant Access</h3>
              <p className="text-red-700 mb-4">
                This action will immediately suspend all access for Acme Corporation and its 47 users. Suspended tenants cannot log in or access any services until reactivated.
              </p>
              <div className="bg-white rounded-lg p-4 border border-red-200">
                <h4 className="font-semibold text-red-900 mb-3">Impact of Suspension:</h4>
                <ul className="space-y-2">
                  {impactItems.map((item, index) => (
                    <li key={index} className="flex items-start gap-2 text-sm text-red-700">
                      <span className="text-red-600 mt-0.5">•</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-3 gap-6 mb-6">
          {/* Stats */}
          {stats.map((stat, index) => (
            <div key={index} className={`rounded-lg p-6 ${stat.color}`}>
              <div className="flex items-center justify-between mb-3">
                <stat.icon className="w-8 h-8" />
                <span className="text-sm font-medium">{stat.label}</span>
              </div>
              <div className="text-3xl font-bold mb-1">{stat.value}</div>
              <div className="text-sm opacity-80">{stat.subtext}</div>
            </div>
          ))}
        </div>

        {/* Recent Activity */}
        <div className="bg-white rounded-lg border border-gray-200 p-6 mb-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Recent Activity</h3>
          <div className="space-y-4">
            {recentActivity.map((activity, index) => (
              <div key={index} className="flex items-start gap-3 p-3 bg-gray-50 rounded-lg">
                <div className={`w-8 h-8 rounded-full bg-white flex items-center justify-center flex-shrink-0`}>
                  <activity.icon className={`w-4 h-4 ${activity.iconColor}`} />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-gray-900">{activity.title}</p>
                  <p className="text-xs text-gray-600 mt-1">{activity.time}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Confirmation Section */}
        <div className="bg-white rounded-lg border border-gray-200 p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Confirm Suspension</h3>
          <p className="text-sm text-gray-600 mb-4">
            To confirm suspension, please type <span className="font-mono font-semibold text-gray-900">CONFIRM SUSPENSION</span> below:
          </p>
          <input
            type="text"
            value={confirmText}
            onChange={(e) => setConfirmText(e.target.value)}
            placeholder="Type CONFIRM SUSPENSION"
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-red-500 mb-4"
          />
          <div className="flex items-center gap-3">
            <button
              disabled={!isConfirmValid}
              className={`flex items-center gap-2 px-6 py-3 rounded-lg font-medium ${
                isConfirmValid
                  ? "bg-red-600 text-white hover:bg-red-700"
                  : "bg-gray-300 text-gray-500 cursor-not-allowed"
              }`}
            >
              <AlertTriangle className="w-5 h-5" />
              Confirm Suspension
            </button>
            <Link
              to="/karnovate/tenants-list-view"
              className="px-6 py-3 border border-gray-300 rounded-lg hover:bg-gray-50 font-medium"
            >
              Cancel
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
