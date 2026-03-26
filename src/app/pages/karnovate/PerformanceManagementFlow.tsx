import { Target, Users, BarChart3, TrendingUp, Award, Calendar, CheckCircle, Clock, AlertCircle } from "lucide-react";
import { Badge } from "../../components/ui/badge";
import { Button } from "../../components/ui/button";
import { Progress } from "../../components/ui/progress";
import { Avatar, AvatarFallback, AvatarImage } from "../../components/ui/avatar";
import { Link } from "react-router";

export function PerformanceManagementFlow() {
  const stats = [
    { label: "Active Reviews", value: "34", icon: Target, color: "text-blue-600", bg: "bg-blue-50", iconBg: "bg-blue-100" },
    { label: "Employees", value: "247", icon: Users, color: "text-green-600", bg: "bg-green-50", iconBg: "bg-green-100" },
    { label: "Completion Rate", value: "78%", icon: BarChart3, color: "text-purple-600", bg: "bg-purple-50", iconBg: "bg-purple-100" },
    { label: "Avg Rating", value: "4.2", icon: TrendingUp, color: "text-orange-600", bg: "bg-orange-50", iconBg: "bg-orange-100" },
  ];

  const reviewCycle = [
    {
      phase: "Goal Setting",
      status: "completed",
      description: "Define objectives and KPIs for the review period",
      completedCount: 247,
      totalCount: 247,
      percentage: 100,
      icon: Target,
      color: "text-green-600",
      bg: "bg-green-50",
    },
    {
      phase: "Self Assessment",
      status: "completed",
      description: "Employee self-evaluation and reflection",
      completedCount: 234,
      totalCount: 247,
      percentage: 95,
      icon: CheckCircle,
      color: "text-green-600",
      bg: "bg-green-50",
    },
    {
      phase: "Manager Review",
      status: "in-progress",
      description: "Manager evaluation and feedback",
      completedCount: 189,
      totalCount: 247,
      percentage: 77,
      icon: Users,
      color: "text-blue-600",
      bg: "bg-blue-50",
    },
    {
      phase: "Calibration",
      status: "pending",
      description: "Cross-team rating normalization",
      completedCount: 0,
      totalCount: 247,
      percentage: 0,
      icon: BarChart3,
      color: "text-gray-600",
      bg: "bg-gray-50",
    },
    {
      phase: "Final Review",
      status: "pending",
      description: "HR approval and finalization",
      completedCount: 0,
      totalCount: 247,
      percentage: 0,
      icon: Award,
      color: "text-gray-600",
      bg: "bg-gray-50",
    },
  ];

  const activeReviews = [
    {
      employee: "Sarah Mitchell",
      position: "Senior Designer",
      avatar: "https://i.pravatar.cc/150?img=1",
      status: "Manager Review",
      statusColor: "bg-blue-100 text-blue-700",
      progress: 60,
      dueDate: "2 days",
      manager: "Michael Chen",
    },
    {
      employee: "James Rodriguez",
      position: "Software Engineer",
      avatar: "https://i.pravatar.cc/150?img=2",
      status: "Self Assessment",
      statusColor: "bg-yellow-100 text-yellow-700",
      progress: 40,
      dueDate: "5 days",
      manager: "Anna Thompson",
    },
    {
      employee: "Lisa Anderson",
      position: "Product Manager",
      avatar: "https://i.pravatar.cc/150?img=3",
      status: "Completed",
      statusColor: "bg-green-100 text-green-700",
      progress: 100,
      dueDate: "Completed",
      manager: "David Park",
    },
  ];

  const upcomingMilestones = [
    { date: "Jan 31", event: "Manager Reviews Due", type: "deadline", color: "text-red-600" },
    { date: "Feb 5", event: "Calibration Meeting", type: "meeting", color: "text-blue-600" },
    { date: "Feb 10", event: "Final Reviews", type: "deadline", color: "text-purple-600" },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b border-gray-200 px-8 py-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Performance Management</h1>
            <nav className="flex items-center gap-2 text-sm text-gray-500 mt-2">
              <Link to="/karnovate" className="hover:text-gray-700">Home</Link>
              <span>/</span>
              <Link to="/karnovate/hrm" className="hover:text-gray-700">HRM</Link>
              <span>/</span>
              <span className="text-gray-900">Performance Management</span>
            </nav>
          </div>
          <Button className="bg-orange-500 hover:bg-orange-600 text-white">
            Start New Review Cycle
          </Button>
        </div>
      </div>

      <div className="p-8">
        {/* Stats Cards */}
        <div className="grid grid-cols-4 gap-6 mb-8">
          {stats.map((stat, index) => {
            const Icon = stat.icon;
            return (
              <div key={index} className={`${stat.bg} rounded-xl shadow-sm border border-gray-200 p-6`}>
                <div className="flex items-start justify-between mb-3">
                  <div className={`${stat.iconBg} p-3 rounded-lg`}>
                    <Icon className={`w-6 h-6 ${stat.color}`} />
                  </div>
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
            {/* Review Cycle Progress */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
              <h2 className="text-xl font-semibold text-gray-900 mb-6">Performance Review Cycle - Q1 2024</h2>
              
              <div className="space-y-4">
                {reviewCycle.map((phase, index) => {
                  const Icon = phase.icon;
                  const isLast = index === reviewCycle.length - 1;
                  
                  return (
                    <div key={index} className="relative">
                      <div className="flex items-start gap-4">
                        {/* Timeline Connector */}
                        <div className="flex flex-col items-center">
                          <div className={`${phase.bg} p-3 rounded-full ${
                            phase.status === 'completed' ? 'ring-4 ring-green-100' :
                            phase.status === 'in-progress' ? 'ring-4 ring-blue-100' : ''
                          }`}>
                            <Icon className={`w-6 h-6 ${phase.color}`} />
                          </div>
                          {!isLast && (
                            <div className={`w-0.5 h-16 mt-2 ${
                              phase.status === 'completed' ? 'bg-green-300' : 'bg-gray-200'
                            }`} />
                          )}
                        </div>

                        {/* Phase Content */}
                        <div className="flex-1 pb-4">
                          <div className="flex items-start justify-between mb-2">
                            <div>
                              <h3 className="font-semibold text-gray-900">{phase.phase}</h3>
                              <p className="text-sm text-gray-600">{phase.description}</p>
                            </div>
                            {phase.status === 'completed' && (
                              <Badge className="bg-green-100 text-green-700">Completed</Badge>
                            )}
                            {phase.status === 'in-progress' && (
                              <Badge className="bg-blue-100 text-blue-700">In Progress</Badge>
                            )}
                            {phase.status === 'pending' && (
                              <Badge className="bg-gray-100 text-gray-700">Pending</Badge>
                            )}
                          </div>
                          <div className="flex items-center gap-3 mt-3">
                            <Progress value={phase.percentage} className="flex-1 h-2" />
                            <span className="text-sm font-medium text-gray-900 min-w-[80px]">
                              {phase.completedCount}/{phase.totalCount} ({phase.percentage}%)
                            </span>
                          </div>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Active Reviews */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-lg font-semibold text-gray-900">Active Reviews</h2>
                <Link to="/karnovate/hrm/performance/all" className="text-sm text-blue-600 hover:text-blue-700">
                  View All
                </Link>
              </div>
              <div className="space-y-4">
                {activeReviews.map((review, index) => (
                  <div key={index} className="border border-gray-200 rounded-lg p-4 hover:border-blue-300 transition-colors">
                    <div className="flex items-start gap-4">
                      <Avatar className="w-12 h-12">
                        <AvatarImage src={review.avatar} />
                        <AvatarFallback>{review.employee.charAt(0)}</AvatarFallback>
                      </Avatar>
                      <div className="flex-1">
                        <div className="flex items-start justify-between mb-2">
                          <div>
                            <h3 className="font-medium text-gray-900">{review.employee}</h3>
                            <p className="text-sm text-gray-600">{review.position}</p>
                            <p className="text-xs text-gray-500 mt-1">Manager: {review.manager}</p>
                          </div>
                          <Badge className={review.statusColor}>{review.status}</Badge>
                        </div>
                        <div className="flex items-center gap-3">
                          <Progress value={review.progress} className="flex-1 h-2" />
                          <span className="text-sm font-medium text-gray-900">{review.progress}%</span>
                        </div>
                        <div className="flex items-center gap-2 mt-2 text-xs text-gray-600">
                          <Clock className="w-3 h-3" />
                          <span>Due in {review.dueDate}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Current Cycle Info */}
            <div className="bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl shadow-lg text-white p-6">
              <h3 className="font-semibold mb-2">Q1 2024 Review Cycle</h3>
              <p className="text-blue-100 text-sm mb-4">January 1 - March 31, 2024</p>
              <div className="bg-white/20 backdrop-blur-sm rounded-lg p-3 mb-3">
                <div className="flex items-center justify-between mb-1">
                  <span className="text-sm">Overall Progress</span>
                  <span className="text-sm font-semibold">77%</span>
                </div>
                <Progress value={77} className="h-2 bg-white/30" />
              </div>
              <div className="flex items-center gap-2 text-sm">
                <Clock className="w-4 h-4" />
                <span>15 days remaining</span>
              </div>
            </div>

            {/* Upcoming Milestones */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
              <h3 className="font-semibold text-gray-900 mb-4">Upcoming Milestones</h3>
              <div className="space-y-3">
                {upcomingMilestones.map((milestone, index) => (
                  <div key={index} className="flex items-start gap-3 p-3 bg-gray-50 rounded-lg">
                    <div className="bg-white p-2 rounded-lg border border-gray-200">
                      <Calendar className={`w-4 h-4 ${milestone.color}`} />
                    </div>
                    <div className="flex-1">
                      <p className="text-sm font-medium text-gray-900">{milestone.event}</p>
                      <p className="text-xs text-gray-600">{milestone.date}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Quick Actions */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
              <h3 className="font-semibold text-gray-900 mb-4">Quick Actions</h3>
              <div className="space-y-2">
                <Button variant="outline" className="w-full justify-start">
                  <Target className="w-4 h-4 mr-2" />
                  Set Goals
                </Button>
                <Button variant="outline" className="w-full justify-start">
                  <BarChart3 className="w-4 h-4 mr-2" />
                  View Reports
                </Button>
                <Button variant="outline" className="w-full justify-start">
                  <Users className="w-4 h-4 mr-2" />
                  Team Performance
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
