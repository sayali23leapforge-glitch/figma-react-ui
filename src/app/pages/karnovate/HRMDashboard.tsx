import { Users, UserPlus, Calendar, Briefcase, TrendingUp } from "lucide-react";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, Legend } from "recharts";
import { Avatar, AvatarFallback, AvatarImage } from "../../components/ui/avatar";
import { Badge } from "../../components/ui/badge";
import { Button } from "../../components/ui/button";
import { Link } from "react-router";

export function HRMDashboard() {
  const stats = [
    { icon: Users, label: "Total Employees", value: "247", change: "+12%", color: "bg-blue-50 text-blue-600", iconBg: "bg-blue-100" },
    { icon: UserPlus, label: "New Hires", value: "5", change: "+8%", color: "bg-green-50 text-green-600", iconBg: "bg-green-100" },
    { icon: Calendar, label: "Leave Requests", value: "12", change: "", color: "bg-yellow-50 text-yellow-600", iconBg: "bg-yellow-100" },
    { icon: Briefcase, label: "Open Positions", value: "18", change: "", color: "bg-purple-50 text-purple-600", iconBg: "bg-purple-100" },
  ];

  const employeeGrowth = [
    { month: "Jan", employees: 220 },
    { month: "Feb", employees: 225 },
    { month: "Mar", employees: 230 },
    { month: "Apr", employees: 235 },
    { month: "May", employees: 238 },
    { month: "Jun", employees: 240 },
    { month: "Jul", employees: 242 },
    { month: "Aug", employees: 244 },
    { month: "Sep", employees: 245 },
    { month: "Oct", employees: 246 },
    { month: "Nov", employees: 247 },
    { month: "Dec", employees: 250 },
  ];

  const departmentDist = [
    { name: "Engineering", value: 32.1, color: "#3b82f6" },
    { name: "Sales", value: 18.2, color: "#10b981" },
    { name: "Marketing", value: 14.3, color: "#f59e0b" },
    { name: "Design", value: 10.3, color: "#ec4899" },
    { name: "Product", value: 13.2, color: "#8b5cf6" },
    { name: "Others", value: 11.9, color: "#06b6d4" },
  ];

  const recentHires = [
    {
      name: "Sarah Johnson",
      role: "Senior Developer",
      department: "Engineering",
      joinDate: "Joined Dec 16",
      status: "Active",
      statusColor: "bg-green-100 text-green-700",
      avatar: "https://i.pravatar.cc/150?img=1",
    },
    {
      name: "Mark Wilson",
      role: "Product Manager",
      department: "Product",
      joinDate: "Joined Dec 12",
      status: "Onboarding",
      statusColor: "bg-yellow-100 text-yellow-700",
      avatar: "https://i.pravatar.cc/150?img=2",
    },
    {
      name: "Emily Davis",
      role: "UX Designer",
      department: "Design",
      joinDate: "Joined Dec 10",
      status: "Active",
      statusColor: "bg-green-100 text-green-700",
      avatar: "https://i.pravatar.cc/150?img=3",
    },
  ];

  const pendingLeaveRequests = [
    {
      name: "John Smith",
      type: "Vacation Leave",
      dates: "Dec 20 - Dec 29, 2024 (5 days)",
      status: "Pending",
    },
    {
      name: "Lisa Chen",
      type: "Sick Leave",
      dates: "Dec 18 - Dec 19, 2024 (2 days)",
      status: "Pending",
    },
  ];

  const recentActivity = [
    {
      icon: UserPlus,
      iconBg: "bg-green-100",
      iconColor: "text-green-600",
      title: "New employee onboarded",
      description: "Sarah Johnson joined as Senior Developer in Engineering",
      time: "2 minutes ago",
    },
    {
      icon: Calendar,
      iconBg: "bg-yellow-100",
      iconColor: "text-yellow-600",
      title: "Leave request approved",
      description: "John Smith's vacation leave for Dec 20-21 has been approved",
      time: "10 minutes ago",
    },
    {
      icon: TrendingUp,
      iconBg: "bg-blue-100",
      iconColor: "text-blue-600",
      title: "Performance review completed",
      description: "Q4 performance reviews completed for Marketing team",
      time: "1 hour ago",
    },
    {
      icon: Briefcase,
      iconBg: "bg-purple-100",
      iconColor: "text-purple-600",
      title: "New job posting published",
      description: "Senior Product Manager position opened in Product team",
      time: "2 hours ago",
    },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b border-gray-200 px-8 py-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">HRM Dashboard</h1>
            <nav className="flex items-center gap-2 text-sm text-gray-500 mt-2">
              <Link to="/karnovate" className="hover:text-gray-700">Home</Link>
              <span>/</span>
              <span className="hover:text-gray-700">HRM</span>
              <span>/</span>
              <span className="text-gray-900">Dashboard</span>
            </nav>
          </div>
          <Button className="bg-orange-500 hover:bg-orange-600 text-white">
            <UserPlus className="w-4 h-4 mr-2" />
            New Employee
          </Button>
        </div>
      </div>

      <div className="p-8">
        {/* Stats Cards */}
        <div className="grid grid-cols-4 gap-6 mb-8">
          {stats.map((stat, index) => {
            const Icon = stat.icon;
            return (
              <div key={index} className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
                <div className="flex items-start justify-between">
                  <div>
                    <p className="text-sm text-gray-600 mb-1">{stat.label}</p>
                    <div className="flex items-baseline gap-2">
                      <h3 className="text-3xl font-bold text-gray-900">{stat.value}</h3>
                      {stat.change && (
                        <span className="text-sm font-medium text-green-600">{stat.change}</span>
                      )}
                    </div>
                  </div>
                  <div className={`${stat.iconBg} p-3 rounded-lg`}>
                    <Icon className={`w-6 h-6 ${stat.color.split(' ')[1]}`} />
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Charts Row */}
        <div className="grid grid-cols-2 gap-6 mb-8">
          {/* Employee Growth Chart */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-6">Employee Growth</h3>
            <ResponsiveContainer width="100%" height={280}>
              <LineChart data={employeeGrowth}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                <XAxis dataKey="month" stroke="#94a3b8" fontSize={12} />
                <YAxis stroke="#94a3b8" fontSize={12} domain={[220, 'auto']} />
                <Tooltip />
                <Line 
                  type="monotone" 
                  dataKey="employees" 
                  stroke="#3b82f6" 
                  strokeWidth={2} 
                  dot={{ fill: '#3b82f6', r: 4 }} 
                />
              </LineChart>
            </ResponsiveContainer>
          </div>

          {/* Department Distribution */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-6">Department Distribution</h3>
            <ResponsiveContainer width="100%" height={280}>
              <PieChart>
                <Pie
                  data={departmentDist}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={({ name, value }) => `${value}%`}
                  outerRadius={90}
                  fill="#8884d8"
                  dataKey="value"
                >
                  {departmentDist.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip />
                <Legend 
                  verticalAlign="bottom" 
                  height={36}
                  formatter={(value, entry: any) => `${value} ${entry.payload.value}%`}
                />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Recent Hires and Pending Leave Requests */}
        <div className="grid grid-cols-2 gap-6 mb-8">
          {/* Recent Hires */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-lg font-semibold text-gray-900">Recent Hires</h3>
              <Link to="/karnovate/hrm/employee-directory" className="text-sm text-blue-600 hover:text-blue-700">
                View All
              </Link>
            </div>
            <div className="space-y-4">
              {recentHires.map((hire, index) => (
                <div key={index} className="flex items-center gap-4 pb-4 border-b border-gray-100 last:border-0">
                  <Avatar className="w-12 h-12">
                    <AvatarImage src={hire.avatar} />
                    <AvatarFallback>{hire.name.charAt(0)}</AvatarFallback>
                  </Avatar>
                  <div className="flex-1">
                    <h4 className="font-medium text-gray-900">{hire.name}</h4>
                    <p className="text-sm text-gray-600">{hire.role} • {hire.joinDate}</p>
                  </div>
                  <Badge className={hire.statusColor}>{hire.status}</Badge>
                </div>
              ))}
            </div>
          </div>

          {/* Pending Leave Requests */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-lg font-semibold text-gray-900">Pending Leave Requests</h3>
              <Link to="/karnovate/hrm/leave-management" className="text-sm text-blue-600 hover:text-blue-700">
                Manage
              </Link>
            </div>
            <div className="space-y-4">
              {pendingLeaveRequests.map((request, index) => (
                <div key={index} className="pb-4 border-b border-gray-100 last:border-0">
                  <div className="flex items-start justify-between mb-2">
                    <div>
                      <h4 className="font-medium text-gray-900">{request.name}</h4>
                      <p className="text-sm text-gray-600">{request.type}</p>
                    </div>
                    <Badge className="bg-yellow-100 text-yellow-700">{request.status}</Badge>
                  </div>
                  <p className="text-sm text-gray-500">{request.dates}</p>
                  <div className="flex gap-2 mt-3">
                    <Button size="sm" className="bg-green-600 hover:bg-green-700 text-white">
                      Approve
                    </Button>
                    <Button size="sm" variant="outline" className="text-red-600 border-red-300 hover:bg-red-50">
                      Reject
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Recent Activity */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-6">Recent Activity</h3>
          <div className="space-y-4">
            {recentActivity.map((activity, index) => {
              const Icon = activity.icon;
              return (
                <div key={index} className="flex items-start gap-4">
                  <div className={`${activity.iconBg} p-2 rounded-lg`}>
                    <Icon className={`w-5 h-5 ${activity.iconColor}`} />
                  </div>
                  <div className="flex-1">
                    <h4 className="font-medium text-gray-900">{activity.title}</h4>
                    <p className="text-sm text-gray-600 mt-1">{activity.description}</p>
                    <p className="text-xs text-gray-400 mt-1">{activity.time}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}