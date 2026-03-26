import { TrendingUp, Award, Users, Star } from "lucide-react";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, BarChart, Bar } from "recharts";
import { Avatar, AvatarFallback, AvatarImage } from "../../components/ui/avatar";

export function PerformanceDashboard() {
  const performanceTrends = [
    { month: "Jan", score: 85 },
    { month: "Feb", score: 87 },
    { month: "Mar", score: 89 },
    { month: "Apr", score: 91 },
    { month: "May", score: 92 },
    { month: "Jun", score: 93 },
  ];

  const goalCompletion = [
    { name: "Completed", value: 78.0, color: "#10b981" },
    { name: "In Progress", value: 13.0, color: "#f59e0b" },
    { name: "Not Started", value: 9.0, color: "#ef4444" },
  ];

  const departmentPerformance = [
    { dept: "Engineering", score: 95 },
    { dept: "Sales", score: 88 },
    { dept: "Marketing", score: 92 },
    { dept: "Design", score: 96 },
  ];

  const topPerformers = [
    { name: "Michael Chen", dept: "Engineering", score: "98.5%", avatar: "https://i.pravatar.cc/150?img=7" },
    { name: "Sarah Williams", dept: "Design", score: "96.8%", avatar: "https://i.pravatar.cc/150?img=5" },
    { name: "David Rodriguez", dept: "Marketing", score: "95.2%", avatar: "https://i.pravatar.cc/150?img=11" },
    { name: "Jessica Taylor", dept: "Operations", score: "94.7%", avatar: "https://i.pravatar.cc/150?img=9" },
  ];

  const recentUpdates = [
    { icon: "🎯", iconBg: "bg-green-100", text: "Quarterly goals exceeded", detail: "Engineering team achieved 103% of Q4 targets", time: "16 minutes ago" },
    { icon: "⭐", iconBg: "bg-blue-100", text: "Performance review completed", detail: "18 team members received their quarterly performance reviews", time: "1 hour ago" },
    { icon: "📊", iconBg: "bg-purple-100", text: "Performance metrics updated", detail: "Overall company performance score increased to 92.4%", time: "3 hours ago" },
    { icon: "🎓", iconBg: "bg-orange-100", text: "Training program launched", detail: "New leadership development program started with 25 participants", time: "5 hours ago" },
  ];

  return (
    <div className="p-6">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Performance Dashboard</h1>
          <nav className="flex items-center gap-2 text-sm text-gray-500 mt-2">
            <span className="text-blue-600">Home</span>
            <span>/</span>
            <span className="text-blue-600">Performance</span>
            <span>/</span>
            <span className="text-gray-900">Dashboard</span>
          </nav>
        </div>
        <div className="flex items-center gap-3">
          <button className="w-10 h-10 bg-red-100 rounded-full flex items-center justify-center relative">
            <span className="text-lg">🔔</span>
            <span className="absolute top-0 right-0 w-5 h-5 bg-red-500 text-white text-xs rounded-full flex items-center justify-center">2</span>
          </button>
          <button className="px-4 py-2 bg-orange-500 text-white rounded-lg hover:bg-orange-600">📊 Export Report</button>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-4 gap-6 mb-8">
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <div className="flex items-center justify-between mb-3">
            <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center">
              <TrendingUp className="w-6 h-6 text-purple-600" />
            </div>
            <span className="px-2 py-1 bg-green-100 text-green-700 rounded text-xs font-medium">+12.5%</span>
          </div>
          <p className="text-3xl font-bold text-gray-900 mb-1">92.4%</p>
          <p className="text-sm text-gray-600">Overall Performance Score</p>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <div className="flex items-center justify-between mb-3">
            <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
              <Award className="w-6 h-6 text-blue-600" />
            </div>
            <span className="px-2 py-1 bg-blue-100 text-blue-700 rounded text-xs font-medium">18/23</span>
          </div>
          <p className="text-3xl font-bold text-gray-900 mb-1">78.3%</p>
          <p className="text-sm text-gray-600">Goals Achieved</p>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <div className="flex items-center justify-between mb-3">
            <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
              <Users className="w-6 h-6 text-green-600" />
            </div>
            <span className="px-2 py-1 bg-green-100 text-green-700 rounded text-xs font-medium">+5</span>
          </div>
          <p className="text-3xl font-bold text-gray-900 mb-1">247</p>
          <p className="text-sm text-gray-600">Active Team Members</p>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <div className="flex items-center justify-between mb-3">
            <div className="w-12 h-12 bg-yellow-100 rounded-lg flex items-center justify-center">
              <Star className="w-6 h-6 text-yellow-600" />
            </div>
            <span className="px-2 py-1 bg-yellow-100 text-yellow-700 rounded text-xs font-medium">10</span>
          </div>
          <p className="text-3xl font-bold text-gray-900 mb-1">4.6/5</p>
          <p className="text-sm text-gray-600">Average Rating</p>
        </div>
      </div>

      <div className="grid grid-cols-3 gap-6 mb-6">
        {/* Performance Trends */}
        <div className="col-span-2 space-y-6">
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <h2 className="text-lg font-bold text-gray-900 mb-6">Performance Trends</h2>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={performanceTrends}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                <XAxis dataKey="month" stroke="#666" style={{ fontSize: "12px" }} />
                <YAxis stroke="#666" style={{ fontSize: "12px" }} domain={[70, 100]} />
                <Tooltip />
                <Line type="monotone" dataKey="score" stroke="#8b5cf6" strokeWidth={3} dot={{ fill: "#8b5cf6", r: 5 }} />
              </LineChart>
            </ResponsiveContainer>
          </div>

          {/* Department Performance */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <h2 className="text-lg font-bold text-gray-900 mb-6">Department Performance</h2>
            <ResponsiveContainer width="100%" height={250}>
              <BarChart data={departmentPerformance}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                <XAxis dataKey="dept" stroke="#666" style={{ fontSize: "12px" }} />
                <YAxis stroke="#666" style={{ fontSize: "12px" }} domain={[0, 100]} />
                <Tooltip />
                <Bar dataKey="score" fill="#3b82f6" radius={[8, 8, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Goal Completion & Top Performers */}
        <div className="space-y-6">
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <div className="flex items-center justify-between mb-6">
              <h3 className="font-bold text-gray-900">Goal Completion Rate</h3>
              <button className="text-sm text-blue-600 hover:underline">May</button>
            </div>
            <ResponsiveContainer width="100%" height={200}>
              <PieChart>
                <Pie data={goalCompletion} cx="50%" cy="50%" labelLine={false} label={(entry) => `${entry.value}%`} outerRadius={80} dataKey="value">
                  {goalCompletion.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
              </PieChart>
            </ResponsiveContainer>
          </div>

          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <h3 className="font-bold text-gray-900 mb-6">Top Performers</h3>
            <div className="space-y-4">
              {topPerformers.map((performer, i) => (
                <div key={i} className="flex items-center gap-3">
                  <Avatar>
                    <AvatarImage src={performer.avatar} />
                    <AvatarFallback>{performer.name[0]}</AvatarFallback>
                  </Avatar>
                  <div className="flex-1">
                    <p className="font-medium text-gray-900 text-sm">{performer.name}</p>
                    <p className="text-xs text-gray-600">{performer.dept}</p>
                  </div>
                  <div className="flex items-center gap-1">
                    <p className="font-bold text-green-600 text-sm">{performer.score}</p>
                    {[1, 2, 3, 4, 5].map((star) => (
                      <Star key={star} className="w-3 h-3 fill-yellow-400 text-yellow-400" />
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Recent Performance Updates */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
        <h2 className="text-lg font-bold text-gray-900 mb-6">Recent Performance Updates</h2>
        <div className="grid grid-cols-2 gap-4">
          {recentUpdates.map((update, i) => (
            <div key={i} className="flex items-start gap-3 p-4 bg-gray-50 rounded-lg">
              <div className={`w-10 h-10 ${update.iconBg} rounded-full flex items-center justify-center text-lg flex-shrink-0`}>
                {update.icon}
              </div>
              <div className="flex-1">
                <p className="font-medium text-gray-900 mb-1">{update.text}</p>
                <p className="text-sm text-gray-600 mb-1">{update.detail}</p>
                <p className="text-xs text-gray-500">{update.time}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
