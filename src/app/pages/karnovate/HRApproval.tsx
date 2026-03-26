import { CheckCircle, Filter, Download, Calendar, X, Eye } from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "../../components/ui/avatar";

export function HRApproval() {
  const stats = [
    { label: "Pending Approvals", value: "21", change: "-2 from yesterday", icon: "⏳", color: "bg-orange-100 text-orange-700" },
    { label: "Approved This Week", value: "158", change: "+2 today", icon: "✅", color: "bg-green-100 text-green-700" },
    { label: "Rejected This Week", value: "8", change: "No change", icon: "❌", color: "bg-red-100 text-red-700" },
    { label: "Days to Approve", value: "2.3", change: "-0.2 Improvement", icon: "👥", color: "bg-blue-100 text-blue-700" },
  ];

  const pendingRequests = [
    {
      id: 1,
      employee: {
        name: "Sarah Johnson",
        role: "Marketing Manager",
        avatar: "https://i.pravatar.cc/150?img=5",
      },
      leaveType: "Annual Leave",
      duration: "Dec 20 - Dec 27, 2024",
      days: 7,
      priority: "high",
      status: "pending",
    },
    {
      id: 2,
      employee: {
        name: "David Lee",
        role: "Software Engineer",
        avatar: "https://i.pravatar.cc/150?img=13",
      },
      leaveType: "Sick Leave",
      duration: "Dec 18 - Dec 19, 2024",
      days: 2,
      priority: "med",
      status: "approved",
      synced: true,
    },
    {
      id: 3,
      employee: {
        name: "Emma Wilson",
        role: "Product Designer",
        avatar: "https://i.pravatar.cc/150?img=9",
      },
      leaveType: "Casual Leave",
      duration: "Dec 22, 2024",
      days: 1,
      priority: "low",
      status: "pending",
    },
    {
      id: 4,
      employee: {
        name: "James Brown",
        role: "Sales Executive",
        avatar: "https://i.pravatar.cc/150?img=14",
      },
      leaveType: "Maternity",
      duration: "Jan 5 - Mar 31, 2025",
      days: 85,
      priority: "high",
      status: "approved",
      synced: true,
    },
    {
      id: 5,
      employee: {
        name: "Robert Martinez",
        role: "Data Analyst",
        avatar: "https://i.pravatar.cc/150?img=7",
      },
      leaveType: "Annual Leave",
      duration: "Dec 24 - Dec 26, 2024",
      days: 3,
      priority: "med",
      status: "pending",
    },
  ];

  return (
    <div className="p-6">
      {/* Notification Banner */}
      <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-6 flex items-center justify-between">
        <div className="flex items-start gap-3">
          <Calendar className="w-5 h-5 text-blue-600 mt-0.5" />
          <div>
            <h3 className="font-bold text-gray-900 mb-1">Calendar Integration Updated</h3>
            <p className="text-sm text-gray-700 mb-2">
              All approved leave requests have been automatically synced to the company calendar. Team members will receive updated availability notifications.
            </p>
            <div className="flex items-center gap-4 text-sm">
              <span className="text-green-600 font-medium">✓ 2 new approvals synced</span>
              <span className="text-blue-600">🔄 Last sync: 2 minutes ago</span>
            </div>
          </div>
        </div>
        <button className="text-gray-400 hover:text-gray-600">
          <X className="w-5 h-5" />
        </button>
      </div>

      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">HR Approval Dashboard</h1>
          <nav className="flex items-center gap-2 text-sm text-gray-500 mt-2">
            <span>Home</span>
            <span>/</span>
            <span>HRM</span>
            <span>/</span>
            <span className="text-gray-900">HR Approval</span>
          </nav>
        </div>
        <div className="flex gap-2">
          <span className="px-3 py-1 bg-green-100 text-green-700 rounded-full text-sm font-medium flex items-center gap-1">
            ● Calendar Updated
          </span>
          <button className="px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600">
            + Review Request
          </button>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
        {stats.map((stat) => (
          <div key={stat.label} className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <div className="flex items-center justify-between mb-4">
              <div className={`${stat.color} px-3 py-2 rounded-lg text-2xl`}>
                {stat.icon}
              </div>
              <span className={`text-xs font-medium px-2 py-1 rounded ${
                stat.change.includes("-2") || stat.change.includes("Improvement") ? "bg-green-100 text-green-700" :
                stat.change.includes("+") ? "bg-blue-100 text-blue-700" :
                "bg-gray-100 text-gray-700"
              }`}>
                {stat.change}
              </span>
            </div>
            <p className="text-3xl font-bold text-gray-900">{stat.value}</p>
            <p className="text-sm text-gray-600 mt-1">{stat.label}</p>
          </div>
        ))}
      </div>

      {/* Quick Actions */}
      <div className="grid grid-cols-4 gap-4 mb-6">
        {[
          { icon: "✅", label: "Bulk Approve", color: "bg-green-50 hover:bg-green-100 border-green-200" },
          { icon: "🔽", label: "Filter Requests", color: "bg-blue-50 hover:bg-blue-100 border-blue-200" },
          { icon: "⬇️", label: "Export Report", color: "bg-purple-50 hover:bg-purple-100 border-purple-200" },
          { icon: "🗓️", label: "Sync Calendar", color: "bg-orange-50 hover:bg-orange-100 border-orange-200" },
        ].map((action) => (
          <button
            key={action.label}
            className={`${action.color} border rounded-lg p-4 flex flex-col items-center gap-2 transition-colors`}
          >
            <span className="text-3xl">{action.icon}</span>
            <span className="text-sm font-medium text-gray-900">{action.label}</span>
          </button>
        ))}
      </div>

      {/* Approval Table */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200">
        <div className="p-6 border-b border-gray-200 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Calendar className="w-5 h-5 text-gray-600" />
            <span className="font-bold text-gray-900">December 19, 2024</span>
            <span className="px-2 py-1 bg-green-100 text-green-700 rounded text-xs font-medium">
              Calendar synced
            </span>
          </div>
          <div className="flex gap-2">
            <button className="px-3 py-1 border border-gray-300 rounded text-sm hover:bg-gray-50">All</button>
            <button className="px-3 py-1 border border-gray-300 rounded text-sm hover:bg-gray-50">Pending</button>
            <button className="px-3 py-1 border border-gray-300 rounded text-sm hover:bg-gray-50">Approved</button>
            <button className="px-3 py-1 border border-gray-300 rounded text-sm hover:bg-gray-50">Rejected</button>
            <button className="px-3 py-1 border border-gray-300 rounded text-sm hover:bg-gray-50 flex items-center gap-1">
              <Filter className="w-4 h-4" />
              Filter
            </button>
            <button className="px-3 py-1 border border-gray-300 rounded text-sm hover:bg-gray-50">🔍 Search</button>
          </div>
        </div>

        <div className="p-6">
          <h2 className="font-bold text-gray-900 mb-4">Pending Approval Requests</h2>
          
          <table className="w-full">
            <thead className="bg-gray-50 border-b border-gray-200">
              <tr>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Employee</th>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Leave Type</th>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Duration</th>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Days</th>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Priority</th>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Status</th>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {pendingRequests.map((request) => (
                <tr key={request.id} className="hover:bg-gray-50">
                  <td className="px-4 py-4">
                    <div className="flex items-center gap-3">
                      <Avatar>
                        <AvatarImage src={request.employee.avatar} />
                        <AvatarFallback>{request.employee.name[0]}</AvatarFallback>
                      </Avatar>
                      <div>
                        <p className="font-medium text-gray-900">{request.employee.name}</p>
                        <p className="text-sm text-gray-500">{request.employee.role}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-4 py-4">
                    <span className={`px-2 py-1 rounded text-xs font-medium ${
                      request.leaveType === "Annual Leave" ? "bg-blue-100 text-blue-700" :
                      request.leaveType === "Sick Leave" ? "bg-red-100 text-red-700" :
                      request.leaveType === "Casual Leave" ? "bg-green-100 text-green-700" :
                      "bg-purple-100 text-purple-700"
                    }`}>
                      {request.leaveType}
                    </span>
                  </td>
                  <td className="px-4 py-4 text-sm text-gray-900">{request.duration}</td>
                  <td className="px-4 py-4 text-sm font-medium text-gray-900">{request.days}</td>
                  <td className="px-4 py-4">
                    <span className={`px-2 py-1 rounded text-xs font-medium ${
                      request.priority === "high" ? "bg-red-100 text-red-700" :
                      request.priority === "med" ? "bg-yellow-100 text-yellow-700" :
                      "bg-gray-100 text-gray-700"
                    }`}>
                      {request.priority === "high" ? "High" : request.priority === "med" ? "Med" : "Low"}
                    </span>
                  </td>
                  <td className="px-4 py-4">
                    {request.status === "pending" ? (
                      <span className="px-2 py-1 bg-orange-100 text-orange-700 rounded text-xs font-medium">
                        Pending
                      </span>
                    ) : request.synced ? (
                      <div className="flex items-center gap-1">
                        <span className="px-2 py-1 bg-green-100 text-green-700 rounded text-xs font-medium">
                          Approved
                        </span>
                        <span className="text-green-600 text-xs">✓ Synced to Calendar</span>
                      </div>
                    ) : (
                      <span className="px-2 py-1 bg-green-100 text-green-700 rounded text-xs font-medium">
                        Approved
                      </span>
                    )}
                  </td>
                  <td className="px-4 py-4">
                    {request.status === "pending" ? (
                      <div className="flex gap-2">
                        <button className="px-3 py-1 bg-green-500 text-white rounded text-sm hover:bg-green-600">
                          Approve
                        </button>
                        <button className="px-3 py-1 bg-red-500 text-white rounded text-sm hover:bg-red-600">
                          Reject
                        </button>
                        <button className="p-1 text-gray-400 hover:text-gray-600">
                          <Eye className="w-4 h-4" />
                        </button>
                      </div>
                    ) : (
                      <button className="p-1 text-gray-400 hover:text-gray-600">
                        <Eye className="w-4 h-4" />
                      </button>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
