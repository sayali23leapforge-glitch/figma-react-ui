import { Zap, Mail, Clock, AlertTriangle, Tag, Archive, TrendingUp, Plus, Download, FileText } from "lucide-react";

export function AutomationRules() {
  const stats = [
    { label: "Active Rules", value: "24", icon: "🤖", color: "bg-blue-500" },
    { label: "Triggered Today", value: "156", icon: "⚡", color: "bg-green-500" },
    { label: "Time Saved", value: "8.2h", icon: "⏱️", color: "bg-purple-500" },
    { label: "Success Rate", value: "98%", icon: "📊", color: "bg-orange-500" },
  ];

  const rules = [
    {
      id: 1,
      name: "Auto-assign High Priority Tickets",
      description: 'Automatically assigns tickets marked as "High Priority" to senior agents',
      icon: "✅",
      iconColor: "bg-green-100",
      triggered: 23,
      lastRun: "5 min ago",
      status: "active",
    },
    {
      id: 2,
      name: "Send Follow-up Emails",
      description: "Sends automated follow-up emails 24 hours after ticket resolution",
      icon: "📧",
      iconColor: "bg-blue-100",
      triggered: 16,
      lastRun: "12 min ago",
      status: "active",
    },
    {
      id: 3,
      name: "SLA Breach Alert",
      description: "Notifies team leads when tickets are approaching SLA deadlines",
      icon: "⚠️",
      iconColor: "bg-yellow-100",
      triggered: 7,
      lastRun: "1 hour ago",
      status: "active",
    },
    {
      id: 4,
      name: "Auto-categorize Tickets",
      description: "Automatically categorizes tickets based on keywords in subject and description",
      icon: "🏷️",
      iconColor: "bg-purple-100",
      triggered: 42,
      lastRun: "2 min ago",
      status: "active",
    },
    {
      id: 5,
      name: "Archive Old Tickets",
      description: "Archives closed tickets that have been inactive for more than 30 days",
      icon: "🗄️",
      iconColor: "bg-gray-100",
      triggered: 3,
      lastRun: "3 hours ago",
      status: "inactive",
    },
  ];

  const templates = [
    {
      name: "Auto Assignment",
      description: "Automatically assign tickets based on category, priority, or keywords",
      icon: "👥",
      color: "bg-blue-50",
    },
    {
      name: "SLA Management",
      description: "Set up alerts and escalations for SLA compliance",
      icon: "⭐",
      color: "bg-green-50",
    },
    {
      name: "Email Automation",
      description: "Send automated responses and follow-ups",
      icon: "📧",
      color: "bg-purple-50",
    },
    {
      name: "Smart Tagging",
      description: "Automatically categorize and tag tickets",
      icon: "🏷️",
      color: "bg-orange-50",
    },
  ];

  const recentActivity = [
    {
      type: "success",
      text: "Auto-assign rule triggered",
      details: "Ticket #1234 assigned to John Doe",
      time: "3 minutes ago",
      color: "bg-green-50 text-green-700",
      icon: "•",
    },
    {
      type: "success",
      text: "Follow-up email sent",
      details: "Ticket #1232 customer feedback",
      time: "15 minutes ago",
      color: "bg-green-50 text-green-700",
      icon: "•",
    },
    {
      type: "warning",
      text: "SLA alert triggered",
      details: "Ticket #1225 approaching deadline",
      time: "1 hour ago",
      color: "bg-yellow-50 text-yellow-700",
      icon: "•",
    },
    {
      type: "success",
      text: "Ticket auto-categorized",
      details: "Ticket #1225 tagged as 'Technical'",
      time: "2 hours ago",
      color: "bg-green-50 text-green-700",
      icon: "•",
    },
  ];

  return (
    <div className="p-6">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Automation</h1>
          <nav className="flex items-center gap-2 text-sm text-gray-500 mt-2">
            <span>Home</span>
            <span>/</span>
            <span>HelpDesk</span>
            <span>/</span>
            <span className="text-gray-900">Automation</span>
          </nav>
        </div>
        <button className="px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 flex items-center gap-2">
          <Plus className="w-4 h-4" />
          New Rule
        </button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
        {stats.map((stat) => (
          <div key={stat.label} className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <div className="flex items-center justify-between mb-4">
              <span className="text-3xl">{stat.icon}</span>
            </div>
            <p className="text-3xl font-bold text-gray-900">{stat.value}</p>
            <p className="text-sm text-gray-600 mt-1">{stat.label}</p>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Automation Rules */}
        <div className="lg:col-span-2 bg-white rounded-xl shadow-sm border border-gray-200">
          <div className="p-6 border-b border-gray-200 flex items-center justify-between">
            <h2 className="text-lg font-bold text-gray-900">Automation Rules</h2>
            <div className="flex gap-2">
              <select className="px-3 py-1 border border-gray-300 rounded text-sm">
                <option>All Rules</option>
                <option>Active</option>
                <option>Inactive</option>
              </select>
            </div>
          </div>

          <div className="divide-y divide-gray-200">
            {rules.map((rule) => (
              <div key={rule.id} className="p-6">
                <div className="flex items-start gap-4">
                  <div className={`${rule.iconColor} w-12 h-12 rounded-lg flex items-center justify-center text-2xl flex-shrink-0`}>
                    {rule.icon}
                  </div>
                  <div className="flex-1">
                    <div className="flex items-start justify-between mb-2">
                      <div>
                        <h3 className="font-bold text-gray-900 mb-1">{rule.name}</h3>
                        <p className="text-sm text-gray-600">{rule.description}</p>
                      </div>
                      <div className="flex items-center gap-2">
                        <span className={`px-2 py-1 rounded text-xs font-medium ${
                          rule.status === "active" ? "bg-green-100 text-green-700" : "bg-gray-100 text-gray-700"
                        }`}>
                          {rule.status === "active" ? "Active" : "Inactive"}
                        </span>
                        <button className="p-1 text-gray-400 hover:text-gray-600">
                          •••
                        </button>
                      </div>
                    </div>
                    <div className="flex items-center gap-4 text-sm text-gray-500 mt-3">
                      <span className="flex items-center gap-1">
                        ⚡ Triggered {rule.triggered} times today
                      </span>
                      <span className="flex items-center gap-1">
                        🕐 Last run: {rule.lastRun}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          {/* Quick Actions */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <h3 className="font-bold text-gray-900 mb-4">Quick Actions</h3>
            <div className="space-y-2">
              <button className="w-full px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 flex items-center gap-2 text-sm">
                <Plus className="w-4 h-4 text-blue-600" />
                Create New Rule
              </button>
              <button className="w-full px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 flex items-center gap-2 text-sm">
                <Download className="w-4 h-4 text-blue-600" />
                Import Rules
              </button>
              <button className="w-full px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 flex items-center gap-2 text-sm">
                <FileText className="w-4 h-4 text-blue-600" />
                Export Rules
              </button>
              <button className="w-full px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 flex items-center gap-2 text-sm">
                <TrendingUp className="w-4 h-4 text-blue-600" />
                View Analytics
              </button>
            </div>
          </div>

          {/* Rule Templates */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <h3 className="font-bold text-gray-900 mb-4">Rule Templates</h3>
            <div className="space-y-3">
              {templates.map((template) => (
                <div key={template.name} className={`${template.color} border border-gray-200 p-4 rounded-lg`}>
                  <div className="flex items-start gap-3">
                    <span className="text-2xl">{template.icon}</span>
                    <div className="flex-1">
                      <p className="font-medium text-gray-900 text-sm mb-1">{template.name}</p>
                      <p className="text-xs text-gray-600">{template.description}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Recent Activity */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <h3 className="font-bold text-gray-900 mb-4">Recent Activity</h3>
            <div className="space-y-3">
              {recentActivity.map((activity, i) => (
                <div key={i} className={`${activity.color} p-3 rounded-lg`}>
                  <div className="flex items-start gap-2">
                    <span className="text-xl font-bold">{activity.icon}</span>
                    <div className="flex-1">
                      <p className="text-sm font-medium">{activity.text}</p>
                      <p className="text-xs">{activity.details}</p>
                      <p className="text-xs mt-1 opacity-75">{activity.time}</p>
                    </div>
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
