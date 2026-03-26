import { Crown, Users, Shield, User, Key, Building2, Search, Filter, Eye, Edit, MoreHorizontal } from "lucide-react";
import { Badge } from "../../components/ui/badge";
import { Button } from "../../components/ui/button";
import { Checkbox } from "../../components/ui/checkbox";
import { Avatar, AvatarFallback, AvatarImage } from "../../components/ui/avatar";
import { Link } from "react-router";

export function RolesPermissionsTable() {
  const stats = [
    { label: "Total Roles", value: "156", icon: Shield, color: "text-blue-600", bg: "bg-blue-50", badge: "Active", badgeColor: "bg-blue-100 text-blue-700" },
    { label: "Permissions", value: "892", icon: Key, color: "text-purple-600", bg: "bg-purple-50", badge: "+24", badgeColor: "bg-purple-100 text-purple-700" },
    { label: "Assigned Users", value: "1,247", icon: Users, color: "text-green-600", bg: "bg-green-50", badge: "+12%", badgeColor: "bg-green-100 text-green-700" },
    { label: "Active Tenants", value: "24", icon: Building2, color: "text-orange-600", bg: "bg-orange-50", badge: "8", badgeColor: "bg-orange-100 text-orange-700" },
  ];

  const roles = [
    {
      id: "super-admin",
      name: "Super Admin",
      description: "Full system access",
      icon: Crown,
      iconBg: "bg-red-100",
      iconColor: "text-red-600",
      type: "System",
      typeBadge: "bg-red-100 text-red-700",
      permissions: "All (892)",
      users: [
        "https://i.pravatar.cc/150?img=1",
        "https://i.pravatar.cc/150?img=2",
      ],
      userCount: 2,
      tenant: "Global",
      status: "Active",
      statusColor: "bg-green-100 text-green-700",
    },
    {
      id: "tenant-admin",
      name: "Tenant Admin",
      description: "Manage tenant resources",
      icon: Building2,
      iconBg: "bg-blue-100",
      iconColor: "text-blue-600",
      type: "Tenant",
      typeBadge: "bg-blue-100 text-blue-700",
      permissions: "156 permissions",
      users: [
        "https://i.pravatar.cc/150?img=3",
        "https://i.pravatar.cc/150?img=4",
      ],
      userCount: 16,
      moreUsers: "+16",
      tenant: "Acme Corp",
      status: "Active",
      statusColor: "bg-green-100 text-green-700",
    },
    {
      id: "developer",
      name: "Developer",
      description: "API and integration access",
      icon: Shield,
      iconBg: "bg-green-100",
      iconColor: "text-green-600",
      type: "Custom",
      typeBadge: "bg-green-100 text-green-700",
      permissions: "89 permissions",
      users: [
        "https://i.pravatar.cc/150?img=5",
        "https://i.pravatar.cc/150?img=6",
        "https://i.pravatar.cc/150?img=7",
      ],
      userCount: 45,
      moreUsers: "+45",
      tenant: "Tech Solutions",
      status: "Active",
      statusColor: "bg-green-100 text-green-700",
    },
    {
      id: "manager",
      name: "Manager",
      description: "Team management access",
      icon: Users,
      iconBg: "bg-purple-100",
      iconColor: "text-purple-600",
      type: "Custom",
      typeBadge: "bg-purple-100 text-purple-700",
      permissions: "67 permissions",
      users: [
        "https://i.pravatar.cc/150?img=8",
      ],
      userCount: 12,
      moreUsers: "+12",
      tenant: "Global Systems",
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
            <h1 className="text-3xl font-bold text-gray-900">Roles & Permissions</h1>
            <nav className="flex items-center gap-2 text-sm text-gray-500 mt-2">
              <Link to="/karnovate" className="hover:text-gray-700">Home</Link>
              <span>/</span>
              <Link to="/karnovate/iam" className="hover:text-gray-700">IAM</Link>
              <span>/</span>
              <span className="text-gray-900">Roles</span>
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
            <Button className="bg-orange-500 hover:bg-orange-600 text-white">
              + New Role
            </Button>
          </div>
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
                  <div className="bg-white p-3 rounded-lg">
                    <Icon className={`w-6 h-6 ${stat.color}`} />
                  </div>
                  <Badge className={stat.badgeColor}>{stat.badge}</Badge>
                </div>
                <h3 className="text-3xl font-bold text-gray-900 mb-1">{stat.value}</h3>
                <p className="text-sm text-gray-600">{stat.label}</p>
              </div>
            );
          })}
        </div>

        {/* Search & Filters */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-4 mb-6">
          <div className="flex items-center gap-4">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
              <input
                type="text"
                placeholder="Search roles by name, description..."
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>
            <Button variant="outline">All Tenants</Button>
            <Button variant="outline">All Status</Button>
            <Button variant="outline">
              <Filter className="w-4 h-4 mr-2" />
              More Filters
            </Button>
          </div>
        </div>

        {/* Roles Table */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50 border-b border-gray-200">
                <tr>
                  <th className="px-6 py-4 text-left">
                    <Checkbox />
                  </th>
                  <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Role Name
                  </th>
                  <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Type
                  </th>
                  <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Permissions
                  </th>
                  <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Users
                  </th>
                  <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Tenant
                  </th>
                  <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Status
                  </th>
                  <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {roles.map((role) => {
                  const Icon = role.icon;
                  return (
                    <tr key={role.id} className="hover:bg-gray-50">
                      <td className="px-6 py-4">
                        <Checkbox />
                      </td>
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-3">
                          <div className={`${role.iconBg} p-2 rounded-lg`}>
                            <Icon className={`w-5 h-5 ${role.iconColor}`} />
                          </div>
                          <div>
                            <p className="font-medium text-gray-900">{role.name}</p>
                            <p className="text-sm text-gray-600">{role.description}</p>
                          </div>
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <Badge className={role.typeBadge}>{role.type}</Badge>
                      </td>
                      <td className="px-6 py-4 text-sm text-gray-900">{role.permissions}</td>
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-2">
                          <div className="flex -space-x-2">
                            {role.users.map((avatar, index) => (
                              <Avatar key={index} className="w-6 h-6 border-2 border-white">
                                <AvatarImage src={avatar} />
                                <AvatarFallback>U</AvatarFallback>
                              </Avatar>
                            ))}
                            {role.moreUsers && (
                              <div className="w-6 h-6 bg-gray-200 rounded-full border-2 border-white flex items-center justify-center">
                                <span className="text-xs font-semibold text-gray-600">{role.moreUsers}</span>
                              </div>
                            )}
                          </div>
                        </div>
                      </td>
                      <td className="px-6 py-4 text-sm text-gray-900">{role.tenant}</td>
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-1">
                          <div className={`w-2 h-2 rounded-full ${
                            role.status === "Active" ? "bg-green-500" : "bg-yellow-500"
                          }`} />
                          <Badge className={role.statusColor}>{role.status}</Badge>
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-2">
                          <Button variant="ghost" size="icon" className="w-8 h-8">
                            <Eye className="w-4 h-4 text-gray-600" />
                          </Button>
                          <Button variant="ghost" size="icon" className="w-8 h-8">
                            <Edit className="w-4 h-4 text-gray-600" />
                          </Button>
                          <Button variant="ghost" size="icon" className="w-8 h-8">
                            <MoreHorizontal className="w-4 h-4 text-gray-600" />
                          </Button>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>

          {/* Pagination */}
          <div className="px-6 py-4 bg-gray-50 border-t border-gray-200">
            <div className="flex items-center justify-between">
              <p className="text-sm text-gray-600">Showing 1-4 of 156 roles</p>
              <div className="flex items-center gap-2">
                <Button variant="outline" size="sm">←</Button>
                <Button variant="outline" size="sm" className="bg-blue-600 text-white">1</Button>
                <Button variant="outline" size="sm">2</Button>
                <Button variant="outline" size="sm">3</Button>
                <span className="text-sm text-gray-600">...</span>
                <Button variant="outline" size="sm">39</Button>
                <Button variant="outline" size="sm">→</Button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
