import { Users, Shield, Crown, FileText, MoreHorizontal, Download, XCircle } from "lucide-react";
import { Badge } from "../../components/ui/badge";
import { Button } from "../../components/ui/button";
import { Switch } from "../../components/ui/switch";
import { Avatar, AvatarFallback, AvatarImage } from "../../components/ui/avatar";
import { Link } from "react-router";

export function AdminRoleDetail() {
  const roleInfo = {
    name: "Admin",
    description: "Administrative access role",
    displayName: "Admin",
    roleKey: "admin",
    status: "Active",
    type: "System Role",
    created: "Jan 15, 2024",
    createdBy: {
      name: "Michael Chen",
      avatar: "https://i.pravatar.cc/150?img=1",
    },
    lastModified: "2 hours ago",
    modifiedBy: {
      name: "Sarah Johnson",
      avatar: "https://i.pravatar.cc/150?img=2",
    },
    roleId: "role_al*82jm4n",
    usersAssigned: 143,
    userGrowth: "+12% this month",
    permissions: 87,
    permissionsTotal: 156,
    lastUpdated: "2 hours ago",
    updatedBy: "Michael Chen",
  };

  const permissions = [
    {
      category: "User Management",
      icon: Users,
      iconBg: "bg-blue-100",
      iconColor: "text-blue-600",
      description: "Full access to user operations",
      access: "Full Access",
      accessColor: "bg-green-100 text-green-700",
      items: [
        { name: "Create Users", enabled: true },
        { name: "Read Users", enabled: true },
        { name: "Update Users", enabled: true },
        { name: "Delete Users", enabled: true },
      ],
    },
    {
      category: "Tenant Management",
      icon: Shield,
      iconBg: "bg-purple-100",
      iconColor: "text-purple-600",
      description: "Full access to tenant operations",
      access: "Full Access",
      accessColor: "bg-green-100 text-green-700",
      items: [
        { name: "Create Tenants", enabled: true },
        { name: "Edit Tenants", enabled: true },
        { name: "View Tenants", enabled: true },
        { name: "Delete Tenants", enabled: true },
      ],
    },
    {
      category: "Role Management",
      icon: Crown,
      iconBg: "bg-yellow-100",
      iconColor: "text-yellow-600",
      description: "Read-only access",
      access: "Read Only",
      accessColor: "bg-yellow-100 text-yellow-700",
      items: [
        { name: "Create Roles", enabled: false },
        { name: "Edit Roles", enabled: false },
        { name: "Assign Roles", enabled: false },
        { name: "View Roles", enabled: true },
      ],
    },
    {
      category: "Security Policies",
      icon: Shield,
      iconBg: "bg-red-100",
      iconColor: "text-red-600",
      description: "No access",
      access: "No Access",
      accessColor: "bg-red-100 text-red-700",
      items: [
        { name: "Manage Policies", enabled: false },
        { name: "Security Settings", enabled: false },
        { name: "System Config", enabled: false },
      ],
    },
  ];

  const assignedUsers = [
    {
      name: "Michael Chen",
      email: "michael@company.com",
      avatar: "https://i.pravatar.cc/150?img=1",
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
            <Button variant="outline" size="icon">
              <Download className="w-4 h-4" />
            </Button>
            <Button variant="outline" size="icon">
              <MoreHorizontal className="w-4 h-4" />
            </Button>
            <Button className="bg-orange-500 hover:bg-orange-600 text-white">
              Save Changes
            </Button>
          </div>
        </div>

        <div>
          <h1 className="text-3xl font-bold text-gray-900">Admin Role</h1>
          <p className="text-gray-600 mt-1">Administrative access permissions</p>
          <nav className="flex items-center gap-2 text-sm text-gray-500 mt-2">
            <Link to="/karnovate" className="hover:text-gray-700">Home</Link>
            <span>/</span>
            <Link to="/karnovate/iam" className="hover:text-gray-700">IAM</Link>
            <span>/</span>
            <Link to="/karnovate/roles" className="hover:text-gray-700">Roles & Permissions</Link>
            <span>/</span>
            <span className="text-gray-900">Admin Role</span>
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
                  <div className="bg-blue-100 p-4 rounded-xl">
                    <Users className="w-8 h-8 text-blue-600" />
                  </div>
                  <div>
                    <h2 className="text-2xl font-bold text-gray-900">{roleInfo.name}</h2>
                    <p className="text-gray-600">{roleInfo.description}</p>
                    <div className="flex items-center gap-2 mt-2">
                      <Badge className="bg-green-100 text-green-700">{roleInfo.status}</Badge>
                      <Badge className="bg-blue-100 text-blue-700">{roleInfo.type}</Badge>
                    </div>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-3 gap-6 mb-6">
                <div>
                  <p className="text-sm text-gray-600 mb-1">Users Assigned</p>
                  <p className="text-3xl font-bold text-gray-900">{roleInfo.usersAssigned}</p>
                  <p className="text-xs text-green-600 mt-1">{roleInfo.userGrowth}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-600 mb-1">Permissions</p>
                  <p className="text-3xl font-bold text-gray-900">{roleInfo.permissions}</p>
                  <p className="text-xs text-gray-600 mt-1">Out of {roleInfo.permissionsTotal} total</p>
                </div>
                <div>
                  <p className="text-sm text-gray-600 mb-1">Last Updated</p>
                  <p className="text-sm font-medium text-gray-900">{roleInfo.lastUpdated}</p>
                  <p className="text-xs text-gray-600 mt-1">By {roleInfo.updatedBy}</p>
                </div>
              </div>
            </div>

            {/* Role Description */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
              <h3 className="font-semibold text-gray-900 mb-4">Role Description</h3>

              <div className="space-y-4">
                <div>
                  <label className="text-sm font-medium text-gray-700 mb-2 block">Display Name</label>
                  <input
                    type="text"
                    defaultValue={roleInfo.displayName}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>

                <div>
                  <label className="text-sm font-medium text-gray-700 mb-2 block">Role Key</label>
                  <input
                    type="text"
                    defaultValue={roleInfo.roleKey}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg bg-gray-50 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    disabled
                  />
                </div>

                <div>
                  <label className="text-sm font-medium text-gray-700 mb-2 block">Description</label>
                  <textarea
                    rows={3}
                    defaultValue="Administrative role with access to manage users, tenants, and system configurations. Cannot modify security policies or system-level settings."
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg resize-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>
              </div>
            </div>

            {/* Permissions */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
              <div className="flex items-center justify-between mb-6">
                <h3 className="font-semibold text-gray-900">Permissions</h3>
                <Button variant="link" className="text-blue-600">
                  + Add Permission
                </Button>
              </div>

              <div className="space-y-4">
                {permissions.map((permission, index) => {
                  const Icon = permission.icon;
                  return (
                    <div key={index} className="border border-gray-200 rounded-lg p-4">
                      <div className="flex items-start justify-between mb-4">
                        <div className="flex items-center gap-3">
                          <div className={`${permission.iconBg} p-2 rounded-lg`}>
                            <Icon className={`w-5 h-5 ${permission.iconColor}`} />
                          </div>
                          <div>
                            <h4 className="font-medium text-gray-900">{permission.category}</h4>
                            <p className="text-sm text-gray-600">{permission.description}</p>
                          </div>
                        </div>
                        <Badge className={permission.accessColor}>{permission.access}</Badge>
                      </div>

                      <div className="grid grid-cols-2 gap-3">
                        {permission.items.map((item, idx) => (
                          <div key={idx} className="flex items-center justify-between p-2 bg-gray-50 rounded">
                            <span className="text-sm text-gray-900">{item.name}</span>
                            <Switch checked={item.enabled} className="data-[state=checked]:bg-green-600" />
                          </div>
                        ))}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Role Metadata */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
              <h3 className="font-semibold text-gray-900 mb-4">Role Metadata</h3>

              <div className="space-y-4">
                <div>
                  <p className="text-sm text-gray-600 mb-1">Created</p>
                  <p className="text-sm font-medium text-gray-900">{roleInfo.created}</p>
                </div>

                <div>
                  <p className="text-sm text-gray-600 mb-2">Created By</p>
                  <div className="flex items-center gap-2">
                    <Avatar className="w-6 h-6">
                      <AvatarImage src={roleInfo.createdBy.avatar} />
                      <AvatarFallback>{roleInfo.createdBy.name.charAt(0)}</AvatarFallback>
                    </Avatar>
                    <span className="text-sm font-medium text-gray-900">{roleInfo.createdBy.name}</span>
                  </div>
                </div>

                <div>
                  <p className="text-sm text-gray-600 mb-1">Last Modified</p>
                  <p className="text-sm font-medium text-gray-900">{roleInfo.lastModified}</p>
                </div>

                <div>
                  <p className="text-sm text-gray-600 mb-2">Modified By</p>
                  <div className="flex items-center gap-2">
                    <Avatar className="w-6 h-6">
                      <AvatarImage src={roleInfo.modifiedBy.avatar} />
                      <AvatarFallback>{roleInfo.modifiedBy.name.charAt(0)}</AvatarFallback>
                    </Avatar>
                    <span className="text-sm font-medium text-gray-900">{roleInfo.modifiedBy.name}</span>
                  </div>
                </div>

                <div>
                  <p className="text-sm text-gray-600 mb-1">Role ID</p>
                  <p className="text-sm font-mono text-gray-900">{roleInfo.roleId}</p>
                </div>
              </div>
            </div>

            {/* Assigned Users */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-semibold text-gray-900">Assigned Users</h3>
                <Link to="/karnovate/roles/admin/users" className="text-sm text-blue-600 hover:text-blue-700">
                  View All
                </Link>
              </div>

              <div className="space-y-3">
                {assignedUsers.map((user, index) => (
                  <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                    <div className="flex items-center gap-3">
                      <Avatar className="w-10 h-10">
                        <AvatarImage src={user.avatar} />
                        <AvatarFallback>{user.name.charAt(0)}</AvatarFallback>
                      </Avatar>
                      <div>
                        <p className="font-medium text-gray-900 text-sm">{user.name}</p>
                        <p className="text-xs text-gray-600">{user.email}</p>
                      </div>
                    </div>
                    <Button variant="ghost" size="icon" className="w-6 h-6">
                      <XCircle className="w-4 h-4 text-gray-400" />
                    </Button>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}