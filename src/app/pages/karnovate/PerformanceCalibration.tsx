import { Users, CheckCircle, AlertTriangle, Clock, Settings, TrendingUp, Download, ChevronRight } from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "../../components/ui/avatar";

export function PerformanceCalibration() {
  const stats = [
    { label: "Total Reviews", value: "24", subtext: "Ready for calibration", icon: "👥", color: "bg-blue-100" },
    { label: "Calibrated", value: "8", subtext: "Consensus reached", icon: "✅", color: "bg-green-100" },
    { label: "Flagged", value: "3", subtext: "Rating discrepancies", icon: "⚠️", color: "bg-orange-100" },
    { label: "Pending", value: "13", subtext: "Awaiting discussion", icon: "⏳", color: "bg-gray-100" },
  ];

  const calibrationQueue = [
    {
      name: "John Smith",
      role: "Senior Software Engineer",
      team: "Frontend Team",
      avatar: "https://i.pravatar.cc/150?img=3",
      selfRating: "4/5",
      selfBadge: "Exceeds",
      managerRating: "3/5",
      managerBadge: "Meets",
      variance: -1,
      priority: "high",
      status: "review",
    },
    {
      name: "Emily Chen",
      role: "Backend Engineer",
      team: "API Team",
      avatar: "https://i.pravatar.cc/150?img=5",
      selfRating: "3/5",
      selfBadge: "Meets",
      managerRating: "4/5",
      managerBadge: "Exceeds",
      variance: 1,
      priority: "medium",
      status: "review",
    },
    {
      name: "Michael Rodriguez",
      role: "DevOps Engineer",
      team: "Infrastructure Team",
      avatar: "https://i.pravatar.cc/150?img=7",
      selfRating: "4/5",
      selfBadge: "Exceeds",
      managerRating: "4/5",
      managerBadge: "Exceeds",
      variance: 0,
      priority: null,
      status: "aligned",
    },
    {
      name: "Sarah Williams",
      role: "Frontend Engineer",
      team: "UI/UX Team",
      avatar: "https://i.pravatar.cc/150?img=9",
      selfRating: "3/5",
      selfBadge: "Meets",
      managerRating: "3/5",
      managerBadge: "Meets",
      variance: 0,
      priority: null,
      status: "aligned",
    },
  ];

  const ratingDistribution = [
    { rating: "5 - Outstanding", count: 2, percentage: 8, color: "bg-purple-500" },
    { rating: "4 - Exceeds", count: 8, percentage: 33, color: "bg-blue-500" },
    { rating: "3 - Meets", count: 12, percentage: 50, color: "bg-green-500" },
    { rating: "2 - Below", count: 2, percentage: 8, color: "bg-orange-500" },
  ];

  const insights = [
    { text: "20% ratings need self and manager ratings", icon: "📊", color: "text-blue-600" },
    { text: "3 cases show significant variance (>1 point)", icon: "📈", color: "text-orange-600" },
    { text: "Average rating: 3.4/5 (Meets Expectations+)", icon: "✅", color: "text-green-600" },
  ];

  return (
    <div className="p-6">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Performance Calibration</h1>
          <nav className="flex items-center gap-2 text-sm text-gray-500 mt-2">
            <span>Home</span>
            <span>/</span>
            <span>Performance</span>
            <span>/</span>
            <span className="text-gray-900">Calibration</span>
          </nav>
        </div>
        <button className="px-4 py-2 bg-orange-500 text-white rounded-lg hover:bg-orange-600 flex items-center gap-2">
          <Download className="w-4 h-4" />
          Export Results
        </button>
      </div>

      {/* Session Info */}
      <div className="bg-blue-50 border border-blue-200 rounded-xl p-6 mb-6">
        <div className="flex items-start gap-4">
          <div className="bg-blue-500 w-14 h-14 rounded-lg flex items-center justify-center text-white text-2xl">
            ⚖️
          </div>
          <div className="flex-1">
            <h2 className="text-xl font-bold text-gray-900 mb-2">Q1 2024 Performance Calibration Session</h2>
            <p className="text-sm text-gray-700 mb-3">Standardize performance ratings across Engineering teams</p>
            <div className="flex items-center gap-4 text-sm">
              <span className="px-3 py-1 bg-blue-100 text-blue-700 rounded-full font-medium">
                📅 Due: April 25, 2024
              </span>
              <span className="px-3 py-1 bg-orange-100 text-orange-700 rounded-full font-medium">
                ⏱️ In Progress
              </span>
              <span className="px-3 py-1 bg-green-100 text-green-700 rounded-full font-medium">
                👥 15 Participants
              </span>
            </div>
          </div>
          <button className="px-4 py-2 border border-blue-300 bg-white rounded-lg hover:bg-blue-50 flex items-center gap-2">
            <Settings className="w-4 h-4" />
            Settings
          </button>
          <button className="px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 flex items-center gap-2">
            <ChevronRight className="w-4 h-4" />
            Start Session
          </button>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
        {stats.map((stat) => (
          <div key={stat.label} className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <div className={`${stat.color} w-12 h-12 rounded-lg flex items-center justify-center text-2xl mb-4`}>
              {stat.icon}
            </div>
            <p className="text-3xl font-bold text-gray-900 mb-1">{stat.value}</p>
            <p className="text-sm font-medium text-gray-900">{stat.label}</p>
            <p className="text-xs text-gray-500 mt-1">{stat.subtext}</p>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Calibration Queue */}
        <div className="lg:col-span-2 bg-white rounded-xl shadow-sm border border-gray-200">
          <div className="p-6 border-b border-gray-200 flex items-center justify-between">
            <h2 className="text-lg font-bold text-gray-900">Calibration Queue</h2>
            <select className="px-3 py-1 border border-gray-300 rounded text-sm">
              <option>All Teams</option>
              <option>Frontend Team</option>
              <option>Backend Team</option>
            </select>
          </div>

          <div className="divide-y divide-gray-200">
            {calibrationQueue.map((person) => (
              <div key={person.name} className="p-6">
                <div className="flex items-start gap-4 mb-4">
                  <Avatar className="w-12 h-12">
                    <AvatarImage src={person.avatar} />
                    <AvatarFallback>{person.name[0]}</AvatarFallback>
                  </Avatar>
                  <div className="flex-1">
                    <div className="flex items-start justify-between mb-1">
                      <div>
                        <h3 className="font-bold text-gray-900">{person.name}</h3>
                        <p className="text-sm text-gray-600">{person.role} • {person.team}</p>
                      </div>
                      {person.priority && (
                        <span className={`px-2 py-1 rounded text-xs font-medium ${
                          person.priority === "high" ? "bg-red-100 text-red-700" : "bg-yellow-100 text-yellow-700"
                        }`}>
                          {person.priority === "high" ? "🔴 High Priority" : "🟡 Medium Priority"}
                        </span>
                      )}
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-3 gap-4 mb-3">
                  <div>
                    <p className="text-xs text-gray-500 mb-1">Self</p>
                    <div className="flex items-center gap-2">
                      <span className="text-lg font-bold text-gray-900">{person.selfRating}</span>
                      <span className={`px-2 py-0.5 rounded text-xs font-medium ${
                        person.selfBadge === "Exceeds" ? "bg-green-100 text-green-700" : "bg-blue-100 text-blue-700"
                      }`}>
                        {person.selfBadge}
                      </span>
                    </div>
                  </div>
                  <div>
                    <p className="text-xs text-gray-500 mb-1">Manager</p>
                    <div className="flex items-center gap-2">
                      <span className="text-lg font-bold text-gray-900">{person.managerRating}</span>
                      <span className={`px-2 py-0.5 rounded text-xs font-medium ${
                        person.managerBadge === "Exceeds" ? "bg-green-100 text-green-700" : "bg-blue-100 text-blue-700"
                      }`}>
                        {person.managerBadge}
                      </span>
                    </div>
                  </div>
                  <div>
                    <p className="text-xs text-gray-500 mb-1">Variance</p>
                    <span className={`text-lg font-bold ${
                      person.variance === 0 ? "text-green-600" :
                      Math.abs(person.variance) === 1 ? "text-orange-600" :
                      "text-red-600"
                    }`}>
                      {person.variance > 0 ? `+${person.variance}` : person.variance}
                    </span>
                  </div>
                </div>

                {person.status === "review" ? (
                  <button className="w-full px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 text-sm font-medium">
                    Review Case
                  </button>
                ) : (
                  <button className="w-full px-4 py-2 bg-gray-100 text-gray-700 rounded-lg text-sm font-medium flex items-center justify-center gap-2">
                    <CheckCircle className="w-4 h-4 text-green-600" />
                    Approved
                  </button>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          {/* Calibration Insights */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <h3 className="font-bold text-gray-900 mb-4">Calibration Insights</h3>
            
            <div className="mb-6">
              <h4 className="text-sm font-medium text-gray-700 mb-3">Rating Distribution</h4>
              <div className="space-y-3">
                {ratingDistribution.map((dist) => (
                  <div key={dist.rating}>
                    <div className="flex items-center justify-between text-sm mb-1">
                      <span className="text-gray-700">{dist.rating}</span>
                      <span className="font-medium text-gray-900">{dist.count} ({dist.percentage}%)</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div 
                        className={`${dist.color} h-2 rounded-full`}
                        style={{ width: `${dist.percentage}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="pt-4 border-t border-gray-200">
              <h4 className="text-sm font-medium text-gray-700 mb-3 flex items-center gap-2">
                <TrendingUp className="w-4 h-4" />
                Key Insights
              </h4>
              <div className="space-y-2">
                {insights.map((insight, i) => (
                  <div key={i} className={`flex items-start gap-2 text-sm ${insight.color}`}>
                    <span>{insight.icon}</span>
                    <p>{insight.text}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Session Progress */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <h3 className="font-bold text-gray-900 mb-4">Session Progress</h3>
            <div className="mb-4">
              <div className="flex items-center justify-between text-sm mb-2">
                <span className="text-gray-700">Completion</span>
                <span className="font-bold text-gray-900">33%</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-3">
                <div className="bg-blue-500 h-3 rounded-full" style={{ width: "33%" }} />
              </div>
              <p className="text-xs text-gray-500 mt-2">8 of 24 reviews calibrated</p>
            </div>

            <div className="bg-orange-50 border border-orange-200 rounded-lg p-4">
              <div className="flex items-start gap-2">
                <Clock className="w-5 h-5 text-orange-600 flex-shrink-0 mt-0.5" />
                <div>
                  <p className="font-medium text-gray-900 mb-1">Time Remaining</p>
                  <p className="text-2xl font-bold text-orange-600">5 days</p>
                  <p className="text-xs text-gray-600 mt-1">Until calibration deadline</p>
                </div>
              </div>
            </div>
          </div>

          {/* Calibration Guidelines */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <h3 className="font-bold text-gray-900 mb-4">Calibration Guidelines</h3>
            <div className="space-y-4">
              {[
                { icon: "⚖️", title: "Consistency", text: "Ensure ratings are consistent across similar roles and performance levels" },
                { icon: "💬", title: "Discussion", text: "Engage in constructive dialogue to understand different perspectives" },
                { icon: "📄", title: "Documentation", text: "Document rationale for all rating adjustments and decisions" },
              ].map((guideline) => (
                <div key={guideline.title} className="flex items-start gap-3">
                  <div className="bg-blue-100 w-10 h-10 rounded-lg flex items-center justify-center text-xl flex-shrink-0">
                    {guideline.icon}
                  </div>
                  <div>
                    <p className="font-medium text-gray-900 text-sm">{guideline.title}</p>
                    <p className="text-xs text-gray-600 mt-1">{guideline.text}</p>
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
