import { useState } from "react";
import { Link } from "react-router";
import { Users, Clock, AlertTriangle, Smartphone, Search, Download, Settings as SettingsIcon, Eye, XCircle } from "lucide-react";

interface Session {
  id: string;
  user: {
    name: string;
    email: string;
    avatar: string;
  };
  device: {
    name: string;
    type: "Desktop" | "Mobile";
    os: string;
    icon: string;
  };
  location: {
    city: string;
    country: string;
    ip: string;
  };
  started: string;
  duration: string;
  status: "Active" | "Suspicious";
}

export function ViewSessionsMain() {
  const [showAlert, setShowAlert] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");
  const [sessionFilter, setSessionFilter] = useState("All Sessions");
  const [deviceFilter, setDeviceFilter] = useState("All Devices");

  const sessions: Session[] = [
    {
      id: "1",
      user: {
        name: "Sarah Johnson",
        email: "sarah.johnson@company.com",
        avatar: "https://i.pravatar.cc/150?img=1",
      },
      device: {
        name: "Chrome 120",
        type: "Desktop",
        os: "Windows 11",
        icon: "💻",
      },
      location: {
        city: "New York",
        country: "US",
        ip: "192.168.1.45",
      },
      started: "2 hours ago",
      duration: "2h 15m",
      status: "Active",
    },
    {
      id: "2",
      user: {
        name: "Michael Chen",
        email: "m.chen@company.com",
        avatar: "https://i.pravatar.cc/150?img=12",
      },
      device: {
        name: "Safari",
        type: "Mobile",
        os: "iOS 17.2",
        icon: "📱",
      },
      location: {
        city: "San Francisco",
        country: "US",
        ip: "10.0.1.23",
      },
      started: "45 minutes ago",
      duration: "45m",
      status: "Active",
    },
    {
      id: "3",
      user: {
        name: "Emma Davis",
        email: "emma.d@company.com",
        avatar: "https://i.pravatar.cc/150?img=5",
      },
      device: {
        name: "Firefox 121",
        type: "Desktop",
        os: "macOS 14",
        icon: "💻",
      },
      location: {
        city: "London",
        country: "UK",
        ip: "172.16.0.89",
      },
      started: "3 hours ago",
      duration: "3h 22m",
      status: "Active",
    },
    {
      id: "4",
      user: {
        name: "James Wilson",
        email: "j.wilson@company.com",
        avatar: "https://i.pravatar.cc/150?img=13",
      },
      device: {
        name: "Chrome",
        type: "Mobile",
        os: "Android 14",
        icon: "📱",
      },
      location: {
        city: "Toronto",
        country: "CA",
        ip: "198.51.100.42",
      },
      started: "1 hour ago",
      duration: "1h 08m",
      status: "Active",
    },
    {
      id: "5",
      user: {
        name: "Lisa Anderson",
        email: "l.anderson@company.com",
        avatar: "https://i.pravatar.cc/150?img=9",
      },
      device: {
        name: "Edge 120",
        type: "Desktop",
        os: "Windows 11",
        icon: "💻",
      },
      location: {
        city: "Sydney",
        country: "AU",
        ip: "203.0.113.15",
      },
      started: "5 hours ago",
      duration: "5h 34m",
      status: "Active",
    },
  ];

  const stats = [
    {
      label: "Active Sessions",
      value: "1,246",
      badge: "Live",
      badgeColor: "bg-green-100 text-green-700",
      icon: Users,
      iconBg: "bg-green-50",
      iconColor: "text-green-600",
    },
    {
      label: "Avg. Duration",
      value: "4.2h",
      badge: "24h",
      badgeColor: "bg-blue-100 text-blue-700",
      icon: Clock,
      iconBg: "bg-blue-50",
      iconColor: "text-blue-600",
    },
    {
      label: "Suspicious Sessions",
      value: "22",
      badge: "Alert",
      badgeColor: "bg-red-100 text-red-700",
      icon: AlertTriangle,
      iconBg: "bg-red-50",
      iconColor: "text-red-600",
    },
    {
      label: "Mobile Sessions",
      value: "67%",
      badge: "Mobile",
      badgeColor: "bg-purple-100 text-purple-700",
      icon: Smartphone,
      iconBg: "bg-purple-50",
      iconColor: "text-purple-600",
    },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b border-gray-200 px-8 py-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-semibold text-gray-900">View Sessions</h1>
            <div className="flex items-center gap-2 mt-1 text-sm text-gray-500">
              <Link to="/karnovate" className="hover:text-blue-600">Home</Link>
              <span>/</span>
              <Link to="/karnovate/security-policies-overview" className="hover:text-blue-600">Security</Link>
              <span>/</span>
              <span className="text-gray-900">Sessions</span>
            </div>
          </div>
          <button className="flex items-center gap-2 px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700">
            <XCircle className="w-4 h-4" />
            Revoke Session
          </button>
        </div>
      </div>

      <div className="px-8 py-6">
        {/* Stats */}
        <div className="grid grid-cols-4 gap-6 mb-6">
          {stats.map((stat, index) => (
            <div key={index} className="bg-white rounded-lg border border-gray-200 p-6">
              <div className="flex items-center justify-between mb-3">
                <div className={`w-12 h-12 rounded-lg ${stat.iconBg} flex items-center justify-center`}>
                  <stat.icon className={`w-6 h-6 ${stat.iconColor}`} />
                </div>
                <span className={`px-2.5 py-0.5 rounded-full text-xs font-medium ${stat.badgeColor}`}>
                  {stat.badge}
                </span>
              </div>
              <div className="text-3xl font-bold text-gray-900 mb-1">{stat.value}</div>
              <div className="text-sm text-gray-600">{stat.label}</div>
            </div>
          ))}
        </div>

        {/* Alert */}
        {showAlert && (
          <div className="bg-red-50 border border-red-200 rounded-lg p-4 mb-6 flex items-start justify-between">
            <div className="flex items-start gap-3">
              <div className="w-10 h-10 bg-red-100 rounded-lg flex items-center justify-center flex-shrink-0">
                <AlertTriangle className="w-5 h-5 text-red-600" />
              </div>
              <div>
                <h4 className="font-semibold text-red-900 mb-1">Session Revoked Successfully</h4>
                <p className="text-sm text-red-700">
                  User "Unknown User" session from Russia has been terminated and access revoked.
                </p>
              </div>
            </div>
            <button onClick={() => setShowAlert(false)} className="text-red-600 hover:text-red-700">
              <XCircle className="w-5 h-5" />
            </button>
          </div>
        )}

        {/* Search and Filters */}
        <div className="bg-white rounded-lg border border-gray-200 p-4 mb-6">
          <div className="flex items-center gap-4">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
              <input
                type="text"
                placeholder="Search sessions..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
            <select
              value={sessionFilter}
              onChange={(e) => setSessionFilter(e.target.value)}
              className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option>All Sessions</option>
              <option>Active</option>
              <option>Suspicious</option>
            </select>
            <select
              value={deviceFilter}
              onChange={(e) => setDeviceFilter(e.target.value)}
              className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option>All Devices</option>
              <option>Desktop</option>
              <option>Mobile</option>
            </select>
            <button className="p-2 border border-gray-300 rounded-lg hover:bg-gray-50">
              <SettingsIcon className="w-5 h-5 text-gray-600" />
            </button>
          </div>
        </div>

        {/* Active Sessions */}
        <div className="bg-white rounded-lg border border-gray-200">
          <div className="px-6 py-4 border-b border-gray-200 flex items-center justify-between">
            <h3 className="text-lg font-semibold text-gray-900">Active Sessions</h3>
            <div className="flex items-center gap-3">
              <button className="p-2 hover:bg-gray-100 rounded-lg" title="Download">
                <Download className="w-5 h-5 text-gray-600" />
              </button>
              <button className="p-2 hover:bg-gray-100 rounded-lg" title="Settings">
                <SettingsIcon className="w-5 h-5 text-gray-600" />
              </button>
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50 border-b border-gray-200">
                <tr>
                  <th className="px-6 py-3 text-left">
                    <input type="checkbox" className="w-4 h-4 rounded border-gray-300" />
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">User</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Device</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Location</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Started</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Duration</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {sessions.map((session) => (
                  <tr key={session.id} className="hover:bg-gray-50">
                    <td className="px-6 py-4">
                      <input type="checkbox" className="w-4 h-4 rounded border-gray-300" />
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        <img src={session.user.avatar} alt={session.user.name} className="w-10 h-10 rounded-full" />
                        <div>
                          <div className="font-medium text-gray-900">{session.user.name}</div>
                          <div className="text-sm text-gray-500">{session.user.email}</div>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-2">
                        <span className="text-2xl">{session.device.icon}</span>
                        <div>
                          <div className="text-sm font-medium text-gray-900">{session.device.name}</div>
                          <div className="text-xs text-gray-500">{session.device.type === "Desktop" ? "💻" : "📱"} {session.device.os}</div>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="text-sm text-gray-900">{session.location.city}, {session.location.country}</div>
                      <div className="text-xs text-gray-500 font-mono">{session.location.ip}</div>
                    </td>
                    <td className="px-6 py-4 text-sm text-gray-600">{session.started}</td>
                    <td className="px-6 py-4 text-sm font-medium text-gray-900">{session.duration}</td>
                    <td className="px-6 py-4">
                      <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                        session.status === "Active" ? "bg-green-100 text-green-700" : "bg-red-100 text-red-700"
                      }`}>
                        {session.status}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-2">
                        <button className="p-1 hover:bg-blue-50 text-blue-600 rounded" title="View">
                          <Eye className="w-4 h-4" />
                        </button>
                        <button className="p-1 hover:bg-red-50 text-red-600 rounded" title="Revoke">
                          <XCircle className="w-4 h-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="px-6 py-4 border-t border-gray-200 flex items-center justify-between">
            <div className="text-sm text-gray-600">
              Showing <span className="font-medium">1-5</span> of <span className="font-medium">1,246</span> sessions
            </div>
            <div className="flex items-center gap-2">
              <button className="px-3 py-1 border border-gray-300 rounded hover:bg-gray-50">&lt;</button>
              <button className="px-3 py-1 bg-blue-600 text-white rounded">1</button>
              <button className="px-3 py-1 border border-gray-300 rounded hover:bg-gray-50">2</button>
              <button className="px-3 py-1 border border-gray-300 rounded hover:bg-gray-50">3</button>
              <span className="px-2 text-gray-600">...</span>
              <button className="px-3 py-1 border border-gray-300 rounded hover:bg-gray-50">25</button>
              <button className="px-3 py-1 border border-gray-300 rounded hover:bg-gray-50">&gt;</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
