import { Avatar, AvatarFallback, AvatarImage } from "../../components/ui/avatar";

export function AgentAssignmentV2() {
  const pendingAssignments = [
    { id: "TKT-8923", priority: "Critical", priorityBadge: "bg-red-600 text-white", wait: "5m wait", customer: "John Smith", queue: "Critical Issues", subject: "Server outage affecting multiple customers", note: "This issue requires immediate attention. Customer has escalated to management. Assign to senior technical support only.", noteBy: "Alex Morgan", noteTime: "2m ago" },
    { id: "TKT-8922", priority: "Medium", priorityBadge: "bg-blue-500 text-white", wait: "3m wait", customer: "Sarah Wilson", queue: "Technical Support", subject: "Email configuration not working properly", note: "Customer previously had similar issue last month. Check ticket TKT-7845 for reference. May need to update email server settings.", noteBy: "Sarah Chan", noteTime: "5m ago" },
    { id: "TKT-8921", priority: "Low", priorityBadge: "bg-green-500 text-white", wait: "1m wait", customer: "David Brown", queue: "Account Support", subject: "Password reset request", note: "", noteBy: "", noteTime: "" },
  ];

  const availableAgents = [
    { name: "Mike Johnson", tickets: "4 active tickets", avatar: "https://i.pravatar.cc/150?img=7", status: "online" },
    { name: "Emma Davis", tickets: "3 active tickets", avatar: "https://i.pravatar.cc/150?img=9", status: "online" },
    { name: "Tom Wilson", tickets: "2 active tickets", avatar: "https://i.pravatar.cc/150?img=11", status: "online" },
  ];

  return (
    <div className="p-6">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Agent Assignment</h1>
          <nav className="flex items-center gap-2 text-sm text-gray-500 mt-1">
            <span className="text-blue-600">Home</span> / <span className="text-blue-600">Support Tools</span> / <span className="text-gray-900">Agent Assignment</span>
          </nav>
        </div>
        <div className="flex gap-2">
          <button className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50">🔄 Refresh</button>
          <button className="px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600">👥 Assign Agent</button>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-4 gap-6 mb-6">
        <div className="bg-white rounded-xl shadow-sm border p-6">
          <div className="flex items-center justify-between mb-2">
            <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center text-green-600 text-2xl">👥</div>
            <span className="px-2 py-1 bg-green-100 text-green-700 rounded text-xs font-medium">+8</span>
          </div>
          <p className="text-3xl font-bold text-gray-900">34</p>
          <p className="text-sm text-gray-600">Available Agents</p>
        </div>
        <div className="bg-white rounded-xl shadow-sm border p-6">
          <div className="flex items-center justify-between mb-2">
            <div className="w-12 h-12 bg-orange-100 rounded-lg flex items-center justify-center text-orange-600 text-2xl">⏱️</div>
            <span className="px-2 py-1 bg-orange-100 text-orange-700 rounded text-xs font-medium">+5</span>
          </div>
          <p className="text-3xl font-bold text-gray-900">18</p>
          <p className="text-sm text-gray-600">Busy Agents</p>
        </div>
        <div className="bg-white rounded-xl shadow-sm border p-6">
          <div className="flex items-center justify-between mb-2">
            <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center text-blue-600 text-2xl">🎫</div>
            <span className="px-2 py-1 bg-blue-100 text-blue-700 rounded text-xs font-medium">+23</span>
          </div>
          <p className="text-3xl font-bold text-gray-900">142</p>
          <p className="text-sm text-gray-600">Assigned Today</p>
        </div>
        <div className="bg-white rounded-xl shadow-sm border p-6">
          <div className="flex items-center justify-between mb-2">
            <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center text-purple-600 text-2xl">⏰</div>
            <span className="px-2 py-1 bg-green-100 text-green-700 rounded text-xs font-medium">-12%</span>
          </div>
          <p className="text-3xl font-bold text-gray-900">1.8m</p>
          <p className="text-sm text-gray-600">Avg Assignment Time</p>
        </div>
      </div>

      <div className="grid grid-cols-3 gap-6">
        {/* Pending Assignments */}
        <div className="col-span-2 space-y-4">
          <div className="bg-white rounded-xl shadow-sm border p-4 flex items-center justify-between">
            <h2 className="font-bold text-gray-900">Pending Assignments</h2>
            <div className="flex gap-2">
              <select className="px-3 py-1 border rounded text-sm">
                <option>All Queues</option>
                <option>Critical Issues</option>
                <option>Technical Support</option>
              </select>
              <select className="px-3 py-1 border rounded text-sm">
                <option>Sort by Wait Time</option>
                <option>Sort by Priority</option>
              </select>
            </div>
          </div>

          {pendingAssignments.map((ticket, i) => (
            <div key={i} className="bg-white rounded-xl shadow-sm border">
              <div className="p-6">
                <div className="flex items-start gap-4 mb-4">
                  <div className={`w-10 h-10 ${ticket.priority === "Critical" ? "bg-red-100" : ticket.priority === "Medium" ? "bg-blue-100" : "bg-green-100"} rounded-lg flex items-center justify-center text-2xl`}>
                    {ticket.priority === "Critical" ? "🔥" : ticket.priority === "Medium" ? "📧" : "🔑"}
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-2">
                      <span className="font-bold text-gray-900">{ticket.id}</span>
                      <span className={`px-2 py-0.5 rounded text-xs font-medium ${ticket.priorityBadge}`}>{ticket.priority}</span>
                      <span className="px-2 py-0.5 bg-gray-100 text-gray-700 rounded text-xs font-medium">{ticket.wait}</span>
                    </div>
                    <p className="font-medium text-gray-900 mb-1">{ticket.subject}</p>
                    <p className="text-sm text-gray-600 mb-2">Customer: {ticket.customer} • Queue: {ticket.queue}</p>

                    <div className="flex items-center gap-2 mb-4">
                      <div className="flex-1 bg-gray-200 rounded-full h-1">
                        <div className={`h-1 rounded-full ${ticket.priority === "Critical" ? "bg-red-500" : ticket.priority === "Medium" ? "bg-blue-500" : "bg-green-500"}`} style={{ width: ticket.priority === "Critical" ? "100%" : ticket.priority === "Medium" ? "65%" : "25%" }}></div>
                      </div>
                      <div className="flex gap-1">
                        {["Open", "In Progress", "Waiting", "Resolved"].map((status, idx) => (
                          <div key={idx} className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold ${idx === 0 ? "bg-blue-500 text-white" : "bg-gray-200 text-gray-400"}`}>
                            {idx === 0 ? "✓" : ""}
                          </div>
                        ))}
                      </div>
                    </div>

                    {ticket.note && (
                      <div className="bg-blue-50 border border-blue-200 rounded-lg p-3 mb-3">
                        <div className="flex items-start gap-2">
                          <span className="text-blue-600 text-lg">💡</span>
                          <div className="flex-1">
                            <p className="font-medium text-blue-900 text-sm mb-1">Internal Note</p>
                            <p className="text-sm text-gray-700">{ticket.note}</p>
                            <p className="text-xs text-gray-500 mt-1">Added by {ticket.noteBy} • {ticket.noteTime}</p>
                          </div>
                        </div>
                      </div>
                    )}

                    <div className="flex items-center gap-2">
                      <select className="flex-1 px-4 py-2 border rounded-lg text-sm">
                        <option>Select Agent</option>
                        <option>Mike Johnson</option>
                        <option>Emma Davis</option>
                        <option>Tom Wilson</option>
                      </select>
                      <button className="px-6 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 font-medium">Assign</button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Available Agents */}
        <div className="bg-white rounded-xl shadow-sm border p-6">
          <h3 className="font-bold text-gray-900 mb-4">Available Agents</h3>
          <div className="relative mb-4">
            <input type="text" placeholder="Search agents..." className="w-full pl-10 pr-4 py-2 border rounded-lg text-sm" />
            <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">🔍</span>
          </div>

          <div className="space-y-3">
            {availableAgents.map((agent, i) => (
              <div key={i} className="flex items-center gap-3 p-3 border rounded-lg hover:bg-gray-50">
                <div className="relative">
                  <Avatar><AvatarImage src={agent.avatar} /><AvatarFallback>{agent.name[0]}</AvatarFallback></Avatar>
                  <div className="absolute bottom-0 right-0 w-3 h-3 bg-green-500 rounded-full border-2 border-white"></div>
                </div>
                <div className="flex-1">
                  <p className="font-medium text-gray-900 text-sm">{agent.name}</p>
                  <p className="text-xs text-gray-600">{agent.tickets}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
