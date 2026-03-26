import { Shield, Inbox, List, BarChart3, Settings, MessageSquare } from "lucide-react";
import { Badge } from "../../components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "../../components/ui/avatar";
import { Link } from "react-router";

export function TicketingNavigationFlow() {
  const navigationItems = [
    {
      icon: Inbox,
      label: "Inbox",
      description: "All incoming tickets",
      count: 42,
      color: "bg-blue-600",
    },
    {
      icon: List,
      label: "My Tickets",
      description: "Assigned to you",
      count: 12,
      color: "bg-purple-600",
    },
    {
      icon: MessageSquare,
      label: "Channels",
      description: "Communication channels",
      count: 5,
      color: "bg-green-600",
    },
    {
      icon: BarChart3,
      label: "Analytics",
      description: "Performance reports",
      count: null,
      color: "bg-orange-600",
    },
    {
      icon: Settings,
      label: "Settings",
      description: "Configure system",
      count: null,
      color: "bg-gray-600",
    },
  ];

  return (
    <div className="flex h-screen bg-gray-50">
      {/* Sidebar */}
      <div className="w-64 bg-slate-900 text-white flex flex-col">
        <div className="p-4 border-b border-slate-800">
          <div className="flex items-center gap-3">
            <div className="bg-orange-500 p-2 rounded-lg">
              <Shield className="w-5 h-5" />
            </div>
            <div>
              <h1 className="font-bold">HelpDesk Pro</h1>
              <p className="text-xs text-slate-400">Support Center</p>
            </div>
          </div>
        </div>

        <div className="p-4 border-t border-slate-800">
          <div className="flex items-center gap-3">
            <Avatar className="w-10 h-10">
              <AvatarImage src="https://i.pravatar.cc/150?img=33" />
              <AvatarFallback>MC</AvatarFallback>
            </Avatar>
            <div>
              <p className="text-sm font-semibold">Michael Chen</p>
              <p className="text-xs text-slate-400">Admin</p>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 flex flex-col overflow-hidden">
        <div className="bg-white border-b border-gray-200 px-8 py-6">
          <h1 className="text-2xl font-bold text-gray-900">TICKETING MAIN NAVIGATION FLOW</h1>
          <p className="text-gray-600 mt-2">Primary navigation structure for ticket management</p>
        </div>

        <div className="flex-1 overflow-auto p-8">
          <div className="grid grid-cols-3 gap-6">
            {navigationItems.map((item, index) => {
              const Icon = item.icon;
              return (
                <div key={index} className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
                  <div className={`${item.color} w-12 h-12 rounded-lg flex items-center justify-center mb-4`}>
                    <Icon className="w-6 h-6 text-white" />
                  </div>
                  <div className="flex items-center gap-2 mb-2">
                    <h3 className="font-bold text-gray-900">{item.label}</h3>
                    {item.count !== null && (
                      <Badge className="bg-orange-500 text-white">{item.count}</Badge>
                    )}
                  </div>
                  <p className="text-sm text-gray-600">{item.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
