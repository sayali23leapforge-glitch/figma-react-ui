import { Calendar, AlertTriangle, Paperclip, Eye } from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "../../components/ui/avatar";

export function ManagerApprovalLeave() {
  const leaveRequests = [
    {
      name: "Sarah Johnson",
      role: "Senior Developer",
      empId: "EMP-2847",
      avatar: "https://i.pravatar.cc/150?img=5",
      leaveType: "Annual Leave",
      leaveIcon: "📅",
      leaveColor: "bg-blue-500",
      duration: "5 Days",
      startDate: "Dec 20, 2024",
      endDate: "Dec 24, 2024",
      reason: "Family vacation planned for the holidays. All current projects are on track and will be handed over to Alex Martinez.",
      attachments: 2,
      submittedTime: "2 hours ago",
      status: "Pending",
      statusBadge: "bg-orange-100 text-orange-700",
      alert: "Requires attention",
      alertColor: "text-orange-600",
    },
    {
      name: "David Martinez",
      role: "Product Manager",
      empId: "EMP-3192",
      avatar: "https://i.pravatar.cc/150?img=12",
      leaveType: "Sick Leave",
      leaveIcon: "🏥",
      leaveColor: "bg-red-500",
      duration: "2 Days",
      startDate: "Dec 18, 2024",
      endDate: "Dec 19, 2024",
      reason: "Experiencing severe flu symptoms. Medical certificate will be provided upon return.",
      attachments: 1,
      submittedTime: "5 hours ago",
      status: "Pending",
      statusBadge: "bg-orange-100 text-orange-700",
      alert: null,
    },
    {
      name: "Emily Chen",
      role: "UX Designer",
      empId: "EMP-2654",
      avatar: "https://i.pravatar.cc/150?img=9",
      leaveType: "Emergency Leave",
      leaveIcon: "🚨",
      leaveColor: "bg-purple-500",
      duration: "3 Days",
      startDate: "Dec 17, 2024",
      endDate: "Dec 19, 2024",
      reason: "Family emergency requiring immediate attention. Will provide documentation upon return.",
      attachments: 0,
      submittedTime: "30 minutes ago",
      status: "Urgent",
      statusBadge: "bg-red-100 text-red-700",
      alert: "Urgent - Immediate action required",
      alertColor: "text-red-600",
    },
    {
      name: "James Wilson",
      role: "Marketing Specialist",
      empId: "EMP-3421",
      avatar: "https://i.pravatar.cc/150?img=11",
      leaveType: "Annual Leave",
      leaveIcon: "📅",
      leaveColor: "bg-blue-500",
      duration: "7 Days",
      startDate: "Jan 05, 2025",
      endDate: "Jan 11, 2025",
      reason: "Year-end vacation to celebrate the holidays with family. All pending campaigns will be completed before departure.",
      attachments: 1,
      submittedTime: "1 day ago",
      status: "Pending",
      statusBadge: "bg-orange-100 text-orange-700",
      alert: null,
    },
  ];

  return (
    <div className="flex h-screen bg-gray-50">
      {/* Main Content */}
      <div className="flex-1 overflow-auto">
        <div className="p-6">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h1 className="text-3xl font-bold text-gray-900">Manager Approval</h1>
              <nav className="flex items-center gap-2 text-sm text-gray-500 mt-2">
                <span>Home</span>
                <span>/</span>
                <span>HRM</span>
                <span>/</span>
                <span>Leave Management</span>
                <span>/</span>
                <span className="text-gray-900">Manager Approval</span>
              </nav>
            </div>
            <button className="px-4 py-2 text-blue-600 hover:bg-blue-50 rounded-lg flex items-center gap-2">
              ← Back to Dashboard
            </button>
          </div>

          {/* Stats Cards */}
          <div className="grid grid-cols-4 gap-6 mb-6">
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm text-gray-600">Pending Approvals</span>
                <div className="w-10 h-10 bg-orange-100 rounded-lg flex items-center justify-center">
                  <Calendar className="w-5 h-5 text-orange-600" />
                </div>
              </div>
              <p className="text-3xl font-bold text-gray-900">12</p>
            </div>

            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm text-gray-600">Approved Today</span>
                <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center">
                  ✓
                </div>
              </div>
              <p className="text-3xl font-bold text-gray-900">8</p>
            </div>

            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm text-gray-600">Rejected This Week</span>
                <div className="w-10 h-10 bg-red-100 rounded-lg flex items-center justify-center">
                  ✗
                </div>
              </div>
              <p className="text-3xl font-bold text-gray-900">3</p>
            </div>

            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm text-gray-600">Urgent Requests</span>
                <div className="w-10 h-10 bg-purple-100 rounded-lg flex items-center justify-center">
                  <AlertTriangle className="w-5 h-5 text-purple-600" />
                </div>
              </div>
              <p className="text-3xl font-bold text-gray-900">5</p>
            </div>
          </div>

          {/* Search and Filters */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-4 mb-6">
            <div className="flex items-center gap-4">
              <input
                type="text"
                placeholder="Search by employee name or ID..."
                className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
              <select className="px-4 py-2 border border-gray-300 rounded-lg">
                <option>All Leave Types</option>
                <option>Annual Leave</option>
                <option>Sick Leave</option>
                <option>Emergency Leave</option>
              </select>
              <select className="px-4 py-2 border border-gray-300 rounded-lg">
                <option>All Status</option>
                <option>Pending</option>
                <option>Urgent</option>
              </select>
              <select className="px-4 py-2 border border-gray-300 rounded-lg">
                <option>All Departments</option>
                <option>Engineering</option>
                <option>Product</option>
                <option>Design</option>
              </select>
            </div>
          </div>

          {/* Leave Requests */}
          <div className="space-y-4">
            {leaveRequests.map((request, i) => (
              <div key={i} className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
                <div className="flex items-start gap-4 mb-4">
                  <Avatar className="w-14 h-14">
                    <AvatarImage src={request.avatar} />
                    <AvatarFallback>{request.name[0]}</AvatarFallback>
                  </Avatar>
                  <div className="flex-1">
                    <div className="flex items-center justify-between mb-1">
                      <div>
                        <h3 className="font-bold text-gray-900">{request.name}</h3>
                        <p className="text-sm text-gray-600">
                          {request.role} • {request.empId}
                        </p>
                      </div>
                      <span className={`px-3 py-1 rounded text-sm font-medium ${request.statusBadge}`}>
                        {request.status}
                      </span>
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4 mb-4">
                  <div className="flex items-center gap-2">
                    <div className={`w-8 h-8 ${request.leaveColor} rounded-lg flex items-center justify-center text-lg`}>
                      {request.leaveIcon}
                    </div>
                    <div>
                      <p className="text-xs text-gray-500">Leave Type:</p>
                      <p className="font-medium text-gray-900">{request.leaveType}</p>
                    </div>
                  </div>

                  <div className="flex items-center gap-2">
                    <div className="w-8 h-8 bg-purple-100 rounded-lg flex items-center justify-center">
                      <Calendar className="w-4 h-4 text-purple-600" />
                    </div>
                    <div>
                      <p className="text-xs text-gray-500">Duration:</p>
                      <p className="font-medium text-gray-900">{request.duration}</p>
                    </div>
                  </div>

                  <div className="flex items-center gap-2">
                    <div className="w-8 h-8 bg-green-100 rounded-lg flex items-center justify-center text-sm">
                      ▶
                    </div>
                    <div>
                      <p className="text-xs text-gray-500">Start:</p>
                      <p className="font-medium text-gray-900">{request.startDate}</p>
                    </div>
                  </div>

                  <div className="flex items-center gap-2">
                    <div className="w-8 h-8 bg-red-100 rounded-lg flex items-center justify-center text-sm">
                      ■
                    </div>
                    <div>
                      <p className="text-xs text-gray-500">End:</p>
                      <p className="font-medium text-gray-900">{request.endDate}</p>
                    </div>
                  </div>
                </div>

                <div className="bg-gray-50 rounded-lg p-4 mb-4">
                  <p className="text-sm font-medium text-gray-700 mb-2">Reason:</p>
                  <p className="text-sm text-gray-600">{request.reason}</p>
                </div>

                <div className="flex items-center justify-between mb-4 text-sm text-gray-600">
                  <div className="flex items-center gap-4">
                    {request.attachments > 0 && (
                      <span className="flex items-center gap-1">
                        <Paperclip className="w-4 h-4" />
                        {request.attachments} attachment{request.attachments > 1 ? "s" : ""}
                      </span>
                    )}
                    <span>⏱ Submitted {request.submittedTime}</span>
                  </div>
                  {request.alert && (
                    <span className={`flex items-center gap-1 font-medium ${request.alertColor}`}>
                      <AlertTriangle className="w-4 h-4" />
                      {request.alert}
                    </span>
                  )}
                </div>

                <div className="flex gap-3">
                  <button className="px-6 py-2 bg-green-500 text-white rounded-lg hover:bg-green-600 font-medium">
                    ✓ Approve
                  </button>
                  <button className="px-6 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600 font-medium">
                    ✗ Reject
                  </button>
                  <button className="px-6 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 flex items-center gap-2">
                    <Eye className="w-4 h-4" />
                    View Details
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
