import { DollarSign, Users, Clock, AlertTriangle } from "lucide-react";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, Legend } from "recharts";

export function PayrollDashboardAdmin() {
  const payrollTrends = [
    { month: "Jan", amount: 790 },
    { month: "Feb", amount: 805 },
    { month: "Mar", amount: 820 },
    { month: "Apr", amount: 835 },
    { month: "May", amount: 847 },
  ];

  const departmentCosts = [
    { name: "Engineering", value: 37.8, color: "#3b82f6" },
    { name: "Sales", value: 21.6, color: "#10b981" },
    { name: "Marketing", value: 14.9, color: "#f59e0b" },
    { name: "Product", value: 11.2, color: "#ef4444" },
    { name: "Design", value: 10.3, color: "#8b5cf6" },
    { name: "HR", value: 4.2, color: "#06b6d4" },
  ];

  const recentActivity = [
    {
      icon: "✅",
      iconBg: "bg-green-100",
      action: "Payroll processed successfully",
      details: "Monthly payroll for December 2024 completed for all employees",
      time: "6 minutes ago",
    },
    {
      icon: "👤",
      iconBg: "bg-blue-100",
      action: "New employee added",
      details: "John Martinez joined the Engineering department",
      time: "2 hours ago",
    },
    {
      icon: "⏰",
      iconBg: "bg-orange-100",
      action: "Overtime hours submitted",
      details: "15 employees submitted overtime for approval",
      time: "4 hours ago",
    },
    {
      icon: "⚠️",
      iconBg: "bg-red-100",
      action: "Tax compliance alert",
      details: "Q4 tax filing deadline approaching in 7 days",
      time: "1 day ago",
    },
  ];

  return (
    <div className="p-6">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Payroll Dashboard</h1>
          <nav className="flex items-center gap-2 text-sm text-gray-500 mt-2">
            <span className="text-blue-600">Home</span>
            <span>/</span>
            <span className="text-blue-600">Payroll</span>
            <span>/</span>
            <span className="text-gray-900">Dashboard</span>
          </nav>
        </div>
        <button className="px-4 py-2 bg-orange-500 text-white rounded-lg hover:bg-orange-600 flex items-center gap-2">
          + Run Payroll
        </button>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-4 gap-6 mb-8">
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <div className="flex items-center justify-between mb-3">
            <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
              <DollarSign className="w-6 h-6 text-blue-600" />
            </div>
            <span className="px-2 py-1 bg-green-100 text-green-700 rounded text-xs font-medium">+5.2%</span>
          </div>
          <p className="text-3xl font-bold text-gray-900 mb-1">$847,250</p>
          <p className="text-sm text-gray-600">Total Payroll (This Month)</p>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <div className="flex items-center justify-between mb-3">
            <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
              <Users className="w-6 h-6 text-green-600" />
            </div>
            <span className="px-2 py-1 bg-green-100 text-green-700 rounded text-xs font-medium">+2</span>
          </div>
          <p className="text-3xl font-bold text-gray-900 mb-1">247</p>
          <p className="text-sm text-gray-600">Active Employees</p>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <div className="flex items-center justify-between mb-3">
            <div className="w-12 h-12 bg-yellow-100 rounded-lg flex items-center justify-center">
              <Clock className="w-6 h-6 text-yellow-600" />
            </div>
            <span className="px-2 py-1 bg-yellow-100 text-yellow-700 rounded text-xs font-medium">15</span>
          </div>
          <p className="text-3xl font-bold text-gray-900 mb-1">2,847</p>
          <p className="text-sm text-gray-600">Hours Worked</p>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <div className="flex items-center justify-between mb-3">
            <div className="w-12 h-12 bg-red-100 rounded-lg flex items-center justify-center">
              <AlertTriangle className="w-6 h-6 text-red-600" />
            </div>
            <span className="px-2 py-1 bg-red-100 text-red-700 rounded text-xs font-medium">2</span>
          </div>
          <p className="text-3xl font-bold text-gray-900 mb-1">7</p>
          <p className="text-sm text-gray-600">Pending Approvals</p>
        </div>
      </div>

      <div className="grid grid-cols-3 gap-6">
        {/* Payroll Trends */}
        <div className="col-span-2 space-y-6">
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <h2 className="text-lg font-bold text-gray-900 mb-6">Payroll Trends</h2>

            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={payrollTrends}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                <XAxis dataKey="month" stroke="#666" style={{ fontSize: "12px" }} />
                <YAxis stroke="#666" style={{ fontSize: "12px" }} />
                <Tooltip />
                <Line
                  type="monotone"
                  dataKey="amount"
                  stroke="#f59e0b"
                  strokeWidth={3}
                  dot={{ fill: "#f59e0b", r: 5 }}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>

          {/* Recent Payroll Activity */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-lg font-bold text-gray-900">Recent Payroll Activity</h2>
              <button className="text-sm text-blue-600 hover:underline">View More</button>
            </div>

            <div className="space-y-4">
              {recentActivity.map((activity, i) => (
                <div key={i} className="flex items-start gap-3 p-4 bg-gray-50 rounded-lg">
                  <div className={`w-10 h-10 ${activity.iconBg} rounded-full flex items-center justify-center text-lg flex-shrink-0`}>
                    {activity.icon}
                  </div>
                  <div className="flex-1">
                    <p className="font-medium text-gray-900 mb-1">{activity.action}</p>
                    <p className="text-sm text-gray-600">{activity.details}</p>
                    <p className="text-xs text-gray-500 mt-1">{activity.time}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Department Costs */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <h2 className="text-lg font-bold text-gray-900 mb-6">Department Costs</h2>

          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={departmentCosts}
                cx="50%"
                cy="50%"
                labelLine={false}
                label={(entry) => `${entry.value}%`}
                outerRadius={100}
                fill="#8884d8"
                dataKey="value"
              >
                {departmentCosts.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Legend />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}
