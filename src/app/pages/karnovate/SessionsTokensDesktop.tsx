import { useState } from "react";
import { Link } from "react-router";
import {
  Bell, User, Plus, Search, ChevronDown, Settings, Server, Shield,
  FileText, Activity, HelpCircle, Headphones, Monitor, Smartphone,
  MapPin, Clock, Key, Download, Filter, RefreshCw
} from "lucide-react";

interface Session {
  id: string;
  user: string;
  email: string;
  device: string;
  ipAddress: string;
  location: string;
  loginTime: string;
  status: "Active" | "Idle";
  avatar: string;
}

interface Token {
  id: string;
  name: string;
  tokenId: string;
  scope: string[];
  created: string;
  expires: string;
  daysRemaining: number;
  status: "Active" | "Expiring";
}

export function SessionsTokensDesktop() {
  const [activeTab, setActiveTab] = useState<"sessions" | "tokens">("sessions");
  const [selectAll, setSelectAll] = useState(false);

  const sessions: Session[] = [
    {
      id: "1",
      user: "Sarah Johnson",
      email: "sarah.johnson@company.com",
      device: "Chrome on Windows",
      ipAddress: "192.168.1.45",
      location: "San Francisco, US",
      loginTime: "2 hours ago",
      status: "Active",
      avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=40&h=40&fit=crop",
    },
    {
      id: "2",
      user: "Marcus Chen",
      email: "michael.chen@company.com",
      device: "Safari on iPhone",
      ipAddress: "10.0.13.28",
      location: "New York, US",
      loginTime: "5 hours ago",
      status: "Active",
      avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=40&h=40&fit=crop",
    },
    {
      id: "3",
      user: "Alex Rivera",
      email: "alex.r@innovate.com",
      device: "Firefox on Mac",
      ipAddress: "172.16.8.99",
      location: "Austin, US",
      loginTime: "1 day ago",
      status: "Idle",
      avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=40&h=40&fit=crop",
    },
  ];

  const tokens: Token[] = [
    {
      id: "1",
      name: "Production API Token",
      tokenId: "client_id_prod_api_ak9d8n4nZ9jfr",
      scope: ["read:users", "write:users", "admin:all"],
      created: "Dec 15, 2024",
      expires: "45 days remaining",
      daysRemaining: 45,
      status: "Active",
    },
    {
      id: "2",
      name: "Development Token",
      tokenId: "client_id_dev_api_L3B9m8k2a4wA",
      scope: ["read:users", "read:products"],
      created: "Jan 5, 2025",
      expires: "27 days remaining",
      daysRemaining: 27,
      status: "Active",
    },
    {
      id: "3",
      name: "Legacy Integration Token",
      tokenId: "client_id_legacy_8i92g-hf0m34k",
      scope: ["read:all"],
      created: "Aug 25, 2024",
      expires: "3 days remaining",
      daysRemaining: 3,
      status: "Expiring",
    },
  ];

  return (
    <div className="flex min-h-screen bg-gray-50">
      {/* Sidebar */}
      <div className="w-64 bg-slate-800 text-white flex flex-col">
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

        <div className="p-4 border-b border-slate-700">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 bg-orange-500 rounded-full flex items-center justify-center">
              <span className="text-sm">IA</span>
            </div>
            <div className="flex-1">
              <p className="text-sm font-medium">IAM Admin</p>
              <p className="text-xs text-gray-400">Identity & Access</p>
            </div>
            <ChevronDown className="w-4 h-4" />
          </div>
        </div>

        <nav className="flex-1 py-4">
          <Link to="/karnovate" className="flex items-center gap-3 px-4 py-2.5 text-gray-300 hover:bg-slate-700">
            <Activity className="w-5 h-5" />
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
            <User className="w-5 h-5" />
            <span>Users</span>
            <span className="ml-auto text-xs bg-gray-700 px-2 py-0.5 rounded-full">247</span>
          </Link>

          <div className="mt-6 px-4 text-xs font-semibold text-gray-500 mb-2">SECURITY</div>

          <Link to="/karnovate/security" className="flex items-center gap-3 px-4 py-2.5 text-gray-300 hover:bg-slate-700">
            <Shield className="w-5 h-5" />
            <span>Security Policies</span>
            <span className="ml-auto">⚠️</span>
          </Link>

          <Link to="/karnovate/sessions-tokens" className="flex items-center gap-3 px-4 py-2.5 bg-slate-700 text-white border-l-4 border-orange-500">
            <Key className="w-5 h-5" />
            <span>Sessions & Tokens</span>
          </Link>

          <Link to="/karnovate/audit" className="flex items-center gap-3 px-4 py-2.5 text-gray-300 hover:bg-slate-700">
            <FileText className="w-5 h-5" />
            <span>Audit Logs</span>
            <div className="w-2 h-2 bg-red-500 rounded-full ml-auto"></div>
          </Link>

          <div className="mt-6 px-4 text-xs font-semibold text-gray-500 mb-2">ANALYTICS</div>

          <Link to="/karnovate/reports" className="flex items-center gap-3 px-4 py-2.5 text-gray-300 hover:bg-slate-700">
            <FileText className="w-5 h-5" />
            <span>Reports</span>
          </Link>

          <Link to="/karnovate/alerts" className="flex items-center gap-3 px-4 py-2.5 text-gray-300 hover:bg-slate-700">
            <Bell className="w-5 h-5" />
            <span>Alerts</span>
            <span className="ml-auto text-xs bg-red-600 px-2 py-0.5 rounded-full">3</span>
          </Link>
        </nav>

        <div className="border-t border-slate-700 py-4">
          <Link to="/help" className="flex items-center gap-3 px-4 py-2.5 text-gray-300 hover:bg-slate-700">
            <HelpCircle className="w-5 h-5" />
            <span>Help Center</span>
          </Link>
        </div>

        <div className="p-4 border-t border-slate-700">
          <div className="flex items-center gap-3">
            <img
              src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=40&h=40&fit=crop"
              alt="User"
              className="w-10 h-10 rounded-full"
            />
            <div className="flex-1">
              <p className="text-sm font-medium">Michael Chen</p>
              <p className="text-xs text-gray-400">Super Admin</p>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1">
        {/* Header */}
        <div className="bg-white border-b px-8 py-4">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h1 className="text-2xl font-semibold text-gray-900">Sessions & Tokens</h1>
              <div className="flex items-center gap-2 text-sm text-gray-500 mt-1">
                <Link to="/" className="hover:text-gray-700">Home</Link>
                <span>/</span>
                <Link to="/karnovate" className="hover:text-gray-700">IAM</Link>
                <span>/</span>
                <span className="text-gray-900">Sessions & Tokens</span>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <button className="p-2 hover:bg-gray-100 rounded-lg relative">
                <Bell className="w-5 h-5 text-gray-600" />
                <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full"></span>
              </button>
              <button className="flex items-center gap-2 px-4 py-2 bg-orange-500 text-white rounded-lg hover:bg-orange-600">
                <Plus className="w-4 h-4" />
                <span>Bulk Revoke</span>
              </button>
            </div>
          </div>

          {/* Auto Refresh Banner */}
          <div className="flex items-center gap-2 text-sm text-green-700 bg-green-50 px-4 py-2 rounded-lg">
            <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
            <span>Live monitoring · Auto refresh every 30s</span>
          </div>
        </div>

        {/* Content */}
        <div className="p-8">
          {/* Active Sessions Section */}
          <div className="bg-white rounded-lg border border-gray-200 mb-6">
            <div className="px-6 py-4 border-b border-gray-200 flex items-center justify-between">
              <div>
                <h2 className="font-semibold text-gray-900">Active Sessions</h2>
                <p className="text-sm text-gray-500 mt-0.5">Monitor and manage user sessions across all tenants</p>
              </div>
              <div className="flex items-center gap-3">
                <label className="flex items-center gap-2 text-sm text-gray-700">
                  <input
                    type="checkbox"
                    checked={selectAll}
                    onChange={(e) => setSelectAll(e.target.checked)}
                    className="w-4 h-4 text-blue-600 rounded"
                  />
                  Select All
                </label>
                <button className="flex items-center gap-2 px-3 py-1.5 text-sm border border-gray-300 rounded-lg hover:bg-gray-50">
                  <Filter className="w-4 h-4" />
                  Filter
                </button>
                <button className="flex items-center gap-2 px-3 py-1.5 text-sm border border-gray-300 rounded-lg hover:bg-gray-50">
                  <Download className="w-4 h-4" />
                  Export
                </button>
              </div>
            </div>

            {/* Table */}
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="bg-gray-50 border-b border-gray-200">
                    <th className="px-6 py-3 text-left">
                      <input type="checkbox" className="w-4 h-4 text-blue-600 rounded" />
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">
                      User
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">
                      Device
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">
                      IP Address
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">
                      Location
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">
                      Login Time
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">
                      Status
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">
                      Actions
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                  {sessions.map((session) => (
                    <tr key={session.id} className="hover:bg-gray-50">
                      <td className="px-6 py-4">
                        <input type="checkbox" className="w-4 h-4 text-blue-600 rounded" />
                      </td>
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-3">
                          <img src={session.avatar} alt={session.user} className="w-8 h-8 rounded-full" />
                          <div>
                            <div className="font-medium text-gray-900">{session.user}</div>
                            <div className="text-sm text-gray-500">{session.email}</div>
                          </div>
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-2 text-sm text-gray-700">
                          {session.device.includes("iPhone") ? (
                            <Smartphone className="w-4 h-4" />
                          ) : (
                            <Monitor className="w-4 h-4" />
                          )}
                          <span>{session.device}</span>
                        </div>
                      </td>
                      <td className="px-6 py-4 text-sm text-gray-700">{session.ipAddress}</td>
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-2 text-sm text-gray-700">
                          <MapPin className="w-4 h-4" />
                          <span>{session.location}</span>
                        </div>
                      </td>
                      <td className="px-6 py-4 text-sm text-gray-700">{session.loginTime}</td>
                      <td className="px-6 py-4">
                        <span
                          className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                            session.status === "Active"
                              ? "bg-green-100 text-green-700"
                              : "bg-yellow-100 text-yellow-700"
                          }`}
                        >
                          {session.status}
                        </span>
                      </td>
                      <td className="px-6 py-4">
                        <button className="text-sm text-red-600 hover:text-red-700 font-medium">Revoke</button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* API Tokens Section */}
          <div className="bg-white rounded-lg border border-gray-200">
            <div className="px-6 py-4 border-b border-gray-200">
              <h2 className="font-semibold text-gray-900">API Tokens</h2>
              <p className="text-sm text-gray-500 mt-0.5">Manage OAuth tokens and API access credentials</p>
            </div>

            <div className="p-6 space-y-4">
              {tokens.map((token) => (
                <div
                  key={token.id}
                  className={`border rounded-lg p-6 ${
                    token.status === "Expiring" ? "border-orange-200 bg-orange-50/50" : "border-gray-200"
                  }`}
                >
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-2">
                        <h3 className="font-semibold text-gray-900">{token.name}</h3>
                        {token.status === "Expiring" && (
                          <span className="px-2 py-0.5 bg-orange-100 text-orange-700 text-xs rounded">
                            Expiring Soon
                          </span>
                        )}
                        {token.scope.includes("admin:all") && (
                          <span className="px-2 py-0.5 bg-blue-100 text-blue-700 text-xs rounded">OAuth 2.0</span>
                        )}
                      </div>
                      <p className="text-sm text-gray-600 font-mono">{token.tokenId}</p>
                    </div>
                    <button className="text-sm text-red-600 hover:text-red-700 font-medium">Revoke</button>
                  </div>

                  <div className="mb-4">
                    <p className="text-xs text-gray-500 mb-2">
                      Scope: <span className="text-gray-700">{token.scope.join(" | ")}</span>
                    </p>
                  </div>

                  <div className="flex items-center justify-between text-sm">
                    <div className="text-gray-600">
                      Created: <span className="font-medium text-gray-900">{token.created}</span>
                    </div>
                    <div className="text-right">
                      <div
                        className={`font-medium ${token.status === "Expiring" ? "text-orange-600" : "text-gray-900"}`}
                      >
                        {token.expires}
                      </div>
                      <div className="w-48 bg-gray-200 rounded-full h-1.5 mt-2">
                        <div
                          className={`h-1.5 rounded-full ${
                            token.daysRemaining > 30
                              ? "bg-green-500"
                              : token.daysRemaining > 7
                              ? "bg-blue-500"
                              : "bg-orange-500"
                          }`}
                          style={{ width: `${(token.daysRemaining / 90) * 100}%` }}
                        ></div>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
