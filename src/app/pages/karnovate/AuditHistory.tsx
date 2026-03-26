import { useState } from "react";
import { Link } from "react-router";
import { Download, RefreshCw, AlertTriangle, Shield, LogIn, Activity } from "lucide-react";

interface AuditEvent {
  id: string;
  timestamp: string;
  eventType: string;
  user: string;
  ipAddress: string;
  risk: "Critical" | "High" | "Medium" | "Low";
  details: string;
}

export function AuditHistory() {
  const [dateRange, setDateRange] = useState("Last 24 hours");
  const [eventType, setEventType] = useState("All events");
  const [riskLevel, setRiskLevel] = useState("All levels");
  const [userIp, setUserIp] = useState("");

  const events: AuditEvent[] = [
    {
      id: "1",
      timestamp: "2024-01-15 14:32:45",
      eventType: "Failed Login Attempt",
      user: "unknown@suspicious.com",
      ipAddress: "185.220.101.45",
      risk: "Critical",
      details: "Multiple failed login attempts from Russia",
    },
    {
      id: "2",
      timestamp: "2024-01-15 14:28:12",
      eventType: "User Created",
      user: "admin@company.com",
      ipAddress: "192.168.1.100",
      risk: "Low",
      details: "New user account created: john.doe@company.com",
    },
    {
      id: "3",
      timestamp: "2024-01-15 14:15:33",
      eventType: "Permission Changed",
      user: "admin@company.com",
      ipAddress: "192.168.1.100",
      risk: "High",
      details: "Elevated permissions granted to sarah.johnson@company.com",
    },
    {
      id: "4",
      timestamp: "2024-01-15 13:45:22",
      eventType: "Data Export",
      user: "manager@company.com",
      ipAddress: "10.0.1.23",
      risk: "Medium",
      details: "Exported user database (247 records)",
    },
    {
      id: "5",
      timestamp: "2024-01-15 13:20:11",
      eventType: "Login Success",
      user: "sarah.johnson@company.com",
      ipAddress: "192.168.1.45",
      risk: "Low",
      details: "Successful login from San Francisco, CA",
    },
  ];

  const stats = [
    {
      label: "Critical Events",
      value: "27",
      icon: AlertTriangle,
      color: "bg-red-50 text-red-600",
      iconBg: "bg-red-100",
    },
    {
      label: "Security Events",
      value: "156",
      icon: Shield,
      color: "bg-orange-50 text-orange-600",
      iconBg: "bg-orange-100",
    },
    {
      label: "Login Events",
      value: "1,247",
      icon: LogIn,
      color: "bg-blue-50 text-blue-600",
      iconBg: "bg-blue-100",
    },
    {
      label: "Success Rate",
      value: "98.2%",
      icon: Activity,
      color: "bg-green-50 text-green-600",
      iconBg: "bg-green-100",
    },
  ];

  const getRiskColor = (risk: string) => {
    switch (risk) {
      case "Critical": return "text-red-600 bg-red-50";
      case "High": return "text-orange-600 bg-orange-50";
      case "Medium": return "text-yellow-600 bg-yellow-50";
      case "Low": return "text-blue-600 bg-blue-50";
      default: return "text-gray-600 bg-gray-50";
    }
  };

  const getRiskIcon = (risk: string) => {
    switch (risk) {
      case "Critical": return "●●●";
      case "High": return "●●○";
      case "Medium": return "●○○";
      default: return "○○○";
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b border-gray-200 px-8 py-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-semibold text-gray-900">Audit History</h1>
            <div className="flex items-center gap-2 mt-1 text-sm text-gray-500">
              <Link to="/karnovate" className="hover:text-blue-600">Home</Link>
              <span>/</span>
              <Link to="/karnovate/security-policies-overview" className="hover:text-blue-600">Security</Link>
              <span>/</span>
              <span className="text-gray-900">Audit History</span>
            </div>
          </div>
          <button className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700">
            <Download className="w-4 h-4" />
            Export Logs
          </button>
        </div>
      </div>

      <div className="px-8 py-6">
        {/* Filters & Search */}
        <div className="bg-white rounded-lg border border-gray-200 p-6 mb-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Filters & Search</h3>
          <div className="grid grid-cols-4 gap-4 mb-4">
            <div>
              <label className="text-sm text-gray-600 mb-2 block">Date Range</label>
              <select
                value={dateRange}
                onChange={(e) => setDateRange(e.target.value)}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option>Last 24 hours</option>
                <option>Last 7 days</option>
                <option>Last 30 days</option>
                <option>Custom range</option>
              </select>
            </div>
            <div>
              <label className="text-sm text-gray-600 mb-2 block">Event Type</label>
              <select
                value={eventType}
                onChange={(e) => setEventType(e.target.value)}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option>All events</option>
                <option>Login Events</option>
                <option>User Management</option>
                <option>Permission Changes</option>
                <option>Data Access</option>
              </select>
            </div>
            <div>
              <label className="text-sm text-gray-600 mb-2 block">Risk Level</label>
              <select
                value={riskLevel}
                onChange={(e) => setRiskLevel(e.target.value)}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option>All levels</option>
                <option>Critical</option>
                <option>High</option>
                <option>Medium</option>
                <option>Low</option>
              </select>
            </div>
            <div>
              <label className="text-sm text-gray-600 mb-2 block">User/IP</label>
              <input
                type="text"
                placeholder="Search user or IP..."
                value={userIp}
                onChange={(e) => setUserIp(e.target.value)}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
          </div>
          <div className="flex gap-3">
            <button className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700">
              Apply Filters
            </button>
            <button className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50">
              Reset
            </button>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-4 gap-6 mb-6">
          {stats.map((stat, index) => (
            <div key={index} className={`rounded-lg border border-gray-200 p-6 ${stat.color}`}>
              <div className="flex items-center justify-between mb-3">
                <div className={`w-12 h-12 rounded-lg ${stat.iconBg} flex items-center justify-center`}>
                  <stat.icon className="w-6 h-6" />
                </div>
                <span className="text-sm font-medium">{stat.label}</span>
              </div>
              <div className="text-3xl font-bold">{stat.value}</div>
            </div>
          ))}
        </div>

        {/* Recent Audit Events */}
        <div className="bg-white rounded-lg border border-gray-200">
          <div className="px-6 py-4 border-b border-gray-200 flex items-center justify-between">
            <div>
              <h3 className="text-lg font-semibold text-gray-900">Recent Audit Events</h3>
              <p className="text-sm text-gray-600 mt-1">
                Showing 1-20 of 4,827 events
              </p>
            </div>
            <button className="flex items-center gap-2 px-3 py-1.5 text-blue-600 hover:bg-blue-50 rounded-lg">
              <RefreshCw className="w-4 h-4" />
              Refresh
            </button>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50 border-b border-gray-200">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Timestamp</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Event Type</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">User</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">IP Address</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Risk</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Details</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {events.map((event) => (
                  <tr key={event.id} className="hover:bg-gray-50">
                    <td className="px-6 py-4 text-sm text-gray-900 whitespace-nowrap">{event.timestamp}</td>
                    <td className="px-6 py-4">
                      <span className="text-sm font-medium text-gray-900">{event.eventType}</span>
                    </td>
                    <td className="px-6 py-4 text-sm text-gray-600">{event.user}</td>
                    <td className="px-6 py-4 text-sm text-gray-600 font-mono">{event.ipAddress}</td>
                    <td className="px-6 py-4">
                      <span className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-medium ${getRiskColor(event.risk)}`}>
                        <span className="text-xs">{getRiskIcon(event.risk)}</span>
                        {event.risk}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-sm text-gray-600 max-w-xs truncate">{event.details}</td>
                    <td className="px-6 py-4">
                      <button className="text-blue-600 hover:text-blue-700 text-sm font-medium">View</button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="px-6 py-4 border-t border-gray-200 flex items-center justify-between">
            <div className="text-sm text-gray-600">
              Showing <span className="font-medium">1-5</span> of <span className="font-medium">4,827</span> events
            </div>
            <div className="flex items-center gap-2">
              <button className="px-3 py-1 border border-gray-300 rounded hover:bg-gray-50">&lt;</button>
              <button className="px-3 py-1 bg-blue-600 text-white rounded">1</button>
              <button className="px-3 py-1 border border-gray-300 rounded hover:bg-gray-50">2</button>
              <button className="px-3 py-1 border border-gray-300 rounded hover:bg-gray-50">3</button>
              <span className="px-2 text-gray-600">...</span>
              <button className="px-3 py-1 border border-gray-300 rounded hover:bg-gray-50">250</button>
              <button className="px-3 py-1 border border-gray-300 rounded hover:bg-gray-50">&gt;</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
