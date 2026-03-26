import { MessageSquare, Mail, Phone, Video, Slack, Share2, Users, TrendingUp, Clock } from "lucide-react";
import { Badge } from "../../components/ui/badge";
import { Button } from "../../components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "../../components/ui/avatar";
import { Link } from "react-router";

export function OmnichannelFlow() {
  const channels = [
    {
      id: "email",
      name: "Email",
      icon: Mail,
      color: "bg-blue-500",
      iconBg: "bg-blue-100",
      iconColor: "text-blue-600",
      active: 24,
      pending: 8,
      resolved: 156,
      avgResponseTime: "2.4 hours",
      status: "active",
    },
    {
      id: "chat",
      name: "Live Chat",
      icon: MessageSquare,
      color: "bg-green-500",
      iconBg: "bg-green-100",
      iconColor: "text-green-600",
      active: 12,
      pending: 3,
      resolved: 89,
      avgResponseTime: "5 minutes",
      status: "active",
    },
    {
      id: "phone",
      name: "Phone",
      icon: Phone,
      color: "bg-purple-500",
      iconBg: "bg-purple-100",
      iconColor: "text-purple-600",
      active: 7,
      pending: 2,
      resolved: 43,
      avgResponseTime: "10 minutes",
      status: "active",
    },
    {
      id: "video",
      name: "Video Call",
      icon: Video,
      color: "bg-red-500",
      iconBg: "bg-red-100",
      iconColor: "text-red-600",
      active: 2,
      pending: 1,
      resolved: 15,
      avgResponseTime: "15 minutes",
      status: "active",
    },
    {
      id: "slack",
      name: "Slack",
      icon: Share2,
      color: "bg-purple-500",
      iconBg: "bg-purple-100",
      iconColor: "text-purple-600",
      active: 18,
      pending: 5,
      resolved: 67,
      avgResponseTime: "8 minutes",
      status: "active",
    },
  ];

  const recentConversations = [
    {
      id: 1,
      customer: "Sarah Johnson",
      avatar: "https://i.pravatar.cc/150?img=1",
      channel: "Email",
      channelIcon: Mail,
      subject: "Account access issue",
      lastMessage: "Thank you for your help! The issue is now resolved.",
      timestamp: "5 minutes ago",
      status: "Resolved",
      statusColor: "bg-green-100 text-green-700",
      agent: "John Smith",
    },
    {
      id: 2,
      customer: "Michael Chen",
      avatar: "https://i.pravatar.cc/150?img=2",
      channel: "Live Chat",
      channelIcon: MessageSquare,
      subject: "Product inquiry",
      lastMessage: "I'm interested in the enterprise plan features",
      timestamp: "12 minutes ago",
      status: "Active",
      statusColor: "bg-blue-100 text-blue-700",
      agent: "Emily Davis",
    },
    {
      id: 3,
      customer: "Lisa Rodriguez",
      avatar: "https://i.pravatar.cc/150?img=3",
      channel: "Phone",
      channelIcon: Phone,
      subject: "Billing question",
      lastMessage: "Call ended - Issue resolved",
      timestamp: "1 hour ago",
      status: "Resolved",
      statusColor: "bg-green-100 text-green-700",
      agent: "David Park",
    },
  ];

  const stats = [
    { label: "Total Active", value: "63", icon: Users, color: "text-blue-600", bg: "bg-blue-50", iconBg: "bg-blue-100" },
    { label: "Pending", value: "19", icon: Clock, color: "text-yellow-600", bg: "bg-yellow-50", iconBg: "bg-yellow-100" },
    { label: "Resolved Today", value: "147", icon: TrendingUp, color: "text-green-600", bg: "bg-green-50", iconBg: "bg-green-100" },
    { label: "Avg Response", value: "8m", icon: Clock, color: "text-purple-600", bg: "bg-purple-50", iconBg: "bg-purple-100" },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b border-gray-200 px-8 py-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Omnichannel Communication</h1>
            <nav className="flex items-center gap-2 text-sm text-gray-500 mt-2">
              <Link to="/karnovate" className="hover:text-gray-700">Home</Link>
              <span>/</span>
              <Link to="/karnovate/helpdesk" className="hover:text-gray-700">HelpDesk</Link>
              <span>/</span>
              <span className="text-gray-900">Omnichannel</span>
            </nav>
          </div>
          <Button className="bg-orange-500 hover:bg-orange-600 text-white">
            View All Conversations
          </Button>
        </div>
      </div>

      <div className="p-8">
        {/* Stats Cards */}
        <div className="grid grid-cols-4 gap-6 mb-8">
          {stats.map((stat, index) => {
            const Icon = stat.icon;
            return (
              <div key={index} className={`${stat.bg} rounded-xl shadow-sm border border-gray-200 p-6`}>
                <div className="flex items-start justify-between mb-3">
                  <div className={`${stat.iconBg} p-3 rounded-lg`}>
                    <Icon className={`w-6 h-6 ${stat.color}`} />
                  </div>
                </div>
                <h3 className="text-3xl font-bold text-gray-900 mb-1">{stat.value}</h3>
                <p className="text-sm text-gray-600">{stat.label}</p>
              </div>
            );
          })}
        </div>

        {/* Channel Cards */}
        <div className="mb-8">
          <h2 className="text-xl font-semibold text-gray-900 mb-4">Communication Channels</h2>
          <div className="grid grid-cols-5 gap-4">
            {channels.map((channel) => {
              const Icon = channel.icon;
              return (
                <div key={channel.id} className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 hover:shadow-md transition-shadow">
                  <div className="flex flex-col items-center text-center mb-4">
                    <div className={`${channel.iconBg} p-4 rounded-full mb-3`}>
                      <Icon className={`w-8 h-8 ${channel.iconColor}`} />
                    </div>
                    <h3 className="font-semibold text-gray-900 mb-1">{channel.name}</h3>
                    <Badge className="bg-green-100 text-green-700 text-xs">Active</Badge>
                  </div>
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span className="text-gray-600">Active:</span>
                      <span className="font-semibold text-gray-900">{channel.active}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Pending:</span>
                      <span className="font-semibold text-gray-900">{channel.pending}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Resolved:</span>
                      <span className="font-semibold text-gray-900">{channel.resolved}</span>
                    </div>
                    <div className="pt-2 border-t border-gray-200">
                      <div className="flex items-center gap-1 text-xs text-gray-600">
                        <Clock className="w-3 h-3" />
                        <span>{channel.avgResponseTime}</span>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Recent Conversations */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200">
          <div className="px-6 py-4 border-b border-gray-200">
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-semibold text-gray-900">Recent Conversations</h2>
              <Link to="/karnovate/helpdesk/omnichannel/all" className="text-sm text-blue-600 hover:text-blue-700">
                View All
              </Link>
            </div>
          </div>
          <div className="divide-y divide-gray-200">
            {recentConversations.map((conversation) => {
              const ChannelIcon = conversation.channelIcon;
              return (
                <div key={conversation.id} className="p-6 hover:bg-gray-50 transition-colors cursor-pointer">
                  <div className="flex items-start gap-4">
                    <Avatar className="w-12 h-12">
                      <AvatarImage src={conversation.avatar} />
                      <AvatarFallback>{conversation.customer.charAt(0)}</AvatarFallback>
                    </Avatar>
                    <div className="flex-1">
                      <div className="flex items-start justify-between mb-2">
                        <div>
                          <h3 className="font-medium text-gray-900">{conversation.customer}</h3>
                          <div className="flex items-center gap-2 mt-1">
                            <div className="flex items-center gap-1 text-sm text-gray-600">
                              <ChannelIcon className="w-4 h-4" />
                              <span>{conversation.channel}</span>
                            </div>
                            <span className="text-gray-300">•</span>
                            <span className="text-sm text-gray-600">{conversation.subject}</span>
                          </div>
                        </div>
                        <Badge className={conversation.statusColor}>{conversation.status}</Badge>
                      </div>
                      <p className="text-sm text-gray-600 mb-2">{conversation.lastMessage}</p>
                      <div className="flex items-center gap-4 text-xs text-gray-500">
                        <span>Agent: {conversation.agent}</span>
                        <span>•</span>
                        <span>{conversation.timestamp}</span>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
