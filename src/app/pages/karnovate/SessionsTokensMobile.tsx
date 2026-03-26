import { useState } from "react";
import { Menu, Download, Filter, Monitor, Smartphone, MapPin, Clock, Key, RefreshCw } from "lucide-react";

interface Session {
  id: string;
  user: string;
  email: string;
  device: string;
  location: string;
  ip: string;
  lastActive: string;
  status: "Active" | "Idle";
}

interface Token {
  id: string;
  name: string;
  tokenId: string;
  scope: string[];
  created: string;
  expires: string;
  daysLeft: number;
  status: "Active" | "Expiring" | "Expired";
}

export function SessionsTokensMobile() {
  const [activeTab, setActiveTab] = useState("sessions");
  const [showFilter, setShowFilter] = useState(false);

  const sessions: Session[] = [
    {
      id: "1",
      user: "Sarah Johnson",
      email: "sarah.j@acmecorp.co",
      device: "Chrome on Mac",
      location: "San Francisco, US",
      ip: "192.168.1.45",
      lastActive: "2 hours ago",
      status: "Active",
    },
    {
      id: "2",
      user: "Marcus Chen",
      email: "m.chen@techstart.i",
      device: "Safari on iPhone",
      location: "New York, US",
      ip: "10.0.13.28",
      lastActive: "5 hours ago",
      status: "Active",
    },
    {
      id: "3",
      user: "Alex Rivera",
      email: "alex.r@innovate.co",
      device: "Firefox on Mac",
      location: "Austin, US",
      ip: "172.46.8.99",
      lastActive: "1 day ago",
      status: "Idle",
    },
  ];

  const tokens: Token[] = [
    {
      id: "1",
      name: "Production API Token",
      tokenId: "prms_ak_M3i2knZ7dq9d",
      scope: ["read:users", "write:users", "admin:all"],
      created: "Dec 15, 2024",
      expires: "legacy_60h9h9xfb1",
      daysLeft: 45,
      status: "Active",
    },
    {
      id: "2",
      name: "Development Token",
      tokenId: "dev_api_7h3nr8m5r2wA",
      scope: ["read:users", "read:product"],
      created: "Jan 5, 2025",
      expires: "legacy_9rk2m2m2q3",
      daysLeft: 27,
      status: "Active",
    },
    {
      id: "3",
      name: "Legacy Token",
      tokenId: "legacy_8i92gh9xfb1o",
      scope: ["read:all"],
      created: "Nov 20, 2024",
      expires: "legacy_60h9h9xfb1",
      daysLeft: 3,
      status: "Expiring",
    },
  ];

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      {/* Header */}
      <div className="bg-slate-800 text-white">
        <div className="px-4 py-3 flex items-center justify-between">
          <button className="p-2 hover:bg-slate-700 rounded-lg">
            <Menu className="w-6 h-6" />
          </button>

          <h1 className="text-lg font-semibold">Sessions & Token</h1>

          <div className="flex items-center gap-2">
            <button className="p-2 hover:bg-slate-700 rounded-lg">
              <Filter className="w-5 h-5" />
            </button>
            <button className="p-2 hover:bg-slate-700 rounded-lg">
              <Download className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Auto Refresh Banner */}
        <div className="bg-blue-900/50 border-t border-blue-800 px-4 py-2 flex items-center gap-2 text-sm">
          <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
          <span className="text-blue-100">Live monitoring · Auto refresh 30</span>
        </div>
      </div>

      {/* Tabs */}
      <div className="bg-white border-b flex">
        <button
          onClick={() => setActiveTab("sessions")}
          className={`flex-1 px-4 py-3 text-sm font-medium border-b-2 ${
            activeTab === "sessions"
              ? "border-blue-600 text-blue-600"
              : "border-transparent text-gray-600"
          }`}
        >
          Active Session
        </button>
        <button
          onClick={() => setActiveTab("tokens")}
          className={`flex-1 px-4 py-3 text-sm font-medium border-b-2 ${
            activeTab === "tokens"
              ? "border-blue-600 text-blue-600"
              : "border-transparent text-gray-600"
          }`}
        >
          API Token
        </button>
      </div>

      {/* Content */}
      <div className="flex-1 overflow-y-auto p-4">
        {activeTab === "sessions" ? (
          <div className="space-y-3">
            <div className="bg-white rounded-lg p-3 mb-3">
              <p className="text-xs text-gray-500 mb-1">Monitor and manage user session</p>
              <p className="text-sm font-medium text-gray-900">
                {sessions.filter((s) => s.status === "Active").length} active session
              </p>
            </div>

            {sessions.map((session) => (
              <div key={session.id} className="bg-white border border-gray-200 rounded-lg p-4">
                <div className="flex items-start gap-3 mb-3">
                  <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${
                    session.status === "Active" ? "bg-green-100" : "bg-yellow-100"
                  }`}>
                    {session.device.includes("iPhone") ? (
                      <Smartphone className={`w-5 h-5 ${session.status === "Active" ? "text-green-600" : "text-yellow-600"}`} />
                    ) : (
                      <Monitor className={`w-5 h-5 ${session.status === "Active" ? "text-green-600" : "text-yellow-600"}`} />
                    )}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between mb-1">
                      <h3 className="font-semibold text-gray-900 text-sm">{session.user}</h3>
                      <span className={`px-2 py-0.5 text-xs rounded ${
                        session.status === "Active"
                          ? "bg-green-100 text-green-700"
                          : "bg-yellow-100 text-yellow-700"
                      }`}>
                        {session.status}
                      </span>
                    </div>
                    <p className="text-xs text-gray-500 truncate">{session.email}</p>
                  </div>
                </div>

                <div className="space-y-2 mb-3">
                  <div className="flex items-center gap-2 text-xs text-gray-600">
                    <Monitor className="w-3.5 h-3.5 flex-shrink-0" />
                    <span>{session.device}</span>
                  </div>
                  <div className="flex items-center gap-2 text-xs text-gray-600">
                    <MapPin className="w-3.5 h-3.5 flex-shrink-0" />
                    <span>{session.location}</span>
                  </div>
                  <div className="flex items-center gap-2 text-xs text-gray-600">
                    <svg className="w-3.5 h-3.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9m9 9c1.657 0 3-4.03 3-9s-1.343-9-3-9m0 18c-1.657 0-3-4.03-3-9s1.343-9 3-9m-9 9a9 9 0 019-9" />
                    </svg>
                    <span>{session.ip}</span>
                  </div>
                  <div className="flex items-center gap-2 text-xs text-gray-600">
                    <Clock className="w-3.5 h-3.5 flex-shrink-0" />
                    <span>{session.lastActive}</span>
                  </div>
                </div>

                <button className="w-full px-4 py-2 bg-red-50 text-red-600 text-sm rounded-lg hover:bg-red-100 font-medium">
                  Revoke Session
                </button>
              </div>
            ))}
          </div>
        ) : (
          <div className="space-y-3">
            <div className="bg-white rounded-lg p-3 mb-3">
              <p className="text-xs text-gray-500 mb-1">Manage OAuth tokens and API credential</p>
              <p className="text-sm font-medium text-gray-900">
                {tokens.filter((t) => t.status === "Active").length} active token
              </p>
            </div>

            {tokens.map((token) => (
              <div key={token.id} className="bg-white border border-gray-200 rounded-lg p-4">
                <div className="flex items-start gap-3 mb-3">
                  <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${
                    token.status === "Active"
                      ? "bg-blue-100"
                      : token.status === "Expiring"
                      ? "bg-orange-100"
                      : "bg-red-100"
                  }`}>
                    <Key className={`w-5 h-5 ${
                      token.status === "Active"
                        ? "text-blue-600"
                        : token.status === "Expiring"
                        ? "text-orange-600"
                        : "text-red-600"
                    }`} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between mb-1">
                      <h3 className="font-semibold text-gray-900 text-sm">{token.name}</h3>
                      {token.status === "Expiring" && (
                        <span className="px-2 py-0.5 text-xs bg-orange-100 text-orange-700 rounded">
                          API Key
                        </span>
                      )}
                    </div>
                    <p className="text-xs text-gray-500 font-mono truncate">{token.tokenId}</p>
                  </div>
                </div>

                <div className="mb-3">
                  <p className="text-xs text-gray-500 mb-2">Scope: {token.scope.join(" | ")}</p>
                </div>

                <div className="bg-gray-50 rounded-lg p-3 mb-3">
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-xs text-gray-600">Created:</span>
                    <span className="text-xs font-medium text-gray-900">{token.created}</span>
                  </div>
                  {token.status === "Active" && (
                    <div className="mt-2">
                      <div className="flex items-center justify-between mb-1">
                        <span className="text-xs text-gray-600">Expires in:</span>
                        <span className="text-xs font-medium text-gray-900">{token.daysLeft} days</span>
                      </div>
                      <div className="w-full bg-gray-200 rounded-full h-1.5 mt-2">
                        <div
                          className={`h-1.5 rounded-full ${
                            token.daysLeft > 30 ? "bg-green-500" : token.daysLeft > 7 ? "bg-blue-500" : "bg-orange-500"
                          }`}
                          style={{ width: `${(token.daysLeft / 90) * 100}%` }}
                        ></div>
                      </div>
                    </div>
                  )}
                  {token.status === "Expiring" && (
                    <div className="mt-2">
                      <div className="flex items-center justify-between mb-1">
                        <span className="text-xs text-orange-600 font-medium">⚠ Expires soon:</span>
                        <span className="text-xs font-semibold text-orange-600">{token.daysLeft} days left</span>
                      </div>
                      <div className="w-full bg-orange-200 rounded-full h-1.5 mt-2">
                        <div className="bg-orange-600 h-1.5 rounded-full" style={{ width: `${(token.daysLeft / 90) * 100}%` }}></div>
                      </div>
                    </div>
                  )}
                </div>

                <button className="w-full px-4 py-2 bg-red-50 text-red-600 text-sm rounded-lg hover:bg-red-100 font-medium">
                  Revoke Token
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
