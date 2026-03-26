import { TrendingUp, TrendingDown, Users, Clock, CheckCircle, AlertTriangle } from "lucide-react";

export function HelpDeskDashboard() {
  const stats = [
    {
      label: "Active Tickets",
      value: "127",
      change: "+12%",
      trend: "up",
      icon: AlertTriangle,
      color: "text-orange-500",
      bgColor: "bg-orange-50",
    },
    {
      label: "Resolved Today",
      value: "48",
      change: "+8%",
      trend: "up",
      icon: CheckCircle,
      color: "text-green-500",
      bgColor: "bg-green-50",
    },
    {
      label: "Avg Response Time",
      value: "2.3h",
      change: "-15%",
      trend: "down",
      icon: Clock,
      color: "text-blue-500",
      bgColor: "bg-blue-50",
    },
    {
      label: "Active Agents",
      value: "24",
      change: "0%",
      trend: "neutral",
      icon: Users,
      color: "text-purple-500",
      bgColor: "bg-purple-50",
    },
  ];

  const recentTickets = [
    {
      id: "TKT-1847",
      title: "Cannot access dashboard after login",
      customer: "John Smith",
      priority: "high",
      status: "open",
      time: "5 min ago",
    },
    {
      id: "TKT-1846",
      title: "Feature request: Export to CSV",
      customer: "Sarah Johnson",
      priority: "medium",
      status: "in-progress",
      time: "23 min ago",
    },
    {
      id: "TKT-1845",
      title: "Billing question about subscription",
      customer: "Mike Davis",
      priority: "low",
      status: "pending",
      time: "1 hour ago",
    },
  ];

  const channels = [
    { name: "Email", count: 145, percentage: 45, color: "bg-blue-500" },
    { name: "Chat", count: 98, percentage: 30, color: "bg-green-500" },
    { name: "Phone", count: 52, percentage: 16, color: "bg-purple-500" },
    { name: "Social", count: 29, percentage: 9, color: "bg-orange-500" },
  ];

  return (
    <div className="p-6">
      <div className="mb-6">
        <h1 className="text-3xl font-bold text-gray-900">Dashboard</h1>
        <p className="text-gray-500">Welcome back, Alex! Here's your support overview.</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {stats.map((stat) => (
          <div key={stat.label} className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <div className="flex items-start justify-between mb-4">
              <div className={`${stat.bgColor} ${stat.color} w-12 h-12 rounded-lg flex items-center justify-center`}>
                <stat.icon className="w-6 h-6" />
              </div>
              <div className={`flex items-center gap-1 text-sm ${
                stat.trend === "up" ? "text-green-600" : 
                stat.trend === "down" ? "text-red-600" : 
                "text-gray-600"
              }`}>
                {stat.trend === "up" && <TrendingUp className="w-4 h-4" />}
                {stat.trend === "down" && <TrendingDown className="w-4 h-4" />}
                <span>{stat.change}</span>
              </div>
            </div>
            <div>
              <p className="text-3xl font-bold text-gray-900">{stat.value}</p>
              <p className="text-sm text-gray-500 mt-1">{stat.label}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Recent Tickets */}
        <div className="lg:col-span-2 bg-white rounded-xl shadow-sm border border-gray-200">
          <div className="p-6 border-b border-gray-200">
            <h2 className="text-lg font-bold text-gray-900">Recent Tickets</h2>
          </div>
          <div className="divide-y divide-gray-200">
            {recentTickets.map((ticket) => (
              <div key={ticket.id} className="p-6 hover:bg-gray-50 transition-colors">
                <div className="flex items-start justify-between mb-2">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <span className="text-sm font-mono text-gray-500">{ticket.id}</span>
                      <span className={`px-2 py-0.5 rounded text-xs font-medium ${
                        ticket.priority === "high" ? "bg-red-100 text-red-700" :
                        ticket.priority === "medium" ? "bg-yellow-100 text-yellow-700" :
                        "bg-gray-100 text-gray-700"
                      }`}>
                        {ticket.priority}
                      </span>
                    </div>
                    <h3 className="font-medium text-gray-900 mb-1">{ticket.title}</h3>
                    <p className="text-sm text-gray-500">
                      {ticket.customer} • {ticket.time}
                    </p>
                  </div>
                  <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                    ticket.status === "open" ? "bg-blue-100 text-blue-700" :
                    ticket.status === "in-progress" ? "bg-purple-100 text-purple-700" :
                    "bg-gray-100 text-gray-700"
                  }`}>
                    {ticket.status}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Channels Breakdown */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200">
          <div className="p-6 border-b border-gray-200">
            <h2 className="text-lg font-bold text-gray-900">Channels</h2>
          </div>
          <div className="p-6">
            <div className="space-y-4">
              {channels.map((channel) => (
                <div key={channel.name}>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm font-medium text-gray-700">{channel.name}</span>
                    <span className="text-sm font-bold text-gray-900">{channel.count}</span>
                  </div>
                  <div className="w-full bg-gray-100 rounded-full h-2">
                    <div 
                      className={`${channel.color} h-2 rounded-full transition-all`}
                      style={{ width: `${channel.percentage}%` }}
                    />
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
