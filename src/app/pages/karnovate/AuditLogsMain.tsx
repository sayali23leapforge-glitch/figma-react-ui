import { useState } from "react";
import { Link } from "react-router";
import {
  Settings, Mail, Webhook, Key, Palette, Server, ChevronDown,
  HelpCircle, FileText, Headphones, Search, Download,
  Bell, User, LogIn, UserPlus, ShieldAlert, Trash2, Filter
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

export function AuditLogsMain() {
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
      description: "Sarah Johnson successfully logged in to IAM Admin",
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
        targetEmail: "alex.r@innovate.com",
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
        return User;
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

  return (
    <div className="flex min-h-screen bg-gray-50">
      {/* Sidebar */}
      <div className="w-64 bg-slate-800 text-white flex flex-col">
        {/* Header */}
        <div className="p-4 border-b border-slate-700">
          <div className="flex items-center gap-2 mb-4">
            <div className="w-10 h-10 bg-orange-500 rounded-lg flex items-center justify-center">
              <span className="text-xl">K</span>
            </div>
            <div>
              <h1 className="font-semibold">Karnovate</h1>
              <p className="text-xs text-gray-400">Enterprise Suite</p>
            </div>
          </div>

          <div className="flex items-center gap-2 px-3 py-2 bg-green-500/20 rounded-md">
            <div className="w-2 h-2 bg-green-500 rounded-full"></div>
            <span className="text-sm text-green-400">Production</span>
          </div>
        </div>

        {/* User Section */}
        <div className="p-4 border-b border-slate-700">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 bg-orange-500 rounded-full flex items-center justify-center">
              <span className="text-sm">IA</span>
            </div>
            <div className="flex-1">
              <p className="text-sm font-medium">IAM Admin</p>
              <p className="text-xs text-gray-400">Identity & Access</p>
            </div>
            <ChevronDown className="w-4 h-4 text-gray-400" />
          </div>
        </div>

        {/* Navigation */}
        <nav className="flex-1 py-4">
          <Link to="/karnovate" className="flex items-center gap-3 px-4 py-2.5 text-gray-300 hover:bg-slate-700">
            <Settings className="w-5 h-5" />
            <span>Dashboard</span>
            <span className="ml-auto text-xs bg-blue-600 px-2 py-0.5 rounded-full">12</span>
          </Link>

          <div className="mt-6 px-4 text-xs font-semibold text-gray-500 mb-2">CORE MANAGEMENT</div>

          <Link to="/karnovate/tenants" className="flex items-center gap-3 px-4 py-2.5 text-gray-300 hover:bg-slate-700">
            <Server className="w-5 h-5" />
            <span>Tenants</span>
            <span className="ml-auto text-xs bg-gray-700 px-2 py-0.5 rounded-full">8</span>
          </Link>

          <Link to="/karnovate/users" className="flex items-center gap-3 px-4 py-2.5 text-gray-300 hover:bg-slate-700">
            <Settings className="w-5 h-5" />
            <span>Users</span>
            <span className="ml-auto text-xs bg-gray-700 px-2 py-0.5 rounded-full">247</span>
          </Link>

          <div className="mt-6 px-4 text-xs font-semibold text-gray-500 mb-2">SECURITY</div>

          <Link to="/karnovate/security/policies" className="flex items-center gap-3 px-4 py-2.5 text-gray-300 hover:bg-slate-700">
            <Settings className="w-5 h-5" />
            <span>Security Policies</span>
          </Link>

          <Link to="/karnovate/security/sessions" className="flex items-center gap-3 px-4 py-2.5 text-gray-300 hover:bg-slate-700">
            <Settings className="w-5 h-5" />
            <span>Sessions & Tokens</span>
          </Link>

          <Link to="/karnovate/audit-logs" className="flex items-center gap-3 px-4 py-2.5 bg-slate-700 text-white border-l-4 border-orange-500">
            <Settings className="w-5 h-5" />
            <span>Audit Logs</span>
            <div className="w-2 h-2 bg-red-500 rounded-full ml-auto"></div>
          </Link>

          <div className="mt-6 px-4 text-xs font-semibold text-gray-500 mb-2">ANALYTICS</div>

          <Link to="/karnovate/reports" className="flex items-center gap-3 px-4 py-2.5 text-gray-300 hover:bg-slate-700">
            <Settings className="w-5 h-5" />
            <span>Reports</span>
          </Link>

          <Link to="/karnovate/alerts" className="flex items-center gap-3 px-4 py-2.5 text-gray-300 hover:bg-slate-700">
            <Settings className="w-5 h-5" />
            <span>Alerts</span>
            <span className="ml-auto text-xs bg-red-600 px-2 py-0.5 rounded-full">3</span>
          </Link>

          <Link to="/karnovate/settings" className="flex items-center gap-3 px-4 py-2.5 text-gray-300 hover:bg-slate-700">
            <Settings className="w-5 h-5" />
            <span>Advanced Settings</span>
          </Link>
        </nav>

        {/* Footer Links */}
        <div className="border-t border-slate-700 py-4">
          <Link to="/help" className="flex items-center gap-3 px-4 py-2.5 text-gray-300 hover:bg-slate-700">
            <HelpCircle className="w-5 h-5" />
            <span>Help Center</span>
          </Link>
          <Link to="/docs" className="flex items-center gap-3 px-4 py-2.5 text-gray-300 hover:bg-slate-700">
            <FileText className="w-5 h-5" />
            <span>Documentation</span>
          </Link>
          <Link to="/support" className="flex items-center gap-3 px-4 py-2.5 text-gray-300 hover:bg-slate-700">
            <Headphones className="w-5 h-5" />
            <span>Support</span>
          </Link>
        </div>

        {/* User Profile */}
        <div className="p-4 border-t border-slate-700">
          <div className="flex items-center gap-3">
            <img
              src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop"
              alt="Michael Chen"
              className="w-10 h-10 rounded-full"
            />
            <div className="flex-1">
              <p className="text-sm font-medium">Michael Chen</p>
              <p className="text-xs text-gray-400">Super Admin</p>
            </div>
            <button className="p-1 hover:bg-slate-700 rounded">
              <Settings className="w-4 h-4 text-gray-400" />
            </button>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 flex flex-col">
        {/* Top Bar */}
        <div className="bg-white border-b px-8 py-4 flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-semibold text-gray-900">Audit Logs</h1>
            <div className="flex items-center gap-2 text-sm text-gray-500 mt-1">
              <Link to="/karnovate" className="hover:text-gray-700">Home</Link>
              <span>/</span>
              <Link to="/karnovate/iam" className="hover:text-gray-700">IAM</Link>
              <span>/</span>
              <span className="text-gray-900">Audit Logs</span>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <button className="p-2 hover:bg-gray-100 rounded-lg relative">
              <Bell className="w-5 h-5 text-gray-600" />
              <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full"></span>
            </button>
            <button className="p-2 hover:bg-gray-100 rounded-lg">
              <User className="w-5 h-5 text-gray-600" />
            </button>
            <button className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700">
              <Download className="w-4 h-4" />
              <span>Export</span>
            </button>
          </div>
        </div>

        {/* Content */}
        <div className="flex flex-1">
          {/* Left Panel - Filters */}
          <div className="w-96 bg-white border-r p-6">
            <div className="mb-6">
              <h2 className="text-sm font-semibold text-gray-900 mb-1">Filters</h2>
              <p className="text-sm text-gray-500">Refine your audit log search</p>
            </div>

            <div className="space-y-6">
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
                    className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>
              </div>

              {/* Action Type */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Action Type</label>
                <select
                  value={actionType}
                  onChange={(e) => setActionType(e.target.value)}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  <option>All Actions</option>
                  <option>User Login</option>
                  <option>User Created</option>
                  <option>User Deleted</option>
                  <option>Permission Modified</option>
                  <option>Session Terminated</option>
                </select>
              </div>

              {/* Product */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Product</label>
                <select
                  value={product}
                  onChange={(e) => setProduct(e.target.value)}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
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
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                  <input
                    type="text"
                    placeholder="dd-mm-yyyy"
                    value={endDate}
                    onChange={(e) => setEndDate(e.target.value)}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>
                <div className="flex items-center gap-2 mt-3">
                  <button className="px-3 py-1.5 text-sm bg-blue-50 text-blue-600 rounded hover:bg-blue-100">
                    Today
                  </button>
                  <button className="px-3 py-1.5 text-sm text-gray-600 hover:bg-gray-50 rounded">
                    Last 7 days
                  </button>
                  <button className="px-3 py-1.5 text-sm text-gray-600 hover:bg-gray-50 rounded">
                    Last 30 days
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

            {/* Action Buttons */}
            <div className="mt-8 flex gap-3">
              <button className="flex-1 px-4 py-2.5 bg-blue-600 text-white rounded-lg hover:bg-blue-700">
                Apply Filters
              </button>
              <button className="px-4 py-2.5 text-gray-700 hover:bg-gray-100 rounded-lg">
                Reset
              </button>
            </div>
          </div>

          {/* Right Panel - Activity Timeline */}
          <div className="flex-1 p-8">
            <div className="mb-6 flex items-center justify-between">
              <div>
                <h2 className="text-xl font-semibold text-gray-900">Activity Timeline</h2>
                <p className="text-sm text-gray-500 mt-1">Real-time audit trail of system events</p>
              </div>
              <div className="flex items-center gap-3">
                <button className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 text-sm">
                  Export CSV
                </button>
                <button className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 text-sm">
                  Export PDF
                </button>
              </div>
            </div>

            {/* Timeline Events */}
            <div className="space-y-4">
              {auditEvents.map((event) => {
                const IconComponent = getIconComponent(event.icon);
                return (
                  <div key={event.id} className="bg-white border border-gray-200 rounded-lg p-6 hover:shadow-md transition-shadow">
                    <div className="flex items-start gap-4">
                      <div className={`w-12 h-12 ${getIconBgColor(event.severity)} rounded-lg flex items-center justify-center flex-shrink-0`}>
                        <IconComponent className={`w-6 h-6 ${getIconColor(event.severity)}`} />
                      </div>

                      <div className="flex-1">
                        <div className="flex items-start justify-between mb-2">
                          <div>
                            <h3 className="font-semibold text-gray-900">{event.title}</h3>
                            <p className="text-sm text-gray-600 mt-1">{event.description}</p>
                          </div>
                          <button className="px-3 py-1.5 bg-blue-50 text-blue-600 text-sm rounded hover:bg-blue-100">
                            Info
                          </button>
                        </div>

                        <div className="flex items-center gap-4 text-sm text-gray-500">
                          <div className="flex items-center gap-1.5">
                            <User className="w-4 h-4" />
                            <span>{event.email}</span>
                          </div>
                          <div className="flex items-center gap-1.5">
                            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                            </svg>
                            <span>{event.timestamp}</span>
                          </div>
                          {event.metadata?.ip && (
                            <div className="flex items-center gap-1.5">
                              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9m9 9c1.657 0 3-4.03 3-9s-1.343-9-3-9m0 18c-1.657 0-3-4.03-3-9s1.343-9 3-9m-9 9a9 9 0 019-9" />
                              </svg>
                              <span>{event.metadata.ip}</span>
                            </div>
                          )}
                          {event.metadata?.targetEmail && (
                            <div className="flex items-center gap-1.5">
                              <Mail className="w-4 h-4" />
                              <span>{event.metadata.targetEmail}</span>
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
        </div>
      </div>
    </div>
  );
}
