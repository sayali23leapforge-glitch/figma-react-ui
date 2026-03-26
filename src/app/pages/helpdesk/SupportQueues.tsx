import { Settings } from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "../../components/ui/avatar";

export function SupportQueues() {
  const queues = [
    { name: "Technical Support", desc: "Hardware & Software Issues", icon: "🔧", color: "bg-blue-100", open: 23, pending: 8, avgTime: "1.2h", agents: 4, status: "Active", statusBadge: "bg-green-100 text-green-700" },
    { name: "Billing Support", desc: "Payment, Invoices & Account Issues", icon: "💳", color: "bg-green-100", open: 15, pending: 5, avgTime: "2.1h", agents: 3, status: "Active", statusBadge: "bg-green-100 text-green-700" },
    { name: "Sales Support", desc: "Pre-sales & Product Info", icon: "💼", color: "bg-purple-100", open: 12, pending: 3, avgTime: "45m", agents: 2, status: "Active", statusBadge: "bg-green-100 text-green-700" },
    { name: "General Inquiries", desc: "General Questions & Info", icon: "💬", color: "bg-orange-100", open: 31, pending: 12, avgTime: "3.2h", agents: 3, status: "Active", statusBadge: "bg-green-100 text-green-700" },
    { name: "Urgent Issues", desc: "Critical & High Priority", icon: "⚠️", color: "bg-red-100", open: 7, pending: 2, avgTime: "30m", agents: 5, status: "Active", statusBadge: "bg-green-100 text-green-700" },
    { name: "Security Issues", desc: "Account & Security", icon: "🔒", color: "bg-blue-100", open: 9, pending: 4, avgTime: "1.8h", agents: 3, status: "Active", statusBadge: "bg-green-100 text-green-700" },
    { name: "Onboarding", desc: "New Customer Setup", icon: "👤", color: "bg-pink-100", open: 18, pending: 6, avgTime: "2.5h", agents: 2, status: "Active", statusBadge: "bg-green-100 text-green-700" },
    { name: "Archived Queue", desc: "Legacy Support", icon: "📦", color: "bg-gray-100", open: 0, pending: 0, avgTime: "-", agents: 0, status: "Inactive", statusBadge: "bg-gray-100 text-gray-700" },
  ];

  return (
    <div className="p-6">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Support Queues</h1>
          <nav className="flex items-center gap-2 text-sm text-gray-500 mt-1">
            <span className="text-blue-600">Home</span>
            <span>/</span>
            <span className="text-blue-600">Helpdesk</span>
            <span>/</span>
            <span className="text-gray-900">Queues</span>
          </nav>
        </div>
        <button className="px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600">+ New Queue</button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-4 gap-6 mb-8">
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-4 text-center">
          <div className="flex items-center justify-center gap-2 mb-2">
            <span className="text-2xl">📋</span>
          </div>
          <p className="text-3xl font-bold text-blue-600">8</p>
          <p className="text-sm text-gray-600">Total Queues</p>
        </div>
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-4 text-center">
          <div className="flex items-center justify-center gap-2 mb-2">
            <span className="text-2xl">🎫</span>
          </div>
          <p className="text-3xl font-bold text-orange-600">156</p>
          <p className="text-sm text-gray-600">Active Tickets</p>
        </div>
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-4 text-center">
          <div className="flex items-center justify-center gap-2 mb-2">
            <span className="text-2xl">⏱️</span>
          </div>
          <p className="text-3xl font-bold text-green-600">2.5h</p>
          <p className="text-sm text-gray-600">Avg Response Time</p>
        </div>
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-4 text-center">
          <div className="flex items-center justify-center gap-2 mb-2">
            <span className="text-2xl">👥</span>
          </div>
          <p className="text-3xl font-bold text-purple-600">12</p>
          <p className="text-sm text-gray-600">Agents Online</p>
        </div>
      </div>

      {/* Search and Filters */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-4 mb-6 flex items-center gap-4">
        <input type="text" placeholder="Search queues..." className="flex-1 px-4 py-2 border border-gray-300 rounded-lg" />
        <select className="px-4 py-2 border border-gray-300 rounded-lg">
          <option>All Departments</option>
          <option>Support</option>
          <option>Sales</option>
        </select>
        <select className="px-4 py-2 border border-gray-300 rounded-lg">
          <option>All Status</option>
          <option>Active</option>
          <option>Inactive</option>
        </select>
      </div>

      {/* Queue Cards */}
      <div className="grid grid-cols-2 gap-6">
        {queues.map((queue, i) => (
          <div key={i} className="bg-white rounded-xl shadow-sm border border-gray-200 hover:shadow-md transition-shadow">
            <div className={`${queue.color} border-b border-gray-200 p-4 rounded-t-xl`}>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-white rounded-lg flex items-center justify-center text-2xl shadow-sm">{queue.icon}</div>
                  <div>
                    <h3 className="font-bold text-gray-900">{queue.name}</h3>
                    <p className="text-sm text-gray-600">{queue.desc}</p>
                  </div>
                </div>
                <span className={`px-2 py-1 rounded text-xs font-medium ${queue.statusBadge}`}>{queue.status}</span>
              </div>
            </div>

            <div className="p-4">
              <div className="grid grid-cols-3 gap-4 mb-4">
                <div className="text-center">
                  <p className="text-2xl font-bold text-gray-900">{queue.open}</p>
                  <p className="text-xs text-gray-600">Open</p>
                </div>
                <div className="text-center">
                  <p className="text-2xl font-bold text-gray-900">{queue.pending}</p>
                  <p className="text-xs text-gray-600">Pending</p>
                </div>
                <div className="text-center">
                  <p className="text-2xl font-bold text-gray-900">{queue.avgTime}</p>
                  <p className="text-xs text-gray-600">Avg Time</p>
                </div>
              </div>

              <div className="mb-4">
                <p className="text-sm text-gray-600 mb-2">Assigned Agents <span className="font-bold">{queue.agents}</span></p>
                <div className="flex -space-x-2">
                  {queue.agents > 0 && [...Array(Math.min(queue.agents, 3))].map((_, j) => (
                    <Avatar key={j} className="w-8 h-8 border-2 border-white">
                      <AvatarImage src={`https://i.pravatar.cc/150?img=${j + i + 5}`} />
                      <AvatarFallback>A</AvatarFallback>
                    </Avatar>
                  ))}
                  {queue.agents > 3 && (
                    <div className="w-8 h-8 bg-gray-200 rounded-full border-2 border-white flex items-center justify-center text-xs font-bold text-gray-600">+{queue.agents - 3}</div>
                  )}
                  {queue.agents === 0 && <p className="text-sm text-gray-500">No agents assigned</p>}
                </div>
              </div>

              <div className="flex gap-2">
                <button className="flex-1 px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600">View Tickets</button>
                <button className="p-2 border border-gray-300 rounded-lg hover:bg-gray-50">
                  <Settings className="w-4 h-4 text-gray-600" />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
