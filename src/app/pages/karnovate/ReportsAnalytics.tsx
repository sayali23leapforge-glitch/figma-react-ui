import { FileText, Download, TrendingUp, Clock } from "lucide-react";
import { PieChart, Pie, Cell, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";

export function ReportsAnalytics() {
  const reportDistribution = [
    { name: "Performance", value: 30, color: "#3b82f6" },
    { name: "Leave", value: 10, color: "#ef4444" },
    { name: "Attendance", value: 25, color: "#10b981" },
    { name: "Recruitment", value: 20, color: "#8b5cf6" },
    { name: "Payroll", value: 15, color: "#f59e0b" },
  ];

  const monthlyTrends = [
    { month: "Jan", count: 45 },
    { month: "Feb", count: 52 },
    { month: "Mar", count: 48 },
    { month: "Apr", count: 61 },
    { month: "May", count: 58 },
    { month: "Jun", count: 70 },
  ];

  const recentReports = [
    {
      icon: "📊",
      iconBg: "bg-blue-100",
      title: "Q2 Performance Analysis",
      desc: "Comprehensive performance metrics and employee evaluations",
      generated: "May 10, 2024",
      by: "Michael Chen",
      downloads: 142,
      status: "Completed",
      statusBadge: "bg-green-100 text-green-700",
    },
    {
      icon: "📅",
      iconBg: "bg-green-100",
      title: "Attendance Summary - April 2024",
      desc: "Monthly attendance report with detailed metrics",
      generated: "May 1, 2024",
      by: "Sarah Johnson",
      downloads: 89,
      status: "Completed",
      statusBadge: "bg-green-100 text-green-700",
    },
    {
      icon: "👥",
      iconBg: "bg-purple-100",
      title: "Recruitment Pipeline Report",
      desc: "Current hiring status and candidate analytics",
      generated: "May 10, 2024",
      by: "David Lee",
      downloads: 97,
      status: "Processing",
      statusBadge: "bg-yellow-100 text-yellow-700",
    },
    {
      icon: "💰",
      iconBg: "bg-orange-100",
      title: "Payroll Summary - Q1 2024",
      desc: "Quarterly payroll expenses and distribution",
      generated: "April 5, 2024",
      by: "Michael Chen",
      downloads: 234,
      status: "Completed",
      statusBadge: "bg-green-100 text-green-700",
    },
  ];

  return (
    <div className="p-6">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Reports & Analytics</h1>
          <nav className="flex items-center gap-2 text-sm text-gray-500 mt-1">
            <span className="text-blue-600">Home</span>
            <span>/</span>
            <span className="text-blue-600">HRM</span>
            <span>/</span>
            <span className="text-gray-900">Reports</span>
          </nav>
        </div>
        <button className="px-4 py-2 bg-orange-500 text-white rounded-lg hover:bg-orange-600 flex items-center gap-2">
          <Download className="w-4 h-4" />
          Export All
        </button>
      </div>

      {/* Filters */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-4 mb-6">
        <div className="grid grid-cols-4 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Date Range</label>
            <select className="w-full px-4 py-2 border border-gray-300 rounded-lg">
              <option>Last 7 Days</option>
              <option>Last 30 Days</option>
              <option>Last 3 Months</option>
              <option>Last Year</option>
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
            <label className="block text-sm font-medium text-gray-700 mb-2">Report Type</label>
            <select className="w-full px-4 py-2 border border-gray-300 rounded-lg">
              <option>All Reports</option>
              <option>Performance</option>
              <option>Attendance</option>
              <option>Payroll</option>
            </select>
          </div>
          <div className="flex items-end">
            <button className="w-full px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600">
              Apply Filters
            </button>
          </div>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-4 gap-6 mb-8">
        <div className="bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl p-6 text-white">
          <div className="flex items-center justify-between mb-2">
            <div className="w-12 h-12 bg-white/20 rounded-lg flex items-center justify-center">
              <FileText className="w-6 h-6" />
            </div>
            <span className="text-blue-100 text-sm">↑</span>
          </div>
          <p className="text-4xl font-bold mb-1">342</p>
          <p className="text-blue-100 text-sm mb-1">Total Reports Generated</p>
          <p className="text-blue-200 text-xs">+12% from last month</p>
        </div>

        <div className="bg-gradient-to-br from-green-500 to-green-600 rounded-xl p-6 text-white">
          <div className="flex items-center justify-between mb-2">
            <div className="w-12 h-12 bg-white/20 rounded-lg flex items-center justify-center">
              <Download className="w-6 h-6" />
            </div>
            <span className="text-green-100 text-sm">↑</span>
          </div>
          <p className="text-4xl font-bold mb-1">1,248</p>
          <p className="text-green-100 text-sm mb-1">Downloads This Month</p>
          <p className="text-green-200 text-xs">+23% from last month</p>
        </div>

        <div className="bg-gradient-to-br from-purple-500 to-purple-600 rounded-xl p-6 text-white">
          <div className="flex items-center justify-between mb-2">
            <div className="w-12 h-12 bg-white/20 rounded-lg flex items-center justify-center">
              <Clock className="w-6 h-6" />
            </div>
            <span className="text-purple-100 text-sm">↓</span>
          </div>
          <p className="text-4xl font-bold mb-1">2.4h</p>
          <p className="text-purple-100 text-sm mb-1">Avg Processing Time</p>
          <p className="text-purple-200 text-xs">-35% from last month</p>
        </div>

        <div className="bg-gradient-to-br from-orange-500 to-orange-600 rounded-xl p-6 text-white">
          <div className="flex items-center justify-between mb-2">
            <div className="w-12 h-12 bg-white/20 rounded-lg flex items-center justify-center">
              <TrendingUp className="w-6 h-6" />
            </div>
            <span className="text-orange-100 text-sm">↑</span>
          </div>
          <p className="text-4xl font-bold mb-1">89</p>
          <p className="text-orange-100 text-sm mb-1">Shared Reports</p>
          <p className="text-orange-200 text-xs">+8% from last month</p>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-6 mb-6">
        {/* Report Distribution */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-lg font-bold text-gray-900">Report Distribution</h2>
            <button className="text-sm text-gray-600">•••</button>
          </div>

          <ResponsiveContainer width="100%" height={250}>
            <PieChart>
              <Pie
                data={reportDistribution}
                cx="50%"
                cy="50%"
                labelLine={false}
                label={(entry) => `${entry.name}\n${entry.value}%`}
                outerRadius={90}
                dataKey="value"
              >
                {reportDistribution.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
            </PieChart>
          </ResponsiveContainer>

          <div className="flex flex-wrap gap-4 mt-4">
            {reportDistribution.map((item, i) => (
              <div key={i} className="flex items-center gap-2">
                <div className="w-3 h-3 rounded" style={{ backgroundColor: item.color }}></div>
                <span className="text-sm text-gray-700">{item.name}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Monthly Trends */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-lg font-bold text-gray-900">Monthly Trends</h2>
            <button className="text-sm text-gray-600">•••</button>
          </div>

          <ResponsiveContainer width="100%" height={250}>
            <LineChart data={monthlyTrends}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
              <XAxis dataKey="month" stroke="#666" style={{ fontSize: "12px" }} />
              <YAxis stroke="#666" style={{ fontSize: "12px" }} />
              <Tooltip />
              <Line type="monotone" dataKey="count" stroke="#3b82f6" strokeWidth={2} dot={{ fill: "#3b82f6", r: 4 }} />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Recent Reports */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200">
        <div className="p-6 border-b border-gray-200 flex items-center justify-between">
          <h2 className="text-lg font-bold text-gray-900">Recent Reports</h2>
          <div className="relative">
            <input
              type="text"
              placeholder="Search reports..."
              className="pl-10 pr-4 py-2 border border-gray-300 rounded-lg text-sm"
            />
            <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">🔍</span>
          </div>
        </div>

        <div className="divide-y divide-gray-200">
          {recentReports.map((report, i) => (
            <div key={i} className="p-6 hover:bg-gray-50">
              <div className="flex items-start gap-4">
                <div className={`w-12 h-12 ${report.iconBg} rounded-lg flex items-center justify-center text-2xl flex-shrink-0`}>
                  {report.icon}
                </div>
                <div className="flex-1">
                  <div className="flex items-start justify-between mb-2">
                    <div>
                      <h3 className="font-bold text-gray-900">{report.title}</h3>
                      <p className="text-sm text-gray-600">{report.desc}</p>
                    </div>
                    <span className={`px-3 py-1 rounded text-xs font-medium ${report.statusBadge}`}>
                      {report.status}
                    </span>
                  </div>
                  <div className="flex items-center gap-4 text-sm text-gray-600">
                    <span>📅 Generated: {report.generated}</span>
                    <span>👤 {report.by}</span>
                    <span>📥 {report.downloads} downloads</span>
                  </div>
                </div>
                <button className="px-4 py-2 text-blue-600 hover:bg-blue-50 rounded-lg text-sm font-medium">
                  Download
                </button>
              </div>
            </div>
          ))}
        </div>

        <div className="p-4 border-t border-gray-200 flex items-center justify-between">
          <span className="text-sm text-gray-600">Showing 1-5 of 342 reports</span>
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
