import { useState } from "react";
import { Link } from "react-router";
import {
  Bell, X, Settings, ChevronDown, AlertTriangle, UserPlus, Shield,
  Server, FileText, Key, Menu, User
} from "lucide-react";

interface Notification {
  id: string;
  type: "Critical" | "Warning" | "Info" | "System" | "Security" | "Policy";
  title: string;
  description: string;
  time: string;
  read: boolean;
  tags: string[];
}

export function NotificationsPage() {
  const [selectedFilter, setSelectedFilter] = useState("All");
  const [notifications, setNotifications] = useState<Notification[]>([
    {
      id: "1",
      type: "Critical",
      title: "Critical: Multiple Failed Login Attempts",
      description:
        "Detected 5 failed login attempts from IP 192.168.45.120 for user sarah.j@acmecorp.com. Account temporarily locked for security.",
      time: "2 minutes ago",
      read: false,
      tags: ["Critical", "Security"],
    },
    {
      id: "2",
      type: "Warning",
      title: "Security Policy Update Required",
      description:
        "Your organization's password policy needs to be updated to meet new compliance requirements. Action required by Jan 15, 2025.",
      time: "1 hour ago",
      read: false,
      tags: ["Warning", "Policy"],
    },
    {
      id: "3",
      type: "Info",
      title: "New User Added to Your Team",
      description:
        "Alex Rivera has been added to the Engineering team with Developer role permissions by Michael Chen.",
      time: "3 hours ago",
      read: false,
      tags: ["Info", "System"],
    },
    {
      id: "4",
      type: "System",
      title: "System Maintenance Scheduled",
      description:
        "Planned maintenance window on Jan 12, 2025 from 2:00 AM to 4:00 AM EST. Services may be temporarily unavailable.",
      time: "Yesterday",
      read: true,
      tags: ["Info", "System"],
    },
    {
      id: "5",
      type: "Security",
      title: "API Token Expiring Soon",
      description:
        "Your API access token for Analytics Platform will expire in 7 days. Please generate a new token to maintain access.",
      time: "3 days ago",
      read: true,
      tags: ["Info", "Security"],
    },
    {
      id: "6",
      type: "Info",
      title: "Compliance Report Generated",
      description:
        "Monthly security compliance report for December 2024 is now available for download and review.",
      time: "3 days ago",
      read: true,
      tags: ["Info", "System"],
    },
  ]);

  const filterTabs = [
    { label: "All", count: 24 },
    { label: "Security", count: 8 },
    { label: "System", count: 12 },
    { label: "Policy", count: 4 },
  ];

  const markAllAsRead = () => {
    setNotifications(notifications.map((n) => ({ ...n, read: true })));
  };

  const clearAll = () => {
    setNotifications([]);
  };

  const dismissNotification = (id: string) => {
    setNotifications(notifications.filter((n) => n.id !== id));
  };

  const getNotificationIcon = (type: string) => {
    switch (type) {
      case "Critical":
      case "Warning":
        return AlertTriangle;
      case "Security":
        return Shield;
      case "Info":
        return UserPlus;
      case "System":
        return Server;
      case "Policy":
        return FileText;
      default:
        return Bell;
    }
  };

  const getNotificationColor = (type: string) => {
    switch (type) {
      case "Critical":
        return { bg: "bg-red-100", text: "text-red-600", border: "border-red-200" };
      case "Warning":
        return { bg: "bg-yellow-100", text: "text-yellow-600", border: "border-yellow-200" };
      case "Security":
        return { bg: "bg-purple-100", text: "text-purple-600", border: "border-purple-200" };
      case "Info":
        return { bg: "bg-blue-100", text: "text-blue-600", border: "border-blue-200" };
      case "System":
        return { bg: "bg-gray-100", text: "text-gray-600", border: "border-gray-200" };
      case "Policy":
        return { bg: "bg-purple-100", text: "text-purple-600", border: "border-purple-200" };
      default:
        return { bg: "bg-gray-100", text: "text-gray-600", border: "border-gray-200" };
    }
  };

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
            <User className="w-5 h-5" />
            <span>Users</span>
            <span className="ml-auto text-xs bg-gray-700 px-2 py-0.5 rounded-full">247</span>
          </Link>

          <div className="mt-6 px-4 text-xs font-semibold text-gray-500 mb-2">SECURITY</div>

          <Link to="/karnovate/security" className="flex items-center gap-3 px-4 py-2.5 text-gray-300 hover:bg-slate-700">
            <Shield className="w-5 h-5" />
            <span>Security Policies</span>
          </Link>

          <Link to="/karnovate/audit" className="flex items-center gap-3 px-4 py-2.5 bg-slate-700 text-white border-l-4 border-orange-500">
            <Bell className="w-5 h-5" />
            <span>Audit Logs</span>
            <div className="w-2 h-2 bg-red-500 rounded-full ml-auto"></div>
          </Link>

          <div className="mt-6 px-4 text-xs font-semibold text-gray-500 mb-2">ANALYTICS</div>

          <Link to="/karnovate/alerts" className="flex items-center gap-3 px-4 py-2.5 text-gray-300 hover:bg-slate-700">
            <Bell className="w-5 h-5" />
            <span>Alerts</span>
            <span className="ml-auto text-xs bg-red-600 px-2 py-0.5 rounded-full">3</span>
          </Link>
        </nav>

        <div className="p-4 border-t border-slate-700">
          <div className="flex items-center gap-3">
            <img
              src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop"
              alt="User"
              className="w-10 h-10 rounded-full"
            />
            <div className="flex-1">
              <p className="text-sm font-medium">Michael Chen</p>
              <p className="text-xs text-gray-400">Super Admin</p>
            </div>
            <button className="p-1 hover:bg-slate-700 rounded">
              <Settings className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1">
        <div className="bg-white border-b px-8 py-4">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-semibold text-gray-900">Notifications</h1>
              <div className="flex items-center gap-2 text-sm text-gray-500 mt-1">
                <Link to="/karnovate" className="hover:text-gray-700">Home</Link>
                <span>/</span>
                <Link to="/karnovate/iam" className="hover:text-gray-700">IAM</Link>
                <span>/</span>
                <span className="text-gray-900">Notifications</span>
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
              <button
                onClick={markAllAsRead}
                className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
              >
                <span>Mark All Read</span>
              </button>
            </div>
          </div>
        </div>

        <div className="p-8">
          {/* Filter Tabs */}
          <div className="bg-white border border-gray-200 rounded-lg mb-6">
            <div className="flex items-center border-b border-gray-200 p-4">
              {filterTabs.map((tab) => (
                <button
                  key={tab.label}
                  onClick={() => setSelectedFilter(tab.label)}
                  className={`px-4 py-2 text-sm font-medium border-b-2 -mb-px ${
                    selectedFilter === tab.label
                      ? "border-blue-600 text-blue-600"
                      : "border-transparent text-gray-600 hover:text-gray-900"
                  }`}
                >
                  {tab.label} ({tab.count})
                </button>
              ))}
              <button
                onClick={clearAll}
                className="ml-auto flex items-center gap-2 text-sm text-red-600 hover:text-red-700"
              >
                <X className="w-4 h-4" />
                <span>Clear All</span>
              </button>
            </div>

            {/* Notifications List */}
            <div className="divide-y divide-gray-100">
              {notifications.length === 0 ? (
                <div className="p-12 text-center">
                  <Bell className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                  <p className="text-gray-500">No notifications</p>
                </div>
              ) : (
                notifications.map((notification) => {
                  const IconComponent = getNotificationIcon(notification.type);
                  const colors = getNotificationColor(notification.type);

                  return (
                    <div
                      key={notification.id}
                      className={`p-6 hover:bg-gray-50 transition-colors ${
                        !notification.read ? "bg-blue-50/30" : ""
                      }`}
                    >
                      <div className="flex items-start gap-4">
                        <div className={`w-12 h-12 ${colors.bg} rounded-lg flex items-center justify-center flex-shrink-0`}>
                          <IconComponent className={`w-6 h-6 ${colors.text}`} />
                        </div>

                        <div className="flex-1 min-w-0">
                          <div className="flex items-start justify-between gap-4 mb-2">
                            <div>
                              <h3 className="font-semibold text-gray-900">{notification.title}</h3>
                              {!notification.read && (
                                <span className="inline-block w-2 h-2 bg-blue-600 rounded-full ml-2"></span>
                              )}
                            </div>
                            <button
                              onClick={() => dismissNotification(notification.id)}
                              className="p-1 hover:bg-gray-200 rounded"
                            >
                              <X className="w-4 h-4 text-gray-500" />
                            </button>
                          </div>

                          <p className="text-sm text-gray-600 mb-3">{notification.description}</p>

                          <div className="flex items-center gap-3">
                            <span className="text-xs text-gray-500">{notification.time}</span>
                            {notification.tags.map((tag) => (
                              <span
                                key={tag}
                                className={`text-xs px-2 py-0.5 rounded ${
                                  tag === "Critical"
                                    ? "bg-red-100 text-red-700"
                                    : tag === "Warning"
                                    ? "bg-yellow-100 text-yellow-700"
                                    : tag === "Security"
                                    ? "bg-purple-100 text-purple-700"
                                    : tag === "Policy"
                                    ? "bg-purple-100 text-purple-700"
                                    : "bg-gray-100 text-gray-700"
                                }`}
                              >
                                {tag}
                              </span>
                            ))}
                          </div>
                        </div>
                      </div>
                    </div>
                  );
                })
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
