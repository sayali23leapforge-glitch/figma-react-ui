import { useState } from "react";
import { Link } from "react-router";
import {
  Menu, Bell, User as UserIcon, Download, Search, X, Filter,
  LogIn, UserPlus, ShieldAlert, Trash2, Mail
} from "lucide-react";

interface AuditEvent {
  id: string;
  type: string;
  title: string;
  description: string;
  user: string;
  email: string;
  timestamp: string;
  severity: "Info" | "Warning" | "Critical";
  icon: "login" | "user" | "shield" | "trash";
  metadata?: {
    ip?: string;
    targetEmail?: string;
  };
}

export function AuditLogMobile() {
  const [showFilters, setShowFilters] = useState(false);
  const [userSearch, setUserSearch] = useState("");
  const [actionType, setActionType] = useState("All Actions");
  const [product, setProduct] = useState("All Products");
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");
  const [selectedSeverities, setSelectedSeverities] = useState({
    info: true,
    warning: true,
    critical: true,
  });

  const auditEvents: AuditEvent[] = [
    {
      id: "1",
      type: "User Login",
      title: "User Login",
      description: "Sarah Johnson logged in to IAM Admin",
      user: "Sarah Johnson",
      email: "sarah.j@acmecorp.com",
      timestamp: "2 minutes ago",
      severity: "Info",
      icon: "login",
      metadata: {
        ip: "192.168.1.45",
      },
    },
    {
      id: "2",
      type: "User Created",
      title: "User Created",
      description: "New user account created for Alex Rivera",
      user: "Marcus Chen",
      email: "m.chen@techstart.io",
      timestamp: "15 minutes ago",
      severity: "Info",
      icon: "user",
      metadata: {
        targetEmail: "alex@innovate.com",
      },
    },
    {
      id: "3",
      type: "Permission Modified",
      title: "Permission Modified",
      description: "Admin permissions granted to Marcus Chen",
      user: "Super Admin",
      email: "admin@karnovate.com",
      timestamp: "1 hour ago",
      severity: "Warning",
      icon: "shield",
    },
    {
      id: "4",
      type: "User Deleted",
      title: "User Deleted",
      description: "User account removed from system",
      user: "Admin User",
      email: "admin@karnovate.com",
      timestamp: "3 hours ago",
      severity: "Critical",
      icon: "trash",
      metadata: {
        targetEmail: "old.user@example.co",
      },
    },
  ];

  const toggleSeverity = (severity: keyof typeof selectedSeverities) => {
    setSelectedSeverities((prev) => ({ ...prev, [severity]: !prev[severity] }));
  };

  const getIconComponent = (icon: string) => {
    switch (icon) {
      case "login":
        return LogIn;
      case "user":
        return UserPlus;
      case "shield":
        return ShieldAlert;
      case "trash":
        return Trash2;
      default:
        return UserIcon;
    }
  };

  const getIconBgColor = (severity: string) => {
    switch (severity) {
      case "Info":
        return "bg-green-100";
      case "Warning":
        return "bg-yellow-100";
      case "Critical":
        return "bg-red-100";
      default:
        return "bg-gray-100";
    }
  };

  const getIconColor = (severity: string) => {
    switch (severity) {
      case "Info":
        return "text-green-600";
      case "Warning":
        return "text-yellow-600";
      case "Critical":
        return "text-red-600";
      default:
        return "text-gray-600";
    }
  };

  const getSeverityBadge = (severity: string) => {
    switch (severity) {
      case "Info":
        return "bg-blue-100 text-blue-700";
      case "Warning":
        return "bg-yellow-100 text-yellow-700";
      case "Critical":
        return "bg-red-100 text-red-700";
      default:
        return "bg-gray-100 text-gray-700";
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      {/* Header */}
      <div className="bg-slate-800 text-white">
        <div className="px-4 py-3 flex items-center justify-between">
          <button className="p-2 hover:bg-slate-700 rounded-lg">
            <Menu className="w-6 h-6" />
          </button>

          <div className="flex items-center gap-3">
            <div className="w-8 h-8 bg-orange-500 rounded-lg flex items-center justify-center">
              <span className="font-semibold">K</span>
            </div>
            <span className="font-semibold">Karnovate</span>
          </div>

          <div className="flex items-center gap-2">
            <button className="p-2 hover:bg-slate-700 rounded-lg relative">
              <Bell className="w-5 h-5" />
              <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full"></span>
            </button>
            <button className="p-2 hover:bg-slate-700 rounded-lg">
              <img
                src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop"
                alt="User"
                className="w-6 h-6 rounded-full"
              />
            </button>
          </div>
        </div>
      </div>

      {/* Page Title */}
      <div className="bg-white border-b px-4 py-4">
        <h1 className="text-xl font-semibold text-gray-900">Audit Log</h1>
        <div className="flex items-center gap-2 text-sm text-gray-500 mt-1">
          <Link to="/karnovate" className="hover:text-gray-700">Home</Link>
          <span>•</span>
          <Link to="/karnovate/iam" className="hover:text-gray-700">IAM</Link>
          <span>•</span>
          <span className="text-gray-900">Audit Logs</span>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 flex flex-col">
        {/* Action Bar */}
        <div className="bg-white border-b px-4 py-3 flex items-center justify-between">
          <div>
            <h2 className="font-semibold text-gray-900">Activity Timeline</h2>
            <p className="text-xs text-gray-500 mt-0.5">Real-time audit trail</p>
          </div>
          <div className="flex items-center gap-2">
            <button 
              onClick={() => setShowFilters(true)}
              className="p-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
            >
              <Filter className="w-5 h-5" />
            </button>
            <button className="p-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700">
              <Download className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Timeline Events */}
        <div className="flex-1 overflow-y-auto p-4 space-y-3">
          {auditEvents.map((event) => {
            const IconComponent = getIconComponent(event.icon);
            return (
              <div key={event.id} className="bg-white border border-gray-200 rounded-lg p-4">
                <div className="flex items-start gap-3">
                  <div className={`w-10 h-10 ${getIconBgColor(event.severity)} rounded-lg flex items-center justify-center flex-shrink-0`}>
                    <IconComponent className={`w-5 h-5 ${getIconColor(event.severity)}`} />
                  </div>

                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-2 mb-2">
                      <h3 className="font-semibold text-gray-900 text-sm">{event.title}</h3>
                      <button className="px-2 py-1 bg-blue-50 text-blue-600 text-xs rounded hover:bg-blue-100 flex-shrink-0">
                        Info
                      </button>
                    </div>

                    <p className="text-sm text-gray-600 mb-3">{event.description}</p>

                    <div className="space-y-1.5 text-xs text-gray-500">
                      <div className="flex items-center gap-1.5">
                        <UserIcon className="w-3.5 h-3.5 flex-shrink-0" />
                        <span className="truncate">{event.email}</span>
                      </div>

                      <div className="flex items-center gap-1.5">
                        <svg className="w-3.5 h-3.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                        </svg>
                        <span>{event.timestamp}</span>
                      </div>

                      {event.metadata?.ip && (
                        <div className="flex items-center gap-1.5">
                          <svg className="w-3.5 h-3.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9m9 9c1.657 0 3-4.03 3-9s-1.343-9-3-9m0 18c-1.657 0-3-4.03-3-9s1.343-9 3-9m-9 9a9 9 0 019-9" />
                          </svg>
                          <span>{event.metadata.ip}</span>
                        </div>
                      )}

                      {event.metadata?.targetEmail && (
                        <div className="flex items-center gap-1.5">
                          <Mail className="w-3.5 h-3.5 flex-shrink-0" />
                          <span className="truncate">{event.metadata.targetEmail}</span>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Filters Drawer */}
      {showFilters && (
        <div className="fixed inset-0 bg-black/50 z-50 flex justify-end">
          <div className="w-full max-w-sm bg-white h-full flex flex-col animate-in slide-in-from-right">
            {/* Filter Header */}
            <div className="bg-slate-800 text-white px-4 py-4 flex items-center justify-between">
              <h2 className="font-semibold">Filters</h2>
              <button 
                onClick={() => setShowFilters(false)}
                className="p-1 hover:bg-slate-700 rounded"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Filter Content */}
            <div className="flex-1 overflow-y-auto p-4 space-y-6">
              {/* User Search */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">User</label>
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                  <input
                    type="text"
                    placeholder="Search users..."
                    value={userSearch}
                    onChange={(e) => setUserSearch(e.target.value)}
                    className="w-full pl-10 pr-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>
              </div>

              {/* Action Type */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Action Type</label>
                <select
                  value={actionType}
                  onChange={(e) => setActionType(e.target.value)}
                  className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  <option>All Actions</option>
                  <option>User Login</option>
                  <option>User Created</option>
                  <option>User Deleted</option>
                  <option>Permission Modified</option>
                </select>
              </div>

              {/* Product */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Product</label>
                <select
                  value={product}
                  onChange={(e) => setProduct(e.target.value)}
                  className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  <option>All Products</option>
                  <option>IAM Admin</option>
                  <option>HelpDesk Pro</option>
                  <option>Analytics Platform</option>
                </select>
              </div>

              {/* Date Range */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Date Range</label>
                <div className="space-y-3">
                  <input
                    type="text"
                    placeholder="dd-mm-yyyy"
                    value={startDate}
                    onChange={(e) => setStartDate(e.target.value)}
                    className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                  <input
                    type="text"
                    placeholder="dd-mm-yyyy"
                    value={endDate}
                    onChange={(e) => setEndDate(e.target.value)}
                    className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>
                <div className="flex items-center gap-2 mt-3">
                  <button className="px-3 py-1.5 text-sm bg-blue-50 text-blue-600 rounded hover:bg-blue-100">
                    Today
                  </button>
                  <button className="px-3 py-1.5 text-sm text-gray-600 hover:bg-gray-50 rounded">
                    7 days
                  </button>
                  <button className="px-3 py-1.5 text-sm text-gray-600 hover:bg-gray-50 rounded">
                    30 days
                  </button>
                </div>
              </div>

              {/* Severity */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Severity</label>
                <div className="space-y-2">
                  <label className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <input
                        type="checkbox"
                        checked={selectedSeverities.info}
                        onChange={() => toggleSeverity("info")}
                        className="w-4 h-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
                      />
                      <span className="text-sm text-gray-700">Info</span>
                    </div>
                    <span className="text-xs bg-blue-100 text-blue-700 px-2 py-0.5 rounded">324</span>
                  </label>

                  <label className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <input
                        type="checkbox"
                        checked={selectedSeverities.warning}
                        onChange={() => toggleSeverity("warning")}
                        className="w-4 h-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
                      />
                      <span className="text-sm text-gray-700">Warning</span>
                    </div>
                    <span className="text-xs bg-yellow-100 text-yellow-700 px-2 py-0.5 rounded">56</span>
                  </label>

                  <label className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <input
                        type="checkbox"
                        checked={selectedSeverities.critical}
                        onChange={() => toggleSeverity("critical")}
                        className="w-4 h-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
                      />
                      <span className="text-sm text-gray-700">Critical</span>
                    </div>
                    <span className="text-xs bg-red-100 text-red-700 px-2 py-0.5 rounded">12</span>
                  </label>
                </div>
              </div>
            </div>

            {/* Filter Actions */}
            <div className="p-4 border-t bg-white space-y-2">
              <button 
                onClick={() => setShowFilters(false)}
                className="w-full px-4 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 font-medium"
              >
                Apply Filters
              </button>
              <button className="w-full px-4 py-3 text-gray-700 hover:bg-gray-100 rounded-lg">
                Reset
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
