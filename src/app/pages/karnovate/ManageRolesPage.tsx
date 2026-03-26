import { Shield, Users, Key, AlertCircle, Search, Settings, Download, Eye, Edit, Trash2 } from "lucide-react";
import { Badge } from "../../components/ui/badge";
import { Button } from "../../components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "../../components/ui/avatar";
import { Link } from "react-router";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "../../components/ui/dropdown-menu";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../../components/ui/select";

export function ManageRolesPage() {
  const stats = [
    { 
      label: "Total Roles", 
      value: "156", 
      icon: Shield, 
      badge: "Active",
      badgeColor: "bg-green-100 text-green-700",
      color: "text-blue-600", 
      bg: "bg-blue-50",
      iconBg: "bg-blue-100"
    },
    { 
      label: "Assigned Users", 
      value: "1,247",
      change: "+12",
      icon: Users, 
      color: "text-purple-600", 
      bg: "bg-purple-50",
      iconBg: "bg-purple-100"
    },
    { 
      label: "Custom Roles", 
      value: "42", 
      icon: Key, 
      badge: "Custom",
      badgeColor: "bg-yellow-100 text-yellow-700",
      color: "text-orange-600", 
      bg: "bg-orange-50",
      iconBg: "bg-orange-100"
    },
    { 
      label: "Pending Reviews", 
      value: "8", 
      icon: AlertCircle, 
      badge: "Review",
      badgeColor: "bg-red-100 text-red-700",
      color: "text-red-600", 
      bg: "bg-red-50",
      iconBg: "bg-red-100"
    },
  ];

  const roles = [
    {
      id: 1,
      name: "Super Admin",
      description: "Full system access",
      icon: "👑",
      iconBg: "bg-red-100",
      type: "System",
      typeColor: "bg-red-100 text-red-700",
      category: "All",
      categoryColor: "bg-gray-100 text-gray-700",
      permissions: "247 permissions",
      users: 3,
      userAvatars: [
        "https://i.pravatar.cc/150?img=15",
        "https://i.pravatar.cc/150?img=16",
        "https://i.pravatar.cc/150?img=17",
      ],
      created: "System Default",
      status: "Active",
      statusColor: "bg-green-100 text-green-700",
    },
    {
      id: 2,
      name: "Tenant Admin",
      description: "Tenant-level administration",
      icon: "👤",
      iconBg: "bg-blue-100",
      type: "System",
      typeColor: "bg-blue-100 text-blue-700",
      category: "Admin",
      categoryColor: "bg-blue-100 text-blue-700",
      permissions: "156 permissions",
      users: 24,
      userAvatars: [
        "https://i.pravatar.cc/150?img=1",
        "https://i.pravatar.cc/150?img=2",
      ],
      moreUsers: "+22",
      created: "System Default",
      status: "Active",
      statusColor: "bg-green-100 text-green-700",
    },
    {
      id: 3,
      name: "User Manager",
      description: "User management capabilities",
      icon: "👥",
      iconBg: "bg-green-100",
      type: "Custom",
      typeColor: "bg-purple-100 text-purple-700",
      category: "Users",
      categoryColor: "bg-green-100 text-green-700",
      permissions: "42 permissions",
      users: 89,
      userAvatars: [
        "https://i.pravatar.cc/150?img=3",
        "https://i.pravatar.cc/150?img=4",
        "https://i.pravatar.cc/150?img=5",
      ],
      moreUsers: "+87",
      created: "Jan 15, 2024",
      status: "Active",
      statusColor: "bg-green-100 text-green-700",
    },
    {
      id: 4,
      name: "Viewer",
      description: "Read-only access",
      icon: "👁️",
      iconBg: "bg-yellow-100",
      type: "System",
      typeColor: "bg-blue-100 text-blue-700",
      category: "Read",
      categoryColor: "bg-yellow-100 text-yellow-700",
      permissions: "18 permissions",
      users: 342,
      userAvatars: [
        "https://i.pravatar.cc/150?img=6",
        "https://i.pravatar.cc/150?img=7",
        "https://i.pravatar.cc/150?img=8",
      ],
      moreUsers: "+340",
      created: "System Default",
      status: "Active",
      statusColor: "bg-green-100 text-green-700",
    },
    {
      id: 5,
      name: "Billing Manager",
      description: "Financial operations",
      icon: "💳",
      iconBg: "bg-orange-100",
      type: "Custom",
      typeColor: "bg-purple-100 text-purple-700",
      category: "Billing",
      categoryColor: "bg-orange-100 text-orange-700",
      permissions: "28 permissions",
      users: 12,
      userAvatars: [
        "https://i.pravatar.cc/150?img=9",
        "https://i.pravatar.cc/150?img=10",
      ],
      moreUsers: "+10",
      created: "Feb 3, 2024",
      status: "Pending",
      statusColor: "bg-yellow-100 text-yellow-700",
    },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b border-gray-200 px-8 py-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Manage Roles</h1>
            <nav className="flex items-center gap-2 text-sm text-gray-500 mt-2">
              <Link to="/karnovate" className="hover:text-gray-700">Home</Link>
              <span>/</span>
              <Link to="/karnovate/iam" className="hover:text-gray-700">IAM</Link>
              <span>/</span>
              <span className="text-gray-900">Manage Roles</span>
            </nav>
          </div>
          <Button className="bg-orange-500 hover:bg-orange-600 text-white">
            + Create Role
          </Button>
        </div>
      </div>

      <div className="p-8">
        {/* Stats Cards */}
        <div className="grid grid-cols-4 gap-6 mb-6">
          {stats.map((stat, index) => {
            const Icon = stat.icon;
            return (
              <div key={index} className={`${stat.bg} rounded-xl shadow-sm border border-gray-200 p-6`}>
                <div className="flex items-start justify-between mb-3">
                  <div className={`${stat.iconBg} p-3 rounded-lg`}>
                    <Icon className={`w-6 h-6 ${stat.color}`} />
                  </div>
                  {stat.badge && (
                    <Badge className={stat.badgeColor}>{stat.badge}</Badge>
                  )}
                  {stat.change && (
                    <Badge className="bg-blue-100 text-blue-700">{stat.change}</Badge>
                  )}
                </div>
                <h3 className="text-3xl font-bold text-gray-900 mb-1">{stat.value}</h3>
                <p className="text-sm text-gray-600">{stat.label}</p>
              </div>
            );
          })}
        </div>

        {/* Filters & Search */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-4 mb-6">
          <div className="flex items-center gap-4">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
              <input
                type="text"
                placeholder="Search roles..."
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
              />
            </div>
            <Select defaultValue="all-roles">
              <SelectTrigger className="w-[180px]">
                <SelectValue placeholder="All Roles" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all-roles">All Roles</SelectItem>
                <SelectItem value="system">System</SelectItem>
                <SelectItem value="custom">Custom</SelectItem>
              </SelectContent>
            </Select>
            <Select defaultValue="all-permissions">
              <SelectTrigger className="w-[180px]">
                <SelectValue placeholder="All Permissions" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all-permissions">All Permissions</SelectItem>
                <SelectItem value="admin">Admin</SelectItem>
                <SelectItem value="users">Users</SelectItem>
                <SelectItem value="billing">Billing</SelectItem>
              </SelectContent>
            </Select>
            <Button variant="outline" size="icon">
              <Settings className="w-4 h-4" />
            </Button>
          </div>
        </div>

        {/* Roles Table */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
          <div className="px-6 py-4 border-b border-gray-200 flex items-center justify-between">
            <h2 className="text-lg font-semibold text-gray-900">Role Management</h2>
            <div className="flex gap-2">
              <Button variant="outline" size="sm">
                <Download className="w-4 h-4 mr-2" />
                Export
              </Button>
              <Button variant="outline" size="sm">
                <Settings className="w-4 h-4 mr-2" />
                Settings
              </Button>
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50 border-b border-gray-200">
                <tr>
                  <th className="px-6 py-3 text-left">
                    <input type="checkbox" className="rounded border-gray-300" />
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Role Name
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Type
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Permissions
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Users
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Created
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Status
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {roles.map((role) => (
                  <tr key={role.id} className="hover:bg-gray-50 transition-colors">
                    <td className="px-6 py-4">
                      <input type="checkbox" className="rounded border-gray-300" />
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex items-center gap-3">
                        <div className={`w-10 h-10 ${role.iconBg} rounded-lg flex items-center justify-center text-xl`}>
                          {role.icon}
                        </div>
                        <div>
                          <div className="font-medium text-gray-900">{role.name}</div>
                          <div className="text-sm text-gray-500">{role.description}</div>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <Badge className={role.typeColor}>{role.type}</Badge>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex items-center gap-2">
                        <Badge className={role.categoryColor}>{role.category}</Badge>
                        <span className="text-sm text-gray-600">{role.permissions}</span>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex items-center gap-2">
                        <div className="flex -space-x-2">
                          {role.userAvatars.map((avatar, idx) => (
                            <Avatar key={idx} className="w-8 h-8 border-2 border-white">
                              <AvatarImage src={avatar} />
                              <AvatarFallback>U</AvatarFallback>
                            </Avatar>
                          ))}
                        </div>
                        {role.moreUsers && (
                          <span className="text-sm text-gray-600">{role.moreUsers}</span>
                        )}
                        <span className="font-medium text-gray-900">{role.users}</span>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">
                      {role.created}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <Badge className={role.statusColor}>{role.status}</Badge>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex items-center gap-2">
                        <Button variant="ghost" size="icon" className="h-8 w-8">
                          <Eye className="w-4 h-4 text-blue-600" />
                        </Button>
                        <Button variant="ghost" size="icon" className="h-8 w-8">
                          <Edit className="w-4 h-4 text-gray-600" />
                        </Button>
                        <Button variant="ghost" size="icon" className="h-8 w-8">
                          <Trash2 className="w-4 h-4 text-red-600" />
                        </Button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Pagination */}
          <div className="px-6 py-4 border-t border-gray-200 flex items-center justify-between">
            <p className="text-sm text-gray-600">Showing 1-5 of 156 roles</p>
            <div className="flex items-center gap-2">
              <Button variant="outline" size="sm" disabled>Previous</Button>
              <Button variant="default" size="sm" className="bg-blue-600 hover:bg-blue-700">1</Button>
              <Button variant="outline" size="sm">2</Button>
              <Button variant="outline" size="sm">3</Button>
              <span className="text-sm text-gray-600">...</span>
              <Button variant="outline" size="sm">32</Button>
              <Button variant="outline" size="sm">Next</Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
