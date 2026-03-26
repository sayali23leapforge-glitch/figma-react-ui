import { DollarSign, Users, Clock, TrendingUp, Download, Eye } from "lucide-react";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";

export function PayrollDashboardIAM() {
  const monthlyTrends = [
    { month: "Jan", amount: 2.0 },
    { month: "Feb", amount: 2.1 },
    { month: "Mar", amount: 2.15 },
    { month: "Apr", amount: 2.2 },
    { month: "May", amount: 2.25 },
    { month: "Jun", amount: 2.3 },
    { month: "Jul", amount: 2.35 },
    { month: "Aug", amount: 2.4 },
    { month: "Sep", amount: 2.42 },
    { month: "Oct", amount: 2.45 },
    { month: "Nov", amount: 2.48 },
    { month: "Dec", amount: 2.5 },
  ];

  const recentPayrollRuns = [
    {
      period: "December 2024",
      dateRange: "Dec 1 - Dec 31",
      employees: 247,
      grossAmount: "$2,847,350",
      deductions: "$456,280",
      netAmount: "$2,391,070",
      status: "Completed",
      statusBadge: "bg-green-100 text-green-700",
    },
    {
      period: "November 2024",
      dateRange: "Nov 1 - Nov 30",
      employees: 245,
      grossAmount: "$2,798,420",
      deductions: "$448,960",
      netAmount: "$2,349,460",
      status: "Completed",
      statusBadge: "bg-green-100 text-green-700",
    },
    {
      period: "October 2024",
      dateRange: "Oct 1 - Oct 31",
      employees: 243,
      grossAmount: "$2,756,890",
      deductions: "$442,120",
      netAmount: "$2,314,770",
      status: "Completed",
      statusBadge: "bg-green-100 text-green-700",
    },
  ];

  const departmentPayroll = [
    { name: "Engineering", amount: "$842K", color: "bg-blue-500", percentage: "37%" },
    { name: "Sales", amount: "$624K", color: "bg-green-500", percentage: "23%" },
    { name: "Marketing", amount: "$458K", color: "bg-purple-500", percentage: "17%" },
    { name: "Operations", amount: "$298K", color: "bg-orange-500", percentage: "11%" },
    { name: "HR", amount: "$180K", color: "bg-red-500", percentage: "12%" },
  ];

  return (
    <div className="p-6">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Payroll Dashboard</h1>
          <nav className="flex items-center gap-2 text-sm text-gray-500 mt-2">
            <span className="text-blue-600">Home</span>
            <span>/</span>
            <span className="text-blue-600">HRM</span>
            <span>/</span>
            <span className="text-gray-900">Payroll Dashboard</span>
          </nav>
        </div>
        <div className="flex items-center gap-3">
          <button className="w-10 h-10 bg-red-100 rounded-full flex items-center justify-center relative">
            <span className="text-lg">🔔</span>
            <span className="absolute top-0 right-0 w-5 h-5 bg-red-500 text-white text-xs rounded-full flex items-center justify-center">
              3
            </span>
          </button>
          <button className="px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 flex items-center gap-2">
            + Process Payroll
          </button>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-4 gap-6 mb-8">
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <div className="flex items-center justify-between mb-3">
            <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
              <DollarSign className="w-6 h-6 text-blue-600" />
            </div>
            <span className="px-2 py-1 bg-green-100 text-green-700 rounded text-xs font-medium">+3%</span>
          </div>
          <p className="text-3xl font-bold text-gray-900 mb-1">$2.4M</p>
          <p className="text-sm text-gray-600">Total Payroll This Month</p>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <div className="flex items-center justify-between mb-3">
            <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
              <Users className="w-6 h-6 text-green-600" />
            </div>
            <span className="px-2 py-1 bg-blue-100 text-blue-700 rounded text-xs font-medium">247</span>
          </div>
          <p className="text-3xl font-bold text-gray-900 mb-1">245</p>
          <p className="text-sm text-gray-600">Processed Employees</p>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <div className="flex items-center justify-between mb-3">
            <div className="w-12 h-12 bg-orange-100 rounded-lg flex items-center justify-center">
              <Clock className="w-6 h-6 text-orange-600" />
            </div>
            <span className="px-2 py-1 bg-orange-100 text-orange-700 rounded text-xs font-medium">Pending</span>
          </div>
          <p className="text-3xl font-bold text-gray-900 mb-1">2</p>
          <p className="text-sm text-gray-600">Pending Approvals</p>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <div className="flex items-center justify-between mb-3">
            <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center">
              <TrendingUp className="w-6 h-6 text-purple-600" />
            </div>
            <span className="px-2 py-1 bg-purple-100 text-purple-700 rounded text-xs font-medium">Avg</span>
          </div>
          <p className="text-3xl font-bold text-gray-900 mb-1">$9,750</p>
          <p className="text-sm text-gray-600">Average Salary</p>
        </div>
      </div>

      <div className="grid grid-cols-3 gap-6">
        {/* Monthly Payroll Trends */}
        <div className="col-span-2 space-y-6">
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-lg font-bold text-gray-900">Monthly Payroll Trends</h2>
              <button className="px-3 py-1 text-sm text-gray-700 hover:bg-gray-100 rounded">
                Last 12 Months
              </button>
            </div>

            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={monthlyTrends}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                <XAxis dataKey="month" stroke="#666" style={{ fontSize: "12px" }} />
                <YAxis stroke="#666" style={{ fontSize: "12px" }} />
                <Tooltip />
                <Line
                  type="monotone"
                  dataKey="amount"
                  stroke="#6366f1"
                  strokeWidth={2}
                  dot={{ fill: "#6366f1", r: 4 }}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>

          {/* Recent Payroll Runs */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-200">
            <div className="p-6 border-b border-gray-200 flex items-center justify-between">
              <h2 className="text-lg font-bold text-gray-900">Recent Payroll Runs</h2>
              <div className="flex gap-2">
                <button className="px-3 py-1 text-sm text-gray-700 hover:bg-gray-100 rounded flex items-center gap-1">
                  <Download className="w-4 h-4" />
                  Filter
                </button>
                <button className="px-3 py-1 text-sm text-gray-700 hover:bg-gray-100 rounded flex items-center gap-1">
                  <Download className="w-4 h-4" />
                  Export
                </button>
              </div>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-gray-50 border-b border-gray-200">
                  <tr>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Period</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Employees</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Gross Amount</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Deductions</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Net Amount</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Status</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200">
                  {recentPayrollRuns.map((run, i) => (
                    <tr key={i} className="hover:bg-gray-50">
                      <td className="px-6 py-4">
                        <div>
                          <p className="font-medium text-gray-900">{run.period}</p>
                          <p className="text-sm text-gray-500">{run.dateRange}</p>
                        </div>
                      </td>
                      <td className="px-6 py-4 text-gray-900">{run.employees}</td>
                      <td className="px-6 py-4 font-medium text-gray-900">{run.grossAmount}</td>
                      <td className="px-6 py-4 text-gray-900">{run.deductions}</td>
                      <td className="px-6 py-4 font-bold text-gray-900">{run.netAmount}</td>
                      <td className="px-6 py-4">
                        <span className={`px-3 py-1 rounded text-xs font-medium ${run.statusBadge}`}>
                          {run.status}
                        </span>
                      </td>
                      <td className="px-6 py-4">
                        <div className="flex gap-2">
                          <button className="p-1 hover:bg-gray-100 rounded">
                            <Eye className="w-4 h-4 text-blue-600" />
                          </button>
                          <button className="p-1 hover:bg-gray-100 rounded">
                            <Download className="w-4 h-4 text-blue-600" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="p-4 border-t border-gray-200 flex items-center justify-between">
              <span className="text-sm text-gray-600">Showing 1 to 3 of 12 entries</span>
              <div className="flex gap-2">
                <button className="px-3 py-1 border border-gray-300 rounded text-sm hover:bg-gray-50">Previous</button>
                <button className="px-3 py-1 bg-blue-500 text-white rounded text-sm">1</button>
                <button className="px-3 py-1 border border-gray-300 rounded text-sm hover:bg-gray-50">2</button>
                <button className="px-3 py-1 border border-gray-300 rounded text-sm hover:bg-gray-50">3</button>
                <button className="px-3 py-1 border border-gray-300 rounded text-sm hover:bg-gray-50">Next</button>
              </div>
            </div>
          </div>
        </div>

        {/* Department Payroll */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <h2 className="text-lg font-bold text-gray-900 mb-6">Department Payroll</h2>

          <div className="space-y-4">
            {departmentPayroll.map((dept, i) => (
              <div key={i}>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm font-medium text-gray-700">{dept.name}</span>
                  <span className="text-sm font-bold text-gray-900">{dept.amount}</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div className={`${dept.color} h-2 rounded-full`} style={{ width: dept.percentage }}></div>
                </div>
                <p className="text-xs text-gray-500 mt-1">{dept.percentage}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
