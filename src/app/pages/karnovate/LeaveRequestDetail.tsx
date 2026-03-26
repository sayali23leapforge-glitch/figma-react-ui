import { Calendar, Clock, User, FileText, MessageSquare, CheckCircle, XCircle, AlertCircle } from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "../../components/ui/avatar";
import { Badge } from "../../components/ui/badge";
import { Button } from "../../components/ui/button";
import { Textarea } from "../../components/ui/textarea";
import { Link } from "react-router";

export function LeaveRequestDetail() {
  const leaveRequest = {
    id: "LR-2026-0342",
    employee: {
      name: "Sarah Johnson",
      position: "Senior Developer",
      department: "Engineering",
      avatar: "https://i.pravatar.cc/150?img=1",
    },
    leaveType: "Vacation Leave",
    startDate: "March 25, 2026",
    endDate: "March 29, 2026",
    duration: "5 days",
    appliedOn: "March 20, 2026",
    status: "pending",
    reason: "I would like to request time off for a family vacation. I have completed all my current tasks and have briefed my team about ongoing projects.",
    remainingBalance: {
      total: 20,
      used: 8,
      remaining: 12,
    },
  };

  const approvalWorkflow = [
    {
      step: 1,
      role: "Manager",
      name: "Michael Chen",
      status: "approved",
      date: "Mar 20, 2026, 2:30 PM",
      comment: "Approved. Team coverage arranged.",
      avatar: "https://i.pravatar.cc/150?img=8",
    },
    {
      step: 2,
      role: "HR Manager",
      name: "Jennifer Smith",
      status: "pending",
      date: null,
      comment: null,
      avatar: "https://i.pravatar.cc/150?img=9",
    },
  ];

  const timeline = [
    {
      icon: FileText,
      title: "Leave request submitted",
      description: "Application submitted by Sarah Johnson",
      time: "Mar 20, 2026, 10:00 AM",
      status: "completed",
    },
    {
      icon: User,
      title: "Manager review",
      description: "Approved by Michael Chen",
      time: "Mar 20, 2026, 2:30 PM",
      status: "completed",
    },
    {
      icon: Clock,
      title: "HR review pending",
      description: "Awaiting approval from HR Manager",
      time: "Pending",
      status: "pending",
    },
    {
      icon: CheckCircle,
      title: "Final approval",
      description: "System notification will be sent",
      time: "Pending",
      status: "pending",
    },
  ];

  const affectedProjects = [
    {
      name: "E-commerce Platform Redesign",
      impact: "Low",
      coverage: "John Doe (Backup)",
      impactColor: "text-green-600",
      impactBg: "bg-green-100",
    },
    {
      name: "Mobile App Development",
      impact: "Medium",
      coverage: "Emily Davis (Backup)",
      impactColor: "text-yellow-600",
      impactBg: "bg-yellow-100",
    },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b border-gray-200 px-8 py-6">
        <div>
          <div className="flex items-center justify-between mb-2">
            <h1 className="text-3xl font-bold text-gray-900">Leave Request Details</h1>
            <Badge className="bg-yellow-100 text-yellow-700 text-base px-3 py-1">Pending</Badge>
          </div>
          <nav className="flex items-center gap-2 text-sm text-gray-500 mt-2">
            <Link to="/karnovate" className="hover:text-gray-700">Home</Link>
            <span>/</span>
            <Link to="/karnovate/hrm/leave-management" className="hover:text-gray-700">Leave Management</Link>
            <span>/</span>
            <span className="text-gray-900">{leaveRequest.id}</span>
          </nav>
        </div>
      </div>

      <div className="max-w-7xl mx-auto p-8">
        <div className="grid grid-cols-3 gap-6">
          {/* Main Content */}
          <div className="col-span-2 space-y-6">
            {/* Employee Information */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
              <h2 className="text-lg font-semibold text-gray-900 mb-4">Employee Information</h2>
              <div className="flex items-start gap-4">
                <Avatar className="w-16 h-16">
                  <AvatarImage src={leaveRequest.employee.avatar} />
                  <AvatarFallback>{leaveRequest.employee.name.charAt(0)}</AvatarFallback>
                </Avatar>
                <div className="flex-1">
                  <h3 className="text-xl font-semibold text-gray-900">{leaveRequest.employee.name}</h3>
                  <p className="text-gray-600">{leaveRequest.employee.position}</p>
                  <p className="text-sm text-gray-500">{leaveRequest.employee.department}</p>
                </div>
              </div>
            </div>

            {/* Leave Details */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
              <h2 className="text-lg font-semibold text-gray-900 mb-4">Leave Details</h2>
              <div className="grid grid-cols-2 gap-6">
                <div>
                  <label className="text-sm text-gray-600 block mb-1">Request ID</label>
                  <p className="font-medium text-gray-900">{leaveRequest.id}</p>
                </div>
                <div>
                  <label className="text-sm text-gray-600 block mb-1">Leave Type</label>
                  <Badge className="bg-blue-100 text-blue-700">{leaveRequest.leaveType}</Badge>
                </div>
                <div>
                  <label className="text-sm text-gray-600 block mb-1">Start Date</label>
                  <div className="flex items-center gap-2">
                    <Calendar className="w-4 h-4 text-gray-400" />
                    <p className="font-medium text-gray-900">{leaveRequest.startDate}</p>
                  </div>
                </div>
                <div>
                  <label className="text-sm text-gray-600 block mb-1">End Date</label>
                  <div className="flex items-center gap-2">
                    <Calendar className="w-4 h-4 text-gray-400" />
                    <p className="font-medium text-gray-900">{leaveRequest.endDate}</p>
                  </div>
                </div>
                <div>
                  <label className="text-sm text-gray-600 block mb-1">Duration</label>
                  <p className="font-medium text-gray-900">{leaveRequest.duration}</p>
                </div>
                <div>
                  <label className="text-sm text-gray-600 block mb-1">Applied On</label>
                  <div className="flex items-center gap-2">
                    <Clock className="w-4 h-4 text-gray-400" />
                    <p className="font-medium text-gray-900">{leaveRequest.appliedOn}</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Reason */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
              <h2 className="text-lg font-semibold text-gray-900 mb-4">Reason for Leave</h2>
              <p className="text-gray-700 leading-relaxed">{leaveRequest.reason}</p>
            </div>

            {/* Affected Projects */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
              <h2 className="text-lg font-semibold text-gray-900 mb-4">Affected Projects</h2>
              <div className="space-y-3">
                {affectedProjects.map((project, index) => (
                  <div key={index} className="border border-gray-200 rounded-lg p-4">
                    <div className="flex items-start justify-between mb-2">
                      <h3 className="font-medium text-gray-900">{project.name}</h3>
                      <Badge className={`${project.impactBg} ${project.impactColor}`}>
                        {project.impact} Impact
                      </Badge>
                    </div>
                    <div className="flex items-center gap-2 text-sm text-gray-600">
                      <User className="w-4 h-4" />
                      <span>Coverage: {project.coverage}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Approval Workflow */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
              <h2 className="text-lg font-semibold text-gray-900 mb-4">Approval Workflow</h2>
              <div className="space-y-4">
                {approvalWorkflow.map((approver, index) => (
                  <div key={index} className="flex items-start gap-4 pb-4 border-b border-gray-100 last:border-0">
                    <Avatar className="w-12 h-12">
                      <AvatarImage src={approver.avatar} />
                      <AvatarFallback>{approver.name.charAt(0)}</AvatarFallback>
                    </Avatar>
                    <div className="flex-1">
                      <div className="flex items-start justify-between mb-1">
                        <div>
                          <h4 className="font-medium text-gray-900">{approver.name}</h4>
                          <p className="text-sm text-gray-600">{approver.role} • Step {approver.step}</p>
                        </div>
                        {approver.status === "approved" && (
                          <Badge className="bg-green-100 text-green-700">Approved</Badge>
                        )}
                        {approver.status === "pending" && (
                          <Badge className="bg-yellow-100 text-yellow-700">Pending</Badge>
                        )}
                      </div>
                      {approver.date && (
                        <p className="text-xs text-gray-500 mb-2">{approver.date}</p>
                      )}
                      {approver.comment && (
                        <div className="bg-gray-50 rounded-lg p-3 mt-2">
                          <p className="text-sm text-gray-700">{approver.comment}</p>
                        </div>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* HR Decision Form (if pending) */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
              <h2 className="text-lg font-semibold text-gray-900 mb-4">HR Review</h2>
              <div className="space-y-4">
                <div>
                  <label className="text-sm font-medium text-gray-700 block mb-2">Comments</label>
                  <Textarea
                    placeholder="Add your comments or notes about this leave request..."
                    rows={4}
                    className="resize-none"
                  />
                </div>
                <div className="flex gap-3">
                  <Button className="flex-1 bg-green-600 hover:bg-green-700 text-white">
                    <CheckCircle className="w-4 h-4 mr-2" />
                    Approve
                  </Button>
                  <Button variant="outline" className="flex-1 text-red-600 border-red-300 hover:bg-red-50">
                    <XCircle className="w-4 h-4 mr-2" />
                    Reject
                  </Button>
                </div>
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Leave Balance */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Leave Balance</h3>
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-600">Total</span>
                  <span className="font-semibold text-gray-900">{leaveRequest.remainingBalance.total} days</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-600">Used</span>
                  <span className="font-semibold text-gray-900">{leaveRequest.remainingBalance.used} days</span>
                </div>
                <div className="flex items-center justify-between pt-3 border-t border-gray-200">
                  <span className="text-sm font-medium text-gray-900">Remaining</span>
                  <span className="text-xl font-bold text-green-600">{leaveRequest.remainingBalance.remaining} days</span>
                </div>
              </div>
            </div>

            {/* Timeline */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Timeline</h3>
              <div className="space-y-4">
                {timeline.map((event, index) => {
                  const Icon = event.icon;
                  return (
                    <div key={index} className="flex gap-3">
                      <div className="flex flex-col items-center">
                        <div className={`
                          p-2 rounded-full
                          ${event.status === "completed" ? "bg-green-100" : "bg-gray-100"}
                        `}>
                          <Icon className={`w-4 h-4 ${event.status === "completed" ? "text-green-600" : "text-gray-400"}`} />
                        </div>
                        {index < timeline.length - 1 && (
                          <div className={`w-0.5 h-12 ${event.status === "completed" ? "bg-green-200" : "bg-gray-200"}`} />
                        )}
                      </div>
                      <div className="flex-1 pb-4">
                        <h4 className="font-medium text-gray-900 text-sm">{event.title}</h4>
                        <p className="text-sm text-gray-600 mt-1">{event.description}</p>
                        <p className="text-xs text-gray-500 mt-1">{event.time}</p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Actions */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Actions</h3>
              <div className="space-y-2">
                <Button variant="outline" className="w-full justify-start">
                  <MessageSquare className="w-4 h-4 mr-2" />
                  Add Comment
                </Button>
                <Button variant="outline" className="w-full justify-start">
                  <FileText className="w-4 h-4 mr-2" />
                  View History
                </Button>
                <Button variant="outline" className="w-full justify-start">
                  <AlertCircle className="w-4 h-4 mr-2" />
                  Request More Info
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
