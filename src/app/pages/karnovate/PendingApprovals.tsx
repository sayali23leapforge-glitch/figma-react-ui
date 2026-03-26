import { AlertTriangle, Calendar, DollarSign, CheckCircle, X, Eye, Filter } from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "../../components/ui/avatar";

export function PendingApprovals() {
  const complianceAlerts = [
    {
      title: "Safety Training Expired",
      description: "15 employees have expired safety certifications",
      dueText: "Due: Immediate Action Required",
      priority: "Critical",
      color: "bg-red-50 border-red-200",
      badgeColor: "bg-red-100 text-red-700",
      actions: [
        { label: "Schedule Training", color: "bg-red-500" },
        { label: "View Details", color: "border-gray-300" },
      ],
    },
    {
      title: "Work Hours Violation",
      description: "3 employees exceeded maximum weekly hours",
      dueText: "Week ending: Dec 13, 2024",
      priority: "High",
      color: "bg-orange-50 border-orange-200",
      badgeColor: "bg-orange-100 text-orange-700",
      actions: [
        { label: "Review Cases", color: "bg-orange-500" },
        { label: "Generate Report", color: "border-gray-300" },
      ],
    },
    {
      title: "Medical Records Update",
      description: "8 employees need updated medical clearances",
      dueText: "Due: Within 30 days",
      priority: "Medium",
      color: "bg-yellow-50 border-yellow-200",
      badgeColor: "bg-yellow-100 text-yellow-700",
      actions: [
        { label: "Send Reminders", color: "bg-yellow-600" },
        { label: "View List", color: "border-gray-300" },
      ],
    },
    {
      title: "Mandatory Training Due",
      description: "22 employees need compliance training",
      dueText: "Due: End of Quarter",
      priority: "Medium",
      color: "bg-blue-50 border-blue-200",
      badgeColor: "bg-blue-100 text-blue-700",
      actions: [
        { label: "Enroll Now", color: "bg-blue-500" },
        { label: "View Progress", color: "border-gray-300" },
      ],
    },
  ];

  const leaveRequests = [
    {
      name: "John Smith",
      department: "Engineering",
      avatar: "https://i.pravatar.cc/150?img=3",
      leaveType: "Vacation Leave",
      dates: "Dec 20 - Dec 27, 2024 (8 days)",
      status: "Pending",
    },
    {
      name: "Lisa Chen",
      department: "Marketing",
      avatar: "https://i.pravatar.cc/150?img=5",
      leaveType: "Sick Leave",
      dates: "Dec 16 - Dec 17, 2024 (2 days)",
      status: "Pending",
    },
    {
      name: "David Park",
      department: "Sales",
      avatar: "https://i.pravatar.cc/150?img=7",
      leaveType: "Personal Leave",
      dates: "Dec 22 - Dec 23, 2024 (2 days)",
      status: "Pending",
    },
    {
      name: "Maria Garcia",
      department: "Product",
      avatar: "https://i.pravatar.cc/150?img=9",
      leaveType: "Remote Work Request",
      dates: "Jan 2 - Jan 31, 2025 (20 days)",
      status: "Pending",
    },
    {
      name: "Tom Anderson",
      department: "Finance",
      avatar: "https://i.pravatar.cc/150?img=13",
      leaveType: "Vacation Leave",
      dates: "Jan 15 - Jan 17, 2025 (3 days)",
      status: "Pending",
    },
    {
      name: "Sarah Johnson",
      department: "Operations",
      avatar: "https://i.pravatar.cc/150?img=14",
      leaveType: "Maternity Leave",
      dates: "Feb 1 - May 1, 2025 (90 days)",
      status: "Pending",
    },
  ];

  const expenseApprovals = [
    {
      name: "Mike Ross",
      department: "Legal",
      avatar: "https://i.pravatar.cc/150?img=15",
      category: "Travel",
      amount: "$1,245.00",
      date: "Dec 15, 2024",
    },
    {
      name: "Emma Wilson",
      department: "Design",
      avatar: "https://i.pravatar.cc/150?img=16",
      category: "Equipment",
      amount: "$890.50",
      date: "Dec 14, 2024",
    },
  ];

  return (
    <div className="p-6">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Pending Approvals</h1>
          <nav className="flex items-center gap-2 text-sm text-gray-500 mt-2">
            <span>Home</span>
            <span>/</span>
            <span>HRM</span>
            <span>/</span>
            <span className="text-gray-900">Pending Approvals</span>
          </nav>
        </div>
        <button className="px-4 py-2 bg-orange-500 text-white rounded-lg hover:bg-orange-600">
          + New Employee
        </button>
      </div>

      {/* Compliance Alerts */}
      <div className="mb-8">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-xl font-bold text-gray-900">Compliance Alerts</h2>
          <div className="flex items-center gap-2">
            <span className="px-3 py-1 bg-red-100 text-red-700 rounded-full text-sm font-medium flex items-center gap-1">
              <AlertTriangle className="w-4 h-4" />
              High Priority
            </span>
            <button className="px-3 py-1 text-blue-600 text-sm font-medium hover:bg-blue-50 rounded">
              View All
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {complianceAlerts.map((alert) => (
            <div key={alert.title} className={`${alert.color} border rounded-xl p-6`}>
              <div className="flex items-start justify-between mb-3">
                <div className="flex items-start gap-3">
                  <AlertTriangle className="w-6 h-6 text-red-600 flex-shrink-0 mt-1" />
                  <div>
                    <h3 className="font-bold text-gray-900 mb-1">{alert.title}</h3>
                    <p className="text-sm text-gray-700">{alert.description}</p>
                  </div>
                </div>
                <span className={`px-2 py-1 rounded text-xs font-medium ${alert.badgeColor}`}>
                  {alert.priority}
                </span>
              </div>
              <p className="text-sm text-gray-600 mb-4">{alert.dueText}</p>
              <div className="flex gap-2">
                {alert.actions.map((action) => (
                  <button
                    key={action.label}
                    className={`px-4 py-2 rounded-lg text-sm font-medium ${
                      action.color.startsWith("bg-")
                        ? `${action.color} text-white hover:opacity-90`
                        : `border ${action.color} text-gray-700 hover:bg-gray-50`
                    }`}
                  >
                    {action.label}
                  </button>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Leave Requests */}
      <div className="mb-8">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-xl font-bold text-gray-900">Leave Requests</h2>
          <div className="flex items-center gap-2">
            <select className="px-3 py-1 border border-gray-300 rounded text-sm">
              <option>All Types</option>
              <option>Vacation Leave</option>
              <option>Sick Leave</option>
            </select>
            <button className="px-3 py-1 text-blue-600 text-sm font-medium hover:bg-blue-50 rounded">
              View All
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {leaveRequests.map((request) => (
            <div key={request.name} className="bg-white border border-gray-200 rounded-xl p-6">
              <div className="flex items-center gap-3 mb-4">
                <Avatar>
                  <AvatarImage src={request.avatar} />
                  <AvatarFallback>{request.name[0]}</AvatarFallback>
                </Avatar>
                <div className="flex-1">
                  <p className="font-bold text-gray-900">{request.name}</p>
                  <p className="text-sm text-gray-600">{request.department}</p>
                </div>
                <span className="px-2 py-1 bg-yellow-100 text-yellow-700 rounded text-xs font-medium">
                  {request.status}
                </span>
              </div>

              <div className="mb-4">
                <p className="font-medium text-gray-900 mb-1">{request.leaveType}</p>
                <p className="text-sm text-gray-600">{request.dates}</p>
              </div>

              <div className="flex gap-2">
                <button className="flex-1 px-3 py-2 bg-green-500 text-white rounded-lg text-sm font-medium hover:bg-green-600 flex items-center justify-center gap-1">
                  <CheckCircle className="w-4 h-4" />
                  Approve
                </button>
                <button className="flex-1 px-3 py-2 bg-red-500 text-white rounded-lg text-sm font-medium hover:bg-red-600 flex items-center justify-center gap-1">
                  <X className="w-4 h-4" />
                  Reject
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Expense Approvals */}
      <div>
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-xl font-bold text-gray-900">Expense Approvals</h2>
          <div className="flex items-center gap-2">
            <button className="px-3 py-1 border border-gray-300 rounded text-sm hover:bg-gray-50">
              All Expenses
            </button>
            <button className="px-3 py-1 text-blue-600 text-sm font-medium hover:bg-blue-50 rounded">
              View All
            </button>
          </div>
        </div>

        <div className="bg-white border border-gray-200 rounded-xl overflow-hidden">
          <table className="w-full">
            <thead className="bg-gray-50 border-b border-gray-200">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Employee</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Category</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Amount</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Date</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {expenseApprovals.map((expense) => (
                <tr key={expense.name} className="hover:bg-gray-50">
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <Avatar>
                        <AvatarImage src={expense.avatar} />
                        <AvatarFallback>{expense.name[0]}</AvatarFallback>
                      </Avatar>
                      <div>
                        <p className="font-medium text-gray-900">{expense.name}</p>
                        <p className="text-sm text-gray-600">{expense.department}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <span className={`px-2 py-1 rounded text-xs font-medium ${
                      expense.category === "Travel" ? "bg-blue-100 text-blue-700" : "bg-purple-100 text-purple-700"
                    }`}>
                      {expense.category}
                    </span>
                  </td>
                  <td className="px-6 py-4 font-medium text-gray-900">{expense.amount}</td>
                  <td className="px-6 py-4 text-sm text-gray-600">{expense.date}</td>
                  <td className="px-6 py-4">
                    <div className="flex gap-2">
                      <button className="p-2 bg-green-500 text-white rounded hover:bg-green-600">
                        <CheckCircle className="w-4 h-4" />
                      </button>
                      <button className="p-2 bg-red-500 text-white rounded hover:bg-red-600">
                        <X className="w-4 h-4" />
                      </button>
                    </div>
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
