import { useState } from "react";
import { Link } from "react-router";
import { Download, Bell, LogIn, UserPlus, Shield, Trash2, FileDown, Filter } from "lucide-react";

interface AuditEvent {
  id: string;
  type: string;
  title: string;
  description: string;
  user: string;
  email: string;
  time: string;
  ip: string;
  severity: "Info" | "Warning" | "Critical";
  icon: any;
  iconColor: string;
  iconBg: string;
}

export function AuditLogsTimeline() {
  const [selectedUser, setSelectedUser] = useState("");
  const [selectedAction, setSelectedAction] = useState("All Actions");
  const [selectedProduct, setSelectedProduct] = useState("All Products");
  const [dateFrom, setDateFrom] = useState("");
  const [dateTo, setDateTo] = useState("");
  const [severityInfo, setSeverityInfo] = useState(false);
  const [severityWarning, setSeverityWarning] = useState(false);
  const [severityCritical, setSeverityCritical] = useState(false);

  const events: AuditEvent[] = [
    {
      id: "1",
      type: "User Login",
      title: "User Login",
      description: "Sarah Johnson successfully logged in to IAM Admin",
      user: "Sarah Johnson",
      email: "sarah.j@acmecorp.co",
      time: "2 minutes ago",
      ip: "192.168.1.45",
      severity: "Info",
      icon: LogIn,
      iconColor: "text-green-600",
      iconBg: "bg-green-50",
    },
    {
      id: "2",
      type: "User Created",
      title: "User Created",
      description: "New user account created for Alex Rivera",
      user: "Admin",
      email: "m.chen@techstart.io",
      time: "15 minutes ago",
      ip: "10.0.1.23",
      severity: "Info",
      icon: UserPlus,
      iconColor: "text-blue-600",
      iconBg: "bg-blue-50",
    },
    {
      id: "3",
      type: "Permission Modified",
      title: "Permission Modified",
      description: "Admin permissions granted to Marcus Chen",
      user: "Super Admin",
      email: "admin@karnovate.com",
      time: "1 hour ago",
      ip: "192.168.1.100",
      severity: "Warning",
      icon: Shield,
      iconColor: "text-yellow-600",
      iconBg: "bg-yellow-50",
    },
    {
      id: "4",
      type: "User Deleted",
      title: "User Deleted",
      description: "User account removed from system",
      user: "Admin",
      email: "admin@karnovate.com",
      time: "3 hours ago",
      ip: "192.168.1.100",
      severity: "Critical",
      icon: Trash2,
      iconColor: "text-red-600",
      iconBg: "bg-red-50",
    },
  ];

  const severityCounts = {
    Info: 324,
    Warning: 56,
    Critical: 12,
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b border-gray-200 px-8 py-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-semibold text-gray-900 mb-2">Audit Logs</h1>
            <div className="flex items-center gap-2 text-sm text-gray-500">
              <Link to="/karnovate" className="hover:text-blue-600">Home</Link>
              <span>/</span>
              <span>IAM</span>
              <span>/</span>
              <span className="text-gray-900">Audit Logs</span>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <button className="p-2 relative">
              <Bell className="w-5 h-5 text-gray-600" />
              <span className="absolute top-0 right-0 w-2 h-2 bg-red-500 rounded-full"></span>
            </button>
            <button className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700">
              <Download className="w-4 h-4" />
              Export
            </button>
          </div>
        </div>
      </div>

      <div className="flex">
        {/* Filters Sidebar */}
        <div className="w-96 bg-white border-r border-gray-200 p-6">
          <div className="mb-6">
            <h3 className="font-semibold text-gray-900 mb-2">Filters</h3>
            <p className="text-sm text-gray-600">Refine your audit log search</p>
          </div>

          <div className="space-y-6">
            {/* User Filter */}
            <div>
              <label className="text-sm font-medium text-gray-900 block mb-2">User</label>
              <div className="relative">
                <input
                  type="text"
                  placeholder="Search users..."
                  value={selectedUser}
                  onChange={(e) => setSelectedUser(e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
            </div>

            {/* Action Type Filter */}
            <div>
              <label className="text-sm font-medium text-gray-900 block mb-2">Action Type</label>
              <select
                value={selectedAction}
                onChange={(e) => setSelectedAction(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option>All Actions</option>
                <option>User Login</option>
                <option>User Created</option>
                <option>Permission Modified</option>
                <option>User Deleted</option>
              </select>
            </div>

            {/* Product Filter */}
            <div>
              <label className="text-sm font-medium text-gray-900 block mb-2">Product</label>
              <select
                value={selectedProduct}
                onChange={(e) => setSelectedProduct(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option>All Products</option>
                <option>IAM System</option>
                <option>HRM Suite</option>
                <option>Analytics</option>
              </select>
            </div>

            {/* Date Range Filter */}
            <div>
              <label className="text-sm font-medium text-gray-900 block mb-2">Date Range</label>
              <div className="grid grid-cols-2 gap-2 mb-2">
                <input
                  type="text"
                  placeholder="dd-mm-yyyy"
                  value={dateFrom}
                  onChange={(e) => setDateFrom(e.target.value)}
                  className="px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
                <input
                  type="text"
                  placeholder="dd-mm-yyyy"
                  value={dateTo}
                  onChange={(e) => setDateTo(e.target.value)}
                  className="px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
              <div className="flex gap-2">
                <button className="px-3 py-1 text-xs border border-gray-300 rounded hover:bg-gray-50">Today</button>
                <button className="px-3 py-1 text-xs border border-gray-300 rounded hover:bg-gray-50">Last 7 days</button>
                <button className="px-3 py-1 text-xs border border-gray-300 rounded hover:bg-gray-50">Last 30 days</button>
              </div>
            </div>

            {/* Severity Filter */}
            <div>
              <label className="text-sm font-medium text-gray-900 block mb-3">Severity</label>
              <div className="space-y-2">
                <label className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <input
                      type="checkbox"
                      checked={severityInfo}
                      onChange={(e) => setSeverityInfo(e.target.checked)}
                      className="w-4 h-4 rounded border-gray-300"
                    />
                    <span className="text-sm text-gray-700">Info</span>
                  </div>
                  <span className="text-xs bg-blue-100 text-blue-700 px-2 py-0.5 rounded">{severityCounts.Info}</span>
                </label>
                <label className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <input
                      type="checkbox"
                      checked={severityWarning}
                      onChange={(e) => setSeverityWarning(e.target.checked)}
                      className="w-4 h-4 rounded border-gray-300"
                    />
                    <span className="text-sm text-gray-700">Warning</span>
                  </div>
                  <span className="text-xs bg-yellow-100 text-yellow-700 px-2 py-0.5 rounded">{severityCounts.Warning}</span>
                </label>
                <label className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <input
                      type="checkbox"
                      checked={severityCritical}
                      onChange={(e) => setSeverityCritical(e.target.checked)}
                      className="w-4 h-4 rounded border-gray-300"
                    />
                    <span className="text-sm text-gray-700">Critical</span>
                  </div>
                  <span className="text-xs bg-red-100 text-red-700 px-2 py-0.5 rounded">{severityCounts.Critical}</span>
                </label>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="pt-4 border-t border-gray-200">
              <button className="w-full px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 mb-2">
                Apply Filters
              </button>
              <button className="w-full px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50">
                Reset
              </button>
            </div>
          </div>
        </div>

        {/* Activity Timeline */}
        <div className="flex-1 p-8">
          <div className="mb-6 flex items-center justify-between">
            <div>
              <h2 className="text-xl font-semibold text-gray-900 mb-1">Activity Timeline</h2>
              <p className="text-sm text-gray-600">Real-time audit trail of system events</p>
            </div>
            <div className="flex items-center gap-2">
              <button className="flex items-center gap-2 px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50">
                <Download className="w-4 h-4" />
                Export CSV
              </button>
              <button className="flex items-center gap-2 px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50">
                <FileDown className="w-4 h-4" />
                Export PDF
              </button>
            </div>
          </div>

          <div className="space-y-4">
            {events.map((event) => (
              <div key={event.id} className="bg-white rounded-lg border border-gray-200 p-6">
                <div className="flex items-start gap-4">
                  <div className={`w-12 h-12 rounded-full ${event.iconBg} flex items-center justify-center flex-shrink-0`}>
                    <event.icon className={`w-6 h-6 ${event.iconColor}`} />
                  </div>
                  <div className="flex-1">
                    <div className="flex items-start justify-between mb-2">
                      <div>
                        <h3 className="font-semibold text-gray-900 mb-1">{event.title}</h3>
                        <p className="text-sm text-gray-600">{event.description}</p>
                      </div>
                      <button className="px-3 py-1 text-sm text-blue-600 bg-blue-50 rounded hover:bg-blue-100">
                        Info
                      </button>
                    </div>
                    <div className="flex items-center gap-4 text-sm text-gray-500">
                      <span className="flex items-center gap-1">
                        <span className="text-gray-400">👤</span>
                        {event.email}
                      </span>
                      <span className="flex items-center gap-1">
                        <span className="text-gray-400">🕐</span>
                        {event.time}
                      </span>
                      <span className="flex items-center gap-1">
                        <span className="text-gray-400">🌐</span>
                        {event.ip}
                      </span>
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
