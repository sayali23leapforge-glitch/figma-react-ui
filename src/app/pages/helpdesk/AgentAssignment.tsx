import { Users, UserX, List, Clock, RefreshCw, CheckCircle, TrendingUp, Settings } from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "../../components/ui/avatar";

export function AgentAssignment() {
  const stats = [
    { label: "Available Agents", value: "34", change: "+8", icon: Users, color: "bg-green-500" },
    { label: "Busy Agents", value: "18", change: "+5", icon: UserX, color: "bg-red-500" },
    { label: "Assigned Today", value: "142", change: "+23", icon: List, color: "bg-blue-500" },
    { label: "Avg Assignment Time", value: "1.8m", change: "-12%", icon: Clock, color: "bg-purple-500" },
  ];

  const pendingTickets = [
    {
      id: "TKT-8923",
      priority: "Critical",
      waitTime: "5m wait",
      title: "Server outage affecting multiple customers",
      customer: "John Smith",
      queue: "Critical Issues",
      color: "bg-red-50 border-red-200",
      badgeColor: "bg-red-100 text-red-700",
    },
    {
      id: "TKT-8922",
      priority: "Medium",
      waitTime: "3m wait",
      title: "Email configuration not working properly",
      customer: "Sarah Wilson",
      queue: "Technical Support",
      color: "bg-blue-50 border-blue-200",
      badgeColor: "bg-blue-100 text-blue-700",
    },
    {
      id: "TKT-8921",
      priority: "Low",
      waitTime: "7m wait",
      title: "Question about billing cycle",
      customer: "Mike Brown",
      queue: "Billing Support",
      color: "bg-green-50 border-green-200",
      badgeColor: "bg-green-100 text-green-700",
    },
    {
      id: "TKT-8920",
      priority: "Low",
      waitTime: "12m wait",
      title: "General inquiry about features",
      customer: "Lisa Garcia",
      queue: "General Support",
      color: "bg-purple-50 border-purple-200",
      badgeColor: "bg-purple-100 text-purple-700",
    },
  ];

  const agentWorkload = [
    {
      name: "Alex Morgan",
      avatar: "https://i.pravatar.cc/150?img=3",
      role: "Technical Support",
      status: "available",
      workload: 30,
      tickets: 3,
      maxTickets: 10,
    },
    {
      name: "Mike Johnson",
      avatar: "https://i.pravatar.cc/150?img=7",
      role: "Critical Issues",
      status: "busy",
      workload: 80,
      tickets: 8,
      maxTickets: 10,
    },
    {
      name: "Sarah Chen",
      avatar: "https://i.pravatar.cc/150?img=5",
      role: "Billing Support",
      status: "available",
      workload: 40,
      tickets: 4,
      maxTickets: 10,
    },
    {
      name: "Emma Davis",
      avatar: "https://i.pravatar.cc/150?img=9",
      role: "General Support",
      status: "available",
      workload: 20,
      tickets: 2,
      maxTickets: 10,
    },
    {
      name: "David Lee",
      avatar: "https://i.pravatar.cc/150?img=13",
      role: "Technical Support",
      status: "at capacity",
      workload: 100,
      tickets: 10,
      maxTickets: 10,
    },
    {
      name: "James Wilson",
      avatar: "https://i.pravatar.cc/150?img=14",
      role: "General Support",
      status: "available",
      workload: 50,
      tickets: 5,
      maxTickets: 10,
    },
  ];

  const recentAssignments = [
    { ticketId: "TKT-8919", agent: "Alex Morgan", time: "2 minutes ago", method: "Auto-assigned based on skills" },
    { ticketId: "TKT-8918", agent: "Mike Johnson", time: "5 minutes ago", method: "Manual assignment by supervisor" },
    { ticketId: "TKT-8917", agent: "Sarah Chen", time: "8 minutes ago", method: "Auto-assigned based on workload" },
  ];

  const queueStats = [
    { name: "Critical Issues", count: 12, icon: "🔴", trend: "up" },
    { name: "Technical Support", count: 28, icon: "🔧", trend: "stable" },
    { name: "Billing Support", count: 15, icon: "💵", trend: "down" },
    { name: "General Support", count: 21, icon: "💬", trend: "stable" },
  ];

  return (
    <div className="p-6">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Agent Assignment</h1>
          <nav className="flex items-center gap-2 text-sm text-gray-500 mt-2">
            <span>Home</span>
            <span>/</span>
            <span>Support Tools</span>
            <span>/</span>
            <span className="text-gray-900">Agent Assignment</span>
          </nav>
        </div>
        <div className="flex gap-2">
          <button className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 flex items-center gap-2">
            <RefreshCw className="w-4 h-4" />
            Refresh
          </button>
          <button className="px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 flex items-center gap-2">
            <Users className="w-4 h-4" />
            Assign Agent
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

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Pending Assignments */}
        <div className="lg:col-span-2 bg-white rounded-xl shadow-sm border border-gray-200">
          <div className="p-6 border-b border-gray-200 flex items-center justify-between">
            <h2 className="text-lg font-bold text-gray-900">Pending Assignments</h2>
            <div className="flex gap-2">
              <select className="px-3 py-1 border border-gray-300 rounded text-sm">
                <option>All Queues</option>
                <option>Critical Issues</option>
                <option>Technical Support</option>
              </select>
              <select className="px-3 py-1 border border-gray-300 rounded text-sm">
                <option>Sort by Wait Time</option>
                <option>Sort by Priority</option>
              </select>
            </div>
          </div>
          
          <div className="divide-y divide-gray-200">
            {pendingTickets.map((ticket) => (
              <div key={ticket.id} className={`p-6 border-l-4 ${ticket.color}`}>
                <div className="flex items-start justify-between mb-3">
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-2">
                      <span className="font-mono font-bold text-gray-900">{ticket.id}</span>
                      <span className={`px-2 py-0.5 rounded text-xs font-medium ${ticket.badgeColor}`}>
                        {ticket.priority}
                      </span>
                      <span className="text-sm text-gray-600">{ticket.waitTime}</span>
                    </div>
                    <p className="text-sm font-medium text-gray-900 mb-2">{ticket.title}</p>
                    <div className="flex items-center gap-4 text-sm text-gray-600">
                      <span>Customer: {ticket.customer}</span>
                      <span>•</span>
                      <span>Queue: {ticket.queue}</span>
                    </div>
                  </div>
                  <button className="p-2 text-blue-600 hover:bg-blue-50 rounded">
                    <RefreshCw className="w-4 h-4" />
                  </button>
                </div>
                <div className="flex gap-2">
                  <select className="flex-1 px-3 py-2 border border-gray-300 rounded-lg text-sm">
                    <option>Select Agent</option>
                    <option>Alex Morgan (Available)</option>
                    <option>Sarah Chen (Available)</option>
                  </select>
                  <button className="px-6 py-2 bg-blue-500 text-white rounded-lg text-sm font-medium hover:bg-blue-600">
                    Assign
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Agent Workload */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200">
          <div className="p-6 border-b border-gray-200">
            <h2 className="text-lg font-bold text-gray-900">Agent Workload</h2>
          </div>
          <div className="p-4 space-y-4 max-h-[600px] overflow-y-auto">
            {agentWorkload.map((agent) => (
              <div key={agent.name} className={`p-4 rounded-lg border-2 ${
                agent.status === "available" ? "bg-green-50 border-green-200" :
                agent.status === "at capacity" ? "bg-red-50 border-red-200" :
                "bg-orange-50 border-orange-200"
              }`}>
                <div className="flex items-start justify-between mb-3">
                  <div className="flex items-center gap-3">
                    <Avatar>
                      <AvatarImage src={agent.avatar} />
                      <AvatarFallback>{agent.name[0]}</AvatarFallback>
                    </Avatar>
                    <div>
                      <p className="font-medium text-gray-900">{agent.name}</p>
                      <p className="text-sm text-gray-600">{agent.role}</p>
                    </div>
                  </div>
                  <span className={`px-2 py-1 rounded text-xs font-medium ${
                    agent.status === "available" ? "bg-green-100 text-green-700" :
                    agent.status === "at capacity" ? "bg-red-100 text-red-700" :
                    "bg-orange-100 text-orange-700"
                  }`}>
                    {agent.status === "available" ? "Available" :
                     agent.status === "at capacity" ? "At Capacity" :
                     "Busy"}
                  </span>
                </div>
                
                <div className="space-y-2">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-gray-600">Workload</span>
                    <span className="font-medium text-gray-900">{agent.tickets}/{agent.maxTickets}</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div 
                      className={`h-2 rounded-full transition-all ${
                        agent.workload >= 100 ? "bg-red-500" :
                        agent.workload >= 70 ? "bg-orange-500" :
                        "bg-green-500"
                      }`}
                      style={{ width: `${agent.workload}%` }}
                    />
                  </div>
                </div>
              </div>
            ))}
            
            <button className="w-full py-2 border border-gray-300 rounded-lg text-sm font-medium text-gray-700 hover:bg-gray-50">
              View All Agents
            </button>
          </div>
        </div>
      </div>

      {/* Recent Assignments & Assignment Rules */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mt-6">
        {/* Recent Assignments */}
        <div className="lg:col-span-2 bg-white rounded-xl shadow-sm border border-gray-200">
          <div className="p-6 border-b border-gray-200">
            <h2 className="text-lg font-bold text-gray-900">Recent Assignments</h2>
          </div>
          <div className="divide-y divide-gray-200">
            {recentAssignments.map((assignment) => (
              <div key={assignment.ticketId} className="p-6 bg-green-50 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <CheckCircle className="w-5 h-5 text-green-600" />
                  <div>
                    <p className="font-medium text-gray-900">
                      <span className="font-mono">{assignment.ticketId}</span> → {assignment.agent}
                    </p>
                    <p className="text-sm text-gray-600">
                      Assigned {assignment.time} • {assignment.method}
                    </p>
                  </div>
                </div>
                <button className="px-3 py-1 text-blue-600 hover:bg-blue-50 rounded text-sm font-medium">
                  View
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* Queue Statistics & Assignment Rules */}
        <div className="space-y-6">
          {/* Queue Statistics */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-200">
            <div className="p-6 border-b border-gray-200">
              <h2 className="text-lg font-bold text-gray-900">Queue Statistics</h2>
            </div>
            <div className="p-4 space-y-4">
              {queueStats.map((queue) => (
                <div key={queue.name} className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <span className="text-2xl">{queue.icon}</span>
                    <div>
                      <p className="font-medium text-gray-900">{queue.name}</p>
                      <p className="text-sm text-gray-600">{queue.count} tickets</p>
                    </div>
                  </div>
                  <TrendingUp className={`w-5 h-5 ${
                    queue.trend === "up" ? "text-red-500" :
                    queue.trend === "down" ? "text-green-500" :
                    "text-gray-400"
                  }`} />
                </div>
              ))}
            </div>
          </div>

          {/* Assignment Rules */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-200">
            <div className="p-6 border-b border-gray-200">
              <h2 className="text-lg font-bold text-gray-900">Assignment Rules</h2>
            </div>
            <div className="p-4 space-y-3">
              {[
                { name: "Auto-Assignment", enabled: true, icon: "🤖" },
                { name: "Load Balancing", enabled: true, icon: "⚖️" },
                { name: "Skill-Based", enabled: true, icon: "⭐" },
                { name: "Priority Based", enabled: false, icon: "🚨" },
              ].map((rule) => (
                <div key={rule.name} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                  <div className="flex items-center gap-3">
                    <span className="text-xl">{rule.icon}</span>
                    <span className="font-medium text-gray-900">{rule.name}</span>
                  </div>
                  <label className="relative inline-block w-11 h-6">
                    <input type="checkbox" checked={rule.enabled} readOnly className="sr-only peer" />
                    <div className={`w-11 h-6 rounded-full peer transition-colors ${
                      rule.enabled ? "bg-blue-500" : "bg-gray-300"
                    }`}>
                      <div className={`absolute top-0.5 left-0.5 bg-white w-5 h-5 rounded-full transition-transform ${
                        rule.enabled ? "translate-x-5" : ""
                      }`}></div>
                    </div>
                  </label>
                </div>
              ))}
              <button className="w-full py-2 border border-gray-300 rounded-lg text-sm font-medium text-gray-700 hover:bg-gray-50 flex items-center justify-center gap-2">
                <Settings className="w-4 h-4" />
                Configure Rules
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
