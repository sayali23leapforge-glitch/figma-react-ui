import { Clock, CheckCircle, XCircle, Users, Filter, Search, Eye, Calendar } from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "../../components/ui/avatar";

export function ManagerApprovalTable() {
  const approvalRequests = [
    {
      name: "Sarah Johnson",
      role: "Senior Developer",
      avatar: "https://i.pravatar.cc/150?img=5",
      requestType: "Leave Request",
      requestTypeBadge: "bg-purple-100 text-purple-700",
      dateRange: "Dec 20 - Dec 22",
      duration: "3 Days",
      reason: "Family vacation",
      priority: "High",
      priorityBadge: "bg-red-100 text-red-700",
    },
    {
      name: "Mark Wilson",
      role: "Product Manager",
      avatar: "https://i.pravatar.cc/150?img=12",
      requestType: "Overtime",
      requestTypeBadge: "bg-blue-100 text-blue-700",
      dateRange: "Dec 17",
      duration: "3 Hours",
      reason: "Project deadline",
      priority: "Urgent",
      priorityBadge: "bg-red-100 text-red-700",
    },
    {
      name: "David Kim",
      role: "Sales Representative",
      avatar: "https://i.pravatar.cc/150?img=11",
      requestType: "Adjustment",
      requestTypeBadge: "bg-yellow-100 text-yellow-700",
      dateRange: "Dec 16",
      duration: "1 Hour",
      reason: "Forgot to check in",
      priority: "Medium",
      priorityBadge: "bg-yellow-100 text-yellow-700",
    },
    {
      name: "Lisa Chen",
      role: "Marketing Specialist",
      avatar: "https://i.pravatar.cc/150?img=13",
      requestType: "Leave Request",
      requestTypeBadge: "bg-purple-100 text-purple-700",
      dateRange: "Dec 23 - Dec 27",
      duration: "5 Days",
      reason: "Medical appointment",
      priority: "High",
      priorityBadge: "bg-red-100 text-red-700",
    },
    {
      name: "James Brown",
      role: "Backend Developer",
      avatar: "https://i.pravatar.cc/150?img=7",
      requestType: "Overtime",
      requestTypeBadge: "bg-blue-100 text-blue-700",
      dateRange: "Dec 18",
      duration: "2 Hours",
      reason: "Bug fixing",
      priority: "Medium",
      priorityBadge: "bg-yellow-100 text-yellow-700",
    },
  ];

  return (
    <div className="p-6">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Manager Approval</h1>
          <nav className="flex items-center gap-2 text-sm text-gray-500 mt-2">
            <span>Home</span>
            <span>/</span>
            <span>HRM</span>
            <span>/</span>
            <span className="text-gray-900">Manager Approval</span>
          </nav>
        </div>
        <button className="px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600">
          Export Report
        </button>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-4 gap-6 mb-8">
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <div className="flex items-center justify-between mb-3">
            <div className="w-12 h-12 bg-orange-100 rounded-lg flex items-center justify-center">
              <Clock className="w-6 h-6 text-orange-600" />
            </div>
            <span className="px-2 py-1 bg-orange-100 text-orange-700 rounded text-xs font-medium">Urgent</span>
          </div>
          <p className="text-3xl font-bold text-gray-900 mb-1">12</p>
          <p className="text-sm text-gray-600">Pending Approvals</p>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <div className="flex items-center justify-between mb-3">
            <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
              <CheckCircle className="w-6 h-6 text-green-600" />
            </div>
            <span className="px-2 py-1 bg-green-100 text-green-700 rounded text-xs font-medium">+8%</span>
          </div>
          <p className="text-3xl font-bold text-gray-900 mb-1">45</p>
          <p className="text-sm text-gray-600">Approved Today</p>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <div className="flex items-center justify-between mb-3">
            <div className="w-12 h-12 bg-red-100 rounded-lg flex items-center justify-center">
              <XCircle className="w-6 h-6 text-red-600" />
            </div>
            <span className="px-2 py-1 bg-red-100 text-red-700 rounded text-xs font-medium">-2%</span>
          </div>
          <p className="text-3xl font-bold text-gray-900 mb-1">3</p>
          <p className="text-sm text-gray-600">Rejected Today</p>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <div className="flex items-center justify-between mb-3">
            <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
              <Clock className="w-6 h-6 text-blue-600" />
            </div>
            <span className="px-2 py-1 bg-blue-100 text-blue-700 rounded text-xs font-medium">2.5h</span>
          </div>
          <p className="text-3xl font-bold text-gray-900 mb-1">2.5h</p>
          <p className="text-sm text-gray-600">Avg. Response Time</p>
        </div>
      </div>

      {/* Filters */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-4 mb-6">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-2">
              <Calendar className="w-4 h-4 text-gray-500" />
              <span className="text-sm font-medium text-gray-700">📅 December 18, 2024</span>
            </div>
            <div className="h-6 w-px bg-gray-300"></div>
            <button className="px-3 py-1 bg-blue-500 text-white rounded text-sm">All</button>
            <button className="px-3 py-1 text-gray-700 hover:bg-gray-100 rounded text-sm">Leave</button>
            <button className="px-3 py-1 text-gray-700 hover:bg-gray-100 rounded text-sm">Overtime</button>
            <button className="px-3 py-1 text-gray-700 hover:bg-gray-100 rounded text-sm">Adjustment</button>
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

      {/* Approval Requests Table */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200">
        <div className="p-6 border-b border-gray-200">
          <h2 className="text-lg font-bold text-gray-900">Pending Approval Requests</h2>
        </div>

        <table className="w-full">
          <thead className="bg-gray-50 border-b border-gray-200">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Employee</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Request Type</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Date Range</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Duration</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Reason</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Priority</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200">
            {approvalRequests.map((request, i) => (
              <tr key={i} className="hover:bg-gray-50">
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
                  <span className={`px-2 py-1 rounded text-xs font-medium ${request.requestTypeBadge}`}>
                    {request.requestType}
                  </span>
                </td>
                <td className="px-6 py-4 text-sm text-gray-900">{request.dateRange}</td>
                <td className="px-6 py-4 text-sm font-medium text-gray-900">{request.duration}</td>
                <td className="px-6 py-4 text-sm text-gray-600">{request.reason}</td>
                <td className="px-6 py-4">
                  <span className={`px-2 py-1 rounded text-xs font-medium ${request.priorityBadge}`}>
                    {request.priority}
                  </span>
                </td>
                <td className="px-6 py-4">
                  <div className="flex gap-2">
                    <button
                      className="p-2 text-green-600 hover:bg-green-50 rounded"
                      title="Approve"
                    >
                      <CheckCircle className="w-5 h-5" />
                    </button>
                    <button
                      className="p-2 text-red-600 hover:bg-red-50 rounded"
                      title="Reject"
                    >
                      <XCircle className="w-5 h-5" />
                    </button>
                    <button
                      className="p-2 text-gray-600 hover:bg-gray-100 rounded"
                      title="View Details"
                    >
                      <Eye className="w-5 h-5" />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        <div className="px-6 py-4 border-t border-gray-200 flex items-center justify-between">
          <span className="text-sm text-gray-600">Showing 5 of 12 requests</span>
          <div className="flex gap-2">
            <button className="px-3 py-1 border border-gray-300 rounded text-sm hover:bg-gray-50">
              Previous
            </button>
            <button className="px-3 py-1 bg-blue-500 text-white rounded text-sm">1</button>
            <button className="px-3 py-1 border border-gray-300 rounded text-sm hover:bg-gray-50">2</button>
            <button className="px-3 py-1 border border-gray-300 rounded text-sm hover:bg-gray-50">3</button>
            <button className="px-3 py-1 border border-gray-300 rounded text-sm hover:bg-gray-50">
              Next
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
