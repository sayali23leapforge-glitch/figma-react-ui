import { useState } from "react";
import { Link } from "react-router";
import {
  Bell, X, Menu, AlertTriangle, UserPlus, Shield, Server, FileText, CheckCircle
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

export function NotificationsMobile() {
  const [selectedFilter, setSelectedFilter] = useState("All");
  const [notifications, setNotifications] = useState<Notification[]>([
    {
      id: "1",
      type: "Critical",
      title: "Critical: Multiple Failed Login Attempts",
      description:
        "Detected 5 failed login attempts from IP 192.168.45.120 for user sarah.j@acmecorp.com. Account temporarily locked for security.",
      time: "2 min ago",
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
      time: "2 days ago",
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
        return { bg: "bg-red-100", text: "text-red-600" };
      case "Warning":
        return { bg: "bg-yellow-100", text: "text-yellow-600" };
      case "Security":
        return { bg: "bg-purple-100", text: "text-purple-600" };
      case "Info":
        return { bg: "bg-blue-100", text: "text-blue-600" };
      case "System":
        return { bg: "bg-gray-100", text: "text-gray-600" };
      case "Policy":
        return { bg: "bg-purple-100", text: "text-purple-600" };
      default:
        return { bg: "bg-gray-100", text: "text-gray-600" };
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

          <div>
            <h1 className="text-lg font-semibold">Notifications</h1>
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

      {/* Mark All Read Button */}
      <div className="bg-white border-b px-4 py-3">
        <button
          onClick={markAllAsRead}
          className="w-full px-4 py-2.5 bg-blue-600 text-white rounded-lg hover:bg-blue-700 font-medium text-sm"
        >
          <CheckCircle className="w-4 h-4 inline-block mr-2" />
          Mark All Read
        </button>
      </div>

      {/* Filter Tabs */}
      <div className="bg-white border-b px-4 py-2 overflow-x-auto">
        <div className="flex items-center gap-2 min-w-max">
          {filterTabs.map((tab) => (
            <button
              key={tab.label}
              onClick={() => setSelectedFilter(tab.label)}
              className={`px-4 py-2 text-sm rounded-full whitespace-nowrap ${
                selectedFilter === tab.label
                  ? "bg-blue-600 text-white"
                  : "bg-gray-100 text-gray-700 hover:bg-gray-200"
              }`}
            >
              {tab.label} ({tab.count})
            </button>
          ))}
          <button className="px-4 py-2 text-sm text-red-600 hover:bg-red-50 rounded-full whitespace-nowrap">
            Clear All
          </button>
        </div>
      </div>

      {/* Breadcrumb */}
      <div className="bg-white border-b px-4 py-2">
        <div className="flex items-center gap-2 text-sm text-gray-500">
          <Link to="/karnovate" className="hover:text-gray-700">Home</Link>
          <span>/</span>
          <Link to="/karnovate/iam" className="hover:text-gray-700">IAM</Link>
          <span>/</span>
          <span className="text-gray-900">Notifications</span>
        </div>
      </div>

      {/* Notifications List */}
      <div className="flex-1 overflow-y-auto">
        {notifications.length === 0 ? (
          <div className="p-12 text-center">
            <Bell className="w-16 h-16 text-gray-400 mx-auto mb-4" />
            <p className="text-gray-500">No notifications</p>
          </div>
        ) : (
          <div className="divide-y divide-gray-200">
            {notifications.map((notification) => {
              const IconComponent = getNotificationIcon(notification.type);
              const colors = getNotificationColor(notification.type);

              return (
                <div
                  key={notification.id}
                  className={`p-4 ${!notification.read ? "bg-blue-50/30" : "bg-white"}`}
                >
                  <div className="flex items-start gap-3">
                    <div className={`w-10 h-10 ${colors.bg} rounded-lg flex items-center justify-center flex-shrink-0`}>
                      <IconComponent className={`w-5 h-5 ${colors.text}`} />
                    </div>

                    <div className="flex-1 min-w-0">
                      <div className="flex items-start justify-between gap-2 mb-2">
                        <div className="flex-1">
                          <h3 className="font-semibold text-gray-900 text-sm mb-0.5">
                            {notification.title}
                            {!notification.read && (
                              <span className="inline-block w-2 h-2 bg-blue-600 rounded-full ml-2"></span>
                            )}
                          </h3>
                        </div>
                        <button
                          onClick={() => dismissNotification(notification.id)}
                          className="p-1 hover:bg-gray-200 rounded flex-shrink-0"
                        >
                          <X className="w-4 h-4 text-gray-500" />
                        </button>
                      </div>

                      <p className="text-sm text-gray-600 mb-3 line-clamp-2">{notification.description}</p>

                      <div className="flex items-center gap-2 flex-wrap">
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
            })}
          </div>
        )}
      </div>
    </div>
  );
}
