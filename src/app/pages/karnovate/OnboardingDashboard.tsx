import { Users, CheckCircle, Clock, TrendingUp, Plus } from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "../../components/ui/avatar";

export function OnboardingDashboard() {
  const activeOnboarding = [
    {
      name: "Sarah Johnson",
      role: "Senior Developer",
      department: "Engineering",
      avatar: "https://i.pravatar.cc/150?img=5",
      startDate: "Dec 15, 2024",
      progress: 60,
      dayStatus: "Day 3",
      statusColor: "bg-yellow-500",
    },
    {
      name: "Mark Wilson",
      role: "Product Manager",
      department: "Product",
      avatar: "https://i.pravatar.cc/150?img=12",
      startDate: "Dec 12, 2024",
      progress: 85,
      dayStatus: "Day 6",
      statusColor: "bg-green-500",
    },
    {
      name: "Emily Davis",
      role: "UX Designer",
      department: "Design",
      avatar: "https://i.pravatar.cc/150?img=9",
      startDate: "Dec 10, 2024",
      progress: 40,
      dayStatus: "Day 8",
      statusColor: "bg-orange-500",
    },
    {
      name: "David Kim",
      role: "Sales Representative",
      department: "Sales",
      avatar: "https://i.pravatar.cc/150?img=11",
      startDate: "Dec 8, 2024",
      progress: 75,
      dayStatus: "Day 10",
      statusColor: "bg-blue-500",
    },
  ];

  const onboardingTasks = [
    { name: "Welcome Email", description: "Automated", status: "Complete", statusColor: "bg-green-100 text-green-700" },
    { name: "IT Setup", description: "Hardware & Accounts", status: "In Progress", statusColor: "bg-blue-100 text-blue-700" },
    { name: "HR Documentation", description: "Forms & Policies", status: "Pending", statusColor: "bg-gray-100 text-gray-700" },
    { name: "Team Introduction", description: "Meet & Greet", status: "Pending", statusColor: "bg-gray-100 text-gray-700" },
    { name: "Training Schedule", description: "Role-specific", status: "Pending", statusColor: "bg-gray-100 text-gray-700" },
    { name: "First Week Check-in", description: "Manager Meeting", status: "Pending", statusColor: "bg-gray-100 text-gray-700" },
  ];

  const recentActivity = [
    {
      icon: "✅",
      iconColor: "bg-green-100",
      action: "Sarah Johnson started onboarding",
      details: "Engineering department - Senior Developer role",
      time: "2 hours ago",
    },
    {
      icon: "✓",
      iconColor: "bg-blue-100",
      action: "Mark Wilson completed IT setup",
      details: "Hardware and system accounts configured",
      time: "4 hours ago",
    },
    {
      icon: "📄",
      iconColor: "bg-purple-100",
      action: "Emily Davis submitted documents",
      details: "All required HR forms completed",
      time: "1 day ago",
    },
    {
      icon: "👥",
      iconColor: "bg-orange-100",
      action: "Team meeting scheduled",
      details: "Introduction meeting for new hires",
      time: "2 days ago",
    },
  ];

  const upcomingMilestones = [
    {
      title: "First Week Check-ins",
      description: "3 employees need their first week check-in meetings",
      date: "Due Tomorrow",
      dateColor: "text-orange-600",
      avatars: ["https://i.pravatar.cc/150?img=5", "https://i.pravatar.cc/150?img=12", "https://i.pravatar.cc/150?img=9"],
    },
    {
      title: "Training Sessions",
      description: "5 scheduled training sessions for new employees",
      date: "This Week",
      dateColor: "text-blue-600",
      dateRange: "Dec 18 - Dec 22",
    },
    {
      title: "30-Day Reviews",
      description: "2 employees reaching 30-day milestone",
      date: "Next Week",
      dateColor: "text-purple-600",
      avatars: ["https://i.pravatar.cc/150?img=7", "https://i.pravatar.cc/150?img=11"],
    },
    {
      title: "Onboarding Completion",
      description: "4 employees completing full onboarding program",
      date: "Next Month",
      dateColor: "text-green-600",
      calendarDate: "January 2025",
    },
  ];

  return (
    <div className="p-6">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Onboarding Dashboard</h1>
          <nav className="flex items-center gap-2 text-sm text-gray-500 mt-2">
            <span className="text-blue-600">Home</span>
            <span>/</span>
            <span className="text-blue-600">HRM</span>
            <span>/</span>
            <span className="text-gray-900">Onboarding</span>
          </nav>
        </div>
        <button className="px-4 py-2 bg-orange-500 text-white rounded-lg hover:bg-orange-600 flex items-center gap-2">
          <Plus className="w-4 h-4" />
          New Employee
        </button>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-4 gap-6 mb-8">
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <div className="flex items-center justify-between mb-3">
            <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
              <Users className="w-6 h-6 text-blue-600" />
            </div>
            <span className="px-2 py-1 bg-blue-100 text-blue-700 rounded text-xs font-medium">+12%</span>
          </div>
          <p className="text-3xl font-bold text-gray-900 mb-1">5</p>
          <p className="text-sm text-gray-600">Active Onboarding</p>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <div className="flex items-center justify-between mb-3">
            <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
              <CheckCircle className="w-6 h-6 text-green-600" />
            </div>
            <span className="px-2 py-1 bg-green-100 text-green-700 rounded text-xs font-medium">+18%</span>
          </div>
          <p className="text-3xl font-bold text-gray-900 mb-1">12</p>
          <p className="text-sm text-gray-600">Completed This Month</p>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <div className="flex items-center justify-between mb-3">
            <div className="w-12 h-12 bg-yellow-100 rounded-lg flex items-center justify-center">
              <Clock className="w-6 h-6 text-yellow-600" />
            </div>
            <span className="px-2 py-1 bg-yellow-100 text-yellow-700 rounded text-xs font-medium">3.2</span>
          </div>
          <p className="text-3xl font-bold text-gray-900 mb-1">3.2</p>
          <p className="text-sm text-gray-600">Avg. Days to Complete</p>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <div className="flex items-center justify-between mb-3">
            <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center">
              <TrendingUp className="w-6 h-6 text-purple-600" />
            </div>
            <span className="px-2 py-1 bg-purple-100 text-purple-700 rounded text-xs font-medium">95%</span>
          </div>
          <p className="text-3xl font-bold text-gray-900 mb-1">95%</p>
          <p className="text-sm text-gray-600">Completion Rate</p>
        </div>
      </div>

      <div className="grid grid-cols-3 gap-6">
        {/* Active Onboarding */}
        <div className="col-span-2 space-y-6">
          <div className="bg-white rounded-xl shadow-sm border border-gray-200">
            <div className="p-6 border-b border-gray-200 flex items-center justify-between">
              <div>
                <h2 className="text-lg font-bold text-gray-900">Active Onboarding</h2>
                <button className="text-sm text-blue-600 hover:underline mt-1">View All</button>
              </div>
            </div>

            <div className="p-6">
              <div className="space-y-4">
                {activeOnboarding.map((employee, i) => (
                  <div key={i} className="border border-gray-200 rounded-xl p-4">
                    <div className="flex items-center gap-4 mb-4">
                      <Avatar className="w-12 h-12">
                        <AvatarImage src={employee.avatar} />
                        <AvatarFallback>{employee.name[0]}</AvatarFallback>
                      </Avatar>
                      <div className="flex-1">
                        <div className="flex items-center justify-between mb-1">
                          <div>
                            <h3 className="font-bold text-gray-900">{employee.name}</h3>
                            <p className="text-sm text-gray-600">
                              {employee.role} • {employee.department}
                            </p>
                          </div>
                          <span className={`px-3 py-1 ${employee.statusColor} text-white rounded text-sm font-medium`}>
                            {employee.dayStatus}
                          </span>
                        </div>
                        <p className="text-sm text-gray-500">Started: {employee.startDate}</p>
                      </div>
                    </div>

                    <div className="mb-2">
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-sm text-gray-600">Progress</span>
                        <span className="text-sm font-bold text-gray-900">{employee.progress}% Complete</span>
                      </div>
                      <div className="w-full bg-gray-200 rounded-full h-2">
                        <div
                          className={`${employee.statusColor} h-2 rounded-full`}
                          style={{ width: `${employee.progress}%` }}
                        />
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Recent Activity */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <h2 className="text-lg font-bold text-gray-900 mb-6">Recent Activity</h2>

            <div className="space-y-4">
              {recentActivity.map((activity, i) => (
                <div key={i} className="flex items-start gap-3">
                  <div className={`w-10 h-10 ${activity.iconColor} rounded-full flex items-center justify-center text-lg flex-shrink-0`}>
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

        {/* Right Sidebar */}
        <div className="space-y-6">
          {/* Onboarding Tasks */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <h3 className="font-bold text-gray-900 mb-6">Onboarding Tasks</h3>

            <div className="space-y-3">
              {onboardingTasks.map((task, i) => (
                <div key={i} className="flex items-start gap-3">
                  <div className="flex-shrink-0 mt-1">
                    {task.status === "Complete" ? (
                      <div className="w-5 h-5 bg-green-500 rounded-full flex items-center justify-center">
                        <CheckCircle className="w-3 h-3 text-white" />
                      </div>
                    ) : task.status === "In Progress" ? (
                      <div className="w-5 h-5 bg-blue-500 rounded-full flex items-center justify-center">
                        <Clock className="w-3 h-3 text-white" />
                      </div>
                    ) : (
                      <div className="w-5 h-5 bg-gray-300 rounded-full"></div>
                    )}
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center justify-between mb-1">
                      <p className="font-medium text-gray-900 text-sm">{task.name}</p>
                      <span className={`px-2 py-0.5 rounded text-xs font-medium ${task.statusColor}`}>
                        {task.status}
                      </span>
                    </div>
                    <p className="text-xs text-gray-600">{task.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Upcoming Milestones */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <h3 className="font-bold text-gray-900 mb-6">Upcoming Milestones</h3>

            <div className="space-y-4">
              {upcomingMilestones.map((milestone, i) => (
                <div key={i} className={`${i % 2 === 0 ? "bg-yellow-50" : "bg-blue-50"} border ${i % 2 === 0 ? "border-yellow-200" : i === 1 ? "border-blue-200" : i === 2 ? "border-purple-200" : "border-green-200"} rounded-lg p-4`}>
                  <div className="flex items-start justify-between mb-2">
                    <h4 className="font-bold text-gray-900 text-sm">{milestone.title}</h4>
                    <span className={`${milestone.dateColor} text-xs font-medium`}>{milestone.date}</span>
                  </div>
                  <p className="text-xs text-gray-600 mb-3">{milestone.description}</p>
                  {milestone.avatars && (
                    <div className="flex -space-x-2">
                      {milestone.avatars.map((avatar, j) => (
                        <Avatar key={j} className="w-6 h-6 border-2 border-white">
                          <AvatarImage src={avatar} />
                          <AvatarFallback>U</AvatarFallback>
                        </Avatar>
                      ))}
                    </div>
                  )}
                  {milestone.dateRange && (
                    <div className="flex items-center gap-1 text-xs text-gray-600">
                      <Clock className="w-3 h-3" />
                      {milestone.dateRange}
                    </div>
                  )}
                  {milestone.calendarDate && (
                    <div className="flex items-center gap-1 text-xs text-gray-600">
                      <span>🗓️</span>
                      {milestone.calendarDate}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
