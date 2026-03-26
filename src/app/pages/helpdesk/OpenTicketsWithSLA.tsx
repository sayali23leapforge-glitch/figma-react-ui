import { Filter, Download, X } from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "../../components/ui/avatar";

export function OpenTicketsWithSLA() {
  const slaAlerts = [
    { zone: "Critical Breach", count: 3, desc: "Less than 5 minutes remaining", color: "bg-white/20", icon: "⚠️" },
    { zone: "Warning Zone", count: 7, desc: "Less than 15min remaining", color: "bg-white/20", icon: "⚠️" },
    { zone: "At Risk", count: 12, desc: "Less than 1 hour remaining", color: "bg-white/20", icon: "⚠️" },
  ];

  const criticalTickets = [
    { id: "#TKT-1243", title: "App Crashes on Startup", customer: "Lisa Chen", priority: "Critical Priority", status: "BREACHED", statusBadge: "bg-red-600 text-white", timeLeft: "-45 minutes", progress: 100 },
    { id: "#TKT-1245", title: "Login Issues", customer: "Sarah Williams", priority: "High Priority", status: "WARNING", statusBadge: "bg-orange-500 text-white", timeLeft: "35 minutes", progress: 85 },
    { id: "#TKT-1244", title: "Payment Failed", customer: "Mike Johnson", priority: "Medium Priority", status: "AT RISK", statusBadge: "bg-yellow-500 text-white", timeLeft: "1h 35m left", progress: 45 },
  ];

  const tickets = [
    { id: "#TKT-1245", customer: "Sarah Williams", customerAvatar: "https://i.pravatar.cc/150?img=5", subject: "Login Issues", desc: "Unable to login to account after password reset. Getting error message 'Invalid credentials'.", time: "5 minutes ago", replies: 3, priority: "High", priorityBadge: "bg-red-100 text-red-700", status: "Open", statusBadge: "bg-yellow-100 text-yellow-700" },
    { id: "#TKT-1244", customer: "Mike Johnson", customerAvatar: "https://i.pravatar.cc/150?img=7", subject: "Payment Failed", desc: "Credit card payment declined multiple times. Tried different cards but same issue.", time: "12 minutes ago", replies: 1, priority: "Medium", priorityBadge: "bg-orange-100 text-orange-700", status: "In Progress", statusBadge: "bg-blue-100 text-blue-700" },
    { id: "#TKT-1243", customer: "Lisa Chen", customerAvatar: "https://i.pravatar.cc/150?img=9", subject: "App Crashes on Startup", desc: "Mobile app crashes immediately after opening. Tried reinstalling but problem persists.", time: "1 hour ago", replies: 7, priority: "Critical", priorityBadge: "bg-red-600 text-white", status: "Open", statusBadge: "bg-yellow-100 text-yellow-700" },
    { id: "#TKT-1242", customer: "David Martinez", customerAvatar: "https://i.pravatar.cc/150?img=11", subject: "Feature Request: Dark Mode", desc: "Would love to see a dark mode option for the dashboard. Current bright theme strains eyes.", time: "2 hours ago", replies: 0, priority: "Low", priorityBadge: "bg-blue-100 text-blue-700", status: "Open", statusBadge: "bg-yellow-100 text-yellow-700" },
  ];

  const stats = [
    { icon: "📋", label: "Total Open", count: 45, color: "bg-yellow-50", iconColor: "text-yellow-600" },
    { icon: "🔺", label: "High Priority", count: 12, color: "bg-red-50", iconColor: "text-red-600" },
    { icon: "👤", label: "Assigned to Me", count: 8, color: "bg-blue-50", iconColor: "text-blue-600" },
    { icon: "⏰", label: "Overdue", count: 18, color: "bg-orange-50", iconColor: "text-orange-600" },
  ];

  return (
    <div className="p-6">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Open Tickets</h1>
          <nav className="flex items-center gap-2 text-sm text-gray-500 mt-1">
            <span className="text-blue-600">Home</span>
            <span>/</span>
            <span className="text-blue-600">Helpdesk</span>
            <span>/</span>
            <span className="text-gray-900">Open Tickets</span>
          </nav>
        </div>
        <button className="px-4 py-2 bg-orange-500 text-white rounded-lg hover:bg-orange-600">+ New Ticket</button>
      </div>

      {/* SLA Alerts Banner */}
      <div className="bg-red-500 rounded-xl p-6 mb-6 text-white relative">
        <button className="absolute top-4 right-4 text-white hover:bg-white/20 rounded p-1">
          <X className="w-5 h-5" />
        </button>

        <div className="flex items-center gap-3 mb-4">
          <div className="w-12 h-12 bg-white/20 rounded-lg flex items-center justify-center text-2xl">⚠️</div>
          <div>
            <div className="flex items-center gap-2">
              <h2 className="text-xl font-bold">SLA Alerts</h2>
              <span className="px-2 py-0.5 bg-white/30 rounded text-xs font-medium">CRITICAL</span>
            </div>
            <p className="text-red-100">Critical tickets requiring immediate attention</p>
          </div>
        </div>

        <div className="grid grid-cols-3 gap-4 mb-6">
          {slaAlerts.map((alert, i) => (
            <div key={i} className={`${alert.color} rounded-lg p-4`}>
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm font-medium">{alert.zone}</span>
                <div className="w-8 h-8 bg-white rounded-full flex items-center justify-center">
                  <span className="text-red-600 font-bold text-sm">{alert.count}</span>
                </div>
              </div>
              <p className="text-3xl font-bold mb-1">{alert.count} Tickets</p>
              <p className="text-red-100 text-sm">{alert.desc}</p>
            </div>
          ))}
        </div>

        <div className="space-y-2">
          {criticalTickets.map((ticket, i) => (
            <div key={i} className="bg-white rounded-lg p-4">
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center gap-3">
                  <span className="w-8 h-8 bg-red-100 rounded-full flex items-center justify-center text-red-600 font-bold">
                    {i === 0 ? "⚠️" : i === 1 ? "⚠️" : "⚠️"}
                  </span>
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="font-bold text-gray-900">{ticket.id}</span>
                      <span className="text-gray-600">-</span>
                      <span className="text-gray-900">{ticket.title}</span>
                    </div>
                    <p className="text-sm text-gray-600">{ticket.customer} • {ticket.priority}</p>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <div className="text-right">
                    <span className={`px-3 py-1 ${ticket.statusBadge} rounded font-bold text-sm`}>
                      {ticket.status}
                    </span>
                    <p className="text-sm text-gray-600 mt-1">{ticket.timeLeft}</p>
                  </div>
                </div>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div
                  className={`h-2 rounded-full ${i === 0 ? "bg-red-500" : i === 1 ? "bg-orange-500" : "bg-yellow-500"}`}
                  style={{ width: `${ticket.progress}%` }}
                ></div>
              </div>
            </div>
          ))}
        </div>

        <div className="flex gap-3 mt-4">
          <button className="px-6 py-2 bg-white text-red-600 rounded-lg hover:bg-red-50 font-medium">
            View All Alerts
          </button>
          <button className="px-6 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 font-medium">
            Configure SLA
          </button>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-4 gap-6 mb-6">
        {stats.map((stat, i) => (
          <div key={i} className={`${stat.color} rounded-xl p-6 border border-gray-200`}>
            <div className="flex items-center justify-between mb-3">
              <span className={`text-3xl ${stat.iconColor}`}>{stat.icon}</span>
              {i === 0 && <span className="px-2 py-1 bg-yellow-200 text-yellow-800 rounded text-xs font-medium">45</span>}
              {i === 1 && <span className="px-2 py-1 bg-red-200 text-red-800 rounded text-xs font-medium">12</span>}
              {i === 2 && <span className="px-2 py-1 bg-blue-200 text-blue-800 rounded text-xs font-medium">8</span>}
              {i === 3 && <span className="px-2 py-1 bg-orange-200 text-orange-800 rounded text-xs font-medium">18</span>}
            </div>
            <p className="text-3xl font-bold text-gray-900 mb-1">{stat.count}</p>
            <p className="text-sm text-gray-600">{stat.label}</p>
          </div>
        ))}
      </div>

      {/* Filters */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-4 mb-6 flex items-center gap-4">
        <div className="relative flex-1">
          <input
            type="text"
            placeholder="Search tickets..."
            className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg"
          />
          <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">🔍</span>
        </div>
        <select className="px-4 py-2 border border-gray-300 rounded-lg">
          <option>All Priorities</option>
          <option>Critical</option>
          <option>High</option>
          <option>Medium</option>
          <option>Low</option>
        </select>
        <select className="px-4 py-2 border border-gray-300 rounded-lg">
          <option>All Status</option>
          <option>Open</option>
          <option>In Progress</option>
          <option>Resolved</option>
        </select>
        <button className="px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 flex items-center gap-2">
          <Filter className="w-4 h-4" />
          Filter
        </button>
        <button className="px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 flex items-center gap-2">
          <Download className="w-4 h-4" />
          Export
        </button>
      </div>

      {/* Open Tickets List */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200">
        <div className="p-6 border-b border-gray-200 flex items-center justify-between">
          <div>
            <h2 className="text-lg font-bold text-gray-900">Open Tickets (45)</h2>
            <p className="text-sm text-gray-600">Showing 4 of 45 tickets</p>
          </div>
          <div className="flex gap-2">
            <button className="p-2 border border-gray-300 rounded hover:bg-gray-50">☰</button>
            <button className="p-2 border border-blue-500 bg-blue-50 rounded">⊞</button>
          </div>
        </div>

        <div className="divide-y divide-gray-200">
          {tickets.map((ticket, i) => (
            <div key={i} className="p-6 hover:bg-gray-50">
              <div className="flex items-start gap-4">
                <Avatar className="w-12 h-12">
                  <AvatarImage src={ticket.customerAvatar} />
                  <AvatarFallback>{ticket.customer[0]}</AvatarFallback>
                </Avatar>

                <div className="flex-1">
                  <div className="flex items-start justify-between mb-2">
                    <div>
                      <div className="flex items-center gap-2 mb-1">
                        <span className="font-bold text-gray-900">{ticket.subject}</span>
                        <span className={`px-2 py-0.5 rounded text-xs font-medium ${ticket.priorityBadge}`}>
                          {ticket.priority}
                        </span>
                      </div>
                      <p className="text-sm text-gray-600">{ticket.customer} • {ticket.id}</p>
                    </div>
                    <span className={`px-3 py-1 rounded text-xs font-medium ${ticket.statusBadge}`}>
                      {ticket.status}
                    </span>
                  </div>

                  <p className="text-gray-700 mb-3">{ticket.desc}</p>

                  <div className="flex items-center gap-4 text-sm text-gray-600">
                    <span>🕐 {ticket.time}</span>
                    <span>💬 {ticket.replies} replies</span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="p-4 border-t border-gray-200 flex items-center justify-between">
          <span className="text-sm text-gray-600">Showing 1 to 4 of 45 tickets</span>
          <div className="flex gap-2">
            <button className="px-3 py-1 border border-gray-300 rounded text-sm hover:bg-gray-50">Previous</button>
            <button className="px-3 py-1 bg-blue-500 text-white rounded text-sm">1</button>
            <button className="px-3 py-1 border border-gray-300 rounded text-sm hover:bg-gray-50">2</button>
            <button className="px-3 py-1 border border-gray-300 rounded text-sm hover:bg-gray-50">3</button>
            <button className="px-3 py-1 border border-gray-300 rounded text-sm hover:bg-gray-50">Next</button>
          </div>
        </div>
      </div>
    </div>
  );
}
