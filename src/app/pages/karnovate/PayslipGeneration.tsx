import { FileText, Download, Search } from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "../../components/ui/avatar";

export function PayslipGeneration() {
  const employees = [
    {
      name: "Sarah Johnson",
      empId: "EMP-001",
      avatar: "https://i.pravatar.cc/150?img=5",
      department: "Engineering",
      grossPay: "$8,500",
      netPay: "$6,420",
      status: "Ready",
      statusBadge: "bg-green-100 text-green-700",
    },
    {
      name: "Michael Chen",
      empId: "EMP-002",
      avatar: "https://i.pravatar.cc/150?img=7",
      department: "Marketing",
      grossPay: "$6,200",
      netPay: "$4,680",
      status: "Ready",
      statusBadge: "bg-green-100 text-green-700",
    },
    {
      name: "David Wilson",
      empId: "EMP-003",
      avatar: "https://i.pravatar.cc/150?img=11",
      department: "Sales",
      grossPay: "$7,100",
      netPay: "$5,360",
      status: "Ready",
      statusBadge: "bg-green-100 text-green-700",
    },
    {
      name: "Emily Davis",
      empId: "EMP-004",
      avatar: "https://i.pravatar.cc/150?img=9",
      department: "HR",
      grossPay: "$5,800",
      netPay: "$4,380",
      status: "Ready",
      statusBadge: "bg-green-100 text-green-700",
    },
    {
      name: "James Martinez",
      empId: "EMP-005",
      avatar: "https://i.pravatar.cc/150?img=12",
      department: "Engineering",
      grossPay: "$9,200",
      netPay: "$6,940",
      status: "Ready",
      statusBadge: "bg-green-100 text-green-700",
    },
  ];

  const recentGenerations = [
    { month: "November 2024", payslips: "247 payslips", date: "Nov 30" },
    { month: "October 2024", payslips: "245 payslips", date: "Oct 31" },
    { month: "September 2024", payslips: "241 payslips", date: "Sep 30" },
  ];

  return (
    <div className="p-6">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Payslip Generation</h1>
          <nav className="flex items-center gap-2 text-sm text-gray-500 mt-2">
            <span className="text-blue-600">Home</span>
            <span>/</span>
            <span className="text-blue-600">Payroll</span>
            <span>/</span>
            <span className="text-gray-900">Payslip Generation</span>
          </nav>
        </div>
        <button className="w-10 h-10 bg-red-100 rounded-full flex items-center justify-center">
          <span className="text-lg">🔔</span>
        </button>
      </div>

      {/* Header Banner */}
      <div className="bg-gradient-to-r from-blue-600 to-blue-500 rounded-xl p-6 mb-8 text-white">
        <div className="flex items-center gap-3 mb-4">
          <div className="w-12 h-12 bg-white/20 rounded-lg flex items-center justify-center">
            <FileText className="w-6 h-6" />
          </div>
          <div>
            <h2 className="text-xl font-bold">Generate Employee Payslips</h2>
            <p className="text-blue-100 text-sm">Create and distribute payslips for December 2024 payroll</p>
          </div>
        </div>

        <div className="grid grid-cols-4 gap-6">
          <div>
            <p className="text-blue-100 text-sm mb-1">Pay Period:</p>
            <p className="font-bold">Dec 1-31, 2024</p>
          </div>
          <div>
            <p className="text-blue-100 text-sm mb-1">Total Employees:</p>
            <p className="font-bold">247 Active</p>
          </div>
          <div>
            <p className="text-blue-100 text-sm mb-1">Status:</p>
            <p className="font-bold">Ready for Generation</p>
          </div>
          <div>
            <p className="text-blue-100 text-sm mb-1">Processing Time:</p>
            <p className="font-bold text-blue-200">~3-5 minutes</p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-3 gap-6">
        {/* Generation Options */}
        <div className="col-span-2 space-y-6">
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <h2 className="text-lg font-bold text-gray-900 mb-2">Payslip Generation Options</h2>
            <p className="text-sm text-gray-600 mb-6">Configure generation settings and select employees</p>

            <div className="space-y-6">
              {/* Generation Type */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-3">Generation Type</label>
                <div className="grid grid-cols-3 gap-4">
                  <label className="flex items-start gap-3 p-4 border-2 border-blue-500 bg-blue-50 rounded-lg cursor-pointer">
                    <input type="radio" name="genType" className="mt-1" defaultChecked />
                    <div>
                      <p className="font-medium text-gray-900">📋 All Employees</p>
                      <p className="text-xs text-gray-600">Generate for all 247 employees</p>
                    </div>
                  </label>

                  <label className="flex items-start gap-3 p-4 border-2 border-gray-200 rounded-lg cursor-pointer hover:border-gray-300">
                    <input type="radio" name="genType" className="mt-1" />
                    <div>
                      <p className="font-medium text-gray-900">🏢 By Department</p>
                      <p className="text-xs text-gray-600">Select specific departments</p>
                    </div>
                  </label>

                  <label className="flex items-start gap-3 p-4 border-2 border-gray-200 rounded-lg cursor-pointer hover:border-gray-300">
                    <input type="radio" name="genType" className="mt-1" />
                    <div>
                      <p className="font-medium text-gray-900">👤 Individual</p>
                      <p className="text-xs text-gray-600">Select specific employees</p>
                    </div>
                  </label>
                </div>
              </div>

              {/* Output Format */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-3">Output Format</label>
                <div className="grid grid-cols-2 gap-4">
                  <label className="flex items-center gap-3 p-4 border-2 border-blue-500 bg-blue-50 rounded-lg cursor-pointer">
                    <input type="radio" name="format" className="mt-0" defaultChecked />
                    <div className="flex items-center gap-2">
                      <span className="text-2xl">📄</span>
                      <div>
                        <p className="font-medium text-gray-900">PDF Format</p>
                        <p className="text-xs text-gray-600">Secure, printable documents</p>
                      </div>
                    </div>
                  </label>

                  <label className="flex items-center gap-3 p-4 border-2 border-gray-200 rounded-lg cursor-pointer hover:border-gray-300">
                    <input type="radio" name="format" className="mt-0" />
                    <div className="flex items-center gap-2">
                      <span className="text-2xl">📧</span>
                      <div>
                        <p className="font-medium text-gray-900">Email Delivery</p>
                        <p className="text-xs text-gray-600">Direct email to employees</p>
                      </div>
                    </div>
                  </label>
                </div>
              </div>

              {/* Additional Options */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-3">Additional Options</label>
                <div className="space-y-2">
                  <label className="flex items-center gap-2">
                    <input type="checkbox" className="w-4 h-4 text-blue-600" defaultChecked />
                    <span className="text-sm text-gray-700">Include year-to-date summary</span>
                  </label>
                  <label className="flex items-center gap-2">
                    <input type="checkbox" className="w-4 h-4 text-blue-600" defaultChecked />
                    <span className="text-sm text-gray-700">Show detailed deductions breakdown</span>
                  </label>
                  <label className="flex items-center gap-2">
                    <input type="checkbox" className="w-4 h-4 text-blue-600" />
                    <span className="text-sm text-gray-700">Include company logo and branding</span>
                  </label>
                  <label className="flex items-center gap-2">
                    <input type="checkbox" className="w-4 h-4 text-blue-600" />
                    <span className="text-sm text-gray-700">Password protect PDF files</span>
                  </label>
                </div>
              </div>

              {/* Payslip Template */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-3">Payslip Template</label>
                <div className="flex items-center justify-between p-4 border border-gray-200 rounded-lg">
                  <div>
                    <p className="font-medium text-gray-900">Standard Template</p>
                    <p className="text-sm text-gray-600">Includes employee details, earnings, deductions, and net pay</p>
                  </div>
                  <button className="text-blue-600 hover:underline text-sm">Preview</button>
                </div>
              </div>

              {/* Ready for Generation Alert */}
              <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 flex items-start gap-3">
                <span className="text-2xl">ℹ️</span>
                <div>
                  <p className="font-medium text-gray-900 mb-1">Ready for Generation</p>
                  <p className="text-sm text-gray-600">
                    All payroll data has been verified and approved. You can now generate payslips for all employees.
                  </p>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex gap-3 pt-4">
                <button className="flex-1 px-6 py-3 bg-blue-500 text-white rounded-lg hover:bg-blue-600 font-medium flex items-center justify-center gap-2">
                  ▶ Generate All Payslips
                </button>
                <button className="flex-1 px-6 py-3 bg-green-500 text-white rounded-lg hover:bg-green-600 font-medium flex items-center justify-center gap-2">
                  👁️ Preview Sample
                </button>
                <button className="px-6 py-3 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 flex items-center gap-2">
                  ⚙️ Settings
                </button>
              </div>
            </div>
          </div>

          {/* Employee List */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-200">
            <div className="p-6 border-b border-gray-200">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-lg font-bold text-gray-900">Employee List</h2>
                <select className="px-3 py-1 border border-gray-300 rounded text-sm">
                  <option>All Departments</option>
                  <option>Engineering</option>
                  <option>Sales</option>
                  <option>Marketing</option>
                </select>
              </div>
              <div className="relative">
                <input
                  type="text"
                  placeholder="Search employees..."
                  className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg"
                />
                <Search className="w-4 h-4 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
              </div>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-gray-50 border-b border-gray-200">
                  <tr>
                    <th className="px-6 py-3 text-left">
                      <input type="checkbox" className="w-4 h-4" />
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Employee</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Department</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Gross Pay</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Net Pay</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Status</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200">
                  {employees.map((emp, i) => (
                    <tr key={i} className="hover:bg-gray-50">
                      <td className="px-6 py-4">
                        <input type="checkbox" className="w-4 h-4 text-blue-600" defaultChecked />
                      </td>
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-3">
                          <Avatar>
                            <AvatarImage src={emp.avatar} />
                            <AvatarFallback>{emp.name[0]}</AvatarFallback>
                          </Avatar>
                          <div>
                            <p className="font-medium text-gray-900">{emp.name}</p>
                            <p className="text-sm text-gray-500">{emp.empId}</p>
                          </div>
                        </div>
                      </td>
                      <td className="px-6 py-4 text-gray-900">{emp.department}</td>
                      <td className="px-6 py-4 text-gray-900">{emp.grossPay}</td>
                      <td className="px-6 py-4 font-medium text-gray-900">{emp.netPay}</td>
                      <td className="px-6 py-4">
                        <span className={`px-2 py-1 rounded text-xs font-medium ${emp.statusBadge}`}>
                          {emp.status}
                        </span>
                      </td>
                      <td className="px-6 py-4">
                        <button className="text-blue-600 hover:underline text-sm">Preview</button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="p-4 border-t border-gray-200 flex items-center justify-between">
              <span className="text-sm text-gray-600">Showing 5 of 247 employees</span>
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

        {/* Generation Summary & Recent */}
        <div className="space-y-6">
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <h3 className="font-bold text-gray-900 mb-4">Generation Summary</h3>

            <div className="space-y-4">
              <div>
                <p className="text-sm text-gray-600 mb-1">Total Employees</p>
                <p className="text-2xl font-bold text-gray-900">247</p>
              </div>

              <div>
                <p className="text-sm text-gray-600 mb-1">Payslips to Generate</p>
                <p className="text-2xl font-bold text-gray-900">247</p>
              </div>

              <div>
                <p className="text-sm text-gray-600 mb-1">Format</p>
                <p className="text-lg font-bold text-gray-900">PDF</p>
              </div>

              <div>
                <p className="text-sm text-gray-600 mb-1">Estimated Size</p>
                <p className="text-lg font-bold text-blue-600">~24.7 MB</p>
              </div>

              <div>
                <p className="text-sm text-gray-600 mb-1">Total Processing Time</p>
                <p className="text-lg font-bold text-blue-600">~3-5 minutes</p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <h3 className="font-bold text-gray-900 mb-4">Recent Generations</h3>

            <div className="space-y-3">
              {recentGenerations.map((gen, i) => (
                <div key={i} className="bg-green-50 border border-green-200 rounded-lg p-3">
                  <div className="flex items-center justify-between mb-2">
                    <p className="font-medium text-gray-900 text-sm">{gen.month}</p>
                    <button className="p-1 hover:bg-white rounded">
                      <Download className="w-4 h-4 text-green-600" />
                    </button>
                  </div>
                  <p className="text-xs text-gray-600">{gen.payslips} • {gen.date}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
