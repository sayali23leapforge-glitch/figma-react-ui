import { MessageSquare, Phone, Mail, Book } from "lucide-react";

export function CustomerPortal() {
  const myTickets = [
    { id: "#TK-2024-146", title: "Unable to access dashboard features", created: "Jan 15, 2024", category: "Technical Support", priority: "High Priority", status: "In Progress", statusBadge: "bg-yellow-100 text-yellow-700", assignedTo: "Alex Morgan" },
    { id: "#TK-2024-142", title: "Billing inquiry for last month", created: "Jan 12, 2024", category: "Billing", priority: "Medium Priority", status: "Open", statusBadge: "bg-blue-100 text-blue-700", assignedTo: "Sarah Williams" },
    { id: "#TK-2024-138", title: "Feature request: Export functionality", created: "Jan 08, 2024", category: "Feature Request", priority: "Low Priority", status: "Resolved", statusBadge: "bg-green-100 text-green-700", assignedTo: "Mike Johnson" },
    { id: "#TK-2024-129", title: "Login issues on mobile app", created: "Jan 05, 2024", category: "Technical Support", priority: "Critical", status: "Closed", statusBadge: "bg-gray-100 text-gray-700", assignedTo: "Alex Morgan" },
  ];

  const recentUpdates = [
    { icon: "✨", title: "New feature: Export reports", desc: "You can now export your data in multiple formats", time: "2 hours ago" },
    { icon: "🛠️", title: "System maintenance completed", desc: "All systems are running smoothly", time: "Yesterday" },
    { icon: "📱", title: "Mobile app update available", desc: "Update to version 2.1.0 for new features", time: "3 days ago" },
  ];

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-blue-500 rounded-lg flex items-center justify-center text-white text-xl">🎫</div>
            <div>
              <h1 className="text-xl font-bold text-gray-900">HelpDesk Pro</h1>
              <p className="text-sm text-gray-600">Customer Support Portal</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <div className="relative">
              <button className="w-10 h-10 bg-red-100 rounded-full flex items-center justify-center">
                <span className="text-lg">🔔</span>
                <span className="absolute top-0 right-0 w-5 h-5 bg-red-500 text-white text-xs rounded-full flex items-center justify-center">1</span>
              </button>
            </div>
            <div className="flex items-center gap-2">
              <img src="https://i.pravatar.cc/150?img=7" alt="John Smith" className="w-10 h-10 rounded-full" />
              <div>
                <p className="font-medium text-gray-900 text-sm">John Smith</p>
                <p className="text-xs text-gray-600">Premium Customer</p>
              </div>
            </div>
          </div>
        </div>

        {/* Welcome Section */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-8 mb-6">
          <h2 className="text-2xl font-bold text-gray-900 mb-2">Welcome back, John!</h2>
          <p className="text-gray-600 mb-8">Manage your support tickets and get help from our team.</p>

          <div className="grid grid-cols-4 gap-6 mb-8">
            <div className="bg-blue-50 rounded-lg p-4 text-center">
              <div className="flex items-center justify-center gap-2 mb-2">
                <span className="text-2xl">📋</span>
                <span className="text-sm text-gray-600">Total</span>
              </div>
              <p className="text-3xl font-bold text-gray-900">28</p>
              <p className="text-sm text-gray-600">Total Tickets</p>
            </div>

            <div className="bg-yellow-50 rounded-lg p-4 text-center">
              <div className="flex items-center justify-center gap-2 mb-2">
                <span className="text-2xl">💡</span>
                <span className="text-sm text-gray-600">Active</span>
              </div>
              <p className="text-3xl font-bold text-gray-900">5</p>
              <p className="text-sm text-gray-600">Open Tickets</p>
            </div>

            <div className="bg-green-50 rounded-lg p-4 text-center">
              <div className="flex items-center justify-center gap-2 mb-2">
                <span className="text-2xl">✅</span>
                <span className="text-sm text-gray-600">Done</span>
              </div>
              <p className="text-3xl font-bold text-gray-900">21</p>
              <p className="text-sm text-gray-600">Resolved</p>
            </div>

            <div className="bg-purple-50 rounded-lg p-4 text-center">
              <div className="flex items-center justify-center gap-2 mb-2">
                <span className="text-2xl">⭐</span>
                <span className="text-sm text-gray-600">Rating</span>
              </div>
              <p className="text-3xl font-bold text-gray-900">4.8</p>
              <p className="text-sm text-gray-600">Satisfaction Score</p>
            </div>
          </div>

          <div className="bg-blue-500 rounded-xl p-6 text-white">
            <h3 className="font-bold text-lg mb-2">Need Help?</h3>
            <p className="text-blue-100 mb-4">Create a new ticket or browse our knowledge base</p>
            <div className="flex gap-3">
              <button className="px-6 py-3 bg-white text-blue-600 rounded-lg hover:bg-blue-50 font-medium flex items-center gap-2">
                <MessageSquare className="w-4 h-4" />
                Create New Ticket
              </button>
              <button className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 font-medium flex items-center gap-2">
                <Book className="w-4 h-4" />
                Knowledge Base
              </button>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-3 gap-6">
          {/* My Tickets */}
          <div className="col-span-2">
            <div className="bg-white rounded-xl shadow-sm border border-gray-200">
              <div className="p-6 border-b border-gray-200 flex items-center justify-between">
                <h3 className="font-bold text-gray-900">My Tickets</h3>
                <select className="px-3 py-1 border border-gray-300 rounded text-sm">
                  <option>All Status</option>
                  <option>Open</option>
                  <option>In Progress</option>
                  <option>Resolved</option>
                </select>
              </div>

              <div className="divide-y divide-gray-200">
                {myTickets.map((ticket, i) => (
                  <div key={i} className="p-6 hover:bg-gray-50">
                    <div className="flex items-start justify-between mb-3">
                      <div>
                        <div className="flex items-center gap-2 mb-1">
                          <span className="font-medium text-gray-900">{ticket.title}</span>
                          <span className={`px-2 py-0.5 rounded text-xs font-medium ${ticket.statusBadge}`}>{ticket.status}</span>
                        </div>
                        <p className="text-sm text-gray-600">Ticket {ticket.id}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-4 text-sm text-gray-600">
                      <span>📅 Created: {ticket.created}</span>
                      <span>🏷️ {ticket.category}</span>
                      <span>🔴 {ticket.priority}</span>
                    </div>
                    <div className="flex items-center gap-2 mt-2 text-sm text-gray-600">
                      <span>👤 Assigned to {ticket.assignedTo}</span>
                    </div>
                  </div>
                ))}
              </div>

              <div className="p-4 border-t border-gray-200 text-center">
                <button className="text-blue-600 hover:underline text-sm font-medium">View All Tickets →</button>
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Support Hours */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
              <h3 className="font-bold text-gray-900 mb-4">Support Hours</h3>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-gray-600">Monday - Friday</span>
                  <span className="font-medium text-gray-900">9:00 AM - 6:00 PM</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Saturday</span>
                  <span className="font-medium text-gray-900">10:00 AM - 4:00 PM</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Sunday</span>
                  <span className="font-medium text-gray-900">Closed</span>
                </div>
              </div>
              <div className="mt-4 pt-4 border-t border-gray-200">
                <div className="flex items-center gap-2 text-green-600 text-sm font-medium">
                  <span className="w-2 h-2 bg-green-600 rounded-full"></span>
                  Currently Online
                </div>
              </div>
            </div>

            {/* Contact Options */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
              <h3 className="font-bold text-gray-900 mb-4">Contact Options</h3>
              <div className="space-y-3">
                <button className="w-full flex items-center gap-3 p-3 bg-blue-50 border border-blue-200 rounded-lg hover:bg-blue-100">
                  <MessageSquare className="w-5 h-5 text-blue-600" />
                  <div className="text-left flex-1">
                    <p className="font-medium text-gray-900 text-sm">Live Chat</p>
                    <p className="text-xs text-gray-600">Average wait: 2 min</p>
                  </div>
                  <span className="text-blue-600">→</span>
                </button>

                <button className="w-full flex items-center gap-3 p-3 bg-green-50 border border-green-200 rounded-lg hover:bg-green-100">
                  <Phone className="w-5 h-5 text-green-600" />
                  <div className="text-left flex-1">
                    <p className="font-medium text-gray-900 text-sm">Phone Support</p>
                    <p className="text-xs text-gray-600">+1 (555) 123-4567</p>
                  </div>
                  <span className="text-green-600">→</span>
                </button>

                <button className="w-full flex items-center gap-3 p-3 bg-purple-50 border border-purple-200 rounded-lg hover:bg-purple-100">
                  <Mail className="w-5 h-5 text-purple-600" />
                  <div className="text-left flex-1">
                    <p className="font-medium text-gray-900 text-sm">Email Support</p>
                    <p className="text-xs text-gray-600">support@helpdesk.com</p>
                  </div>
                  <span className="text-purple-600">→</span>
                </button>
              </div>
            </div>

            {/* Knowledge Base */}
            <div className="bg-purple-500 rounded-xl p-6 text-white">
              <div className="w-12 h-12 bg-purple-600 rounded-lg flex items-center justify-center mb-4">
                <Book className="w-6 h-6" />
              </div>
              <h3 className="font-bold text-lg mb-2">Knowledge Base</h3>
              <p className="text-purple-100 text-sm mb-4">Find answers to common questions and helpful guides</p>
              <button className="w-full px-4 py-2 bg-white text-purple-600 rounded-lg hover:bg-purple-50 font-medium">Browse Articles</button>
            </div>

            {/* Recent Updates */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
              <h3 className="font-bold text-gray-900 mb-4">Recent Updates</h3>
              <div className="space-y-4">
                {recentUpdates.map((update, i) => (
                  <div key={i}>
                    <div className="flex items-start gap-2">
                      <span className="text-lg">{update.icon}</span>
                      <div>
                        <p className="font-medium text-gray-900 text-sm">{update.title}</p>
                        <p className="text-xs text-gray-600">{update.desc}</p>
                        <p className="text-xs text-gray-500 mt-1">{update.time}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
