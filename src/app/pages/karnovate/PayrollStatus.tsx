import { DollarSign, Users, Clock, Calendar, Download, CheckCircle, AlertCircle } from "lucide-react";

export function PayrollStatus() {
  const departmentStatus = [
    {
      department: "Engineering",
      icon: "💻",
      iconColor: "bg-blue-100",
      employees: 78,
      amount: "$312,450",
      status: "Completed",
      statusBadge: "bg-green-100 text-green-700",
      lastProcessed: "Dec 15, 2024",
    },
    {
      department: "Sales",
      icon: "📊",
      iconColor: "bg-green-100",
      employees: 45,
      amount: "$189,230",
      status: "Completed",
      statusBadge: "bg-green-100 text-green-700",
      lastProcessed: "Dec 15, 2024",
    },
    {
      department: "Marketing",
      icon: "📈",
      iconColor: "bg-purple-100",
      employees: 32,
      amount: "$124,880",
      status: "Pending",
      statusBadge: "bg-yellow-100 text-yellow-700",
      lastProcessed: "-",
    },
    {
      department: "Product",
      icon: "🎨",
      iconColor: "bg-orange-100",
      employees: 28,
      amount: "$118,340",
      status: "Completed",
      statusBadge: "bg-green-100 text-green-700",
      lastProcessed: "Dec 15, 2024",
    },
    {
      department: "Design",
      icon: "✏️",
      iconColor: "bg-pink-100",
      employees: 24,
      amount: "$96,720",
      status: "Pending",
      statusBadge: "bg-yellow-100 text-yellow-700",
      lastProcessed: "-",
    },
  ];

  const pendingActions = [
    {
      title: "Marketing Department Approval Required",
      description: "32 employees • $124,880 total",
      priority: "High Priority",
      priorityBadge: "bg-red-100 text-red-700",
      actions: [
        { label: "✓ Approve & Process", color: "bg-red-500 text-white" },
        { label: "View Details", color: "border border-gray-300 text-gray-700" },
      ],
    },
    {
      title: "Design Team Overtime Verification",
      description: "24 employees • $96,720 total",
      priority: "Medium",
      priorityBadge: "bg-yellow-100 text-yellow-700",
      actions: [
        { label: "✓ Verify & Process", color: "bg-yellow-500 text-white" },
        { label: "Review Hours", color: "border border-gray-300 text-gray-700" },
      ],
    },
    {
      title: "Tax Document Generation",
      description: "All departments • End of year processing",
      priority: "Low Priority",
      priorityBadge: "bg-blue-100 text-blue-700",
      actions: [
        { label: "📄 Generate Documents", color: "bg-blue-500 text-white" },
        { label: "Schedule Later", color: "border border-gray-300 text-gray-700" },
      ],
    },
  ];

  const recentPayrollRuns = [
    {
      period: "November 2024 Payroll",
      dateRange: "Processed on Nov 29, 2024",
      employees: "247 employees",
      amount: "$823,560",
      status: "Complete",
      statusBadge: "bg-green-100 text-green-700",
    },
    {
      period: "October 2024 Payroll",
      dateRange: "Processed on Oct 31, 2024",
      employees: "245 employees",
      amount: "$819,340",
      status: "Complete",
      statusBadge: "bg-green-100 text-green-700",
    },
    {
      period: "September 2024 Payroll",
      dateRange: "Processed on Sep 30, 2024",
      employees: "242 employees",
      amount: "$811,230",
      status: "Complete",
      statusBadge: "bg-green-100 text-green-700",
    },
  ];

  return (
    <div className="p-6">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Payroll Status</h1>
          <nav className="flex items-center gap-2 text-sm text-gray-500 mt-2">
            <span className="text-blue-600">Home</span>
            <span>/</span>
            <span className="text-blue-600">HRM</span>
            <span>/</span>
            <span className="text-gray-900">Payroll Status</span>
          </nav>
        </div>
        <div className="flex items-center gap-3">
          <button className="w-10 h-10 bg-red-100 rounded-full flex items-center justify-center relative">
            <span className="text-lg">🔔</span>
            <span className="absolute top-0 right-0 w-5 h-5 bg-red-500 text-white text-xs rounded-full flex items-center justify-center">
              5
            </span>
          </button>
          <button className="px-4 py-2 bg-orange-500 text-white rounded-lg hover:bg-orange-600 flex items-center gap-2">
            + Run Payroll
          </button>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-4 gap-6 mb-8">
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <div className="flex items-center justify-between mb-3">
            <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
              <DollarSign className="w-6 h-6 text-green-600" />
            </div>
            <span className="px-2 py-1 bg-green-100 text-green-700 rounded text-xs font-medium">Complete</span>
          </div>
          <p className="text-3xl font-bold text-gray-900 mb-1">$847K</p>
          <p className="text-sm text-gray-600">Current Month Total</p>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <div className="flex items-center justify-between mb-3">
            <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
              <Users className="w-6 h-6 text-blue-600" />
            </div>
            <span className="px-2 py-1 bg-blue-100 text-blue-700 rounded text-xs font-medium">247</span>
          </div>
          <p className="text-3xl font-bold text-gray-900 mb-1">247</p>
          <p className="text-sm text-gray-600">Employees Processed</p>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <div className="flex items-center justify-between mb-3">
            <div className="w-12 h-12 bg-yellow-100 rounded-lg flex items-center justify-center">
              <Clock className="w-6 h-6 text-yellow-600" />
            </div>
            <span className="px-2 py-1 bg-yellow-100 text-yellow-700 rounded text-xs font-medium">Pending</span>
          </div>
          <p className="text-3xl font-bold text-gray-900 mb-1">3</p>
          <p className="text-sm text-gray-600">Pending Approvals</p>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <div className="flex items-center justify-between mb-3">
            <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center">
              <Calendar className="w-6 h-6 text-purple-600" />
            </div>
            <span className="px-2 py-1 bg-purple-100 text-purple-700 rounded text-xs font-medium">Dec 30</span>
          </div>
          <p className="text-3xl font-bold text-gray-900 mb-1">Dec 30</p>
          <p className="text-sm text-gray-600">Next Pay Date</p>
        </div>
      </div>

      {/* Payroll Status by Department */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 mb-6">
        <div className="p-6 border-b border-gray-200 flex items-center justify-between">
          <h2 className="text-lg font-bold text-gray-900">Payroll Status by Department</h2>
          <div className="flex items-center gap-3">
            <select className="px-3 py-1 border border-gray-300 rounded text-sm">
              <option>December 2024</option>
              <option>November 2024</option>
              <option>October 2024</option>
            </select>
            <button className="px-3 py-1 border border-gray-300 rounded text-sm flex items-center gap-1 hover:bg-gray-50">
              <Download className="w-4 h-4" />
              Export
            </button>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50 border-b border-gray-200">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Department</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Employees</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Total Amount</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Status</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Last Processed</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {departmentStatus.map((dept, i) => (
                <tr key={i} className="hover:bg-gray-50">
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <div className={`w-10 h-10 ${dept.iconColor} rounded-lg flex items-center justify-center text-lg`}>
                        {dept.icon}
                      </div>
                      <span className="font-medium text-gray-900">{dept.department}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-gray-900">{dept.employees}</td>
                  <td className="px-6 py-4 font-medium text-gray-900">{dept.amount}</td>
                  <td className="px-6 py-4">
                    <span className={`px-3 py-1 rounded text-xs font-medium ${dept.statusBadge}`}>
                      {dept.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-gray-900">{dept.lastProcessed}</td>
                  <td className="px-6 py-4">
                    <button className="text-blue-600 hover:underline text-sm">
                      {dept.status === "Completed" ? "View Details" : "Process Now"}
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Pending Actions */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 mb-6">
        <div className="p-6 border-b border-gray-200 flex items-center justify-between">
          <h2 className="text-lg font-bold text-gray-900">Pending Actions</h2>
          <span className="px-2 py-1 bg-red-100 text-red-700 rounded text-xs font-medium">3 Items</span>
        </div>

        <div className="p-6 space-y-4">
          {pendingActions.map((action, i) => (
            <div
              key={i}
              className={`p-6 rounded-lg border-2 ${
                i === 0
                  ? "bg-red-50 border-red-200"
                  : i === 1
                  ? "bg-yellow-50 border-yellow-200"
                  : "bg-blue-50 border-blue-200"
              }`}
            >
              <div className="flex items-start justify-between mb-4">
                <div>
                  <h3 className="font-bold text-gray-900 mb-1">{action.title}</h3>
                  <p className="text-sm text-gray-600">{action.description}</p>
                </div>
                <span className={`px-3 py-1 rounded text-xs font-medium ${action.priorityBadge}`}>
                  {action.priority}
                </span>
              </div>
              <div className="flex gap-3">
                {action.actions.map((btn, j) => (
                  <button key={j} className={`px-4 py-2 rounded-lg hover:opacity-90 ${btn.color}`}>
                    {btn.label}
                  </button>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Recent Payroll Runs */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200">
        <div className="p-6 border-b border-gray-200 flex items-center justify-between">
          <h2 className="text-lg font-bold text-gray-900">Recent Payroll Runs</h2>
          <button className="text-sm text-blue-600 hover:underline">View All History</button>
        </div>

        <div className="p-6 space-y-3">
          {recentPayrollRuns.map((run, i) => (
            <div key={i} className="flex items-center gap-4 p-4 bg-gray-50 rounded-lg">
              <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center flex-shrink-0">
                <CheckCircle className="w-5 h-5 text-green-600" />
              </div>
              <div className="flex-1">
                <h3 className="font-bold text-gray-900">{run.period}</h3>
                <p className="text-sm text-gray-600">{run.dateRange} • {run.employees}</p>
              </div>
              <div className="text-right">
                <p className="font-bold text-gray-900 text-lg">{run.amount}</p>
                <span className={`px-2 py-0.5 rounded text-xs font-medium ${run.statusBadge}`}>
                  {run.status}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
