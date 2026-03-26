import { Folder, AlertTriangle, Users, Clock, Search, Filter, Download, List, Grid } from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "../../components/ui/avatar";

export function OpenTicketsPage() {
  const tickets = [
    {
      id: "TKT-1245",
      title: "Login Issues",
      customer: "Sarah Williams",
      avatar: "https://i.pravatar.cc/150?img=5",
      description: "Unable to login to account after password reset. Getting error message \"Invalid credentials\".",
      priority: "High",
      priorityBadge: "bg-red-100 text-red-700",
      status: "Open",
      statusBadge: "bg-yellow-100 text-yellow-700",
      time: "5 minutes ago",
      replies: 3,
    },
    {
      id: "TKT-1244",
      title: "Payment Failed",
      customer: "Mike Johnson",
      avatar: "https://i.pravatar.cc/150?img=7",
      description: "Credit card payment declined multiple times. Tried different cards but same issue.",
      priority: "Medium",
      priorityBadge: "bg-orange-100 text-orange-700",
      status: "In Progress",
      statusBadge: "bg-blue-100 text-blue-700",
      time: "12 minutes ago",
      replies: 1,
    },
    {
      id: "TKT-1243",
      title: "App Crashes on Startup",
      customer: "Lisa Chan",
      avatar: "https://i.pravatar.cc/150?img=9",
      description: "Mobile app crashes immediately after opening. Happens on both iOS and Android versions.",
      priority: "Critical",
      priorityBadge: "bg-red-100 text-red-700",
      status: "Open",
      statusBadge: "bg-yellow-100 text-yellow-700",
      time: "18 minutes ago",
      replies: 5,
    },
    {
      id: "TKT-1242",
      title: "Data Export Issue",
      customer: "Tom Wilson",
      avatar: "https://i.pravatar.cc/150?img=11",
      description: "Cannot export customer data to CSV format. Export button shows loading but never completes.",
      priority: "Medium",
      priorityBadge: "bg-orange-100 text-orange-700",
      status: "In Progress",
      statusBadge: "bg-blue-100 text-blue-700",
      time: "25 minutes ago",
      replies: 2,
    },
    {
      id: "TKT-1241",
      title: "Email Notifications Not Working",
      customer: "Emma Davis",
      avatar: "https://i.pravatar.cc/150?img=13",
      description: "Not receiving email notifications for new messages. Checked spam folder and settings.",
      priority: "Low",
      priorityBadge: "bg-green-100 text-green-700",
      status: "Open",
      statusBadge: "bg-yellow-100 text-yellow-700",
      time: "1 hour ago",
      replies: 1,
    },
  ];

  return (
    <div className="p-6">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Open Tickets</h1>
          <nav className="flex items-center gap-2 text-sm text-gray-500 mt-2">
            <span className="text-blue-600">Home</span>
            <span>/</span>
            <span className="text-blue-600">Helpdesk</span>
            <span>/</span>
            <span className="text-gray-900">Open Tickets</span>
          </nav>
        </div>
        <button className="px-4 py-2 bg-orange-500 text-white rounded-lg hover:bg-orange-600 flex items-center gap-2">
          + New Ticket
        </button>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-4 gap-6 mb-8">
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <div className="flex items-center justify-between mb-3">
            <div className="w-12 h-12 bg-yellow-100 rounded-lg flex items-center justify-center">
              <Folder className="w-6 h-6 text-yellow-600" />
            </div>
            <span className="px-2 py-1 bg-yellow-100 text-yellow-700 rounded text-xs font-medium">45</span>
          </div>
          <p className="text-3xl font-bold text-gray-900 mb-1">45</p>
          <p className="text-sm text-gray-600">Total Open</p>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <div className="flex items-center justify-between mb-3">
            <div className="w-12 h-12 bg-red-100 rounded-lg flex items-center justify-center">
              <AlertTriangle className="w-6 h-6 text-red-600" />
            </div>
            <span className="px-2 py-1 bg-red-100 text-red-700 rounded text-xs font-medium">12</span>
          </div>
          <p className="text-3xl font-bold text-gray-900 mb-1">12</p>
          <p className="text-sm text-gray-600">High Priority</p>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <div className="flex items-center justify-between mb-3">
            <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
              <Users className="w-6 h-6 text-blue-600" />
            </div>
            <span className="px-2 py-1 bg-blue-100 text-blue-700 rounded text-xs font-medium">8</span>
          </div>
          <p className="text-3xl font-bold text-gray-900 mb-1">8</p>
          <p className="text-sm text-gray-600">Assigned to Me</p>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <div className="flex items-center justify-between mb-3">
            <div className="w-12 h-12 bg-orange-100 rounded-lg flex items-center justify-center">
              <Clock className="w-6 h-6 text-orange-600" />
            </div>
            <span className="px-2 py-1 bg-orange-100 text-orange-700 rounded text-xs font-medium">18</span>
          </div>
          <p className="text-3xl font-bold text-gray-900 mb-1">18</p>
          <p className="text-sm text-gray-600">Overdue</p>
        </div>
      </div>

      {/* Filters and Actions */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-4 mb-6">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="relative">
              <input
                type="text"
                placeholder="Search tickets..."
                className="pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
              <Search className="w-4 h-4 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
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
              <option>Pending</option>
            </select>
          </div>
          <div className="flex items-center gap-2">
            <button className="px-3 py-2 border border-gray-300 rounded-lg text-sm flex items-center gap-1 hover:bg-gray-50">
              <Filter className="w-4 h-4" />
              Filter
            </button>
            <button className="px-3 py-2 border border-gray-300 rounded-lg text-sm flex items-center gap-1 hover:bg-gray-50">
              <Download className="w-4 h-4" />
              Export
            </button>
            <div className="flex border border-gray-300 rounded-lg overflow-hidden">
              <button className="p-2 bg-blue-500 text-white">
                <List className="w-4 h-4" />
              </button>
              <button className="p-2 hover:bg-gray-100">
                <Grid className="w-4 h-4 text-gray-600" />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Tickets List */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200">
        <div className="p-6 border-b border-gray-200">
          <h2 className="text-lg font-bold text-gray-900">Open Tickets (45)</h2>
        </div>

        <div className="divide-y divide-gray-200">
          {tickets.map((ticket, i) => (
            <div key={i} className="p-6 hover:bg-gray-50 transition-colors cursor-pointer">
              <div className="flex items-start gap-4">
                <Avatar className="w-12 h-12">
                  <AvatarImage src={ticket.avatar} />
                  <AvatarFallback>{ticket.customer[0]}</AvatarFallback>
                </Avatar>
                <div className="flex-1">
                  <div className="flex items-start justify-between mb-2">
                    <div>
                      <div className="flex items-center gap-2 mb-1">
                        <h3 className="font-bold text-gray-900">{ticket.title}</h3>
                        <span className={`px-2 py-0.5 rounded text-xs font-medium ${ticket.priorityBadge}`}>
                          {ticket.priority}
                        </span>
                      </div>
                      <p className="text-sm text-gray-600">
                        {ticket.customer} • #{ticket.id}
                      </p>
                    </div>
                    <span className={`px-3 py-1 rounded text-xs font-medium ${ticket.statusBadge}`}>
                      {ticket.status}
                    </span>
                  </div>

                  <p className="text-sm text-gray-700 mb-3">{ticket.description}</p>

                  <div className="flex items-center gap-4 text-sm text-gray-500">
                    <span>{ticket.time}</span>
                    <span className="flex items-center gap-1">
                      💬 {ticket.replies} {ticket.replies === 1 ? "reply" : "replies"}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="p-4 border-t border-gray-200 flex items-center justify-between">
          <span className="text-sm text-gray-600">Showing 1 to 5 of 45 tickets</span>
          <div className="flex gap-2">
            <button className="px-3 py-1 border border-gray-300 rounded text-sm hover:bg-gray-50">Previous</button>
            <button className="px-3 py-1 bg-blue-500 text-white rounded text-sm">1</button>
            <button className="px-3 py-1 border border-gray-300 rounded text-sm hover:bg-gray-50">2</button>
            <button className="px-3 py-1 border border-gray-300 rounded text-sm hover:bg-gray-50">3</button>
            <span className="px-3 py-1">...</span>
            <button className="px-3 py-1 border border-gray-300 rounded text-sm hover:bg-gray-50">9</button>
            <button className="px-3 py-1 border border-gray-300 rounded text-sm hover:bg-gray-50">Next</button>
          </div>
        </div>
      </div>
    </div>
  );
}
