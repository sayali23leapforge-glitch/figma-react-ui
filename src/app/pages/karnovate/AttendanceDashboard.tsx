import { CheckCircle, Calendar, Clock, Users, Filter, Search } from "lucide-react";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from "recharts";

export function AttendanceDashboard() {
  const trendData = [
    { date: "Dec 1", present: 220, absent: 15, late: 12 },
    { date: "Dec 2", present: 218, absent: 17, late: 10 },
    { date: "Dec 3", present: 222, absent: 13, late: 14 },
    { date: "Dec 4", present: 215, absent: 20, late: 12 },
    { date: "Dec 5", present: 219, absent: 16, late: 11 },
    { date: "Dec 6", present: 221, absent: 14, late: 9 },
    { date: "Dec 9", present: 217, absent: 18, late: 13 },
    { date: "Dec 10", present: 224, absent: 11, late: 10 },
    { date: "Dec 11", present: 220, absent: 15, late: 12 },
    { date: "Dec 12", present: 223, absent: 12, late: 11 },
    { date: "Dec 13", present: 219, absent: 16, late: 13 },
    { date: "Dec 16", present: 221, absent: 14, late: 10 },
    { date: "Dec 17", present: 218, absent: 17, late: 12 },
    { date: "Dec 18", present: 225, absent: 10, late: 9 },
    { date: "Dec 19", present: 222, absent: 13, late: 11 },
    { date: "Dec 20", present: 220, absent: 15, late: 10 },
    { date: "Dec 23", present: 223, absent: 12, late: 11 },
    { date: "Dec 30", present: 221, absent: 14, late: 12 },
    { date: "Dec 31", present: 224, absent: 11, late: 10 },
  ];

  const calendarDays = [
    { date: 2, status: "good", percentage: "92%" },
    { date: 3, status: "good", percentage: "91%" },
    { date: 4, status: "good", percentage: "89%" },
    { date: 5, status: "good", percentage: "90%" },
    { date: 6, status: "good", percentage: "93%" },
    { date: 9, status: "good", percentage: "88%" },
    { date: 10, status: "good", percentage: "94%" },
    { date: 11, status: "low", percentage: "75%" },
    { date: 12, status: "good", percentage: "91%" },
    { date: 13, status: "low", percentage: "78%" },
    { date: 16, status: "good", percentage: "90%" },
    { date: 17, status: "low", percentage: "72%" },
    { date: 18, status: "good", percentage: "93%" },
    { date: 19, status: "good", percentage: "91%" },
    { date: 20, status: "low", percentage: "76%" },
    { date: 23, status: "good", percentage: "92%" },
    { date: 30, status: "good", percentage: "94%" },
    { date: 31, status: "good", percentage: "91%" },
  ];

  const departmentSummary = [
    { name: "Engineering", percentage: "89.2%", icon: "💻", color: "text-blue-600" },
    { name: "Marketing", percentage: "86.8%", icon: "📊", color: "text-purple-600" },
    { name: "Sales", percentage: "91.5%", icon: "📈", color: "text-green-600" },
    { name: "HR", percentage: "88.3%", icon: "👥", color: "text-orange-600" },
    { name: "Operations", percentage: "84.7%", icon: "⚙️", color: "text-red-600" },
  ];

  const bestPerforming = [
    { day: "Monday", percentage: "92.1%" },
    { day: "Wednesday", percentage: "90.8%" },
    { day: "Thursday", percentage: "89.5%" },
  ];

  const needsAttention = [
    { day: "Friday", percentage: "82.3%" },
    { day: "Operations Dept.", percentage: "84.7%" },
  ];

  return (
    <div className="p-6">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Attendance Dashboard</h1>
          <nav className="flex items-center gap-2 text-sm text-gray-500 mt-2">
            <span className="text-blue-600">Home</span>
            <span>/</span>
            <span className="text-blue-600">HRM</span>
            <span>/</span>
            <span className="text-gray-900">Attendance</span>
          </nav>
        </div>
        <button className="px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 flex items-center gap-2">
          📥 Export Report
        </button>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-4 gap-6 mb-8">
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <div className="flex items-center justify-between mb-3">
            <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
              <CheckCircle className="w-6 h-6 text-green-600" />
            </div>
            <span className="px-2 py-1 bg-green-100 text-green-700 rounded text-xs font-medium">+2%</span>
          </div>
          <p className="text-3xl font-bold text-gray-900 mb-1">87.5%</p>
          <p className="text-sm text-gray-600">Avg Attendance</p>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <div className="flex items-center justify-between mb-3">
            <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
              <Calendar className="w-6 h-6 text-blue-600" />
            </div>
            <span className="px-2 py-1 bg-blue-100 text-blue-700 rounded text-xs font-medium">22 days</span>
          </div>
          <p className="text-3xl font-bold text-gray-900 mb-1">22</p>
          <p className="text-sm text-gray-600">Working Days</p>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <div className="flex items-center justify-between mb-3">
            <div className="w-12 h-12 bg-yellow-100 rounded-lg flex items-center justify-center">
              ⚠️
            </div>
            <span className="px-2 py-1 bg-yellow-100 text-yellow-700 rounded text-xs font-medium">5.2%</span>
          </div>
          <p className="text-3xl font-bold text-gray-900 mb-1">5.2%</p>
          <p className="text-sm text-gray-600">Late Arrivals</p>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <div className="flex items-center justify-between mb-3">
            <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center">
              <Users className="w-6 h-6 text-purple-600" />
            </div>
            <span className="px-2 py-1 bg-purple-100 text-purple-700 rounded text-xs font-medium">8.1h</span>
          </div>
          <p className="text-3xl font-bold text-gray-900 mb-1">8.1h</p>
          <p className="text-sm text-gray-600">Avg. Hours</p>
        </div>
      </div>

      {/* Filters */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-4 mb-6">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-2 px-3 py-2 bg-gray-100 rounded-lg">
              <Calendar className="w-4 h-4 text-gray-600" />
              <span className="text-sm font-medium text-gray-700">December 2024</span>
            </div>
            <button className="px-3 py-2 text-sm text-gray-700 hover:bg-gray-100 rounded-lg">Daily</button>
            <button className="px-3 py-2 text-sm text-gray-700 hover:bg-gray-100 rounded-lg">Weekly</button>
            <button className="px-3 py-2 bg-blue-500 text-white rounded-lg text-sm">Monthly</button>
          </div>
          <div className="flex items-center gap-2">
            <button className="px-3 py-2 border border-gray-300 rounded-lg text-sm flex items-center gap-1 hover:bg-gray-50">
              <Filter className="w-4 h-4" />
              Filter
            </button>
            <button className="px-3 py-2 border border-gray-300 rounded-lg text-sm flex items-center gap-1 hover:bg-gray-50">
              <Search className="w-4 h-4" />
              Search
            </button>
          </div>
        </div>
      </div>

      {/* Chart and Calendar */}
      <div className="grid grid-cols-3 gap-6 mb-6">
        <div className="col-span-2 bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <h2 className="text-lg font-bold text-gray-900 mb-6">Monthly Attendance Trends</h2>

          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={trendData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
              <XAxis dataKey="date" stroke="#666" style={{ fontSize: "12px" }} />
              <YAxis stroke="#666" style={{ fontSize: "12px" }} />
              <Tooltip />
              <Legend />
              <Line type="monotone" dataKey="present" stroke="#10b981" strokeWidth={2} name="Present" />
              <Line type="monotone" dataKey="absent" stroke="#ef4444" strokeWidth={2} name="Absent" />
              <Line type="monotone" dataKey="late" stroke="#f59e0b" strokeWidth={2} name="Late" />
            </LineChart>
          </ResponsiveContainer>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <h2 className="text-lg font-bold text-gray-900 mb-6">Monthly Summary</h2>

          <div className="space-y-4">
            {departmentSummary.map((dept) => (
              <div key={dept.name} className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <span className="text-lg">{dept.icon}</span>
                  <span className="text-sm text-gray-700">{dept.name}</span>
                </div>
                <span className={`font-bold ${dept.color}`}>{dept.percentage}</span>
              </div>
            ))}
          </div>

          <div className="border-t border-gray-200 mt-6 pt-6">
            <h3 className="font-bold text-gray-900 mb-4">Best Performing Days</h3>
            <div className="space-y-3">
              {bestPerforming.map((day) => (
                <div key={day.day} className="flex items-center justify-between">
                  <span className="text-sm text-gray-700">{day.day}</span>
                  <span className="font-bold text-green-600">{day.percentage}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="border-t border-gray-200 mt-6 pt-6">
            <h3 className="font-bold text-gray-900 mb-4">Needs Attention</h3>
            <div className="space-y-3">
              {needsAttention.map((item) => (
                <div key={item.day} className="flex items-center justify-between">
                  <span className="text-sm text-gray-700">{item.day}</span>
                  <span className="font-bold text-orange-600">{item.percentage}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Calendar View */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
        <h2 className="text-lg font-bold text-gray-900 mb-6">December 2024</h2>

        <div className="grid grid-cols-7 gap-2 mb-4">
          {["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].map((day) => (
            <div key={day} className="text-center font-medium text-gray-600 text-sm py-2">
              {day}
            </div>
          ))}
        </div>

        <div className="grid grid-cols-7 gap-2">
          <div className="col-start-2"></div>
          {calendarDays.map((day) => (
            <div
              key={day.date}
              className={`aspect-square rounded-lg p-2 flex flex-col items-center justify-center ${
                day.status === "good"
                  ? "bg-green-50 border border-green-200"
                  : day.status === "low"
                  ? "bg-yellow-50 border border-yellow-200"
                  : "bg-red-50 border border-red-200"
              }`}
            >
              <span className="font-bold text-gray-900 mb-1">{day.date}</span>
              <span
                className={`text-xs font-medium ${
                  day.status === "good"
                    ? "text-green-700"
                    : day.status === "low"
                    ? "text-yellow-700"
                    : "text-red-700"
                }`}
              >
                {day.percentage}
              </span>
              <div
                className={`w-2 h-2 rounded-full mt-1 ${
                  day.status === "good"
                    ? "bg-green-500"
                    : day.status === "low"
                    ? "bg-yellow-500"
                    : "bg-red-500"
                }`}
              ></div>
            </div>
          ))}
        </div>

        <div className="flex items-center gap-6 mt-6">
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 bg-green-500 rounded"></div>
            <span className="text-sm text-gray-600">Good attendance (&gt;85%)</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 bg-yellow-500 rounded"></div>
            <span className="text-sm text-gray-600">Low Attendance (70-85%)</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 bg-red-500 rounded"></div>
            <span className="text-sm text-gray-600">Poor Attendance (&lt;70%)</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 bg-blue-500 rounded"></div>
            <span className="text-sm text-gray-600">Today</span>
          </div>
        </div>
      </div>
    </div>
  );
}
