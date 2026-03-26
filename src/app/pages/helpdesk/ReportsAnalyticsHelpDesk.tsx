import { Ticket, CheckCircle, Clock, Star } from "lucide-react";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, BarChart, Bar } from "recharts";
import { Avatar, AvatarFallback, AvatarImage } from "../../components/ui/avatar";

export function ReportsAnalyticsHelpDesk() {
  const ticketTrends = [
    { day: "Mon", resolved: 45, open: 52 },
    { day: "Tue", resolved: 52, open: 58 },
    { day: "Wed", resolved: 48, open: 55 },
    { day: "Thu", resolved: 61, open: 60 },
    { day: "Fri", resolved: 55, open: 50 },
    { day: "Sat", resolved: 42, open: 38 },
  ];

  const channelDist = [
    { name: "Email", value: 36.8, color: "#3b82f6" },
    { name: "Chat", value: 33.6, color: "#10b981" },
    { name: "Phone", value: 19.6, color: "#8b5cf6" },
    { name: "Social", value: 10.4, color: "#f59e0b" },
  ];

  const avgResponseTime = [
    { period: "W1", time: 2.1 },
    { period: "W2", time: 2.5 },
    { period: "W3", time: 2.2 },
    { period: "W4", time: 1.8 },
  ];

  const resolutionRate = [
    { period: "W1", rate: 85 },
    { period: "W2", rate: 88 },
    { period: "W3", rate: 92 },
    { period: "W4", rate: 89 },
  ];

  const topAgents = [
    { rank: 1, name: "Alex Morgan", tickets: 245, avatar: "https://i.pravatar.cc/150?img=7", rating: "98%", dept: "CHAT" },
    { rank: 2, name: "Sarah Wilson", tickets: 232, avatar: "https://i.pravatar.cc/150?img=5", rating: "96%", dept: "CHAT" },
    { rank: 3, name: "Mike Johnson", tickets: 219, avatar: "https://i.pravatar.cc/150?img=11", rating: "95%", dept: "CHAT" },
    { rank: 4, name: "Emma Davis", tickets: 210, avatar: "https://i.pravatar.cc/150?img=9", rating: "94%", dept: "CHAT" },
    { rank: 5, name: "James Taylor", tickets: 198, avatar: "https://i.pravatar.cc/150?img=12", rating: "93%", dept: "CHAT" },
  ];

  const recentTickets = [
    { id: "#TKT-10247", customer: "John Smith", subject: "Payment processing issue", channel: "Email", agent: "Alex Morgan", status: "Resolved", statusBadge: "bg-green-100 text-green-700", priority: "High", priorityBadge: "bg-red-100 text-red-700", created: "2 hours ago" },
    { id: "#TKT-10246", customer: "Lisa Anderson", subject: "Account access problem", channel: "WhatsApp", agent: "Sarah Wilson", status: "Open", statusBadge: "bg-yellow-100 text-yellow-700", priority: "Medium", priorityBadge: "bg-orange-100 text-orange-700", created: "4 hours ago" },
    { id: "#TKT-10245", customer: "Robert Chen", subject: "Feature request inquiry", channel: "Chat", agent: "Mike Johnson", status: "Pending", statusBadge: "bg-yellow-100 text-yellow-700", priority: "Low", priorityBadge: "bg-blue-100 text-blue-700", created: "6 hours ago" },
  ];

  return (
    <div className="p-6">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Reports & Analytics</h1>
          <nav className="flex items-center gap-2 text-sm text-gray-500 mt-1">
            <span className="text-blue-600">Home</span>
            <span>/</span>
            <span className="text-blue-600">Helpdesk</span>
            <span>/</span>
            <span className="text-gray-900">Reports</span>
          </nav>
        </div>
        <button className="px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600">📊 Export Report</button>
      </div>

      {/* Filters */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-4 mb-6 flex items-center gap-4">
        <div className="flex-1">
          <select className="w-full px-4 py-2 border border-gray-300 rounded-lg">
            <option>Last 7 Days</option>
            <option>Last 30 Days</option>
            <option>Last 3 Months</option>
          </select>
        </div>
        <div className="flex-1">
          <select className="w-full px-4 py-2 border border-gray-300 rounded-lg">
            <option>All Channels</option>
            <option>Email</option>
            <option>Chat</option>
            <option>Phone</option>
          </select>
        </div>
        <div className="flex-1">
          <select className="w-full px-4 py-2 border border-gray-300 rounded-lg">
            <option>All Agents</option>
            <option>Alex Morgan</option>
            <option>Sarah Wilson</option>
          </select>
        </div>
        <div className="flex-1">
          <select className="w-full px-4 py-2 border border-gray-300 rounded-lg">
            <option>All Status</option>
            <option>Open</option>
            <option>Resolved</option>
          </select>
        </div>
        <button className="px-6 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600">Apply Filters</button>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-4 gap-6 mb-8">
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <div className="flex items-center justify-between mb-3">
            <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
              <Ticket className="w-6 h-6 text-blue-600" />
            </div>
            <span className="px-2 py-1 bg-green-100 text-green-700 rounded text-xs font-medium">+12%</span>
          </div>
          <p className="text-3xl font-bold text-gray-900 mb-1">1,247</p>
          <p className="text-sm text-gray-600 mb-1">Total Tickets</p>
          <p className="text-xs text-gray-500">vs last period 1/1/13</p>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <div className="flex items-center justify-between mb-3">
            <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
              <CheckCircle className="w-6 h-6 text-green-600" />
            </div>
            <span className="px-2 py-1 bg-green-100 text-green-700 rounded text-xs font-medium">+8%</span>
          </div>
          <p className="text-3xl font-bold text-gray-900 mb-1">1,089</p>
          <p className="text-sm text-gray-600 mb-1">Resolved Tickets</p>
          <p className="text-xs text-gray-500">87.3% resolution rate</p>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <div className="flex items-center justify-between mb-3">
            <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center">
              <Clock className="w-6 h-6 text-purple-600" />
            </div>
            <span className="px-2 py-1 bg-red-100 text-red-700 rounded text-xs font-medium">-5%</span>
          </div>
          <p className="text-3xl font-bold text-gray-900 mb-1">2.4h</p>
          <p className="text-sm text-gray-600 mb-1">Avg Response Time</p>
          <p className="text-xs text-gray-500">Target: 2h</p>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <div className="flex items-center justify-between mb-3">
            <div className="w-12 h-12 bg-yellow-100 rounded-lg flex items-center justify-center">
              <Star className="w-6 h-6 text-yellow-600" />
            </div>
            <span className="px-2 py-1 bg-green-100 text-green-700 rounded text-xs font-medium">+3%</span>
          </div>
          <p className="text-3xl font-bold text-gray-900 mb-1">4.8</p>
          <p className="text-sm text-gray-600 mb-1">Satisfaction Score</p>
          <p className="text-xs text-gray-500">Based on 892 ratings</p>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-6 mb-6">
        {/* Ticket Trends */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-lg font-bold text-gray-900">Ticket Trends</h2>
            <div className="flex gap-2">
              <button className="px-3 py-1 bg-blue-500 text-white rounded text-sm">Week</button>
              <button className="px-3 py-1 text-gray-700 hover:bg-gray-100 rounded text-sm">Month</button>
              <button className="px-3 py-1 text-gray-700 hover:bg-gray-100 rounded text-sm">Year</button>
            </div>
          </div>
          <ResponsiveContainer width="100%" height={200}>
            <LineChart data={ticketTrends}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
              <XAxis dataKey="day" stroke="#666" style={{ fontSize: "12px" }} />
              <YAxis stroke="#666" style={{ fontSize: "12px" }} />
              <Tooltip />
              <Line type="monotone" dataKey="resolved" stroke="#3b82f6" strokeWidth={2} name="Resolved" />
              <Line type="monotone" dataKey="open" stroke="#10b981" strokeWidth={2} name="Open" />
            </LineChart>
          </ResponsiveContainer>
        </div>

        {/* Channel Distribution */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <h2 className="text-lg font-bold text-gray-900 mb-6">Channel Distribution</h2>
          <ResponsiveContainer width="100%" height={200}>
            <PieChart>
              <Pie data={channelDist} cx="50%" cy="50%" labelLine={false} label={(entry) => `${entry.value}%`} outerRadius={80} dataKey="value">
                {channelDist.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
            </PieChart>
          </ResponsiveContainer>
        </div>

        {/* Avg Response Time */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <h2 className="text-lg font-bold text-gray-900 mb-6">Avg Response Time</h2>
          <ResponsiveContainer width="100%" height={200}>
            <BarChart data={avgResponseTime}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
              <XAxis dataKey="period" stroke="#666" style={{ fontSize: "12px" }} />
              <YAxis stroke="#666" style={{ fontSize: "12px" }} />
              <Tooltip />
              <Bar dataKey="time" fill="#8b5cf6" radius={[8, 8, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Resolution Rate */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <h2 className="text-lg font-bold text-gray-900 mb-6">Resolution Rate</h2>
          <ResponsiveContainer width="100%" height={200}>
            <BarChart data={resolutionRate}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
              <XAxis dataKey="period" stroke="#666" style={{ fontSize: "12px" }} />
              <YAxis stroke="#666" style={{ fontSize: "12px" }} />
              <Tooltip />
              <Bar dataKey="rate" fill="#10b981" radius={[8, 8, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="grid grid-cols-3 gap-6">
        {/* Recent Tickets */}
        <div className="col-span-2 bg-white rounded-xl shadow-sm border border-gray-200">
          <div className="p-6 border-b border-gray-200 flex items-center justify-between">
            <h2 className="text-lg font-bold text-gray-900">Recent Tickets</h2>
            <div className="relative">
              <input type="text" placeholder="Search tickets..." className="pl-10 pr-4 py-2 border border-gray-300 rounded-lg text-sm" />
              <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">🔍</span>
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50 border-b border-gray-200">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Ticket ID</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Customer</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Subject</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Channel</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Agent</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Status</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Priority</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Created</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {recentTickets.map((ticket, i) => (
                  <tr key={i} className="hover:bg-gray-50">
                    <td className="px-6 py-4"><span className="font-medium text-blue-600">{ticket.id}</span></td>
                    <td className="px-6 py-4"><span className="text-gray-900">{ticket.customer}</span></td>
                    <td className="px-6 py-4"><span className="text-gray-900">{ticket.subject}</span></td>
                    <td className="px-6 py-4">
                      <span className={`px-2 py-1 ${ticket.channel === "Email" ? "bg-blue-100 text-blue-700" : ticket.channel === "WhatsApp" ? "bg-green-100 text-green-700" : "bg-purple-100 text-purple-700"} rounded text-xs`}>
                        {ticket.channel}
                      </span>
                    </td>
                    <td className="px-6 py-4"><span className="text-gray-900">{ticket.agent}</span></td>
                    <td className="px-6 py-4"><span className={`px-2 py-1 rounded text-xs font-medium ${ticket.statusBadge}`}>{ticket.status}</span></td>
                    <td className="px-6 py-4"><span className={`px-2 py-1 rounded text-xs font-medium ${ticket.priorityBadge}`}>{ticket.priority}</span></td>
                    <td className="px-6 py-4"><span className="text-gray-600 text-sm">{ticket.created}</span></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="p-4 border-t border-gray-200 flex items-center justify-between">
            <span className="text-sm text-gray-600">Showing 1 to 3 of 1,247 tickets</span>
            <div className="flex gap-2">
              <button className="px-3 py-1 border border-gray-300 rounded text-sm">Previous</button>
              <button className="px-3 py-1 bg-blue-500 text-white rounded text-sm">1</button>
              <button className="px-3 py-1 border border-gray-300 rounded text-sm">2</button>
              <button className="px-3 py-1 border border-gray-300 rounded text-sm">3</button>
              <button className="px-3 py-1 border border-gray-300 rounded text-sm">Next</button>
            </div>
          </div>
        </div>

        {/* Top Agents */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <h2 className="text-lg font-bold text-gray-900 mb-6">Top Agents</h2>
          <div className="space-y-4">
            {topAgents.map((agent) => (
              <div key={agent.rank} className="flex items-center gap-3">
                <div className={`w-8 h-8 rounded-full flex items-center justify-center text-white font-bold ${agent.rank === 1 ? "bg-yellow-500" : agent.rank === 2 ? "bg-gray-400" : agent.rank === 3 ? "bg-orange-400" : "bg-gray-300"}`}>
                  {agent.rank}
                </div>
                <Avatar>
                  <AvatarImage src={agent.avatar} />
                  <AvatarFallback>{agent.name[0]}</AvatarFallback>
                </Avatar>
                <div className="flex-1">
                  <p className="font-medium text-gray-900 text-sm">{agent.name}</p>
                  <p className="text-xs text-gray-600">{agent.tickets} tickets resolved</p>
                </div>
                <div className="text-right">
                  <p className="font-bold text-green-600 text-sm">{agent.rating}</p>
                  <div className="flex">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <Star key={star} className="w-3 h-3 fill-yellow-400 text-yellow-400" />
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
