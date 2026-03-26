import { Download, FileText, Users, Database, Search } from "lucide-react";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";

export function PayrollArchive() {
  const yearlyTrends = [
    { year: "2020", amount: 65 },
    { year: "2021", amount: 72 },
    { year: "2022", amount: 78 },
    { year: "2023", amount: 85 },
    { year: "2024", amount: 90 },
  ];

  const quickAccess = [
    {
      month: "December 2024",
      employees: "247 employees",
      amount: "$1,247,890",
      status: "Complete",
      statusBadge: "bg-green-100 text-green-700",
    },
    {
      month: "November 2024",
      employees: "245 employees",
      amount: "$1,523,450",
      status: "Complete",
      statusBadge: "bg-green-100 text-green-700",
    },
    {
      month: "October 2024",
      employees: "243 employees",
      amount: "$1,488,320",
      status: "Complete",
      statusBadge: "bg-green-100 text-green-700",
    },
  ];

  const archiveRecords = [
    {
      period: "December 2024",
      dateRange: "Pay Period: Dec 1-31, 2024",
      employees: 247,
      amount: "$1,547,890",
      status: "Completed",
      statusBadge: "bg-green-100 text-green-700",
    },
    {
      period: "November 2024",
      dateRange: "Pay Period: Nov 1-30, 2024",
      employees: 245,
      amount: "$1,523,450",
      status: "Completed",
      statusBadge: "bg-green-100 text-green-700",
    },
    {
      period: "October 2024",
      dateRange: "Pay Period: Oct 1-31, 2024",
      employees: 243,
      amount: "$1,488,320",
      status: "Completed",
      statusBadge: "bg-green-100 text-green-700",
    },
    {
      period: "September 2024",
      dateRange: "Pay Period: Sep 1-30, 2024",
      employees: 241,
      amount: "$1,478,652",
      status: "Completed",
      statusBadge: "bg-green-100 text-green-700",
    },
    {
      period: "August 2024",
      dateRange: "Pay Period: Aug 1-31, 2024",
      employees: 239,
      amount: "$1,455,780",
      status: "Completed",
      statusBadge: "bg-green-100 text-green-700",
    },
  ];

  return (
    <div className="p-6">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Payroll Archive</h1>
          <nav className="flex items-center gap-2 text-sm text-gray-500 mt-2">
            <span className="text-blue-600">Home</span>
            <span>/</span>
            <span className="text-blue-600">Payroll</span>
            <span>/</span>
            <span className="text-gray-900">Archive</span>
          </nav>
        </div>
        <button className="w-10 h-10 bg-red-500 rounded-full flex items-center justify-center text-white">
          🔔
        </button>
      </div>

      {/* Header Banner */}
      <div className="bg-gradient-to-r from-blue-600 to-purple-600 rounded-xl p-6 mb-8 text-white">
        <div className="flex items-center gap-3 mb-4">
          <div className="w-12 h-12 bg-white/20 rounded-lg flex items-center justify-center">
            <FileText className="w-6 h-6" />
          </div>
          <div>
            <h2 className="text-xl font-bold">Historical Payroll Records</h2>
            <p className="text-blue-100 text-sm">Access and manage archived payroll data across all periods</p>
          </div>
        </div>

        <div className="grid grid-cols-4 gap-6 mt-6">
          <div>
            <p className="text-blue-100 text-sm mb-1">Total Records:</p>
            <p className="text-2xl font-bold">2,847 Entries</p>
          </div>
          <div>
            <p className="text-blue-100 text-sm mb-1">Date Range:</p>
            <p className="text-2xl font-bold">Jan 2020 - Dec 2024</p>
          </div>
          <div>
            <p className="text-blue-100 text-sm mb-1">Total Paid:</p>
            <p className="text-2xl font-bold">$42.8M</p>
          </div>
          <div>
            <p className="text-blue-100 text-sm mb-1">Storage:</p>
            <p className="text-2xl font-bold">247 Files</p>
          </div>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-4 gap-6 mb-8">
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <div className="flex items-center gap-3 mb-3">
            <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center text-2xl">
              📅
            </div>
            <div>
              <p className="text-sm text-gray-600">5 Years</p>
            </div>
          </div>
          <p className="text-3xl font-bold text-gray-900 mb-1">60</p>
          <p className="text-sm text-gray-600">Pay Periods</p>
          <p className="text-xs text-gray-500">Monthly cycles archived</p>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <div className="flex items-center gap-3 mb-3">
            <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center text-2xl">
              📊
            </div>
            <div>
              <p className="text-sm text-gray-600">PDF</p>
            </div>
          </div>
          <p className="text-3xl font-bold text-gray-900 mb-1">2,847</p>
          <p className="text-sm text-gray-600">Payslips Generated</p>
          <p className="text-xs text-gray-500">All periods combined</p>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <div className="flex items-center gap-3 mb-3">
            <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center">
              <Users className="w-6 h-6 text-purple-600" />
            </div>
            <div>
              <p className="text-sm text-gray-600">Active</p>
            </div>
          </div>
          <p className="text-3xl font-bold text-gray-900 mb-1">312</p>
          <p className="text-sm text-gray-600">Unique Employees</p>
          <p className="text-xs text-gray-500">Historical records</p>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <div className="flex items-center gap-3 mb-3">
            <div className="w-12 h-12 bg-orange-100 rounded-lg flex items-center justify-center text-2xl">
              💾
            </div>
            <div>
              <p className="text-sm text-gray-600">Secure</p>
            </div>
          </div>
          <p className="text-3xl font-bold text-gray-900 mb-1">1.2GB</p>
          <p className="text-sm text-gray-600">Storage Used</p>
          <p className="text-xs text-gray-500">Encrypted backup</p>
        </div>
      </div>

      <div className="grid grid-cols-3 gap-6">
        {/* Yearly Trends Chart */}
        <div className="col-span-2 space-y-6">
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h2 className="text-lg font-bold text-gray-900">Yearly Payroll Trends</h2>
                <p className="text-sm text-gray-600">Historical payout amounts by year</p>
              </div>
              <button className="px-3 py-1 text-sm text-gray-700 hover:bg-gray-100 rounded">All Years</button>
            </div>

            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={yearlyTrends}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                <XAxis dataKey="year" stroke="#666" style={{ fontSize: "12px" }} />
                <YAxis stroke="#666" style={{ fontSize: "12px" }} />
                <Tooltip />
                <Bar dataKey="amount" fill="#6366f1" radius={[8, 8, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>

          {/* Search Archive */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <h2 className="text-lg font-bold text-gray-900 mb-2">Search Archive</h2>
            <p className="text-sm text-gray-600 mb-6">Filter and search historical payroll records</p>

            <div className="grid grid-cols-4 gap-4 mb-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Year</label>
                <select className="w-full px-4 py-2 border border-gray-300 rounded-lg">
                  <option>All Years</option>
                  <option>2024</option>
                  <option>2023</option>
                  <option>2022</option>
                  <option>2021</option>
                  <option>2020</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Month</label>
                <select className="w-full px-4 py-2 border border-gray-300 rounded-lg">
                  <option>All Months</option>
                  <option>January</option>
                  <option>February</option>
                  <option>March</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Department</label>
                <select className="w-full px-4 py-2 border border-gray-300 rounded-lg">
                  <option>All Departments</option>
                  <option>Engineering</option>
                  <option>Sales</option>
                  <option>Marketing</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Employee</label>
                <input
                  type="text"
                  placeholder="Search employee..."
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg"
                />
              </div>
            </div>

            <div className="flex gap-3">
              <button className="px-6 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 flex items-center gap-2">
                <Search className="w-4 h-4" />
                Search
              </button>
              <button className="px-6 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50">
                Reset
              </button>
              <button className="px-6 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 flex items-center gap-2">
                <Download className="w-4 h-4" />
                Export Results
              </button>
            </div>
          </div>

          {/* Payroll Archive Table */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-200">
            <div className="p-6 border-b border-gray-200 flex items-center justify-between">
              <div>
                <h2 className="text-lg font-bold text-gray-900">Payroll Archive</h2>
                <p className="text-sm text-gray-600">Historical payroll records and documents</p>
              </div>
              <div className="flex gap-2">
                <button className="px-4 py-2 bg-green-500 text-white rounded-lg hover:bg-green-600 flex items-center gap-2">
                  📥 Export to Excel
                </button>
                <button className="px-4 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600 flex items-center gap-2">
                  📋 Generate Report
                </button>
              </div>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-gray-50 border-b border-gray-200">
                  <tr>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Period</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Employees</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Total Amount</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Status</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200">
                  {archiveRecords.map((record, i) => (
                    <tr key={i} className="hover:bg-gray-50">
                      <td className="px-6 py-4">
                        <div>
                          <p className="font-medium text-gray-900">{record.period}</p>
                          <p className="text-sm text-gray-500">{record.dateRange}</p>
                        </div>
                      </td>
                      <td className="px-6 py-4 text-gray-900">{record.employees}</td>
                      <td className="px-6 py-4 font-medium text-gray-900">{record.amount}</td>
                      <td className="px-6 py-4">
                        <span className={`px-3 py-1 rounded text-xs font-medium ${record.statusBadge}`}>
                          {record.status}
                        </span>
                      </td>
                      <td className="px-6 py-4">
                        <div className="flex gap-2">
                          <button className="text-blue-600 hover:underline text-sm">View</button>
                          <button className="text-blue-600 hover:underline text-sm">Download</button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="p-4 border-t border-gray-200 flex items-center justify-between">
              <span className="text-sm text-gray-600">Showing 1 to 5 of 60 entries</span>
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

        {/* Quick Access Sidebar */}
        <div className="space-y-6">
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <h3 className="font-bold text-gray-900 mb-4">Quick Access</h3>
            <p className="text-sm text-gray-600 mb-6">Recent records</p>

            <div className="space-y-4">
              {quickAccess.map((item, i) => (
                <div key={i} className="bg-gray-50 rounded-lg p-4 border border-gray-200">
                  <div className="flex items-center justify-between mb-2">
                    <h4 className="font-bold text-gray-900">{item.month}</h4>
                    <span className={`px-2 py-0.5 rounded text-xs font-medium ${item.statusBadge}`}>
                      {item.status}
                    </span>
                  </div>
                  <p className="text-sm text-gray-600 mb-1">{item.employees} • {item.amount}</p>
                  <div className="flex gap-2 mt-3">
                    <button className="flex-1 px-3 py-1 bg-blue-500 text-white rounded text-xs hover:bg-blue-600">
                      View
                    </button>
                    <button className="flex-1 px-3 py-1 border border-gray-300 text-gray-700 rounded text-xs hover:bg-gray-50">
                      Download
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
