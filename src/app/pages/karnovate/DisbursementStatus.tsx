import { TrendingUp, Download, Calendar, CheckCircle, AlertTriangle } from "lucide-react";
import { BarChart, Bar, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from "recharts";
import { Avatar, AvatarFallback, AvatarImage } from "../../components/ui/avatar";

export function DisbursementStatus() {
  const barData = [
    { day: "Mon", disbursed: 160, pending: 30 },
    { day: "Tue", disbursed: 190, pending: 40 },
    { day: "Wed", disbursed: 220, pending: 25 },
    { day: "Thu", disbursed: 250, pending: 35 },
    { day: "Fri", disbursed: 270, pending: 20 },
    { day: "Sat", disbursed: 300, pending: 15 },
    { day: "Sun", disbursed: 330, pending: 10 },
  ];

  const pieData = [
    { name: "Completed", value: 223, color: "#10b981" },
    { name: "Pending", value: 18, color: "#f59e0b" },
    { name: "Failed", value: 6, color: "#ef4444" },
  ];

  const bankProgress = [
    { name: "Chase Bank", employees: 145, percentage: 95, color: "bg-green-500" },
    { name: "Wells Fargo", employees: 68, percentage: 95, color: "bg-green-500" },
    { name: "Bank of America", employees: 32, percentage: 73, color: "bg-yellow-500" },
  ];

  const recentActivity = [
    {
      name: "Sarah Johnson",
      status: "Completed",
      amount: "$6,420",
      bank: "Chase Bank",
      time: "2 minutes ago",
      statusColor: "text-green-700",
      icon: "✓",
    },
    {
      name: "Michael Chen",
      status: "Completed",
      amount: "$4,880",
      bank: "Wells Fargo",
      time: "8 minutes ago",
      statusColor: "text-green-700",
      icon: "✓",
    },
    {
      name: "David Wilson",
      status: "Processing",
      amount: "$5,360",
      bank: "Bank of America",
      time: "12 minutes ago",
      statusColor: "text-yellow-700",
      icon: "⏳",
    },
    {
      name: "Emily Davis",
      status: "Failed",
      amount: "$4,200",
      bank: "Wells Fargo",
      time: "18 minutes ago",
      statusColor: "text-red-700",
      icon: "✗",
    },
  ];

  const allDisbursements = [
    {
      name: "Sarah Johnson",
      role: "Full-time",
      amount: "$6,420",
      bank: "Chase Bank",
      status: "Completed",
      date: "Dec 28, 2024",
      avatar: "https://i.pravatar.cc/150?img=5",
    },
    {
      name: "Michael Chen",
      role: "Full-time",
      amount: "$4,880",
      bank: "Wells Fargo",
      status: "Completed",
      date: "Dec 28, 2024",
      avatar: "https://i.pravatar.cc/150?img=7",
    },
    {
      name: "David Wilson",
      role: "Full-time",
      amount: "$5,360",
      bank: "Bank of America",
      status: "Processing",
      date: "Dec 28, 2024",
      avatar: "https://i.pravatar.cc/150?img=9",
    },
  ];

  const failedTransactions = [
    {
      name: "Emily Davis",
      role: "Full-time",
      amount: "$4,380",
      bank: "Bank of America",
      reason: "Invalid Account",
      action: "Retry",
      avatar: "https://i.pravatar.cc/150?img=10",
    },
    {
      name: "Robert Brown",
      role: "Part-time",
      amount: "$3,120",
      bank: "Wells Fargo",
      reason: "Insufficient Balance",
      action: "Retry",
      avatar: "https://i.pravatar.cc/150?img=12",
    },
  ];

  return (
    <div className="p-6">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Disbursement Status</h1>
          <nav className="flex items-center gap-2 text-sm text-gray-500 mt-2">
            <span>Home</span>
            <span>/</span>
            <span>Payroll</span>
            <span>/</span>
            <span className="text-gray-900">Disbursement</span>
          </nav>
        </div>
      </div>

      {/* Summary Banner */}
      <div className="bg-gradient-to-r from-green-600 to-green-700 rounded-xl shadow-lg p-8 mb-8 text-white">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h2 className="text-xl font-bold mb-2">Salary Disbursement Tracking</h2>
            <p className="text-green-100">Monitor and track December 2024 payroll disbursement status</p>
          </div>
          <button className="px-4 py-2 bg-white text-green-700 rounded-lg hover:bg-green-50 flex items-center gap-2">
            <Download className="w-4 h-4" />
            Export
          </button>
        </div>

        <div className="grid grid-cols-4 gap-6">
          <div>
            <p className="text-green-100 text-sm mb-1">Total Amount</p>
            <p className="text-2xl font-bold">$1,447,809</p>
          </div>
          <div>
            <p className="text-green-100 text-sm mb-1">Disbursed</p>
            <p className="text-2xl font-bold">$1,362,501 (90%)</p>
          </div>
          <div>
            <p className="text-green-100 text-sm mb-1">Pending</p>
            <p className="text-2xl font-bold">$65,748 (5%)</p>
          </div>
          <div>
            <p className="text-green-100 text-sm mb-1">Employees</p>
            <p className="text-2xl font-bold">247 Total</p>
          </div>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-4 gap-6 mb-8">
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <div className="flex items-center gap-3 mb-3">
            <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
              <CheckCircle className="w-6 h-6 text-green-600" />
            </div>
            <span className="px-2 py-1 bg-green-100 text-green-700 rounded text-xs font-medium">+2.5%</span>
          </div>
          <p className="text-3xl font-bold text-gray-900 mb-1">223</p>
          <p className="text-sm text-gray-600">Successfully Disbursed</p>
          <p className="text-xs text-gray-500 mt-1">90.3% of total employees</p>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <div className="flex items-center gap-3 mb-3">
            <div className="w-12 h-12 bg-yellow-100 rounded-lg flex items-center justify-center">
              <Calendar className="w-6 h-6 text-yellow-600" />
            </div>
            <span className="px-2 py-1 bg-yellow-100 text-yellow-700 rounded text-xs font-medium">Pending</span>
          </div>
          <p className="text-3xl font-bold text-gray-900 mb-1">18</p>
          <p className="text-sm text-gray-600">Processing</p>
          <p className="text-xs text-gray-500 mt-1">Transfer in next batch</p>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <div className="flex items-center gap-3 mb-3">
            <div className="w-12 h-12 bg-red-100 rounded-lg flex items-center justify-center">
              <AlertTriangle className="w-6 h-6 text-red-600" />
            </div>
            <span className="px-2 py-1 bg-red-100 text-red-700 rounded text-xs font-medium">Action</span>
          </div>
          <p className="text-3xl font-bold text-gray-900 mb-1">6</p>
          <p className="text-sm text-gray-600">Failed Transactions</p>
          <p className="text-xs text-gray-500 mt-1">Requires immediate attention</p>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <div className="flex items-center gap-3 mb-3">
            <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
              <TrendingUp className="w-6 h-6 text-blue-600" />
            </div>
            <span className="px-2 py-1 bg-blue-100 text-blue-700 rounded text-xs font-medium">15%</span>
          </div>
          <p className="text-3xl font-bold text-gray-900 mb-1">$1.39M</p>
          <p className="text-sm text-gray-600">Total Disbursed</p>
          <p className="text-xs text-gray-500 mt-1">Out of $1.45M total</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
        {/* Disbursement Progress Chart */}
        <div className="lg:col-span-2 bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-lg font-bold text-gray-900">Disbursement Progress</h2>
            <span className="text-sm text-gray-600">Real-time tracking of salary disbursement</span>
            <span className="px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-sm font-medium">Last 7 Days</span>
          </div>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={barData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
              <XAxis dataKey="day" />
              <YAxis />
              <Tooltip />
              <Legend />
              <Bar dataKey="disbursed" fill="#10b981" name="Disbursed" stackId="a" />
              <Bar dataKey="pending" fill="#f59e0b" name="Pending" stackId="a" />
            </BarChart>
          </ResponsiveContainer>

          {/* Bank Progress */}
          <div className="mt-8 space-y-4">
            {bankProgress.map((bank) => (
              <div key={bank.name}>
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center gap-3">
                    <span className="text-sm font-medium text-gray-900">{bank.name}</span>
                    <span className="text-xs text-gray-500">{bank.employees} employees</span>
                  </div>
                  <span className="text-sm font-bold text-gray-900">{bank.percentage}%</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div className={`${bank.color} h-2 rounded-full`} style={{ width: `${bank.percentage}%` }} />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Status Breakdown */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <h2 className="text-lg font-bold text-gray-900 mb-6">Status Breakdown</h2>
          <p className="text-sm text-gray-600 mb-4">Current disbursement status</p>
          
          <ResponsiveContainer width="100%" height={200}>
            <PieChart>
              <Pie
                data={pieData}
                cx="50%"
                cy="50%"
                innerRadius={60}
                outerRadius={80}
                paddingAngle={5}
                dataKey="value"
              >
                {pieData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>

          <div className="mt-6 space-y-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 bg-green-500 rounded"></div>
                <span className="text-sm text-gray-700">Completed</span>
              </div>
              <span className="text-sm font-bold text-gray-900">90.3%</span>
            </div>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 bg-yellow-500 rounded"></div>
                <span className="text-sm text-gray-700">Processing</span>
              </div>
              <span className="text-sm font-bold text-gray-900">7.3%</span>
            </div>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 bg-red-500 rounded"></div>
                <span className="text-sm text-gray-700">Failed</span>
              </div>
              <span className="text-sm font-bold text-gray-900">2.4%</span>
            </div>
          </div>

          {/* Recent Activity */}
          <div className="mt-8">
            <h3 className="font-bold text-gray-900 mb-4">Activity</h3>
            <p className="text-sm text-gray-600 mb-4">Recent updates</p>
            <div className="space-y-3">
              {recentActivity.map((activity, i) => (
                <div key={i} className="flex items-start gap-2">
                  <span className={`mt-1 ${activity.statusColor}`}>{activity.icon}</span>
                  <div className="flex-1">
                    <p className="text-sm font-medium text-gray-900">{activity.name} - {activity.status}</p>
                    <p className="text-xs text-gray-600">{activity.amount} disbursed to {activity.bank}</p>
                    <p className="text-xs text-gray-500 mt-1">{activity.time}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Failed Transactions */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 mb-6">
        <div className="p-6 border-b border-gray-200 flex items-center justify-between">
          <div>
            <h2 className="text-lg font-bold text-gray-900">Failed Transactions</h2>
            <p className="text-sm text-gray-600">Transactions requiring immediate attention</p>
          </div>
          <button className="px-4 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600">
            Retry All
          </button>
        </div>

        <table className="w-full">
          <thead className="bg-gray-50 border-b border-gray-200">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Employee</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Amount</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Bank</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Reason</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Action</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200">
            {failedTransactions.map((item) => (
              <tr key={item.name} className="hover:bg-gray-50">
                <td className="px-6 py-4">
                  <div className="flex items-center gap-3">
                    <Avatar>
                      <AvatarImage src={item.avatar} />
                      <AvatarFallback>{item.name[0]}</AvatarFallback>
                    </Avatar>
                    <div>
                      <p className="font-medium text-gray-900">{item.name}</p>
                      <p className="text-sm text-gray-600">{item.role}</p>
                    </div>
                  </div>
                </td>
                <td className="px-6 py-4 font-medium text-gray-900">{item.amount}</td>
                <td className="px-6 py-4 text-gray-900">{item.bank}</td>
                <td className="px-6 py-4">
                  <span className="px-2 py-1 bg-red-100 text-red-700 rounded text-xs font-medium">
                    {item.reason}
                  </span>
                </td>
                <td className="px-6 py-4">
                  <button className="px-3 py-1 bg-blue-500 text-white rounded text-sm hover:bg-blue-600">
                    {item.action}
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* All Disbursements */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200">
        <div className="p-6 border-b border-gray-200 flex items-center justify-between">
          <div>
            <h2 className="text-lg font-bold text-gray-900">All Disbursements</h2>
            <p className="text-sm text-gray-600">Complete list of salary disbursements</p>
          </div>
          <button className="px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 flex items-center gap-2">
            <Download className="w-4 h-4" />
            Export
          </button>
        </div>

        <table className="w-full">
          <thead className="bg-gray-50 border-b border-gray-200">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Employee</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Amount</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Bank</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Status</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Date</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200">
            {allDisbursements.map((item) => (
              <tr key={item.name} className="hover:bg-gray-50">
                <td className="px-6 py-4">
                  <div className="flex items-center gap-3">
                    <Avatar>
                      <AvatarImage src={item.avatar} />
                      <AvatarFallback>{item.name[0]}</AvatarFallback>
                    </Avatar>
                    <div>
                      <p className="font-medium text-gray-900">{item.name}</p>
                      <p className="text-sm text-gray-600">{item.role}</p>
                    </div>
                  </div>
                </td>
                <td className="px-6 py-4 font-medium text-gray-900">{item.amount}</td>
                <td className="px-6 py-4 text-gray-900">{item.bank}</td>
                <td className="px-6 py-4">
                  <span className={`px-2 py-1 rounded text-xs font-medium ${
                    item.status === "Completed" ? "bg-green-100 text-green-700" : "bg-yellow-100 text-yellow-700"
                  }`}>
                    {item.status}
                  </span>
                </td>
                <td className="px-6 py-4 text-sm text-gray-600">{item.date}</td>
              </tr>
            ))}
          </tbody>
        </table>

        <div className="p-4 border-t border-gray-200 text-sm text-gray-600">
          Showing 1-10 of 247 entries
        </div>
      </div>
    </div>
  );
}
