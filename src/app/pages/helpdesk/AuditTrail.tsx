import { Shield, UserX, Key, FileText, AlertTriangle } from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "../../components/ui/avatar";

export function AuditTrail() {
  const auditEntries = [
    {
      id: "audit-001",
      action: "User Deletion",
      icon: UserX,
      user: "Admin User",
      userAvatar: "https://i.pravatar.cc/150?img=1",
      details: "Deleted user account: john.smith@example.com",
      riskLevel: "high",
      status: "completed",
      timestamp: "2m ago",
      ipAddress: "192.168.1.45",
    },
    {
      id: "audit-002",
      action: "Permission Change",
      icon: Key,
      user: "Sarah Wilson",
      userAvatar: "https://i.pravatar.cc/150?img=5",
      details: "Modified role permissions for Support Team",
      riskLevel: "medium",
      status: "pending",
      timestamp: "15m ago",
      ipAddress: "192.168.1.82",
    },
    {
      id: "audit-003",
      action: "Data Export",
      icon: FileText,
      user: "Mike Chen",
      userAvatar: "https://i.pravatar.cc/150?img=7",
      details: "Exported customer data (1,247 records)",
      riskLevel: "high",
      status: "completed",
      timestamp: "1h ago",
      ipAddress: "192.168.1.103",
    },
    {
      id: "audit-004",
      action: "Security Policy Update",
      icon: Shield,
      user: "Alex Morgan",
      userAvatar: "https://i.pravatar.cc/150?img=3",
      details: "Updated password complexity requirements",
      riskLevel: "low",
      status: "completed",
      timestamp: "2h ago",
      ipAddress: "192.168.1.45",
    },
    {
      id: "audit-005",
      action: "Failed Login Attempt",
      icon: AlertTriangle,
      user: "Unknown",
      userAvatar: "https://i.pravatar.cc/150?img=20",
      details: "Multiple failed login attempts detected",
      riskLevel: "high",
      status: "investigating",
      timestamp: "3h ago",
      ipAddress: "185.220.101.45",
    },
  ];

  const stats = [
    { label: "Total Events", value: "42", color: "text-red-500" },
    { label: "Pending Review", value: "12", color: "text-orange-500" },
    { label: "Completed", value: "187", color: "text-green-500" },
    { label: "Compliance Score", value: "98%", color: "text-purple-500" },
  ];

  return (
    <div className="p-6">
      <div className="mb-6">
        <h1 className="text-3xl font-bold text-gray-900">Audit Trail</h1>
        <p className="text-gray-500">Track all security and sensitive actions</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
        {stats.map((stat) => (
          <div key={stat.label} className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <p className={`text-3xl font-bold ${stat.color}`}>{stat.value}</p>
            <p className="text-sm text-gray-600 mt-1">{stat.label}</p>
          </div>
        ))}
      </div>

      {/* Audit Entries */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200">
        <div className="p-6 border-b border-gray-200 flex items-center justify-between">
          <div>
            <h2 className="text-xl font-bold text-gray-900">Recent Audit Entries</h2>
            <p className="text-sm text-gray-500 mt-1">All security-sensitive actions are logged</p>
          </div>
          <div className="flex items-center gap-2">
            <select className="px-3 py-2 border border-gray-300 rounded-lg text-sm">
              <option>All Actions</option>
              <option>User Management</option>
              <option>Data Access</option>
              <option>Security Events</option>
            </select>
            <button className="px-4 py-2 bg-blue-500 text-white rounded-lg text-sm font-medium hover:bg-blue-600">
              Export Report
            </button>
          </div>
        </div>

        <div className="divide-y divide-gray-200">
          {auditEntries.map((entry) => (
            <div key={entry.id} className="p-6 hover:bg-gray-50 transition-colors">
              <div className="flex items-start gap-4">
                {/* Icon */}
                <div className={`w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0 ${
                  entry.riskLevel === "high" ? "bg-red-100" :
                  entry.riskLevel === "medium" ? "bg-yellow-100" :
                  "bg-gray-100"
                }`}>
                  <entry.icon className={`w-5 h-5 ${
                    entry.riskLevel === "high" ? "text-red-600" :
                    entry.riskLevel === "medium" ? "text-yellow-600" :
                    "text-gray-600"
                  }`} />
                </div>

                {/* Content */}
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between mb-2">
                    <div>
                      <h3 className="font-medium text-gray-900">{entry.action}</h3>
                      <p className="text-sm text-gray-600 mt-1">{entry.details}</p>
                    </div>
                    <span className={`px-2 py-1 rounded text-xs font-medium ml-4 ${
                      entry.status === "completed" ? "bg-green-100 text-green-700" :
                      entry.status === "pending" ? "bg-orange-100 text-orange-700" :
                      "bg-red-100 text-red-700"
                    }`}>
                      {entry.status}
                    </span>
                  </div>

                  <div className="flex items-center gap-6 mt-3">
                    <div className="flex items-center gap-2">
                      <Avatar className="w-6 h-6">
                        <AvatarImage src={entry.userAvatar} />
                        <AvatarFallback>{entry.user[0]}</AvatarFallback>
                      </Avatar>
                      <span className="text-sm text-gray-600">{entry.user}</span>
                    </div>
                    
                    <span className={`px-2 py-0.5 rounded text-xs font-medium ${
                      entry.riskLevel === "high" ? "bg-red-100 text-red-700" :
                      entry.riskLevel === "medium" ? "bg-yellow-100 text-yellow-700" :
                      "bg-gray-100 text-gray-700"
                    }`}>
                      {entry.riskLevel.toUpperCase()}
                    </span>
                    
                    <span className="text-xs text-gray-500">
                      IP: {entry.ipAddress}
                    </span>
                    
                    <span className="text-xs text-gray-500">
                      {entry.timestamp}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Pagination */}
        <div className="p-4 border-t border-gray-200 flex items-center justify-between">
          <span className="text-sm text-gray-600">Showing 1-5 of 42 entries</span>
          <div className="flex items-center gap-2">
            <button className="px-3 py-1 border border-gray-300 rounded text-sm hover:bg-gray-50">
              Previous
            </button>
            <button className="px-3 py-1 bg-blue-500 text-white rounded text-sm">
              1
            </button>
            <button className="px-3 py-1 border border-gray-300 rounded text-sm hover:bg-gray-50">
              2
            </button>
            <button className="px-3 py-1 border border-gray-300 rounded text-sm hover:bg-gray-50">
              3
            </button>
            <button className="px-3 py-1 border border-gray-300 rounded text-sm hover:bg-gray-50">
              Next
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
