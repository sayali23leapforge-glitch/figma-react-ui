import { Crown, Users, Shield, User, Search, Filter } from "lucide-react";
import { Badge } from "../../components/ui/badge";
import { Button } from "../../components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "../../components/ui/avatar";
import { Link } from "react-router";

export function RolesSystemList() {
  const roles = [
    {
      id: "super-admin",
      name: "Super Admin",
      type: "Full system access",
      icon: Crown,
      iconBg: "bg-red-100",
      iconColor: "text-red-600",
      badge: "System",
      badgeColor: "bg-red-100 text-red-700",
      description: "Complete administrative control over all system features and user management",
      users: [
        "https://i.pravatar.cc/150?img=1",
        "https://i.pravatar.cc/150?img=2",
      ],
      userCount: 2,
      permissions: "All",
      permissionsBadge: "bg-red-100 text-red-700",
      status: "Active",
      statusColor: "bg-green-100 text-green-700",
    },
    {
      id: "admin",
      name: "Admin",
      type: "Administrative access",
      icon: Shield,
      iconBg: "bg-blue-100",
      iconColor: "text-blue-600",
      badge: "System",
      badgeColor: "bg-blue-100 text-blue-700",
      description: "Administrative privileges with some restrictions on critical system settings",
      users: [
        "https://i.pravatar.cc/150?img=3",
        "https://i.pravatar.cc/150?img=4",
        "https://i.pravatar.cc/150?img=5",
        "https://i.pravatar.cc/150?img=6",
        "https://i.pravatar.cc/150?img=7",
      ],
      userCount: 5,
      moreUsers: "+2",
      permissions: "High Level",
      permissionsBadge: "bg-blue-100 text-blue-700",
      status: "Active",
      statusColor: "bg-green-100 text-green-700",
    },
    {
      id: "manager",
      name: "Manager",
      type: "Team management",
      icon: Users,
      iconBg: "bg-purple-100",
      iconColor: "text-purple-600",
      badge: "Custom",
      badgeColor: "bg-purple-100 text-purple-700",
      description: "Manage team members, assign tasks, and access departmental resources",
      users: [
        "https://i.pravatar.cc/150?img=8",
        "https://i.pravatar.cc/150?img=9",
        "https://i.pravatar.cc/150?img=10",
        "https://i.pravatar.cc/150?img=11",
        "https://i.pravatar.cc/150?img=12",
      ],
      userCount: 12,
      moreUsers: "+12",
      permissions: "Medium Level",
      permissionsBadge: "bg-purple-100 text-purple-700",
      status: "Active",
      statusColor: "bg-green-100 text-green-700",
    },
    {
      id: "employee",
      name: "Employee",
      type: "Standard user",
      icon: User,
      iconBg: "bg-green-100",
      iconColor: "text-green-600",
      badge: "System",
      badgeColor: "bg-green-100 text-green-700",
      description: "Basic access to company resources and personal workspace features",
      users: [
        "https://i.pravatar.cc/150?img=13",
        "https://i.pravatar.cc/150?img=14",
        "https://i.pravatar.cc/150?img=15",
        "https://i.pravatar.cc/150?img=16",
        "https://i.pravatar.cc/150?img=17",
      ],
      userCount: 186,
      moreUsers: "+189",
      permissions: "Basic",
      permissionsBadge: "bg-green-100 text-green-700",
      status: "Active",
      statusColor: "bg-green-100 text-green-700",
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

      <div className="max-w-5xl mx-auto p-8">
        {/* Page Info */}
        <div className="mb-6">
          <h2 className="text-xl font-semibold text-gray-900 mb-2">System Roles</h2>
          <p className="text-gray-600">Manage user roles and their associated permissions</p>
        </div>

        {/* Search */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-4 mb-6">
          <div className="flex items-center gap-4">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
              <input
                type="text"
                placeholder="Search roles..."
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>
            <Button variant="outline">
              <Filter className="w-4 h-4 mr-2" />
              Filter
            </Button>
          </div>
        </div>

        {/* Roles List */}
        <div className="space-y-4">
          {roles.map((role) => {
            const Icon = role.icon;
            return (
              <Link
                key={role.id}
                to={`/karnovate/roles/${role.id}`}
                className="block bg-white rounded-xl shadow-sm border border-gray-200 p-6 hover:shadow-md hover:border-blue-300 transition-all"
              >
                <div className="flex items-start gap-4">
                  <div className={`${role.iconBg} p-4 rounded-xl flex-shrink-0`}>
                    <Icon className={`w-8 h-8 ${role.iconColor}`} />
                  </div>

                  <div className="flex-1">
                    <div className="flex items-start justify-between mb-2">
                      <div>
                        <div className="flex items-center gap-2 mb-1">
                          <h3 className="text-xl font-bold text-gray-900">{role.name}</h3>
                          <Badge className={role.badgeColor}>{role.badge}</Badge>
                        </div>
                        <p className="text-sm text-gray-600">{role.type}</p>
                      </div>
                      <Badge className={role.statusColor}>{role.status}</Badge>
                    </div>

                    <p className="text-gray-700 mb-4">{role.description}</p>

                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-6">
                        <div className="flex items-center gap-2">
                          <div className="flex -space-x-2">
                            {role.users.map((avatar, index) => (
                              <Avatar key={index} className="w-8 h-8 border-2 border-white">
                                <AvatarImage src={avatar} />
                                <AvatarFallback>U</AvatarFallback>
                              </Avatar>
                            ))}
                            {role.moreUsers && (
                              <div className="w-8 h-8 bg-gray-200 rounded-full border-2 border-white flex items-center justify-center">
                                <span className="text-xs font-semibold text-gray-600">{role.moreUsers}</span>
                              </div>
                            )}
                          </div>
                          <span className="text-sm text-gray-600">{role.userCount} users</span>
                        </div>

                        <div>
                          <Badge className={role.permissionsBadge}>{role.permissions}</Badge>
                        </div>
                      </div>

                      <div className="flex gap-2">
                        <Button variant="ghost" size="sm">
                          👁️ View
                        </Button>
                        <Button variant="ghost" size="sm">
                          ✏️ Edit
                        </Button>
                      </div>
                    </div>
                  </div>
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </div>
  );
}
