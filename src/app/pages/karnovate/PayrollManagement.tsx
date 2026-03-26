import { DollarSign, Users, TrendingUp, Clock, Filter, Download } from "lucide-react";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";
import { Avatar, AvatarFallback, AvatarImage } from "../../components/ui/avatar";

export function PayrollManagement() {
  const payrollTrends = [
    { month: "Jan", amount: 785 },
    { month: "Feb", amount: 795 },
    { month: "Mar", amount: 805 },
    { month: "Apr", amount: 815 },
    { month: "May", amount: 825 },
    { month: "Jun", amount: 835 },
  ];

  const departmentBreakdown = [
    { name: "Engineering", employees: "85 employees", amount: "$312K", percentage: "37%", color: "bg-blue-500" },
    { name: "Sales", employees: "42 employees", amount: "$185K", percentage: "22%", color: "bg-purple-500" },
    { name: "Marketing", employees: "28 employees", amount: "$142K", percentage: "17%", color: "bg-green-500" },
    { name: "Design", employees: "26 employees", amount: "$98K", percentage: "12%", color: "bg-orange-500" },
    { name: "HR & Admin", employees: "34 employees", amount: "$110K", percentage: "13%", color: "bg-red-500" },
  ];

  const payrollRecords = [
    {
      name: "Sarah Mitchell",
      empId: "EMP-001",
      avatar: "https://i.pravatar.cc/150?img=5",
      department: "Design",
      baseSalary: "$4,200",
      overtime: "$320",
      deductions: "$840",
      netPay: "$3,680",
      status: "Paid",
      statusBadge: "bg-green-100 text-green-700",
    },
    {
      name: "James Rodriguez",
      empId: "EMP-002",
      avatar: "https://i.pravatar.cc/150?img=7",
      department: "Engineering",
      baseSalary: "$5,600",
      overtime: "$450",
      deductions: "$1,250",
      netPay: "$5,000",
      status: "Paid",
      statusBadge: "bg-green-100 text-green-700",
    },
    {
      name: "Anna Thompson",
      empId: "EMP-003",
      avatar: "https://i.pravatar.cc/150?img=9",
      department: "Marketing",
      baseSalary: "$3,900",
      overtime: "$180",
      deductions: "$810",
      netPay: "$3,264",
      status: "Processing",
      statusBadge: "bg-yellow-100 text-yellow-700",
    },
    {
      name: "David Park",
      empId: "EMP-004",
      avatar: "https://i.pravatar.cc/150?img=11",
      department: "Sales",
      baseSalary: "$3,200",
      overtime: "$240",
      deductions: "$688",
      netPay: "$2,752",
      status: "Paid",
      statusBadge: "bg-green-100 text-green-700",
    },
    {
      name: "Emily Watson",
      empId: "EMP-005",
      avatar: "https://i.pravatar.cc/150?img=13",
      department: "HR & Admin",
      baseSalary: "$3,500",
      overtime: "$150",
      deductions: "$730",
      netPay: "$2,920",
      status: "Pending",
      statusBadge: "bg-orange-100 text-orange-700",
    },
  ];

  return (
    <div className="p-6">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Payroll Management</h1>
          <nav className="flex items-center gap-2 text-sm text-gray-500 mt-2">
            <span className="text-blue-600">Home</span>
            <span>/</span>
            <span className="text-blue-600">HRM</span>
            <span>/</span>
            <span className="text-gray-900">Payroll Management</span>
          </nav>
        </div>
        <div className="flex items-center gap-3">
          <button className="w-10 h-10 bg-red-100 rounded-full flex items-center justify-center relative">
            <span className="text-lg">🔔</span>
            <span className="absolute top-0 right-0 w-5 h-5 bg-red-500 text-white text-xs rounded-full flex items-center justify-center">
              2
            </span>
          </button>
          <button className="px-4 py-2 bg-orange-500 text-white rounded-lg hover:bg-orange-600 flex items-center gap-2">
            📝 Process Payroll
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
            <span className="px-2 py-1 bg-green-100 text-green-700 rounded text-xs font-medium">This Month</span>
          </div>
          <p className="text-3xl font-bold text-gray-900 mb-1">$847K</p>
          <p className="text-sm text-gray-600">Total Payroll</p>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <div className="flex items-center justify-between mb-3">
            <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
              <Users className="w-6 h-6 text-blue-600" />
            </div>
            <span className="px-2 py-1 bg-blue-100 text-blue-700 rounded text-xs font-medium">Active</span>
          </div>
          <p className="text-3xl font-bold text-gray-900 mb-1">247</p>
          <p className="text-sm text-gray-600">Employees Paid</p>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <div className="flex items-center justify-between mb-3">
            <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center">
              <TrendingUp className="w-6 h-6 text-purple-600" />
            </div>
            <span className="px-2 py-1 bg-purple-100 text-purple-700 rounded text-xs font-medium">Avg</span>
          </div>
          <p className="text-3xl font-bold text-gray-900 mb-1">$3,431</p>
          <p className="text-sm text-gray-600">Average Salary</p>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <div className="flex items-center justify-between mb-3">
            <div className="w-12 h-12 bg-yellow-100 rounded-lg flex items-center justify-center">
              <Clock className="w-6 h-6 text-yellow-600" />
            </div>
            <span className="px-2 py-1 bg-yellow-100 text-yellow-700 rounded text-xs font-medium">Pending</span>
          </div>
          <p className="text-3xl font-bold text-gray-900 mb-1">5</p>
          <p className="text-sm text-gray-600">Pending Approvals</p>
        </div>
      </div>

      <div className="grid grid-cols-3 gap-6 mb-6">
        {/* Payroll Trends */}
        <div className="col-span-2 bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-lg font-bold text-gray-900">Payroll Trends</h2>
            <div className="flex gap-2">
              <button className="px-3 py-1 text-sm bg-blue-500 text-white rounded">3M</button>
              <button className="px-3 py-1 text-sm text-gray-700 hover:bg-gray-100 rounded">6M</button>
              <button className="px-3 py-1 text-sm text-gray-700 hover:bg-gray-100 rounded">1Y</button>
            </div>
          </div>

          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={payrollTrends}>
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

        {/* Department Breakdown */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <h2 className="text-lg font-bold text-gray-900 mb-6">Department Breakdown</h2>

          <div className="space-y-4">
            {departmentBreakdown.map((dept, i) => (
              <div key={i}>
                <div className="flex items-center justify-between mb-2">
                  <div>
                    <p className="font-medium text-gray-900 text-sm">{dept.name}</p>
                    <p className="text-xs text-gray-600">{dept.employees}</p>
                  </div>
                  <div className="text-right">
                    <p className="font-bold text-gray-900">{dept.amount}</p>
                    <p className="text-xs text-gray-600">{dept.percentage}</p>
                  </div>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div className={`${dept.color} h-2 rounded-full`} style={{ width: dept.percentage }}></div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Payroll Records Table */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200">
        <div className="p-6 border-b border-gray-200 flex items-center justify-between">
          <h2 className="text-lg font-bold text-gray-900">Payroll Records</h2>
          <div className="flex gap-2">
            <button className="px-3 py-1 border border-gray-300 rounded text-sm flex items-center gap-1 hover:bg-gray-50">
              <Filter className="w-4 h-4" />
              Filter
            </button>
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
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Employee</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Department</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Base Salary</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Overtime</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Deductions</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Net Pay</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {payrollRecords.map((record, i) => (
                <tr key={i} className="hover:bg-gray-50">
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <Avatar>
                        <AvatarImage src={record.avatar} />
                        <AvatarFallback>{record.name[0]}</AvatarFallback>
                      </Avatar>
                      <div>
                        <p className="font-medium text-gray-900">{record.name}</p>
                        <p className="text-sm text-gray-500">ID: {record.empId}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <span className="px-2 py-1 bg-gray-100 text-gray-700 rounded text-xs">{record.department}</span>
                  </td>
                  <td className="px-6 py-4 text-gray-900">{record.baseSalary}</td>
                  <td className="px-6 py-4 text-gray-900">{record.overtime}</td>
                  <td className="px-6 py-4 text-gray-900">{record.deductions}</td>
                  <td className="px-6 py-4 font-bold text-gray-900">{record.netPay}</td>
                  <td className="px-6 py-4">
                    <span className={`px-3 py-1 rounded text-xs font-medium ${record.statusBadge}`}>
                      {record.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="p-4 border-t border-gray-200 flex items-center justify-between">
          <span className="text-sm text-gray-600">Showing 1 to 5 of 247 entries</span>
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
  );
}
