import { Users, Clock, TrendingUp, Star, Download } from "lucide-react";
import { LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";
import { Avatar, AvatarFallback, AvatarImage } from "../../components/ui/avatar";

export function AgentPerformance() {
  const stats = [
    { label: "Active Agents", value: "12", change: "+2", icon: Users, color: "bg-blue-500" },
    { label: "Avg Response Time", value: "2.3m", change: "-16%", icon: Clock, color: "bg-green-500" },
    { label: "Resolution Rate", value: "94.2%", change: "+3%", icon: TrendingUp, color: "bg-purple-500" },
    { label: "Satisfaction Score", value: "4.8", change: "+0.2", icon: Star, color: "bg-orange-500" },
  ];

  const responseTimeData = [
    { time: "Mon", value: 2.8 },
    { time: "Tue", value: 2.5 },
    { time: "Wed", value: 2.1 },
    { time: "Thu", value: 2.5 },
    { time: "Fri", value: 2.2 },
    { time: "Sat", value: 3.0 },
    { time: "Sun", value: 2.6 },
  ];

  const resolutionRateData = [
    { name: "Alex Morgan", rate: 96 },
    { name: "Sarah Williams", rate: 94 },
    { name: "Mike Johnson", rate: 89 },
    { name: "Lisa Chen", rate: 92 },
    { name: "David Martinez", rate: 85 },
  ];

  const agents = [
    {
      name: "Alex Morgan",
      avatar: "https://i.pravatar.cc/150?img=3",
      role: "Senior Agent",
      ticketsResolved: 147,
      avgResponse: "1.8m",
      resolutionRate: 96,
      satisfaction: 4.9,
      status: "online",
    },
    {
      name: "Sarah Williams",
      avatar: "https://i.pravatar.cc/150?img=5",
      role: "Support Agent",
      ticketsResolved: 132,
      avgResponse: "2.1m",
      resolutionRate: 94,
      satisfaction: 4.7,
      status: "online",
    },
    {
      name: "Mike Johnson",
      avatar: "https://i.pravatar.cc/150?img=7",
      role: "Support Agent",
      ticketsResolved: 119,
      avgResponse: "2.5m",
      resolutionRate: 89,
      satisfaction: 4.5,
      status: "away",
    },
    {
      name: "Lisa Chen",
      avatar: "https://i.pravatar.cc/150?img=9",
      role: "Support Agent",
      ticketsResolved: 98,
      avgResponse: "3.2m",
      resolutionRate: 92,
      satisfaction: 4.8,
      status: "online",
    },
    {
      name: "David Martinez",
      avatar: "https://i.pravatar.cc/150?img=13",
      role: "Junior Agent",
      ticketsResolved: 76,
      avgResponse: "4.1m",
      resolutionRate: 85,
      satisfaction: 4.3,
      status: "offline",
    },
  ];

  return (
    <div className="p-6">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Agent Performance</h1>
          <nav className="flex items-center gap-2 text-sm text-gray-500 mt-2">
            <span>Home</span>
            <span>/</span>
            <span>Reports</span>
            <span>/</span>
            <span className="text-gray-900">Agent Performance</span>
          </nav>
        </div>
        <div className="flex gap-2">
          <select className="px-4 py-2 border border-gray-300 rounded-lg">
            <option>Last 30 days</option>
            <option>Last 7 days</option>
            <option>This month</option>
          </select>
          <button className="px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 flex items-center gap-2">
            <Download className="w-4 h-4" />
            Export
          </button>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
        {stats.map((stat) => (
          <div key={stat.label} className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <div className="flex items-start justify-between mb-4">
              <div className={`${stat.color} w-12 h-12 rounded-lg flex items-center justify-center`}>
                <stat.icon className="w-6 h-6 text-white" />
              </div>
              <span className="text-sm font-medium text-green-600">{stat.change}</span>
            </div>
            <p className="text-3xl font-bold text-gray-900">{stat.value}</p>
            <p className="text-sm text-gray-600 mt-1">{stat.label}</p>
          </div>
        ))}
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
        {/* Response Time Trends */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <h2 className="text-lg font-bold text-gray-900 mb-4">Response Time Trends</h2>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={responseTimeData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="time" />
              <YAxis />
              <Tooltip />
              <Line type="monotone" dataKey="value" stroke="#3b82f6" strokeWidth={2} />
            </LineChart>
          </ResponsiveContainer>
        </div>

        {/* Resolution Rate by Agent */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <h2 className="text-lg font-bold text-gray-900 mb-4">Resolution Rate by Agent</h2>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={resolutionRateData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="name" hide />
              <YAxis />
              <Tooltip />
              <Bar dataKey="rate" fill="#10b981" />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Agent Performance Details */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200">
        <div className="p-6 border-b border-gray-200 flex items-center justify-between">
          <h2 className="text-lg font-bold text-gray-900">Agent Performance Details</h2>
          <div className="flex gap-2">
            <button className="px-3 py-1 border border-gray-300 rounded text-sm hover:bg-gray-50">
              Filter
            </button>
            <button className="px-3 py-1 border border-gray-300 rounded text-sm hover:bg-gray-50">
              Sort
            </button>
          </div>
        </div>
        
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50 border-b border-gray-200">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Agent</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Tickets Resolved</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Avg Response</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Resolution Rate</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Satisfaction</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {agents.map((agent) => (
                <tr key={agent.name} className="hover:bg-gray-50">
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <Avatar>
                        <AvatarImage src={agent.avatar} />
                        <AvatarFallback>{agent.name[0]}</AvatarFallback>
                      </Avatar>
                      <div>
                        <p className="font-medium text-gray-900">{agent.name}</p>
                        <p className="text-sm text-gray-500">{agent.role}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-sm font-medium text-gray-900">{agent.ticketsResolved}</td>
                  <td className="px-6 py-4 text-sm text-gray-900">{agent.avgResponse}</td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <div className="flex-1 bg-gray-200 rounded-full h-2 w-20">
                        <div 
                          className={`h-2 rounded-full ${
                            agent.resolutionRate >= 90 ? "bg-green-500" :
                            agent.resolutionRate >= 80 ? "bg-yellow-500" :
                            "bg-red-500"
                          }`}
                          style={{ width: `${agent.resolutionRate}%` }}
                        />
                      </div>
                      <span className="text-sm font-medium text-gray-900">{agent.resolutionRate}%</span>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-1">
                      <Star className="w-4 h-4 text-yellow-500 fill-yellow-500" />
                      <span className="text-sm font-medium text-gray-900">{agent.satisfaction}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                      agent.status === "online" ? "bg-green-100 text-green-700" :
                      agent.status === "away" ? "bg-yellow-100 text-yellow-700" :
                      "bg-gray-100 text-gray-700"
                    }`}>
                      {agent.status === "online" ? "Online" :
                       agent.status === "away" ? "Away" :
                       "Offline"}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
