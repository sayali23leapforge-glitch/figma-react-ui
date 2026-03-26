import { Calendar, Users, CheckCircle, Clock, Download } from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "../../components/ui/avatar";

export function LeaveManagementDashboard() {
  return (
    <div className="p-6">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Leave Management</h1>
          <nav className="flex items-center gap-2 text-sm text-gray-500 mt-2">
            <span>Home</span>
            <span>/</span>
            <span>Leave Management</span>
          </nav>
        </div>
        <button className="px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 flex items-center gap-2">
          <Download className="w-4 h-4" />
          Export Report
        </button>
      </div>

      {/* Stats Overview */}
      <div className="grid grid-cols-4 gap-6 mb-8">
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <div className="flex items-center justify-between mb-3">
            <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
              <Calendar className="w-6 h-6 text-blue-600" />
            </div>
            <span className="px-2 py-1 bg-blue-100 text-blue-700 rounded text-xs font-medium">This month</span>
          </div>
          <p className="text-3xl font-bold text-gray-900 mb-1">45</p>
          <p className="text-sm text-gray-600">Leave Requests</p>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <div className="flex items-center justify-between mb-3">
            <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
              <CheckCircle className="w-6 h-6 text-green-600" />
            </div>
            <span className="px-2 py-1 bg-green-100 text-green-700 rounded text-xs font-medium">+15%</span>
          </div>
          <p className="text-3xl font-bold text-gray-900 mb-1">38</p>
          <p className="text-sm text-gray-600">Approved</p>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <div className="flex items-center justify-between mb-3">
            <div className="w-12 h-12 bg-orange-100 rounded-lg flex items-center justify-center">
              <Clock className="w-6 h-6 text-orange-600" />
            </div>
            <span className="px-2 py-1 bg-orange-100 text-orange-700 rounded text-xs font-medium">Pending</span>
          </div>
          <p className="text-3xl font-bold text-gray-900 mb-1">12</p>
          <p className="text-sm text-gray-600">Awaiting Approval</p>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <div className="flex items-center justify-between mb-3">
            <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center">
              <Users className="w-6 h-6 text-purple-600" />
            </div>
            <span className="px-2 py-1 bg-purple-100 text-purple-700 rounded text-xs font-medium">On leave</span>
          </div>
          <p className="text-3xl font-bold text-gray-900 mb-1">28</p>
          <p className="text-sm text-gray-600">Employees Currently</p>
        </div>
      </div>

      {/* Leave Calendar and Stats */}
      <div className="grid grid-cols-3 gap-6 mb-6">
        <div className="col-span-2 bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <h2 className="text-lg font-bold text-gray-900 mb-6">Leave Calendar - December 2024</h2>
          
          <div className="grid grid-cols-7 gap-2 mb-2">
            {["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].map((day) => (
              <div key={day} className="text-center text-sm font-medium text-gray-600 py-2">
                {day}
              </div>
            ))}
          </div>

          <div className="grid grid-cols-7 gap-2">
            {Array.from({ length: 31 }, (_, i) => i + 1).map((day) => {
              const hasLeave = [5, 6, 12, 13, 20, 23, 24, 25].includes(day);
              const isToday = day === 18;
              return (
                <div
                  key={day}
                  className={`aspect-square flex items-center justify-center rounded-lg text-sm ${
                    isToday
                      ? "bg-blue-500 text-white font-bold"
                      : hasLeave
                      ? "bg-orange-100 text-orange-700"
                      : "bg-gray-50 text-gray-900 hover:bg-gray-100"
                  }`}
                >
                  {day}
                </div>
              );
            })}
          </div>

          <div className="mt-6 flex items-center gap-6">
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 bg-blue-500 rounded"></div>
              <span className="text-sm text-gray-600">Today</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 bg-orange-100 border border-orange-300 rounded"></div>
              <span className="text-sm text-gray-600">Leave Days</span>
            </div>
          </div>
        </div>

        <div className="space-y-6">
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <h3 className="font-bold text-gray-900 mb-4">Leave Balance Summary</h3>
            
            <div className="space-y-4">
              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm text-gray-700">Annual Leave</span>
                  <span className="text-sm font-bold text-gray-900">12/20 days</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div className="bg-blue-500 h-2 rounded-full" style={{ width: "60%" }} />
                </div>
              </div>

              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm text-gray-700">Sick Leave</span>
                  <span className="text-sm font-bold text-gray-900">3/10 days</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div className="bg-green-500 h-2 rounded-full" style={{ width: "30%" }} />
                </div>
              </div>

              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm text-gray-700">Casual Leave</span>
                  <span className="text-sm font-bold text-gray-900">5/7 days</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div className="bg-yellow-500 h-2 rounded-full" style={{ width: "71%" }} />
                </div>
              </div>

              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm text-gray-700">Comp Off</span>
                  <span className="text-sm font-bold text-gray-900">2/5 days</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div className="bg-purple-500 h-2 rounded-full" style={{ width: "40%" }} />
                </div>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <h3 className="font-bold text-gray-900 mb-4">Quick Stats</h3>
            
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-600">Avg. Approval Time</span>
                <span className="text-sm font-bold text-gray-900">1.2 days</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-600">Approval Rate</span>
                <span className="text-sm font-bold text-green-600">94.5%</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-600">Peak Leave Month</span>
                <span className="text-sm font-bold text-gray-900">December</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Recent Leave Requests */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200">
        <div className="p-6 border-b border-gray-200 flex items-center justify-between">
          <h2 className="text-lg font-bold text-gray-900">Recent Leave Requests</h2>
          <button className="text-blue-600 text-sm font-medium hover:underline">View All</button>
        </div>

        <div className="p-6">
          <div className="space-y-4">
            {[
              {
                name: "Sarah Johnson",
                type: "Annual Leave",
                duration: "Dec 20-27, 2024 (7 days)",
                status: "Pending",
                statusColor: "bg-yellow-100 text-yellow-700",
                avatar: "https://i.pravatar.cc/150?img=5",
              },
              {
                name: "Mike Chen",
                type: "Sick Leave",
                duration: "Dec 18-19, 2024 (2 days)",
                status: "Approved",
                statusColor: "bg-green-100 text-green-700",
                avatar: "https://i.pravatar.cc/150?img=7",
              },
              {
                name: "Emma Davis",
                type: "Casual Leave",
                duration: "Dec 22, 2024 (1 day)",
                status: "Pending",
                statusColor: "bg-yellow-100 text-yellow-700",
                avatar: "https://i.pravatar.cc/150?img=9",
              },
            ].map((request, i) => (
              <div key={i} className="flex items-center gap-4 p-4 bg-gray-50 rounded-lg">
                <Avatar>
                  <AvatarImage src={request.avatar} />
                  <AvatarFallback>{request.name[0]}</AvatarFallback>
                </Avatar>
                <div className="flex-1">
                  <p className="font-medium text-gray-900">{request.name}</p>
                  <p className="text-sm text-gray-600">
                    {request.type} • {request.duration}
                  </p>
                </div>
                <span className={`px-3 py-1 rounded text-xs font-medium ${request.statusColor}`}>
                  {request.status}
                </span>
                <div className="flex gap-2">
                  <button className="px-3 py-1 bg-green-500 text-white rounded text-sm hover:bg-green-600">
                    Approve
                  </button>
                  <button className="px-3 py-1 bg-gray-200 text-gray-700 rounded text-sm hover:bg-gray-300">
                    View
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
