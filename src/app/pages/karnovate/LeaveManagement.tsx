import { Clock, CheckCircle, Users, Calendar, Eye, Filter, Search, X } from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "../../components/ui/avatar";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from "recharts";

export function LeaveManagement() {
  const trendData = [
    { month: "Jan", vacation: 45, sickLeave: 20, personal: 15 },
    { month: "Feb", vacation: 38, sickLeave: 22, personal: 18 },
    { month: "Mar", vacation: 42, sickLeave: 18, personal: 12 },
    { month: "Apr", vacation: 50, sickLeave: 15, personal: 15 },
    { month: "May", vacation: 48, sickLeave: 25, personal: 18 },
    { month: "Jun", vacation: 52, sickLeave: 22, personal: 16 },
  ];

  const leaveTypes = [
    { name: "Vacation", type: "Annual Leave", days: 156, percentage: 42, color: "bg-blue-500", icon: "✈️" },
    { name: "Sick Leave", type: "Medical", days: 104, percentage: 28, color: "bg-red-500", icon: "🏥" },
    { name: "Personal", type: "Personal Days", days: 67, percentage: 18, color: "bg-purple-500", icon: "👤" },
    { name: "Remote", type: "Work from Home", days: 45, percentage: 12, color: "bg-green-500", icon: "🏠" },
  ];

  const leaveRequests = [
    {
      name: "Sarah Mitchell",
      role: "Design",
      avatar: "https://i.pravatar.cc/150?img=5",
      leaveType: "Vacation",
      leaveIcon: "✈️",
      leaveColor: "bg-blue-100 text-blue-700",
      startDate: "Feb 15, 2024",
      endDate: "Feb 22, 2024",
      duration: "7 days",
      status: "Pending",
      statusColor: "bg-yellow-100 text-yellow-700",
    },
    {
      name: "James Rodriguez",
      role: "Engineering",
      avatar: "https://i.pravatar.cc/150?img=7",
      leaveType: "Sick Leave",
      leaveIcon: "🏥",
      leaveColor: "bg-red-100 text-red-700",
      startDate: "Feb 10, 2024",
      endDate: "Feb 12, 2024",
      duration: "3 days",
      status: "Approved",
      statusColor: "bg-green-100 text-green-700",
    },
    {
      name: "Anna Thompson",
      role: "Product",
      avatar: "https://i.pravatar.cc/150?img=9",
      leaveType: "Personal",
      leaveIcon: "👤",
      leaveColor: "bg-purple-100 text-purple-700",
      startDate: "Feb 20, 2024",
      endDate: "Feb 20, 2024",
      duration: "1 day",
      status: "Pending",
      statusColor: "bg-yellow-100 text-yellow-700",
    },
    {
      name: "David Park",
      role: "Marketing",
      avatar: "https://i.pravatar.cc/150?img=11",
      leaveType: "Remote",
      leaveIcon: "🏠",
      leaveColor: "bg-green-100 text-green-700",
      startDate: "Feb 08, 2024",
      endDate: "Feb 09, 2024",
      duration: "2 days",
      status: "Approved",
      statusColor: "bg-green-100 text-green-700",
    },
    {
      name: "Emily Watson",
      role: "Sales",
      avatar: "https://i.pravatar.cc/150?img=13",
      leaveType: "Vacation",
      leaveIcon: "✈️",
      leaveColor: "bg-blue-100 text-blue-700",
      startDate: "Mar 01, 2024",
      endDate: "Mar 05, 2024",
      duration: "5 days",
      status: "Pending",
      statusColor: "bg-yellow-100 text-yellow-700",
    },
  ];

  return (
    <div className="p-6">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Leave Management</h1>
          <nav className="flex items-center gap-2 text-sm text-gray-500 mt-2">
            <span>Home</span>
            <span>/</span>
            <span>HRM</span>
            <span>/</span>
            <span className="text-gray-900">Leave Management</span>
          </nav>
        </div>
        <button className="px-4 py-2 bg-yellow-500 text-white rounded-lg hover:bg-yellow-600">
          + New Request
        </button>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-4 gap-6 mb-8">
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <div className="flex items-center justify-between mb-3">
            <div className="w-12 h-12 bg-orange-100 rounded-lg flex items-center justify-center">
              <Clock className="w-6 h-6 text-orange-600" />
            </div>
            <span className="px-2 py-1 bg-yellow-100 text-yellow-700 rounded text-xs font-medium">Pending</span>
          </div>
          <p className="text-3xl font-bold text-gray-900 mb-1">12</p>
          <p className="text-sm text-gray-600">Pending Requests</p>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <div className="flex items-center justify-between mb-3">
            <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
              <CheckCircle className="w-6 h-6 text-green-600" />
            </div>
            <span className="px-2 py-1 bg-green-100 text-green-700 rounded text-xs font-medium">+5</span>
          </div>
          <p className="text-3xl font-bold text-gray-900 mb-1">28</p>
          <p className="text-sm text-gray-600">Approved This Month</p>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <div className="flex items-center justify-between mb-3">
            <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
              <Users className="w-6 h-6 text-blue-600" />
            </div>
            <span className="px-2 py-1 bg-blue-100 text-blue-700 rounded text-xs font-medium">Today</span>
          </div>
          <p className="text-3xl font-bold text-gray-900 mb-1">18</p>
          <p className="text-sm text-gray-600">On Leave Today</p>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <div className="flex items-center justify-between mb-3">
            <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center">
              <Calendar className="w-6 h-6 text-purple-600" />
            </div>
            <span className="px-2 py-1 bg-purple-100 text-purple-700 rounded text-xs font-medium">Avg</span>
          </div>
          <p className="text-3xl font-bold text-gray-900 mb-1">14.2</p>
          <p className="text-sm text-gray-600">Days Used (Avg)</p>
        </div>
      </div>

      {/* Leave Trends and Leave Types Distribution */}
      <div className="grid grid-cols-3 gap-6 mb-6">
        <div className="col-span-2 bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-lg font-bold text-gray-900">Leave Trends</h2>
            <div className="flex gap-2">
              <button className="px-3 py-1 text-sm text-gray-600 hover:bg-gray-100 rounded">Week</button>
              <button className="px-3 py-1 text-sm bg-blue-500 text-white rounded">Month</button>
              <button className="px-3 py-1 text-sm text-gray-600 hover:bg-gray-100 rounded">Year</button>
            </div>
          </div>

          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={trendData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
              <XAxis dataKey="month" stroke="#666" />
              <YAxis stroke="#666" />
              <Tooltip />
              <Legend />
              <Line
                type="monotone"
                dataKey="vacation"
                stroke="#3b82f6"
                strokeWidth={2}
                name="Vacation"
              />
              <Line
                type="monotone"
                dataKey="sickLeave"
                stroke="#ef4444"
                strokeWidth={2}
                name="Sick Leave"
              />
              <Line
                type="monotone"
                dataKey="personal"
                stroke="#8b5cf6"
                strokeWidth={2}
                name="Personal"
              />
            </LineChart>
          </ResponsiveContainer>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <h2 className="text-lg font-bold text-gray-900 mb-6">Leave Types Distribution</h2>
          
          <div className="space-y-4">
            {leaveTypes.map((type) => (
              <div key={type.name} className="p-4 bg-gray-50 rounded-lg">
                <div className="flex items-center gap-3 mb-3">
                  <div className={`w-10 h-10 ${type.color} rounded-lg flex items-center justify-center text-xl`}>
                    {type.icon}
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center justify-between mb-1">
                      <h3 className="font-bold text-gray-900">{type.name}</h3>
                      <span className="font-bold text-gray-900">{type.percentage}%</span>
                    </div>
                    <p className="text-xs text-gray-600">{type.type}</p>
                  </div>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div
                    className={`${type.color} h-2 rounded-full`}
                    style={{ width: `${type.percentage}%` }}
                  />
                </div>
                <p className="text-xs text-gray-600 mt-2">{type.days} days</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Leave Requests Table */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200">
        <div className="p-6 border-b border-gray-200">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-bold text-gray-900">Leave Requests</h2>
            <div className="flex items-center gap-2">
              <button className="px-3 py-1 border border-gray-300 rounded text-sm flex items-center gap-1 hover:bg-gray-50">
                <Filter className="w-4 h-4" />
                Filter
              </button>
              <button className="px-3 py-1 border border-gray-300 rounded text-sm flex items-center gap-1 hover:bg-gray-50">
                <Search className="w-4 h-4" />
                Search
              </button>
            </div>
          </div>
        </div>

        <table className="w-full">
          <thead className="bg-gray-50 border-b border-gray-200">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Employee</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Leave Type</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Start Date</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">End Date</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Duration</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Status</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200">
            {leaveRequests.map((request, i) => (
              <tr key={i} className="hover:bg-gray-50">
                <td className="px-6 py-4">
                  <div className="flex items-center gap-3">
                    <Avatar>
                      <AvatarImage src={request.avatar} />
                      <AvatarFallback>{request.name[0]}</AvatarFallback>
                    </Avatar>
                    <div>
                      <p className="font-medium text-gray-900">{request.name}</p>
                      <p className="text-sm text-gray-600">{request.role}</p>
                    </div>
                  </div>
                </td>
                <td className="px-6 py-4">
                  <div className="flex items-center gap-2">
                    <span className="text-lg">{request.leaveIcon}</span>
                    <span className={`px-2 py-1 rounded text-xs font-medium ${request.leaveColor}`}>
                      {request.leaveType}
                    </span>
                  </div>
                </td>
                <td className="px-6 py-4 text-sm text-gray-900">{request.startDate}</td>
                <td className="px-6 py-4 text-sm text-gray-900">{request.endDate}</td>
                <td className="px-6 py-4 text-sm font-medium text-gray-900">{request.duration}</td>
                <td className="px-6 py-4">
                  <span className={`px-2 py-1 rounded text-xs font-medium ${request.statusColor}`}>
                    {request.status}
                  </span>
                </td>
                <td className="px-6 py-4">
                  <div className="flex gap-2">
                    {request.status === "Pending" && (
                      <>
                        <button className="p-2 text-green-600 hover:bg-green-50 rounded" title="Approve">
                          ✓
                        </button>
                        <button className="p-2 text-red-600 hover:bg-red-50 rounded" title="Reject">
                          ✗
                        </button>
                      </>
                    )}
                    <button className="p-2 text-gray-600 hover:bg-gray-100 rounded" title="More options">
                      ⋮
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
