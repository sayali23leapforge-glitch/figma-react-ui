import { Outlet, Link, useLocation } from "react-router";
import { 
  LayoutDashboard, 
  Ticket, 
  MessageSquare, 
  Shield, 
  Workflow, 
  Activity,
  TrendingUp,
  Bell,
  Home,
  ChevronDown
} from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "../../components/ui/avatar";

export function HelpDeskLayout() {
  const location = useLocation();
  
  const navigation = [
    { name: "Dashboard", path: "/helpdesk", icon: LayoutDashboard, exact: true },
    { 
      name: "Tickets", 
      path: "", 
      icon: Ticket, 
      badge: 42,
      subItems: [
        { name: "Audit Trail", path: "/helpdesk/audit", badge: 42 },
        { name: "All Channels", path: "/helpdesk/channels", badge: 312 },
        { name: "Ticket Lifecycle", path: "/helpdesk/tickets", badge: 87 },
      ]
    },
    { name: "Audit Flow", path: "/helpdesk/audit-flow", icon: Shield },
    { 
      name: "Automation", 
      path: "", 
      icon: Workflow,
      subItems: [
        { name: "Automation Builder", path: "/helpdesk/automation" },
        { name: "System Events", path: "/helpdesk/events" },
      ]
    },
  ];

  const isActive = (path: string, exact?: boolean) => {
    if (exact) {
      return location.pathname === path;
    }
    return location.pathname.startsWith(path);
  };

  return (
    <div className="flex h-screen bg-gray-50">
      {/* Sidebar */}
      <div className="w-64 bg-gray-900 text-white flex flex-col">
        {/* Header */}
        <div className="p-4 border-b border-gray-800">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-blue-500 rounded-lg flex items-center justify-center">
              <Home className="w-6 h-6" />
            </div>
            <div>
              <h1 className="font-bold text-lg">HelpDesk Pro</h1>
              <p className="text-xs text-gray-400">Support Center</p>
            </div>
          </div>
        </div>

        {/* User Profile */}
        <div className="p-4 border-b border-gray-800">
          <div className="flex items-center gap-3">
            <Avatar>
              <AvatarImage src="https://i.pravatar.cc/150?img=3" />
              <AvatarFallback>AM</AvatarFallback>
            </Avatar>
            <div className="flex-1">
              <p className="text-sm font-medium">Alex Morgan</p>
              <p className="text-xs text-gray-400">Support Agent</p>
            </div>
            <ChevronDown className="w-4 h-4 text-gray-400" />
          </div>
        </div>

        {/* Navigation */}
        <nav className="flex-1 p-4 overflow-y-auto">
          <div className="space-y-1">
            {navigation.map((item) => (
              <div key={item.name}>
                {item.path ? (
                  <Link
                    to={item.path}
                    className={`flex items-center gap-3 px-3 py-2 rounded-lg transition-colors ${
                      isActive(item.path, item.exact)
                        ? "bg-blue-500 text-white"
                        : "text-gray-300 hover:bg-gray-800"
                    }`}
                  >
                    <item.icon className="w-5 h-5" />
                    <span className="flex-1">{item.name}</span>
                    {item.badge && (
                      <span className="bg-gray-700 text-xs px-2 py-0.5 rounded-full">
                        {item.badge}
                      </span>
                    )}
                  </Link>
                ) : (
                  <div>
                    <div className="flex items-center gap-3 px-3 py-2 text-gray-400 text-sm font-medium">
                      <item.icon className="w-5 h-5" />
                      <span className="flex-1">{item.name}</span>
                    </div>
                    {item.subItems && (
                      <div className="ml-8 mt-1 space-y-1">
                        {item.subItems.map((subItem) => (
                          <Link
                            key={subItem.path}
                            to={subItem.path}
                            className={`flex items-center gap-3 px-3 py-2 rounded-lg text-sm transition-colors ${
                              isActive(subItem.path)
                                ? "bg-blue-500 text-white"
                                : "text-gray-300 hover:bg-gray-800"
                            }`}
                          >
                            <span className="flex-1">{subItem.name}</span>
                            {subItem.badge && (
                              <span className="bg-gray-700 text-xs px-2 py-0.5 rounded-full">
                                {subItem.badge}
                              </span>
                            )}
                          </Link>
                        ))}
                      </div>
                    )}
                  </div>
                )}
              </div>
            ))}
          </div>
        </nav>

        {/* Footer */}
        <div className="p-4 border-t border-gray-800">
          <div className="flex items-center gap-2 text-sm text-gray-400">
            <div className="w-2 h-2 bg-green-500 rounded-full"></div>
            <span>Online</span>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Top Bar */}
        <div className="bg-white border-b border-gray-200 px-6 py-4">
          <div className="flex items-center justify-between">
            <div>
              <Link to="/" className="text-sm text-gray-500 hover:text-gray-700">
                ← Back to Home
              </Link>
            </div>
            <div className="flex items-center gap-4">
              <button className="relative p-2 text-gray-400 hover:text-gray-600">
                <Bell className="w-5 h-5" />
                <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full"></span>
              </button>
            </div>
          </div>
        </div>

        {/* Page Content */}
        <div className="flex-1 overflow-auto">
          <Outlet />
        </div>
      </div>
    </div>
  );
}
