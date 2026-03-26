import { Crown, Users, Shield, FileText, Download, Copy, Trash2, UserPlus, AlertCircle } from "lucide-react";
import { Badge } from "../../components/ui/badge";
import { Button } from "../../components/ui/button";
import { Progress } from "../../components/ui/progress";
import { Avatar, AvatarFallback, AvatarImage } from "../../components/ui/avatar";
import { Link } from "react-router";

export function SuperAdminRoleDetails() {
  const roleInfo = {
    name: "Super Admin",
    description: "Full system access with all permissions",
    status: "Active",
    type: "System Role",
    usersAssigned: 12,
    permissions: 156,
    created: "Jan 15, 2024",
    lastModified: "Mar 20, 2024",
  };

  const permissions = [
    {
      category: "User Management",
      icon: Users,
      iconBg: "bg-blue-100",
      iconColor: "text-blue-600",
      count: "8 permissions",
      items: [
        { name: "Create Users", enabled: true },
        { name: "Delete Users", enabled: true },
        { name: "Edit Users", enabled: true },
        { name: "View Users", enabled: true },
      ],
    },
    {
      category: "Role Management",
      icon: Shield,
      iconBg: "bg-purple-100",
      iconColor: "text-purple-600",
      count: "6 permissions",
      items: [
        { name: "Create Roles", enabled: true },
        { name: "Delete Roles", enabled: true },
        { name: "Edit Roles", enabled: true },
        { name: "Assign Roles", enabled: true },
      ],
    },
    {
      category: "Tenant Management",
      icon: FileText,
      iconBg: "bg-green-100",
      iconColor: "text-green-600",
      count: "5 permissions",
      items: [
        { name: "Create Tenants", enabled: true },
        { name: "Delete Tenants", enabled: true },
        { name: "Edit Tenants", enabled: true },
        { name: "View Tenants", enabled: true },
      ],
    },
    {
      category: "Security & Audit",
      icon: Shield,
      iconBg: "bg-red-100",
      iconColor: "text-red-600",
      count: "4 permissions",
      items: [
        { name: "View Audit Logs", enabled: true },
        { name: "Security Settings", enabled: true },
        { name: "Manage Policies", enabled: true },
        { name: "System Config", enabled: true },
      ],
    },
  ];

  const assignedUsers = [
    {
      name: "Michael Chen",
      email: "michael.chen@company.com",
      tenant: "Global Admin",
      status: "Active",
      statusColor: "bg-green-100 text-green-700",
      avatar: "https://i.pravatar.cc/150?img=1",
    },
    {
      name: "Sarah Johnson",
      email: "sarah@company.com",
      tenant: "Acme Corp",
      status: "Active",
      statusColor: "bg-green-100 text-green-700",
      avatar: "https://i.pravatar.cc/150?img=2",
    },
    {
      name: "David Martinez",
      email: "d.martinez@company.com",
      tenant: "TechStart Inc",
      status: "Active",
      statusColor: "bg-green-100 text-green-700",
      avatar: "https://i.pravatar.cc/150?img=3",
    },
  ];

  const recentActivity = [
    {
      icon: UserPlus,
      iconBg: "bg-blue-100",
      iconColor: "text-blue-600",
      action: "User assigned",
      description: "Sarah Johnson added",
      time: "2 hours ago",
    },
    {
      icon: Shield,
      iconBg: "bg-green-100",
      iconColor: "text-green-600",
      action: "Permission updated",
      description: "Security settings modified",
      time: "5 hours ago",
    },
    {
      icon: FileText,
      iconBg: "bg-purple-100",
      iconColor: "text-purple-600",
      action: "Role modified",
      description: "Description updated",
      time: "1 day ago",
    },
    {
      icon: AlertCircle,
      iconBg: "bg-orange-100",
      iconColor: "text-orange-600",
      action: "Security audit",
      description: "Permission reviewed",
      time: "3 days ago",
    },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b border-gray-200 px-8 py-6">
        <div className="flex items-center justify-between mb-4">
          <Link to="/karnovate/roles" className="text-gray-600 hover:text-gray-900">
            ← Back
          </Link>
          <div className="flex items-center gap-2">
            <div className="relative">
              <div className="absolute -top-1 -right-1 w-5 h-5 bg-red-500 rounded-full flex items-center justify-center">
                <span className="text-white text-xs font-semibold">3</span>
              </div>
              <Button variant="outline" size="icon" className="w-10 h-10">
                <span className="text-xl">🔔</span>
              </Button>
            </div>
            <Button className="bg-orange-500 hover:bg-orange-600 text-white">
              + Edit Role
            </Button>
          </div>
        </div>

        <div>
          <h1 className="text-3xl font-bold text-gray-900">Role Details</h1>
          <nav className="flex items-center gap-2 text-sm text-gray-500 mt-2">
            <Link to="/karnovate" className="hover:text-gray-700">Home</Link>
            <span>/</span>
            <Link to="/karnovate/roles" className="hover:text-gray-700">Roles</Link>
            <span>/</span>
            <span className="text-gray-900">Super Admin</span>
          </nav>
        </div>
      </div>

      <div className="p-8">
        <div className="grid grid-cols-3 gap-6">
          {/* Main Content */}
          <div className="col-span-2 space-y-6">
            {/* Role Overview */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
              <div className="flex items-start justify-between mb-6">
                <div className="flex items-center gap-4">
                  <div className="bg-purple-600 p-4 rounded-xl">
                    <Crown className="w-10 h-10 text-white" />
                  </div>
                  <div>
                    <h2 className="text-3xl font-bold text-gray-900">{roleInfo.name}</h2>
                    <p className="text-gray-600 mt-1">{roleInfo.description}</p>
                    <div className="flex items-center gap-2 mt-3">
                      <Badge className="bg-green-100 text-green-700">{roleInfo.status}</Badge>
                      <Badge className="bg-blue-100 text-blue-700">{roleInfo.type}</Badge>
                    </div>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-4 gap-6">
                <div className="text-center">
                  <p className="text-3xl font-bold text-gray-900">{roleInfo.usersAssigned}</p>
                  <p className="text-sm text-gray-600 mt-1">Users Assigned</p>
                </div>
                <div className="text-center">
                  <p className="text-3xl font-bold text-gray-900">{roleInfo.permissions}</p>
                  <p className="text-sm text-gray-600 mt-1">Permissions</p>
                </div>
                <div className="text-center">
                  <p className="text-sm font-medium text-gray-900">{roleInfo.created}</p>
                  <p className="text-sm text-gray-600 mt-1">Created</p>
                </div>
                <div className="text-center">
                  <p className="text-sm font-medium text-gray-900">{roleInfo.lastModified}</p>
                  <p className="text-sm text-gray-600 mt-1">Last Modified</p>
                </div>
              </div>
            </div>

            {/* Permissions */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-lg font-semibold text-gray-900">Permissions</h3>
                <Button variant="link" className="text-blue-600">
                  + Add Permission
                </Button>
              </div>

              <div className="grid grid-cols-2 gap-4">
                {permissions.map((permission, index) => {
                  const Icon = permission.icon;
                  return (
                    <div key={index} className="border border-gray-200 rounded-lg p-4 hover:border-blue-300 transition-colors">
                      <div className="flex items-center gap-3 mb-3">
                        <div className={`${permission.iconBg} p-2 rounded-lg`}>
                          <Icon className={`w-5 h-5 ${permission.iconColor}`} />
                        </div>
                        <div className="flex-1">
                          <h4 className="font-medium text-gray-900">{permission.category}</h4>
                          <p className="text-xs text-gray-600">{permission.count}</p>
                        </div>
                      </div>
                      <div className="space-y-2">
                        {permission.items.map((item, idx) => (
                          <div key={idx} className="flex items-center justify-between text-sm">
                            <span className="text-gray-700">{item.name}</span>
                            <div className="w-2 h-2 bg-blue-600 rounded-full" />
                          </div>
                        ))}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Assigned Users */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Assigned Users ({assignedUsers.length})</h3>

              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="bg-gray-50 border-b border-gray-200">
                    <tr>
                      <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">User</th>
                      <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Email</th>
                      <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Tenant</th>
                      <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Status</th>
                    </tr>
                  </thead>
                  <tbody className="bg-white divide-y divide-gray-200">
                    {assignedUsers.map((user, index) => (
                      <tr key={index} className="hover:bg-gray-50">
                        <td className="px-4 py-4">
                          <div className="flex items-center gap-3">
                            <Avatar className="w-10 h-10">
                              <AvatarImage src={user.avatar} />
                              <AvatarFallback>{user.name.charAt(0)}</AvatarFallback>
                            </Avatar>
                            <span className="font-medium text-gray-900">{user.name}</span>
                          </div>
                        </td>
                        <td className="px-4 py-4 text-sm text-gray-600">{user.email}</td>
                        <td className="px-4 py-4 text-sm text-gray-900">{user.tenant}</td>
                        <td className="px-4 py-4">
                          <Badge className={user.statusColor}>{user.status}</Badge>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Quick Actions */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
              <h3 className="font-semibold text-gray-900 mb-4">Quick Actions</h3>
              <div className="space-y-2">
                <Button variant="outline" className="w-full justify-start">
                  <UserPlus className="w-4 h-4 mr-2" />
                  Assign Users
                </Button>
                <Button variant="outline" className="w-full justify-start">
                  <Copy className="w-4 h-4 mr-2" />
                  Duplicate Role
                </Button>
                <Button variant="outline" className="w-full justify-start">
                  <Download className="w-4 h-4 mr-2" />
                  Export Details
                </Button>
                <Button variant="outline" className="w-full justify-start text-red-600 hover:text-red-700">
                  <Trash2 className="w-4 h-4 mr-2" />
                  Delete Role
                </Button>
              </div>
            </div>

            {/* Recent Activity */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
              <h3 className="font-semibold text-gray-900 mb-4">Recent Activity</h3>
              <div className="space-y-3">
                {recentActivity.map((activity, index) => {
                  const Icon = activity.icon;
                  return (
                    <div key={index} className="flex items-start gap-3">
                      <div className={`${activity.iconBg} p-2 rounded-lg flex-shrink-0`}>
                        <Icon className={`w-4 h-4 ${activity.iconColor}`} />
                      </div>
                      <div className="flex-1">
                        <p className="text-sm font-medium text-gray-900">{activity.action}</p>
                        <p className="text-xs text-gray-600">{activity.description}</p>
                        <p className="text-xs text-gray-500 mt-1">{activity.time}</p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Usage Statistics */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
              <h3 className="font-semibold text-gray-900 mb-4">Usage Statistics</h3>
              <div className="space-y-4">
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm text-gray-600">Permission Coverage</span>
                    <span className="text-sm font-semibold text-gray-900">100%</span>
                  </div>
                  <Progress value={100} className="h-2" />
                </div>
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm text-gray-600">User Capacity</span>
                    <span className="text-sm font-semibold text-gray-900">48%</span>
                  </div>
                  <Progress value={48} className="h-2" />
                </div>
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm text-gray-600">Active Sessions</span>
                    <span className="text-sm font-semibold text-gray-900">75%</span>
                  </div>
                  <Progress value={75} className="h-2" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
