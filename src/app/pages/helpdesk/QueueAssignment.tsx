import { RefreshCw, Plus, Settings } from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "../../components/ui/avatar";

export function QueueAssignment() {
  const queues = [
    { name: "Critical Issues", priority: "High Priority", icon: "⚠️", color: "bg-red-100", inQueue: 23, assigned: 8, avgWait: "1.2m", agents: 6, agentCount: 12 },
    { name: "Technical Support", priority: "Medium Priority", icon: "🔧", color: "bg-blue-100", inQueue: 56, assigned: 14, avgWait: "3.8m", agents: 10, agentCount: 18 },
    { name: "Billing & Payments", priority: "Medium Priority", icon: "💳", color: "bg-green-100", inQueue: 34, assigned: 9, avgWait: "5.1m", agents: 8, agentCount: 10 },
    { name: "General Inquiries", priority: "Low Priority", icon: "💬", color: "bg-purple-100", inQueue: 74, assigned: 12, avgWait: "8.5m", agents: 8, agentCount: 15 },
  ];

  const agents = [
    { name: "Alex Morgan", role: "Technical Lead", avatar: "https://i.pravatar.cc/150?img=7", status: "Available", statusBadge: "bg-green-100 text-green-700" },
    { name: "Sarah Chen", role: "Billing Support", avatar: "https://i.pravatar.cc/150?img=5", status: "Busy", statusBadge: "bg-yellow-100 text-yellow-700" },
    { name: "Mike Johnson", role: "Critical Issues", avatar: "https://i.pravatar.cc/150?img=11", status: "Available", statusBadge: "bg-green-100 text-green-700" },
    { name: "Emma Davis", role: "General Support", avatar: "https://i.pravatar.cc/150?img=9", status: "Available", statusBadge: "bg-green-100 text-green-700" },
  ];

  const assignmentRules = [
    { icon: "⚡", title: "Priority First", desc: "High priority tickets assigned before others", color: "bg-blue-100" },
    { icon: "⚖️", title: "Load Balancing", desc: "Distribute tickets evenly among agents", color: "bg-purple-100" },
    { icon: "🎯", title: "Skill Matching", desc: "Match tickets to agent expertise", color: "bg-green-100" },
    { icon: "⏱️", title: "Wait Time Cap", desc: "Escalate if wait exceeds 10 minutes", color: "bg-orange-100" },
  ];

  const recentAssignments = [
    { ticketId: "TKT-8921", assignedTo: "Alex Morgan", time: "2m ago" },
    { ticketId: "TKT-8920", assignedTo: "Mike Johnson", time: "5m ago" },
    { ticketId: "TKT-8919", assignedTo: "Emma Davis", time: "8m ago" },
  ];

  return (
    <div className="p-6">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Queue Assignment</h1>
          <nav className="flex items-center gap-2 text-sm text-gray-500 mt-1">
            <span className="text-blue-600">Home</span>
            <span>/</span>
            <span className="text-blue-600">Support Tools</span>
            <span>/</span>
            <span className="text-gray-900">Queue Assignment</span>
          </nav>
        </div>
        <div className="flex gap-2">
          <button className="px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 flex items-center gap-2">
            <RefreshCw className="w-4 h-4" />
            Refresh Queues
          </button>
          <button className="px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 flex items-center gap-2">
            <Plus className="w-4 h-4" />
            Create Queue
          </button>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-4 gap-6 mb-8">
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <div className="flex items-center justify-between mb-2">
            <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center text-2xl">📋</div>
            <span className="px-2 py-1 bg-green-100 text-green-700 rounded text-xs font-medium">+5</span>
          </div>
          <p className="text-3xl font-bold text-gray-900 mb-1">12</p>
          <p className="text-sm text-gray-600">Active Queues</p>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <div className="flex items-center justify-between mb-2">
            <div className="w-12 h-12 bg-orange-100 rounded-lg flex items-center justify-center text-2xl">⏳</div>
            <span className="px-2 py-1 bg-orange-100 text-orange-700 rounded text-xs font-medium">+23</span>
          </div>
          <p className="text-3xl font-bold text-gray-900 mb-1">187</p>
          <p className="text-sm text-gray-600">In Queue</p>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <div className="flex items-center justify-between mb-2">
            <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center text-2xl">👥</div>
            <span className="px-2 py-1 bg-green-100 text-green-700 rounded text-xs font-medium">+12</span>
          </div>
          <p className="text-3xl font-bold text-gray-900 mb-1">34</p>
          <p className="text-sm text-gray-600">Available Agents</p>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <div className="flex items-center justify-between mb-2">
            <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center text-2xl">⏱️</div>
            <span className="px-2 py-1 bg-red-100 text-red-700 rounded text-xs font-medium">-18%</span>
          </div>
          <p className="text-3xl font-bold text-gray-900 mb-1">4.2m</p>
          <p className="text-sm text-gray-600">Avg Wait Time</p>
        </div>
      </div>

      {/* Support Queues */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 mb-6">
        <div className="p-6 border-b border-gray-200 flex items-center justify-between">
          <div>
            <h2 className="text-lg font-bold text-gray-900">Support Queues</h2>
            <div className="flex gap-4 mt-2">
              <button className="px-3 py-1 bg-blue-500 text-white rounded text-sm">All Queues</button>
              <button className="px-3 py-1 text-gray-700 hover:bg-gray-100 rounded text-sm">Sort by Priority</button>
            </div>
          </div>
        </div>

        <div className="p-6 space-y-4">
          {queues.map((queue, i) => (
            <div key={i} className={`${queue.color} border border-gray-200 rounded-lg p-4`}>
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-white rounded-lg flex items-center justify-center text-2xl shadow-sm">{queue.icon}</div>
                  <div>
                    <h3 className="font-bold text-gray-900">{queue.name}</h3>
                    <p className="text-sm text-gray-600">{queue.priority}</p>
                    <p className="text-xs text-gray-500">Urgent technical and security issues requiring immediate attention</p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <button className="p-2 hover:bg-white rounded">
                    <Settings className="w-4 h-4 text-gray-600" />
                  </button>
                  <button className="px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600">View Queue</button>
                </div>
              </div>

              <div className="grid grid-cols-4 gap-4 mb-4">
                <div>
                  <p className="text-sm text-gray-600 mb-1">In Queue</p>
                  <p className="text-2xl font-bold text-gray-900">{queue.inQueue}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-600 mb-1">Assigned</p>
                  <p className="text-2xl font-bold text-gray-900">{queue.assigned}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-600 mb-1">Avg Wait</p>
                  <p className="text-2xl font-bold text-gray-900">{queue.avgWait}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-600 mb-1">Agents</p>
                  <p className="text-2xl font-bold text-gray-900">{queue.agents} / {queue.agentCount}</p>
                </div>
              </div>

              <div>
                <p className="text-sm text-gray-600 mb-2">Assigned Agents <span className="font-bold">{queue.agents}</span></p>
                <div className="flex -space-x-2">
                  {[...Array(Math.min(queue.agents, 4))].map((_, j) => (
                    <Avatar key={j} className="w-8 h-8 border-2 border-white">
                      <AvatarImage src={`https://i.pravatar.cc/150?img=${j + 5}`} />
                      <AvatarFallback>A</AvatarFallback>
                    </Avatar>
                  ))}
                  {queue.agents > 4 && (
                    <div className="w-8 h-8 bg-gray-200 rounded-full border-2 border-white flex items-center justify-center text-xs font-bold text-gray-600">
                      +{queue.agents - 4}
                    </div>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-3 gap-6">
        {/* Agent Availability */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-bold text-gray-900">Agent Availability</h3>
            <button className="text-sm text-blue-600 hover:underline">View All Agents</button>
          </div>

          <div className="space-y-3">
            {agents.map((agent, i) => (
              <div key={i} className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg">
                <Avatar>
                  <AvatarImage src={agent.avatar} />
                  <AvatarFallback>{agent.name[0]}</AvatarFallback>
                </Avatar>
                <div className="flex-1">
                  <p className="font-medium text-gray-900 text-sm">{agent.name}</p>
                  <p className="text-xs text-gray-600">{agent.role}</p>
                </div>
                <span className={`px-2 py-1 rounded text-xs font-medium ${agent.statusBadge}`}>● {agent.status}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Assignment Rules */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <h3 className="font-bold text-gray-900 mb-4">Assignment Rules</h3>
          <div className="space-y-3">
            {assignmentRules.map((rule, i) => (
              <div key={i} className={`flex items-start gap-3 p-3 ${rule.color} rounded-lg`}>
                <span className="text-2xl">{rule.icon}</span>
                <div>
                  <p className="font-medium text-gray-900 text-sm">{rule.title}</p>
                  <p className="text-xs text-gray-600">{rule.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Recent Assignments */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <h3 className="font-bold text-gray-900 mb-4">Recent Assignments</h3>
          <div className="space-y-3">
            {recentAssignments.map((assignment, i) => (
              <div key={i} className="flex items-center gap-3 p-3 bg-green-50 border border-green-200 rounded-lg">
                <div className="w-8 h-8 bg-green-500 rounded-full flex items-center justify-center text-white">✓</div>
                <div className="flex-1">
                  <p className="font-medium text-gray-900 text-sm">{assignment.ticketId}</p>
                  <p className="text-xs text-gray-600">Assigned to {assignment.assignedTo}</p>
                </div>
                <span className="text-xs text-gray-500">{assignment.time}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Assignment Flow */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 mt-6">
        <h3 className="font-bold text-gray-900 mb-6">Assignment Flow</h3>
        <div className="grid grid-cols-4 gap-4">
          <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 text-center">
            <div className="w-12 h-12 bg-blue-500 rounded-full mx-auto mb-2 flex items-center justify-center text-white text-2xl">📥</div>
            <p className="font-bold text-gray-900">Ticket Enters Queue</p>
            <p className="text-xs text-gray-600 mt-1">Routed ticket placed in appropriate queue</p>
          </div>
          <div className="bg-purple-50 border border-purple-200 rounded-lg p-4 text-center">
            <div className="w-12 h-12 bg-purple-500 rounded-full mx-auto mb-2 flex items-center justify-center text-white text-2xl">⚡</div>
            <p className="font-bold text-gray-900">Priority Sorting</p>
            <p className="text-xs text-gray-600 mt-1">Tickets ordered by priority and wait time</p>
          </div>
          <div className="bg-orange-50 border border-orange-200 rounded-lg p-4 text-center">
            <div className="w-12 h-12 bg-orange-500 rounded-full mx-auto mb-2 flex items-center justify-center text-white text-2xl">👥</div>
            <p className="font-bold text-gray-900">Agent Availability Check</p>
            <p className="text-xs text-gray-600 mt-1">System identifies available qualified agents</p>
          </div>
          <div className="bg-green-50 border border-green-200 rounded-lg p-4 text-center">
            <div className="w-12 h-12 bg-green-500 rounded-full mx-auto mb-2 flex items-center justify-center text-white text-2xl">✓</div>
            <p className="font-bold text-gray-900">Assignment Complete</p>
            <p className="text-xs text-gray-600 mt-1">Ticket assigned and agent notified</p>
          </div>
        </div>
      </div>
    </div>
  );
}
