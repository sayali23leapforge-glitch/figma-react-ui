import { Mail, MessageSquare, Phone, Share2, TrendingUp, Users } from "lucide-react";

export function AllChannels() {
  const channels = [
    {
      name: "Email Support",
      icon: Mail,
      color: "bg-blue-500",
      active: 145,
      total: 1847,
      responseTime: "2.3h",
      satisfaction: "94%",
      trend: "+12%",
    },
    {
      name: "Live Chat",
      icon: MessageSquare,
      color: "bg-green-500",
      active: 98,
      total: 1234,
      responseTime: "1.2m",
      satisfaction: "97%",
      trend: "+8%",
    },
    {
      name: "Phone Support",
      icon: Phone,
      color: "bg-purple-500",
      active: 52,
      total: 645,
      responseTime: "45s",
      satisfaction: "96%",
      trend: "+5%",
    },
    {
      name: "Social Media",
      icon: Share2,
      color: "bg-orange-500",
      active: 29,
      total: 423,
      responseTime: "15m",
      satisfaction: "92%",
      trend: "+15%",
    },
  ];

  const recentConversations = [
    {
      id: "CONV-1234",
      channel: "Email",
      customer: "John Smith",
      subject: "Question about premium features",
      status: "open",
      priority: "medium",
      agent: "Alex Morgan",
      time: "5 min ago",
    },
    {
      id: "CONV-1233",
      channel: "Chat",
      customer: "Emma Wilson",
      subject: "Need help with account setup",
      status: "in-progress",
      priority: "high",
      agent: "Sarah Johnson",
      time: "12 min ago",
    },
    {
      id: "CONV-1232",
      channel: "Phone",
      customer: "Michael Chen",
      subject: "Technical issue with integration",
      status: "resolved",
      priority: "urgent",
      agent: "Mike Davis",
      time: "1 hour ago",
    },
    {
      id: "CONV-1231",
      channel: "Social",
      customer: "Lisa Brown",
      subject: "Feedback on recent update",
      status: "open",
      priority: "low",
      agent: "Alex Morgan",
      time: "2 hours ago",
    },
  ];

  return (
    <div className="p-6">
      <div className="mb-6">
        <h1 className="text-3xl font-bold text-gray-900">All Channels</h1>
        <p className="text-gray-500">Manage all customer support channels in one place</p>
      </div>

      {/* Channel Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {channels.map((channel) => (
          <div key={channel.name} className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
            <div className="p-6">
              <div className="flex items-center justify-between mb-4">
                <div className={`${channel.color} w-12 h-12 rounded-lg flex items-center justify-center`}>
                  <channel.icon className="w-6 h-6 text-white" />
                </div>
                <div className="flex items-center gap-1 text-sm text-green-600">
                  <TrendingUp className="w-4 h-4" />
                  <span>{channel.trend}</span>
                </div>
              </div>
              
              <h3 className="font-bold text-gray-900 mb-4">{channel.name}</h3>
              
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-500">Active</span>
                  <span className="text-sm font-bold text-gray-900">{channel.active}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-500">Total</span>
                  <span className="text-sm font-bold text-gray-900">{channel.total}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-500">Avg Response</span>
                  <span className="text-sm font-bold text-gray-900">{channel.responseTime}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-500">Satisfaction</span>
                  <span className="text-sm font-bold text-green-600">{channel.satisfaction}</span>
                </div>
              </div>
            </div>
            <div className={`${channel.color} h-1`}></div>
          </div>
        ))}
      </div>

      {/* Recent Conversations */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200">
        <div className="p-6 border-b border-gray-200 flex items-center justify-between">
          <div>
            <h2 className="text-xl font-bold text-gray-900">Recent Conversations</h2>
            <p className="text-sm text-gray-500 mt-1">Latest customer interactions across all channels</p>
          </div>
          <div className="flex items-center gap-2">
            <button className="px-4 py-2 border border-gray-300 rounded-lg text-sm font-medium text-gray-700 hover:bg-gray-50">
              Filter
            </button>
            <button className="px-4 py-2 bg-blue-500 text-white rounded-lg text-sm font-medium hover:bg-blue-600">
              New Conversation
            </button>
          </div>
        </div>
        
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50 border-b border-gray-200">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">ID</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Channel</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Customer</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Subject</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Priority</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Agent</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Status</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Time</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {recentConversations.map((conv) => (
                <tr key={conv.id} className="hover:bg-gray-50 cursor-pointer">
                  <td className="px-6 py-4">
                    <span className="text-sm font-mono text-gray-900">{conv.id}</span>
                  </td>
                  <td className="px-6 py-4">
                    <span className={`px-2 py-1 rounded text-xs font-medium ${
                      conv.channel === "Email" ? "bg-blue-100 text-blue-700" :
                      conv.channel === "Chat" ? "bg-green-100 text-green-700" :
                      conv.channel === "Phone" ? "bg-purple-100 text-purple-700" :
                      "bg-orange-100 text-orange-700"
                    }`}>
                      {conv.channel}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <span className="text-sm text-gray-900">{conv.customer}</span>
                  </td>
                  <td className="px-6 py-4">
                    <span className="text-sm text-gray-900">{conv.subject}</span>
                  </td>
                  <td className="px-6 py-4">
                    <span className={`px-2 py-1 rounded text-xs font-medium ${
                      conv.priority === "urgent" ? "bg-red-100 text-red-700" :
                      conv.priority === "high" ? "bg-orange-100 text-orange-700" :
                      conv.priority === "medium" ? "bg-yellow-100 text-yellow-700" :
                      "bg-gray-100 text-gray-700"
                    }`}>
                      {conv.priority}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <span className="text-sm text-gray-600">{conv.agent}</span>
                  </td>
                  <td className="px-6 py-4">
                    <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                      conv.status === "resolved" ? "bg-green-100 text-green-700" :
                      conv.status === "in-progress" ? "bg-purple-100 text-purple-700" :
                      "bg-blue-100 text-blue-700"
                    }`}>
                      {conv.status}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <span className="text-sm text-gray-500">{conv.time}</span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
