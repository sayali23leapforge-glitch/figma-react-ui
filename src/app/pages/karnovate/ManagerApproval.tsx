import { Clock, CheckCircle, XCircle, Users, Eye } from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "../../components/ui/avatar";

export function ManagerApproval() {
  const pendingApprovals = [
    {
      name: "Sarah Johnson",
      role: "Senior Developer",
      department: "Engineering",
      avatar: "https://i.pravatar.cc/150?img=5",
      requestType: "Onboarding Documents Review",
      description: "Background check verification and approval required for new hire starting Monday.",
      priority: "High Priority",
      priorityColor: "bg-red-100 text-red-700",
      submittedTime: "2 hours ago",
    },
    {
      name: "Mark Wilson",
      role: "Product Manager",
      department: "Product",
      avatar: "https://i.pravatar.cc/150?img=12",
      requestType: "Equipment Budget Approval",
      description: "Request for additional MacBook Pro and monitor setup for new team member.",
      priority: "Medium",
      priorityColor: "bg-yellow-100 text-yellow-700",
      submittedTime: "4 hours ago",
    },
    {
      name: "Emily Davis",
      role: "UX Designer",
      department: "Design",
      avatar: "https://i.pravatar.cc/150?img=9",
      requestType: "Training Program Enrollment",
      description: "Request to enroll in Advanced UX Design certification program - $2,500.",
      priority: "Low",
      priorityColor: "bg-green-100 text-green-700",
      submittedTime: "6 hours ago",
    },
  ];

  const recentActivity = [
    {
      action: "Approved leave request",
      user: "David Kim",
      time: "1 hour ago",
      icon: CheckCircle,
      color: "text-green-600",
    },
    {
      action: "Rejected budget request",
      user: "Lisa Chen",
      time: "2 hours ago",
      icon: XCircle,
      color: "text-red-600",
    },
    {
      action: "Added review comment",
      user: "Alex Johnson",
      time: "3 hours ago",
      icon: Eye,
      color: "text-blue-600",
    },
    {
      action: "Approved onboarding",
      user: "Maria Rodriguez",
      time: "4 hours ago",
      icon: CheckCircle,
      color: "text-green-600",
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
        <button className="px-4 py-2 bg-orange-500 text-white rounded-lg hover:bg-orange-600 flex items-center gap-2">
          + New Employee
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
          <p className="text-3xl font-bold text-gray-900 mb-1">8</p>
          <p className="text-sm text-gray-600">Pending Approvals</p>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <div className="flex items-center justify-between mb-3">
            <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
              <CheckCircle className="w-6 h-6 text-green-600" />
            </div>
            <span className="px-2 py-1 bg-green-100 text-green-700 rounded text-xs font-medium">+15%</span>
          </div>
          <p className="text-3xl font-bold text-gray-900 mb-1">24</p>
          <p className="text-sm text-gray-600">Approved This Week</p>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <div className="flex items-center justify-between mb-3">
            <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
              <Clock className="w-6 h-6 text-blue-600" />
            </div>
            <span className="px-2 py-1 bg-blue-100 text-blue-700 rounded text-xs font-medium">2.1h</span>
          </div>
          <p className="text-3xl font-bold text-gray-900 mb-1">2.1h</p>
          <p className="text-sm text-gray-600">Avg. Response Time</p>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <div className="flex items-center justify-between mb-3">
            <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center">
              <Users className="w-6 h-6 text-purple-600" />
            </div>
            <span className="px-2 py-1 bg-purple-100 text-purple-700 rounded text-xs font-medium">Active</span>
          </div>
          <p className="text-3xl font-bold text-gray-900 mb-1">5</p>
          <p className="text-sm text-gray-600">Awaiting My Review</p>
        </div>
      </div>

      <div className="grid grid-cols-3 gap-6">
        {/* Pending Approvals */}
        <div className="col-span-2 bg-white rounded-xl shadow-sm border border-gray-200">
          <div className="p-6 border-b border-gray-200 flex items-center justify-between">
            <div>
              <h2 className="text-lg font-bold text-gray-900">Pending Approvals</h2>
              <button className="text-sm text-gray-600 mt-1">All Types</button>
            </div>
            <button className="text-blue-600 text-sm font-medium hover:underline">View All</button>
          </div>

          <div className="p-6">
            <div className="space-y-4">
              {pendingApprovals.map((approval, i) => (
                <div key={i} className="border border-gray-200 rounded-xl p-6">
                  <div className="flex items-start gap-4 mb-4">
                    <Avatar className="w-12 h-12">
                      <AvatarImage src={approval.avatar} />
                      <AvatarFallback>{approval.name[0]}</AvatarFallback>
                    </Avatar>
                    <div className="flex-1">
                      <div className="flex items-center justify-between mb-1">
                        <div>
                          <h3 className="font-bold text-gray-900">{approval.name}</h3>
                          <p className="text-sm text-gray-600">
                            {approval.role} • {approval.department}
                          </p>
                        </div>
                        <span className={`px-2 py-1 rounded text-xs font-medium ${approval.priorityColor}`}>
                          {approval.priority}
                        </span>
                      </div>
                      <p className="text-sm text-gray-500">Submitted {approval.submittedTime}</p>
                    </div>
                  </div>

                  <div className="mb-4">
                    <h4 className="font-bold text-gray-900 mb-2">{approval.requestType}</h4>
                    <p className="text-sm text-gray-600">{approval.description}</p>
                  </div>

                  <div className="flex gap-2">
                    <button className="px-4 py-2 bg-green-500 text-white rounded-lg hover:bg-green-600 flex items-center gap-2">
                      <CheckCircle className="w-4 h-4" />
                      Approve
                    </button>
                    <button className="px-4 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600 flex items-center gap-2">
                      <XCircle className="w-4 h-4" />
                      Reject
                    </button>
                    <button className="px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50">
                      View Details
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <h3 className="font-bold text-gray-900 mb-4">Quick Actions</h3>
            
            <div className="space-y-3">
              <button className="w-full flex items-center gap-3 p-4 bg-blue-50 border border-blue-200 rounded-lg hover:bg-blue-100 transition-colors">
                <div className="w-10 h-10 bg-blue-500 rounded-lg flex items-center justify-center text-white">
                  ✓
                </div>
                <div className="text-left">
                  <p className="font-medium text-gray-900 text-sm">Bulk Approve</p>
                  <p className="text-xs text-gray-600">Approve multiple items</p>
                </div>
              </button>

              <button className="w-full flex items-center gap-3 p-4 bg-orange-50 border border-orange-200 rounded-lg hover:bg-orange-100 transition-colors">
                <div className="w-10 h-10 bg-orange-500 rounded-lg flex items-center justify-center text-white">
                  🔔
                </div>
                <div className="text-left">
                  <p className="font-medium text-gray-900 text-sm">Set Reminders</p>
                  <p className="text-xs text-gray-600">For pending reviews</p>
                </div>
              </button>

              <button className="w-full flex items-center gap-3 p-4 bg-purple-50 border border-purple-200 rounded-lg hover:bg-purple-100 transition-colors">
                <div className="w-10 h-10 bg-purple-500 rounded-lg flex items-center justify-center text-white">
                  👥
                </div>
                <div className="text-left">
                  <p className="font-medium text-gray-900 text-sm">Delegate Review</p>
                  <p className="text-xs text-gray-600">Assign to team member</p>
                </div>
              </button>
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <h3 className="font-bold text-gray-900 mb-4">Recent Activity</h3>
            
            <div className="space-y-4">
              {recentActivity.map((activity, i) => (
                <div key={i} className="flex items-start gap-3">
                  <activity.icon className={`w-5 h-5 ${activity.color} mt-0.5`} />
                  <div className="flex-1">
                    <p className="text-sm text-gray-900 font-medium">{activity.action}</p>
                    <p className="text-xs text-gray-600">{activity.user} • {activity.time}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-gradient-to-br from-blue-500 to-purple-600 rounded-xl p-6 text-white">
            <div className="w-12 h-12 bg-white/20 rounded-lg flex items-center justify-center mb-4">
              <Users className="w-6 h-6" />
            </div>
            <h3 className="font-bold mb-2">Need Help?</h3>
            <p className="text-sm text-blue-100 mb-4">
              Contact HR support for approval guidelines
            </p>
            <button className="w-full px-4 py-2 bg-white text-blue-600 rounded-lg font-medium hover:bg-blue-50">
              Contact Support
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
