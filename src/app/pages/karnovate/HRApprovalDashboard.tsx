import { AlertCircle, CheckCircle, XCircle, Users, Filter, Search } from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "../../components/ui/avatar";

export function HRApprovalDashboard() {
  const pendingRequests = [
    {
      name: "Sarah Johnson",
      role: "Marketing Manager",
      leaveType: "Annual Leave",
      leaveTypeBadge: "bg-blue-100 text-blue-700",
      duration: "Dec 20 - Dec 27, 2024",
      days: 7,
      priority: "High",
      priorityBadge: "bg-red-100 text-red-700",
      status: "Pending",
      statusBadge: "bg-yellow-100 text-yellow-700",
      avatar: "https://i.pravatar.cc/150?img=5",
    },
    {
      name: "David Lee",
      role: "Software Engineer",
      leaveType: "Sick Leave",
      leaveTypeBadge: "bg-red-100 text-red-700",
      duration: "Dec 18 - Dec 19, 2024",
      days: 2,
      priority: "Med",
      priorityBadge: "bg-yellow-100 text-yellow-700",
      status: "Approved",
      statusBadge: "bg-green-100 text-green-700",
      avatar: "https://i.pravatar.cc/150?img=7",
    },
    {
      name: "Emma Wilson",
      role: "Product Designer",
      leaveType: "Casual Leave",
      leaveTypeBadge: "bg-green-100 text-green-700",
      duration: "Dec 22, 2024",
      days: 1,
      priority: "Low",
      priorityBadge: "bg-green-100 text-green-700",
      status: "Pending",
      statusBadge: "bg-yellow-100 text-yellow-700",
      avatar: "https://i.pravatar.cc/150?img=9",
    },
    {
      name: "James Brown",
      role: "Sales Executive",
      leaveType: "Annual Leave",
      leaveTypeBadge: "bg-blue-100 text-blue-700",
      duration: "Dec 15 - Dec 17, 2024",
      days: 3,
      priority: "Med",
      priorityBadge: "bg-yellow-100 text-yellow-700",
      status: "Approved",
      statusBadge: "bg-green-100 text-green-700",
      avatar: "https://i.pravatar.cc/150?img=11",
    },
    {
      name: "Lisa Martinez",
      role: "HR Specialist",
      leaveType: "Maternity",
      leaveTypeBadge: "bg-purple-100 text-purple-700",
      duration: "Jan 05 - Apr 05, 2025",
      days: 90,
      priority: "High",
      priorityBadge: "bg-red-100 text-red-700",
      status: "Pending",
      statusBadge: "bg-yellow-100 text-yellow-700",
      avatar: "https://i.pravatar.cc/150?img=13",
    },
  ];

  return (
    <div className="p-6">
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
        <button className="px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 flex items-center gap-2">
          + Review Request
        </button>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-4 gap-6 mb-8">
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <div className="flex items-center justify-between mb-3">
            <div className="w-12 h-12 bg-orange-100 rounded-lg flex items-center justify-center">
              <AlertCircle className="w-6 h-6 text-orange-600" />
            </div>
            <span className="px-2 py-1 bg-orange-100 text-orange-700 rounded text-xs font-medium">Urgent</span>
          </div>
          <p className="text-3xl font-bold text-gray-900 mb-1">23</p>
          <p className="text-sm text-gray-600">Pending Approvals</p>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <div className="flex items-center justify-between mb-3">
            <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
              <CheckCircle className="w-6 h-6 text-green-600" />
            </div>
            <span className="px-2 py-1 bg-green-100 text-green-700 rounded text-xs font-medium">+12%</span>
          </div>
          <p className="text-3xl font-bold text-gray-900 mb-1">156</p>
          <p className="text-sm text-gray-600">Approved This Week</p>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <div className="flex items-center justify-between mb-3">
            <div className="w-12 h-12 bg-red-100 rounded-lg flex items-center justify-center">
              <XCircle className="w-6 h-6 text-red-600" />
            </div>
            <span className="px-2 py-1 bg-red-100 text-red-700 rounded text-xs font-medium">-5%</span>
          </div>
          <p className="text-3xl font-bold text-gray-900 mb-1">8</p>
          <p className="text-sm text-gray-600">Rejected This Week</p>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <div className="flex items-center justify-between mb-3">
            <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
              <Users className="w-6 h-6 text-blue-600" />
            </div>
            <span className="px-2 py-1 bg-blue-100 text-blue-700 rounded text-xs font-medium">Avg</span>
          </div>
          <p className="text-3xl font-bold text-gray-900 mb-1">2.5</p>
          <p className="text-sm text-gray-600">Days to Approve</p>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 mb-8">
        <h2 className="text-lg font-bold text-gray-900 mb-6">Quick Actions</h2>
        <div className="grid grid-cols-4 gap-6">
          <button className="flex flex-col items-center gap-3 p-6 bg-green-50 border border-green-200 rounded-xl hover:bg-green-100 transition-colors">
            <div className="w-12 h-12 bg-green-500 rounded-lg flex items-center justify-center text-white text-2xl">
              ✓
            </div>
            <span className="font-medium text-gray-900">Bulk Approve</span>
          </button>

          <button className="flex flex-col items-center gap-3 p-6 bg-blue-50 border border-blue-200 rounded-xl hover:bg-blue-100 transition-colors">
            <div className="w-12 h-12 bg-blue-500 rounded-lg flex items-center justify-center">
              <Filter className="w-6 h-6 text-white" />
            </div>
            <span className="font-medium text-gray-900">Filter Requests</span>
          </button>

          <button className="flex flex-col items-center gap-3 p-6 bg-purple-50 border border-purple-200 rounded-xl hover:bg-purple-100 transition-colors">
            <div className="w-12 h-12 bg-purple-500 rounded-lg flex items-center justify-center text-white text-2xl">
              📥
            </div>
            <span className="font-medium text-gray-900">Export Report</span>
          </button>

          <button className="flex flex-col items-center gap-3 p-6 bg-gray-50 border border-gray-200 rounded-xl hover:bg-gray-100 transition-colors">
            <div className="w-12 h-12 bg-gray-500 rounded-lg flex items-center justify-center text-white text-2xl">
              ⚙️
            </div>
            <span className="font-medium text-gray-900">Settings</span>
          </button>
        </div>
      </div>

      {/* Filters and Date */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-4 mb-6">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <span className="text-sm font-medium text-gray-700">📅 December 18, 2024</span>
            <button className="px-3 py-1 bg-blue-500 text-white rounded text-sm">All</button>
            <button className="px-3 py-1 text-gray-700 hover:bg-gray-100 rounded text-sm">Pending</button>
            <button className="px-3 py-1 text-gray-700 hover:bg-gray-100 rounded text-sm">Approved</button>
            <button className="px-3 py-1 text-gray-700 hover:bg-gray-100 rounded text-sm">Rejected</button>
          </div>
          <div className="flex items-center gap-2">
            <button className="px-3 py-1 border border-gray-300 rounded text-sm flex items-center gap-1 hover:bg-gray-50">
              <Filter className="w-4 h-4" />
              Filter
            </button>
            <button className="px-3 py-1 border border-gray-300 rounded text-sm flex items-center gap-1 hover:bg-gray-50">
              <Search className="w-4 h-4" />
              Search
            </button>
          </div>
        </div>
      </div>

      {/* Pending Approval Requests */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200">
        <div className="p-6 border-b border-gray-200">
          <h2 className="text-lg font-bold text-gray-900">Pending Approval Requests</h2>
        </div>

        <table className="w-full">
          <thead className="bg-gray-50 border-b border-gray-200">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Employee</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Leave Type</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Duration</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Days</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Priority</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Status</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200">
            {pendingRequests.map((request) => (
              <tr key={request.name} className="hover:bg-gray-50">
                <td className="px-6 py-4">
                  <div className="flex items-center gap-3">
                    <Avatar>
                      <AvatarImage src={request.avatar} />
                      <AvatarFallback>{request.name[0]}</AvatarFallback>
                    </Avatar>
                    <div>
                      <p className="font-medium text-gray-900">{request.name}</p>
                      <p className="text-sm text-gray-600">{request.role}</p>
                    </div>
                  </div>
                </td>
                <td className="px-6 py-4">
                  <span className={`px-2 py-1 rounded text-xs font-medium ${request.leaveTypeBadge}`}>
                    {request.leaveType}
                  </span>
                </td>
                <td className="px-6 py-4 text-gray-900 text-sm">{request.duration}</td>
                <td className="px-6 py-4 text-gray-900 font-medium">{request.days}</td>
                <td className="px-6 py-4">
                  <span className={`px-2 py-1 rounded text-xs font-medium ${request.priorityBadge}`}>
                    {request.priority}
                  </span>
                </td>
                <td className="px-6 py-4">
                  {request.status === "Approved" ? (
                    <span className="flex items-center gap-1 text-green-700 text-sm">
                      <CheckCircle className="w-4 h-4" />
                      Approved
                    </span>
                  ) : (
                    <span className={`px-2 py-1 rounded text-xs font-medium ${request.statusBadge}`}>
                      {request.status}
                    </span>
                  )}
                </td>
                <td className="px-6 py-4">
                  <div className="flex gap-2">
                    <button className="px-3 py-1 bg-green-500 text-white rounded text-sm hover:bg-green-600">
                      Approve
                    </button>
                    <button className="px-3 py-1 bg-red-500 text-white rounded text-sm hover:bg-red-600">
                      Reject
                    </button>
                    <button className="p-2 text-gray-600 hover:bg-gray-100 rounded">
                      👁️
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
