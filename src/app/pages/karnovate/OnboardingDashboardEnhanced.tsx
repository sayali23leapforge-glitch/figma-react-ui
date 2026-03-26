import { UserPlus, CheckCircle, Clock, TrendingUp, Filter, Download } from "lucide-react";
import { Badge } from "../../components/ui/badge";
import { Button } from "../../components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "../../components/ui/avatar";
import { Progress } from "../../components/ui/progress";
import { Link } from "react-router";

export function OnboardingDashboardEnhanced() {
  const stats = [
    { 
      label: "Active Onboarding", 
      value: "5", 
      icon: UserPlus, 
      badge: "",
      change: "",
      color: "text-blue-600", 
      bg: "bg-blue-50",
      iconBg: "bg-blue-100"
    },
    { 
      label: "Completed This Month", 
      value: "23",
      badge: "+2",
      badgeColor: "bg-green-100 text-green-700",
      icon: CheckCircle, 
      color: "text-green-600", 
      bg: "bg-green-50",
      iconBg: "bg-green-100"
    },
    { 
      label: "Avg. Days to Complete", 
      value: "6.8", 
      badge: "7.2 days",
      badgeColor: "bg-yellow-100 text-yellow-700",
      icon: Clock, 
      color: "text-yellow-600", 
      bg: "bg-yellow-50",
      iconBg: "bg-yellow-100"
    },
    { 
      label: "Completion Rate", 
      value: "94%", 
      badge: "+5%",
      badgeColor: "bg-purple-100 text-purple-700",
      icon: TrendingUp, 
      color: "text-purple-600", 
      bg: "bg-purple-50",
      iconBg: "bg-purple-100"
    },
  ];

  const onboardingProgress = [
    {
      name: "Sarah Mitchell",
      position: "UX Designer",
      department: "Design Team",
      avatar: "https://i.pravatar.cc/150?img=1",
      startDate: "Started 3 days ago",
      currentPhase: "Current: IT Setup & Equipment",
      progress: 75,
      progressColor: "bg-blue-600",
    },
    {
      name: "James Rodriguez",
      position: "Backend Developer",
      department: "Engineering",
      avatar: "https://i.pravatar.cc/150?img=2",
      startDate: "Started 1 day ago",
      currentPhase: "Current: Documentation Review",
      progress: 45,
      progressColor: "bg-green-600",
    },
    {
      name: "Anna Thompson",
      position: "Product Manager",
      department: "Product",
      avatar: "https://i.pravatar.cc/150?img=3",
      startDate: "Started 5 days ago",
      currentPhase: "Current: Final Review & Feedback",
      progress: 90,
      progressColor: "bg-purple-600",
    },
  ];

  const checklistItems = [
    { title: "Welcome Email", status: "completed", assignee: "Automated" },
    { title: "Contract Signing", status: "completed", assignee: "HR Department" },
    { title: "IT Setup", status: "in-progress", assignee: "IT Department" },
    { title: "Team Introduction", status: "pending", assignee: "Team Lead" },
    { title: "Training Sessions", status: "pending", assignee: "L&D Team" },
    { title: "30-Day Review", status: "pending", assignee: "Manager" },
  ];

  const recentActivity = [
    {
      employee: "Sarah Mitchell",
      department: "Design",
      startDate: "Jan 15, 2024",
      progress: 75,
      progressColor: "bg-blue-600",
      status: "In Progress",
      statusColor: "bg-blue-100 text-blue-700",
      avatar: "https://i.pravatar.cc/150?img=1",
    },
    {
      employee: "James Rodriguez",
      department: "Engineering",
      startDate: "Jan 17, 2024",
      progress: 45,
      progressColor: "bg-green-600",
      status: "Active",
      statusColor: "bg-green-100 text-green-700",
      avatar: "https://i.pravatar.cc/150?img=2",
    },
    {
      employee: "Anna Thompson",
      department: "Product",
      startDate: "Jan 13, 2024",
      progress: 90,
      progressColor: "bg-purple-600",
      status: "Near Complete",
      statusColor: "bg-purple-100 text-purple-700",
      avatar: "https://i.pravatar.cc/150?img=3",
    },
    {
      employee: "David Park",
      department: "Marketing",
      startDate: "Jan 16, 2024",
      progress: 60,
      progressColor: "bg-yellow-600",
      status: "In Progress",
      statusColor: "bg-yellow-100 text-yellow-700",
      avatar: "https://i.pravatar.cc/150?img=4",
    },
    {
      employee: "Michael Brown",
      department: "Sales",
      startDate: "Jan 14, 2024",
      progress: 55,
      progressColor: "bg-orange-600",
      status: "In Progress",
      statusColor: "bg-orange-100 text-orange-700",
      avatar: "https://i.pravatar.cc/150?img=5",
    },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b border-gray-200 px-8 py-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Onboarding</h1>
            <nav className="flex items-center gap-2 text-sm text-gray-500 mt-2">
              <Link to="/karnovate" className="hover:text-gray-700">Home</Link>
              <span>/</span>
              <Link to="/karnovate/hrm" className="hover:text-gray-700">HRM</Link>
              <span>/</span>
              <span className="text-gray-900">Onboarding</span>
            </nav>
          </div>
          <Button className="bg-orange-500 hover:bg-orange-600 text-white">
            + Start Onboarding
          </Button>
        </div>
      </div>

      <div className="p-8">
        {/* Stats Cards */}
        <div className="grid grid-cols-4 gap-6 mb-6">
          {stats.map((stat, index) => {
            const Icon = stat.icon;
            return (
              <div key={index} className={`${stat.bg} rounded-xl shadow-sm border border-gray-200 p-6`}>
                <div className="flex items-start justify-between mb-3">
                  <div className={`${stat.iconBg} p-3 rounded-lg`}>
                    <Icon className={`w-6 h-6 ${stat.color}`} />
                  </div>
                  {stat.badge && (
                    <Badge className={stat.badgeColor}>{stat.badge}</Badge>
                  )}
                </div>
                <h3 className="text-3xl font-bold text-gray-900 mb-1">{stat.value}</h3>
                <p className="text-sm text-gray-600">{stat.label}</p>
              </div>
            );
          })}
        </div>

        <div className="grid grid-cols-3 gap-6">
          {/* Main Content */}
          <div className="col-span-2 space-y-6">
            {/* Onboarding Progress */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-lg font-semibold text-gray-900">Onboarding Progress</h2>
                <Link to="/karnovate/hrm/onboarding/all" className="text-sm text-blue-600 hover:text-blue-700">
                  View All
                </Link>
              </div>
              <div className="space-y-4">
                {onboardingProgress.map((person, index) => (
                  <div key={index} className="border border-gray-200 rounded-lg p-4">
                    <div className="flex items-start gap-4 mb-3">
                      <Avatar className="w-12 h-12">
                        <AvatarImage src={person.avatar} />
                        <AvatarFallback>{person.name.charAt(0)}</AvatarFallback>
                      </Avatar>
                      <div className="flex-1">
                        <h3 className="font-medium text-gray-900">{person.name}</h3>
                        <p className="text-sm text-gray-600">{person.position} • {person.startDate}</p>
                        <p className="text-sm text-green-600 mt-1">{person.currentPhase}</p>
                      </div>
                      <button className="text-gray-400 hover:text-gray-600">
                        <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 16 16">
                          <circle cx="8" cy="2" r="1.5" />
                          <circle cx="8" cy="8" r="1.5" />
                          <circle cx="8" cy="14" r="1.5" />
                        </svg>
                      </button>
                    </div>
                    <div className="flex items-center gap-3">
                      <Progress value={person.progress} className="flex-1 h-2" />
                      <span className="text-sm font-medium text-gray-900 min-w-[40px] text-right">
                        {person.progress}%
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Recent Onboarding Activity */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-lg font-semibold text-gray-900">Recent Onboarding Activity</h2>
                <div className="flex gap-2">
                  <Button variant="outline" size="sm">
                    <Filter className="w-4 h-4 mr-2" />
                    Filter
                  </Button>
                  <Button variant="outline" size="sm">
                    <Download className="w-4 h-4 mr-2" />
                    Export
                  </Button>
                </div>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="border-b border-gray-200">
                    <tr>
                      <th className="text-left py-3 px-2 text-xs font-medium text-gray-500 uppercase">Employee</th>
                      <th className="text-left py-3 px-2 text-xs font-medium text-gray-500 uppercase">Start Date</th>
                      <th className="text-left py-3 px-2 text-xs font-medium text-gray-500 uppercase">Department</th>
                      <th className="text-left py-3 px-2 text-xs font-medium text-gray-500 uppercase">Progress</th>
                      <th className="text-left py-3 px-2 text-xs font-medium text-gray-500 uppercase">Status</th>
                      <th className="text-left py-3 px-2 text-xs font-medium text-gray-500 uppercase">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-100">
                    {recentActivity.map((activity, index) => (
                      <tr key={index} className="hover:bg-gray-50">
                        <td className="py-3 px-2">
                          <div className="flex items-center gap-2">
                            <Avatar className="w-8 h-8">
                              <AvatarImage src={activity.avatar} />
                              <AvatarFallback>{activity.employee.charAt(0)}</AvatarFallback>
                            </Avatar>
                            <span className="text-sm font-medium text-gray-900">{activity.employee}</span>
                          </div>
                        </td>
                        <td className="py-3 px-2 text-sm text-gray-600">{activity.startDate}</td>
                        <td className="py-3 px-2 text-sm text-gray-600">{activity.department}</td>
                        <td className="py-3 px-2">
                          <div className="flex items-center gap-2">
                            <div className="w-24 bg-gray-200 rounded-full h-2">
                              <div 
                                className={`${activity.progressColor} h-2 rounded-full`} 
                                style={{ width: `${activity.progress}%` }}
                              />
                            </div>
                            <span className="text-sm font-medium text-gray-900">{activity.progress}%</span>
                          </div>
                        </td>
                        <td className="py-3 px-2">
                          <Badge className={activity.statusColor}>{activity.status}</Badge>
                        </td>
                        <td className="py-3 px-2">
                          <button className="text-gray-400 hover:text-gray-600">
                            <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 16 16">
                              <circle cx="8" cy="2" r="1.5" />
                              <circle cx="8" cy="8" r="1.5" />
                              <circle cx="8" cy="14" r="1.5" />
                            </svg>
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Onboarding Checklist */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
              <h3 className="font-semibold text-gray-900 mb-4">Onboarding Checklist</h3>
              <div className="space-y-3">
                {checklistItems.map((item, index) => (
                  <div key={index} className={`flex items-start gap-3 p-3 rounded-lg ${
                    item.status === 'completed' ? 'bg-green-50' : 
                    item.status === 'in-progress' ? 'bg-blue-50' : 'bg-gray-50'
                  }`}>
                    {item.status === 'completed' && (
                      <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                    )}
                    {item.status === 'in-progress' && (
                      <div className="w-5 h-5 border-2 border-blue-600 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                        <div className="w-2 h-2 bg-blue-600 rounded-full" />
                      </div>
                    )}
                    {item.status === 'pending' && (
                      <div className="w-5 h-5 border-2 border-gray-300 rounded-full flex-shrink-0 mt-0.5" />
                    )}
                    <div className="flex-1">
                      <p className="text-sm font-medium text-gray-900">{item.title}</p>
                      <p className="text-xs text-gray-600 mt-0.5">{item.assignee}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
