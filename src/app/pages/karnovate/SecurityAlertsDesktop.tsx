import { useState } from "react";
import { Link } from "react-router";
import {
  Bell, User, ChevronDown, Settings, Server, Shield, FileText,
  Activity, AlertTriangle, X, Check, Download
} from "lucide-react";

export function SecurityAlertsDesktop() {
  const alerts = [
    {
      id: "1",
      type: "Critical",
      title: "Multiple Failed Login Attempts Detected",
      description: "Accounts have been locked after 3 consecutive failed login attempts from suspicious IP address",
      affectedUser: "sarah.johnson@company.com",
      ipAddress: "192.168.1.100",
      timestamp: "2 minutes ago",
      action: "Verify user identity, review login history, and consider implementing MFA for the account",
    },
    {
      id: "2",
      type: "Critical",
      title: "Unauthorized Access Token Usage",
      description: "API call from an unauthorized session and device. Potential security breach detected",
      environment: "Production",
      location: "Moscow, Russia",
      timestamp: "8 minutes ago",
      action: "Immediately revoke access token, notify security team, and conduct full security audit of affected systems",
    },
  ];

  const warningAlerts = [
    {
      id: "3",
      type: "Warning",
      title: "Suspicious Login Location Detected",
      description: "User logged in from a location significantly different from their typical access patterns",
      affectedUser: "david.martinez@company.com",
      location: "Tokyo, Japan",
      timestamp: "15 minutes ago",
      action: "Contact user to verify login activity and confirm location. Consider enabling location-based alerts",
    },
    {
      id: "4",
      type: "Warning",
      title: "Password Expiration Warning",
      description: "Multiple user passwords are set to expire within the next 7 days. Users need to update credentials",
      affectedUsers: "42 users",
      tenants: "All Tenants",
      timestamp: "1 hour ago",
      action: "Send automated email-reminders to affected users. Review password policy settings if needed",
    },
  ];

  return (
    <div className="flex min-h-screen bg-gray-50">
      {/* Sidebar */}
      <div className="w-64 bg-slate-800 text-white flex flex-col">
        <div className="p-4 border-b border-slate-700">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 bg-orange-500 rounded-lg flex items-center justify-center">
              <span className="text-xl">K</span>
            </div>
            <div>
              <h1 className="font-semibold">Karnovate</h1>
              <p className="text-xs text-gray-400">Enterprise Suite</p>
            </div>
          </div>
        </div>

        <nav className="flex-1 py-4">
          <Link to="/karnovate" className="flex items-center gap-3 px-4 py-2.5 text-gray-300 hover:bg-slate-700">
            <Activity className="w-5 h-5" />
            <span>Dashboard</span>
          </Link>

          <div className="mt-4 px-4 text-xs font-semibold text-gray-500 mb-2">SECURITY</div>

          <Link to="/karnovate/alerts" className="flex items-center gap-3 px-4 py-2.5 bg-slate-700 text-white border-l-4 border-orange-500">
            <Bell className="w-5 h-5" />
            <span>Alerts</span>
            <span className="ml-auto text-xs bg-red-600 px-2 py-0.5 rounded-full">3</span>
          </Link>

          <Link to="/karnovate/audit" className="flex items-center gap-3 px-4 py-2.5 text-gray-300 hover:bg-slate-700">
            <FileText className="w-5 h-5" />
            <span>Audit Logs</span>
            <div className="w-2 h-2 bg-red-500 rounded-full ml-auto"></div>
          </Link>
        </nav>
      </div>

      {/* Main Content */}
      <div className="flex-1">
        {/* Header */}
        <div className="bg-white border-b px-8 py-4">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-semibold text-gray-900">Security Alerts</h1>
              <div className="flex items-center gap-2 text-sm text-gray-500 mt-1">
                <Link to="/" className="hover:text-gray-700">Home</Link>
                <span>/</span>
                <Link to="/karnovate" className="hover:text-gray-700">IAM</Link>
                <span>/</span>
                <span className="text-gray-900">Security Alerts</span>
              </div>
            </div>
            <button className="flex items-center gap-2 px-4 py-2 bg-orange-500 text-white rounded-lg hover:bg-orange-600">
              <Download className="w-4 h-4" />
              <span>Export Report</span>
            </button>
          </div>
        </div>

        {/* Stats */}
        <div className="px-8 py-6">
          <div className="grid grid-cols-4 gap-6">
            <div className="bg-white border-2 border-red-200 rounded-lg p-6">
              <div className="flex items-center gap-3 mb-2">
                <div className="w-10 h-10 bg-red-100 rounded-lg flex items-center justify-center">
                  <AlertTriangle className="w-5 h-5 text-red-600" />
                </div>
                <div className="text-3xl font-semibold text-red-600">4</div>
              </div>
              <p className="text-sm text-gray-600">Critical Alerts</p>
            </div>

            <div className="bg-white border-2 border-orange-200 rounded-lg p-6">
              <div className="flex items-center gap-3 mb-2">
                <div className="w-10 h-10 bg-orange-100 rounded-lg flex items-center justify-center">
                  <AlertTriangle className="w-5 h-5 text-orange-600" />
                </div>
                <div className="text-3xl font-semibold text-orange-600">6</div>
              </div>
              <p className="text-sm text-gray-600">Warning Alerts</p>
            </div>

            <div className="bg-white border-2 border-blue-200 rounded-lg p-6">
              <div className="flex items-center gap-3 mb-2">
                <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
                  <svg className="w-5 h-5 text-blue-600" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd" />
                  </svg>
                </div>
                <div className="text-3xl font-semibold text-blue-600">2</div>
              </div>
              <p className="text-sm text-gray-600">Info Alerts</p>
            </div>

            <div className="bg-white border-2 border-green-200 rounded-lg p-6">
              <div className="flex items-center gap-3 mb-2">
                <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center">
                  <Check className="w-5 h-5 text-green-600" />
                </div>
                <div className="text-3xl font-semibold text-green-600">18</div>
              </div>
              <p className="text-sm text-gray-600">Resolved</p>
            </div>
          </div>
        </div>

        {/* Filter Tabs */}
        <div className="px-8 pb-4">
          <div className="flex items-center gap-2 border-b border-gray-200">
            <button className="px-4 py-2 border-b-2 border-blue-600 text-blue-600 font-medium">All Alerts</button>
            <button className="px-4 py-2 text-gray-600 hover:text-gray-900">Critical</button>
            <button className="px-4 py-2 text-gray-600 hover:text-gray-900">Warning</button>
            <button className="px-4 py-2 text-gray-600 hover:text-gray-900">Info</button>
            <button className="px-4 py-2 text-gray-600 hover:text-gray-900">Resolved</button>
          </div>
        </div>

        {/* Critical Alerts */}
        <div className="px-8 pb-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-semibold text-red-900">Critical Alerts</h2>
            <Link to="#" className="text-sm text-blue-600 hover:text-blue-700">View All</Link>
          </div>

          <div className="space-y-4">
            {alerts.map((alert) => (
              <div key={alert.id} className="bg-white border-2 border-red-200 rounded-lg p-6">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-red-100 rounded-lg flex items-center justify-center flex-shrink-0">
                    <AlertTriangle className="w-6 h-6 text-red-600" />
                  </div>

                  <div className="flex-1">
                    <div className="flex items-start justify-between mb-3">
                      <div>
                        <div className="flex items-center gap-2 mb-1">
                          <h3 className="font-semibold text-gray-900">{alert.title}</h3>
                          <span className="px-2 py-0.5 bg-red-600 text-white text-xs font-semibold rounded">CRITICAL</span>
                        </div>
                        <p className="text-sm text-gray-600">{alert.description}</p>
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-4 mb-4 p-4 bg-gray-50 rounded-lg">
                      <div>
                        <p className="text-xs text-gray-500 mb-1">Affected User</p>
                        <p className="text-sm font-medium text-gray-900">{alert.affectedUser || alert.environment}</p>
                      </div>
                      <div>
                        <p className="text-xs text-gray-500 mb-1">{alert.ipAddress ? "IP Address" : "Location"}</p>
                        <p className="text-sm font-medium text-gray-900">{alert.ipAddress || alert.location}</p>
                      </div>
                      <div>
                        <p className="text-xs text-gray-500 mb-1">Timestamp</p>
                        <p className="text-sm font-medium text-gray-900">{alert.timestamp}</p>
                      </div>
                    </div>

                    <div className="p-3 bg-blue-50 rounded-lg mb-4">
                      <p className="text-xs text-blue-900 font-medium mb-1">📌 Recommended Action</p>
                      <p className="text-sm text-blue-800">{alert.action}</p>
                    </div>

                    <div className="flex items-center gap-3">
                      <button className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 text-sm">
                        Investigate
                      </button>
                      <button className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 text-sm flex items-center gap-2">
                        <Check className="w-4 h-4" />
                        Acknowledge
                      </button>
                      <button className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 text-sm">
                        Notify User
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Warning Alerts */}
        <div className="px-8 pb-8">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-semibold text-orange-900">Warning Alerts</h2>
            <Link to="#" className="text-sm text-blue-600 hover:text-blue-700">View All</Link>
          </div>

          <div className="space-y-4">
            {warningAlerts.map((alert) => (
              <div key={alert.id} className="bg-white border-2 border-orange-200 rounded-lg p-6">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-orange-100 rounded-lg flex items-center justify-center flex-shrink-0">
                    <AlertTriangle className="w-6 h-6 text-orange-600" />
                  </div>

                  <div className="flex-1">
                    <div className="flex items-start justify-between mb-3">
                      <div>
                        <div className="flex items-center gap-2 mb-1">
                          <h3 className="font-semibold text-gray-900">{alert.title}</h3>
                          <span className="px-2 py-0.5 bg-orange-600 text-white text-xs font-semibold rounded">WARNING</span>
                        </div>
                        <p className="text-sm text-gray-600">{alert.description}</p>
                      </div>
                    </div>

                    <div className="p-3 bg-blue-50 rounded-lg mb-4">
                      <p className="text-xs text-blue-900 font-medium mb-1">📌 Recommended Action</p>
                      <p className="text-sm text-blue-800">{alert.action}</p>
                    </div>

                    <div className="flex items-center gap-3">
                      <button className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 text-sm">
                        Investigate
                      </button>
                      <button className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 text-sm flex items-center gap-2">
                        <Check className="w-4 h-4" />
                        Acknowledge
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
