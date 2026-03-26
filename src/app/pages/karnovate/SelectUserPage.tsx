import { Users, UserPlus, Upload, Download, SlidersHorizontal, Search } from "lucide-react";
import { Badge } from "../../components/ui/badge";
import { Button } from "../../components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "../../components/ui/avatar";
import { Link, useNavigate } from "react-router";
import { useState } from "react";

export function SelectUserPage() {
  const navigate = useNavigate();
  const [selectedTab, setSelectedTab] = useState("all");

  const users = [
    {
      id: "1",
      name: "Sarah Johnson",
      email: "sarah.johnson@company.com",
      avatar: "https://i.pravatar.cc/150?img=1",
      status: "Active",
      statusColor: "bg-green-100 text-green-700",
      role: "Manager",
      roleColor: "bg-purple-100 text-purple-700",
      department: "Product Development",
      lastLogin: "2 hours ago",
      products: "Analytics Pro, CRM",
    },
    {
      id: "2",
      name: "Michael Chen",
      email: "michael.chen@company.com",
      avatar: "https://i.pravatar.cc/150?img=2",
      status: "Active",
      statusColor: "bg-green-100 text-green-700",
      role: "Admin",
      roleColor: "bg-red-100 text-red-700",
      department: "Engineering",
      lastLogin: "30 minutes ago",
      products: "All Products",
    },
    {
      id: "3",
      name: "Emily Rodriguez",
      email: "emily.rodriguez@company.com",
      avatar: "https://i.pravatar.cc/150?img=3",
      status: "Pending",
      statusColor: "bg-yellow-100 text-yellow-700",
      role: "User",
      roleColor: "bg-blue-100 text-blue-700",
      department: "Marketing",
      lastLogin: "Never",
      products: "CRM Suite",
    },
    {
      id: "4",
      name: "David Kim",
      email: "d.kim@company.com",
      avatar: "https://i.pravatar.cc/150?img=4",
      status: "Active",
      statusColor: "bg-green-100 text-green-700",
      role: "Manager",
      roleColor: "bg-purple-100 text-purple-700",
      department: "Sales",
      lastLogin: "1 day ago",
      products: "CRM Suite, Reports",
    },
    {
      id: "5",
      name: "Lisa Wang",
      email: "lisa.wang@company.com",
      avatar: "https://i.pravatar.cc/150?img=5",
      status: "Inactive",
      statusColor: "bg-gray-100 text-gray-700",
      role: "User",
      roleColor: "bg-blue-100 text-blue-700",
      department: "HR",
      lastLogin: "3 weeks ago",
      products: "HR Portal",
    },
    {
      id: "6",
      name: "James Wilson",
      email: "james.wilson@company.com",
      avatar: "https://i.pravatar.cc/150?img=6",
      status: "Active",
      statusColor: "bg-green-100 text-green-700",
      role: "User",
      roleColor: "bg-blue-100 text-blue-700",
      department: "Engineering",
      lastLogin: "5 hours ago",
      products: "Analytics Pro",
    },
  ];

  const quickActions = [
    {
      icon: UserPlus,
      iconBg: "bg-blue-100",
      iconColor: "text-blue-600",
      title: "Add New User",
      description: "Create account",
      action: () => navigate("/karnovate/create-new-user-single"),
    },
    {
      icon: Upload,
      iconBg: "bg-green-100",
      iconColor: "text-green-600",
      title: "Bulk Import",
      description: "Upload CSV",
      action: () => {},
    },
    {
      icon: Download,
      iconBg: "bg-purple-100",
      iconColor: "text-purple-600",
      title: "Export Users",
      description: "Download list",
      action: () => {},
    },
    {
      icon: SlidersHorizontal,
      iconBg: "bg-orange-100",
      iconColor: "text-orange-600",
      title: "Advanced Filter",
      description: "Custom search",
      action: () => {},
    },
  ];

  const tabs = [
    { id: "all", label: "All Users" },
    { id: "active", label: "Active" },
    { id: "inactive", label: "Inactive" },
    { id: "pending", label: "Pending" },
    { id: "recent", label: "Recently Added" },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b border-gray-200 px-8 py-6">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Select User</h1>
            <nav className="flex items-center gap-2 text-sm text-gray-500 mt-2">
              <Link to="/karnovate" className="text-blue-600 hover:text-blue-700">Home</Link>
              <span>/</span>
              <Link to="/karnovate/iam" className="text-blue-600 hover:text-blue-700">IAM</Link>
              <span>/</span>
              <Link to="/karnovate/users" className="text-blue-600 hover:text-blue-700">Users</Link>
              <span>/</span>
              <span className="text-gray-900">Select</span>
            </nav>
          </div>
          <div className="flex items-center gap-3">
            <div className="relative">
              <div className="absolute -top-1 -right-1 w-5 h-5 bg-red-500 rounded-full flex items-center justify-center">
                <span className="text-white text-xs font-semibold">3</span>
              </div>
              <Button variant="outline" size="icon" className="w-10 h-10">
                <span className="text-xl">🔔</span>
              </Button>
            </div>
            <Button className="bg-blue-600 hover:bg-blue-700 text-white">
              ← Back to Users
            </Button>
          </div>
        </div>
      </div>

      <div className="max-w-6xl mx-auto p-8">
        {/* Page Header */}
        <div className="bg-blue-50 border border-blue-200 rounded-xl p-6 mb-6">
          <div className="flex items-center gap-3 mb-2">
            <div className="bg-blue-600 p-2 rounded-lg">
              <Users className="w-6 h-6 text-white" />
            </div>
            <div>
              <h2 className="text-xl font-bold text-gray-900">Select User to Manage</h2>
              <p className="text-gray-600">Choose a user from the list below or search to find specific users</p>
            </div>
          </div>
        </div>

        {/* Search and Filters */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-4 mb-6">
          <div className="flex items-center gap-4">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
              <input
                type="text"
                placeholder="Search by name, email, or department..."
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>
            <Button variant="outline">All Departments</Button>
            <Button variant="outline">All Roles</Button>
          </div>
        </div>

        {/* Tabs */}
        <div className="bg-white rounded-t-xl shadow-sm border border-gray-200 border-b-0">
          <div className="flex items-center gap-2 px-6">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setSelectedTab(tab.id)}
                className={`px-4 py-3 font-medium text-sm border-b-2 transition-colors ${
                  selectedTab === tab.id
                    ? "border-blue-600 text-blue-600 bg-blue-50"
                    : "border-transparent text-gray-600 hover:text-gray-900 hover:bg-gray-50"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* Users Grid */}
        <div className="bg-white rounded-b-xl shadow-sm border border-gray-200 p-6 mb-6">
          <div className="grid grid-cols-3 gap-6 mb-6">
            {users.map((user) => (
              <button
                key={user.id}
                onClick={() => navigate(`/karnovate/user-profile-page`)}
                className="border border-gray-200 rounded-xl p-5 text-left hover:shadow-lg hover:border-blue-300 transition-all group"
              >
                <div className="flex items-start gap-3 mb-3">
                  <Avatar className="w-16 h-16 border-2 border-white shadow-sm group-hover:scale-110 transition-transform">
                    <AvatarImage src={user.avatar} />
                    <AvatarFallback>{user.name.charAt(0)}</AvatarFallback>
                  </Avatar>
                  <div className="flex-1 min-w-0">
                    <h3 className="font-bold text-gray-900 truncate group-hover:text-blue-600 transition-colors">
                      {user.name}
                    </h3>
                    <p className="text-xs text-gray-600 truncate">{user.email}</p>
                    <div className="flex items-center gap-1 mt-1">
                      <Badge className={user.statusColor} text className="text-xs">{user.status}</Badge>
                      <Badge className={user.roleColor} className="text-xs">{user.role}</Badge>
                    </div>
                  </div>
                </div>

                <div className="space-y-2 text-xs">
                  <div className="flex justify-between">
                    <span className="text-gray-500">Department:</span>
                    <span className="font-medium text-gray-900">{user.department}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-500">Last Login:</span>
                    <span className="font-medium text-gray-900">{user.lastLogin}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-500">Products:</span>
                    <span className="font-medium text-gray-900 truncate ml-2">{user.products}</span>
                  </div>
                </div>
              </button>
            ))}
          </div>

          {/* Pagination */}
          <div className="flex items-center justify-between pt-4 border-t border-gray-200">
            <p className="text-sm text-gray-600">Showing 1-6 of 247 users</p>
            <div className="flex items-center gap-2">
              <Button variant="outline" size="sm">← Previous</Button>
              <Button variant="outline" size="sm" className="bg-blue-600 text-white">1</Button>
              <Button variant="outline" size="sm">2</Button>
              <Button variant="outline" size="sm">3</Button>
              <span className="text-sm text-gray-500">...</span>
              <Button variant="outline" size="sm">41</Button>
              <Button variant="outline" size="sm">Next →</Button>
            </div>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <h3 className="font-semibold text-gray-900 mb-4">Quick Actions</h3>
          <div className="grid grid-cols-4 gap-4">
            {quickActions.map((action, index) => {
              const Icon = action.icon;
              return (
                <button
                  key={index}
                  onClick={action.action}
                  className="flex items-center gap-3 p-4 border border-gray-200 rounded-lg hover:border-blue-300 hover:shadow-md transition-all group"
                >
                  <div className={`${action.iconBg} p-3 rounded-lg group-hover:scale-110 transition-transform`}>
                    <Icon className={`w-5 h-5 ${action.iconColor}`} />
                  </div>
                  <div className="text-left">
                    <p className="font-medium text-gray-900 text-sm">{action.title}</p>
                    <p className="text-xs text-gray-600">{action.description}</p>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Footer */}
        <div className="mt-6 pt-6 border-t border-gray-200 flex items-center justify-between text-sm text-gray-600">
          <p>© 2024 Karnovate Enterprise Suite. All rights reserved.</p>
          <div className="flex items-center gap-4">
            <Link to="/privacy" className="hover:text-gray-900">Privacy Policy</Link>
            <Link to="/terms" className="hover:text-gray-900">Terms of Service</Link>
            <Link to="/support" className="hover:text-gray-900">Support</Link>
          </div>
        </div>
      </div>
    </div>
  );
}
