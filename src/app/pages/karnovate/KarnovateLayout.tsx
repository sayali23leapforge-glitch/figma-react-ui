import { Outlet, Link, useLocation } from "react-router";
import { useState } from "react";
import { 
  LayoutDashboard, 
  Users, 
  Shield, 
  UserPlus,
  Calendar,
  Clock,
  DollarSign,
  BarChart3,
  Settings,
  HelpCircle,
  FileText,
  Bell,
  Home,
  ChevronDown,
  ChevronRight,
  Briefcase,
  Lock,
  Key,
  AlertCircle
} from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "../../components/ui/avatar";

export function KarnovateLayout() {
  const location = useLocation();
  const [expandedSections, setExpandedSections] = useState<string[]>(["roles"]);
  
  const toggleSection = (section: string) => {
    setExpandedSections(prev => 
      prev.includes(section) 
        ? prev.filter(s => s !== section)
        : [...prev, section]
    );
  };
  
  const navigation = [
    { 
      section: "IAM Admin",
      items: [
        { name: "Dashboard", path: "/karnovate", icon: LayoutDashboard, badge: 17, exact: true },
      ]
    },
    {
      section: "CORE MANAGEMENT",
      items: [
        { name: "Tenants", path: "/karnovate/tenants", icon: Briefcase, badge: 8 },
        { name: "Users", path: "/karnovate/users", icon: Users, badge: 247 },
        { 
          name: "Roles & Permissions", 
          path: "/karnovate/roles", 
          icon: Shield,
          expandable: true,
          expanded: expandedSections.includes("roles"),
          subItems: [
            { name: "Role Management", path: "/karnovate/role-management" },
            { name: "Permission Matrix", path: "/karnovate/permission-matrix" },
            { name: "Access Policies", path: "/karnovate/access-policies" },
          ]
        },
        { name: "Products & Apps", path: "/karnovate/apps", icon: Briefcase },
      ]
    },
    {
      section: "SECURITY",
      items: [
        { name: "Security Policies", path: "/karnovate/security-alerts-page", icon: Shield, badge: "🔥" },
        { name: "Sessions & Tokens", path: "/karnovate/session-management", icon: Key },
        { name: "Audit Logs", path: "/karnovate/audit-log-detail-view", icon: FileText, badge: 5 },
      ]
    },
    {
      section: "ANALYTICS",
      items: [
        { name: "Reports", path: "/karnovate/reports-analytics", icon: BarChart3 },
        { name: "Alerts", path: "/karnovate/security-alerts-page", icon: Bell, badge: 3 },
      ]
    },
  ];

  const hrNavigation = [
    { name: "Employee Directory", path: "/karnovate/employees", icon: Users, badge: "247" },
    { name: "Onboarding", path: "/karnovate/onboarding", icon: UserPlus, badge: "5" },
    { name: "Attendance", path: "/karnovate/attendance", icon: Calendar },
    { name: "Leave Management", path: "/karnovate/leave", icon: Calendar, badge: "12" },
    { name: "Pending Approval", path: "/karnovate/pending", icon: Clock, badge: "23" },
    { name: "Payroll", path: "/karnovate/payroll", icon: DollarSign },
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
            <div className="w-10 h-10 bg-orange-500 rounded-lg flex items-center justify-center">
              <Home className="w-6 h-6" />
            </div>
            <div>
              <h1 className="font-bold text-lg">Karnovate</h1>
              <p className="text-xs text-gray-400">Enterprise Suite</p>
            </div>
          </div>
        </div>

        {/* Environment Badge */}
        <div className="px-4 py-2 bg-green-900/30 border-b border-gray-800">
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 bg-green-500 rounded-full"></div>
            <span className="text-xs text-green-400">Production</span>
          </div>
        </div>

        {/* User Profile */}
        <div className="p-4 border-b border-gray-800">
          <div className="flex items-center gap-3">
            <Avatar>
              <AvatarImage src="https://i.pravatar.cc/150?img=7" />
              <AvatarFallback>MC</AvatarFallback>
            </Avatar>
            <div className="flex-1">
              <p className="text-sm font-medium">Michael Chen</p>
              <p className="text-xs text-gray-400">HR Manager</p>
            </div>
            <ChevronDown className="w-4 h-4 text-gray-400" />
          </div>
        </div>

        {/* Navigation */}
        <nav className="flex-1 p-4 overflow-y-auto">
          <div className="space-y-6">
            {navigation.map((group) => (
              <div key={group.section}>
                <p className="text-xs font-medium text-gray-400 mb-2 uppercase">
                  {group.section}
                </p>
                <div className="space-y-1">
                  {group.items.map((item) => (
                    <div key={item.path}>
                      {item.expandable ? (
                        <>
                          <button
                            onClick={() => toggleSection("roles")}
                            className={`w-full flex items-center gap-3 px-3 py-2 rounded-lg transition-colors ${
                              isActive(item.path)
                                ? "bg-orange-500 text-white"
                                : "text-gray-300 hover:bg-gray-800"
                            }`}
                          >
                            <item.icon className="w-5 h-5" />
                            <span className="flex-1 text-sm text-left">{item.name}</span>
                            {item.expanded ? (
                              <ChevronDown className="w-4 h-4" />
                            ) : (
                              <ChevronRight className="w-4 h-4" />
                            )}
                          </button>
                          {item.expanded && item.subItems && (
                            <div className="ml-8 mt-1 space-y-1">
                              {item.subItems.map((subItem) => (
                                <Link
                                  key={subItem.path}
                                  to={subItem.path}
                                  className={`block px-3 py-1.5 rounded-lg text-sm transition-colors ${
                                    isActive(subItem.path)
                                      ? "bg-gray-700 text-white"
                                      : "text-gray-400 hover:bg-gray-800 hover:text-gray-200"
                                  }`}
                                >
                                  {subItem.name}
                                </Link>
                              ))}
                            </div>
                          )}
                        </>
                      ) : (
                        <Link
                          to={item.path}
                          className={`flex items-center gap-3 px-3 py-2 rounded-lg transition-colors ${
                            isActive(item.path, item.exact)
                              ? "bg-orange-500 text-white"
                              : "text-gray-300 hover:bg-gray-800"
                          }`}
                        >
                          <item.icon className="w-5 h-5" />
                          <span className="flex-1 text-sm">{item.name}</span>
                          {item.badge && (
                            <span className="bg-gray-700 text-xs px-2 py-0.5 rounded-full">
                              {item.badge}
                            </span>
                          )}
                        </Link>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </nav>

        {/* Footer */}
        <div className="p-4 border-t border-gray-800 space-y-1">
          <Link
            to="/karnovate/help"
            className="flex items-center gap-3 px-3 py-2 rounded-lg text-gray-300 hover:bg-gray-800 transition-colors"
          >
            <HelpCircle className="w-5 h-5" />
            <span className="text-sm">Help Center</span>
          </Link>
          <Link
            to="/karnovate/settings"
            className="flex items-center gap-3 px-3 py-2 rounded-lg text-gray-300 hover:bg-gray-800 transition-colors"
          >
            <Settings className="w-5 h-5" />
            <span className="text-sm">Advanced Settings</span>
          </Link>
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
              <span className="text-sm text-gray-600">Active Session</span>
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