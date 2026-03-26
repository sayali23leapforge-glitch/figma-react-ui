import { Shield, Crown, Users, User, Eye, Edit2, X, CheckCircle2 } from "lucide-react";
import { Badge } from "../../components/ui/badge";
import { Button } from "../../components/ui/button";
import { Switch } from "../../components/ui/switch";
import { Link, useNavigate } from "react-router";
import { useState } from "react";

export function ProductAccessRolesGrid() {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState("roles");
  const [showSuccessBanner, setShowSuccessBanner] = useState(true);
  
  const [roles, setRoles] = useState([
    {
      id: "super-admin",
      name: "Super Admin",
      type: "System Role",
      icon: Crown,
      iconBg: "bg-red-500",
      iconColor: "text-white",
      description: "Complete system access with full administrative privileges",
      users: 8,
      permissions: "All",
      enabled: true,
    },
    {
      id: "administrator",
      name: "Administrator",
      type: "System Role",
      icon: Shield,
      iconBg: "bg-blue-500",
      iconColor: "text-white",
      description: "Full access to manage users, roles, and system settings",
      users: 15,
      permissions: "45",
      enabled: true,
    },
    {
      id: "manager",
      name: "Manager",
      type: "System Role",
      icon: Users,
      iconBg: "bg-green-500",
      iconColor: "text-white",
      description: "Manage team members and oversee project workflows",
      users: 42,
      permissions: "28",
      enabled: true,
    },
    {
      id: "power-user",
      name: "Power User",
      type: "Custom Role",
      icon: User,
      iconBg: "bg-purple-500",
      iconColor: "text-white",
      description: "Advanced user with extended permissions for complex tasks",
      users: 31,
      permissions: "35",
      enabled: false,
    },
    {
      id: "team-lead",
      name: "Team Lead",
      type: "Custom Role",
      icon: Users,
      iconBg: "bg-purple-500",
      iconColor: "text-white",
      description: "Lead teams with access to project management features",
      users: 28,
      permissions: "22",
      enabled: true,
    },
    {
      id: "standard-user",
      name: "Standard User",
      type: "System Role",
      icon: User,
      iconBg: "bg-gray-500",
      iconColor: "text-white",
      description: "Basic access for everyday tasks and collaboration",
      users: 123,
      permissions: "12",
      enabled: true,
    },
  ]);

  const handleToggle = (roleId: string) => {
    setRoles(roles.map(role => 
      role.id === roleId ? { ...role, enabled: !role.enabled } : role
    ));
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b border-gray-200 px-8 py-6">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Product Access Management</h1>
            <nav className="flex items-center gap-2 text-sm text-gray-500 mt-2">
              <Link to="/karnovate" className="text-blue-600 hover:text-blue-700">Home</Link>
              <span>/</span>
              <Link to="/karnovate/products" className="text-blue-600 hover:text-blue-700">Products</Link>
              <span>/</span>
              <span className="text-gray-900">Access Management</span>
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
              + New Product
            </Button>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto p-8">
        {/* Product Header */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 mb-6">
          <div className="flex items-start justify-between">
            <div className="flex items-center gap-4">
              <div className="bg-blue-600 p-4 rounded-xl">
                <Shield className="w-8 h-8 text-white" />
              </div>
              <div>
                <h2 className="text-2xl font-bold text-gray-900">IAM Security Suite</h2>
                <p className="text-gray-600">Identity and Access Management Platform</p>
                <div className="flex items-center gap-3 mt-2">
                  <div className="flex items-center gap-1">
                    <div className="w-2 h-2 bg-green-500 rounded-full" />
                    <span className="text-sm text-gray-600">Active</span>
                  </div>
                  <span className="text-sm text-gray-400">Version 2.1.0</span>
                  <span className="text-sm text-gray-400">247 Users</span>
                </div>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <Button variant="outline">
                <span className="mr-2">⚙️</span>
                Configure
              </Button>
              <Button className="bg-blue-600 hover:bg-blue-700 text-white">
                <span className="mr-2">💾</span>
                Save Changes
              </Button>
            </div>
          </div>
        </div>

        {/* Tabs */}
        <div className="bg-white rounded-t-xl shadow-sm border border-gray-200 border-b-0">
          <div className="flex items-center gap-8 px-6">
            <button
              onClick={() => setActiveTab("overview")}
              className={`flex items-center gap-2 py-4 border-b-2 transition-colors ${
                activeTab === "overview"
                  ? "border-blue-600 text-blue-600"
                  : "border-transparent text-gray-600 hover:text-gray-900"
              }`}
            >
              <span className="text-lg">ℹ️</span>
              <span className="font-medium">Overview</span>
            </button>
            <button
              onClick={() => setActiveTab("users")}
              className={`flex items-center gap-2 py-4 border-b-2 transition-colors ${
                activeTab === "users"
                  ? "border-blue-600 text-blue-600"
                  : "border-transparent text-gray-600 hover:text-gray-900"
              }`}
            >
              <Users className="w-4 h-4" />
              <span className="font-medium">Users</span>
            </button>
            <button
              onClick={() => setActiveTab("roles")}
              className={`flex items-center gap-2 py-4 border-b-2 transition-colors ${
                activeTab === "roles"
                  ? "border-blue-600 text-blue-600"
                  : "border-transparent text-gray-600 hover:text-gray-900"
              }`}
            >
              <Shield className="w-4 h-4" />
              <span className="font-medium">Roles</span>
            </button>
            <button
              onClick={() => setActiveTab("features")}
              className={`flex items-center gap-2 py-4 border-b-2 transition-colors ${
                activeTab === "features"
                  ? "border-blue-600 text-blue-600"
                  : "border-transparent text-gray-600 hover:text-gray-900"
              }`}
            >
              <span className="text-lg">🔧</span>
              <span className="font-medium">Features</span>
            </button>
            <button
              onClick={() => setActiveTab("access")}
              className={`flex items-center gap-2 py-4 border-b-2 transition-colors ${
                activeTab === "access"
                  ? "border-blue-600 text-blue-600"
                  : "border-transparent text-gray-600 hover:text-gray-900"
              }`}
            >
              <span className="text-lg">🔐</span>
              <span className="font-medium">Access</span>
            </button>
          </div>
        </div>

        {/* Success Banner */}
        {showSuccessBanner && (
          <div className="bg-green-50 border border-green-200 rounded-none p-4 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <CheckCircle2 className="w-5 h-5 text-green-600" />
              <div>
                <p className="font-semibold text-green-900">Changes Saved Successfully</p>
                <p className="text-sm text-green-700">Role access permissions have been updated and saved to the system.</p>
              </div>
            </div>
            <button onClick={() => setShowSuccessBanner(false)} className="text-green-600 hover:text-green-700">
              <X className="w-5 h-5" />
            </button>
          </div>
        )}

        {/* Content */}
        <div className="bg-white rounded-b-xl shadow-sm border border-gray-200 p-8">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h3 className="text-xl font-bold text-gray-900">Role Management</h3>
              <p className="text-gray-600">Configure role-based access control for IAM Security Suite</p>
            </div>
            <Button 
              className="bg-blue-600 hover:bg-blue-700 text-white"
              onClick={() => navigate("/karnovate/create-new-role")}
            >
              + Create New Role
            </Button>
          </div>

          <div className="flex items-center gap-4 mb-6">
            <input
              type="text"
              placeholder="Search roles by name or description..."
              className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
            <Button variant="outline">All Types</Button>
            <Button variant="outline">All Status</Button>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-4 gap-6 mb-8">
            <div className="text-center">
              <p className="text-4xl font-bold text-blue-600">12</p>
              <p className="text-sm text-gray-600 mt-1">Total Roles</p>
            </div>
            <div className="text-center">
              <p className="text-4xl font-bold text-green-600">8</p>
              <p className="text-sm text-gray-600 mt-1">Active</p>
            </div>
            <div className="text-center">
              <p className="text-4xl font-bold text-purple-600">5</p>
              <p className="text-sm text-gray-600 mt-1">System</p>
            </div>
            <div className="text-center">
              <p className="text-4xl font-bold text-orange-600">7</p>
              <p className="text-sm text-gray-600 mt-1">Custom</p>
            </div>
          </div>

          {/* Roles Grid */}
          <div className="grid grid-cols-2 gap-6">
            {roles.map((role) => {
              const Icon = role.icon;
              return (
                <div key={role.id} className="border border-gray-200 rounded-xl p-6 hover:border-blue-300 hover:shadow-md transition-all">
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex items-center gap-3">
                      <div className={`${role.iconBg} p-3 rounded-lg`}>
                        <Icon className={`w-6 h-6 ${role.iconColor}`} />
                      </div>
                      <div>
                        <h4 className="font-bold text-gray-900">{role.name}</h4>
                        <Badge className={
                          role.type === "System Role" 
                            ? "bg-blue-100 text-blue-700" 
                            : "bg-orange-100 text-orange-700"
                        }>
                          {role.type}
                        </Badge>
                      </div>
                    </div>
                    <Switch
                      checked={role.enabled}
                      onCheckedChange={() => handleToggle(role.id)}
                      className="data-[state=checked]:bg-blue-600"
                    />
                  </div>

                  <p className="text-sm text-gray-600 mb-4">{role.description}</p>

                  <div className="grid grid-cols-2 gap-4 mb-4">
                    <div>
                      <p className="text-xs text-gray-500">Users:</p>
                      <p className="font-semibold text-gray-900">{role.users}</p>
                    </div>
                    <div>
                      <p className="text-xs text-gray-500">Permissions:</p>
                      <p className="font-semibold text-gray-900">{role.permissions}</p>
                    </div>
                  </div>

                  <div className="flex items-center gap-2">
                    <Button
                      variant="outline"
                      size="sm"
                      className="flex-1"
                      onClick={() => navigate(`/karnovate/roles/${role.id}`)}
                    >
                      <Edit2 className="w-4 h-4 mr-1" />
                      Edit
                    </Button>
                    <Button
                      variant="outline"
                      size="sm"
                      className="flex-1"
                      onClick={() => navigate(`/karnovate/roles/${role.id}`)}
                    >
                      <Eye className="w-4 h-4 mr-1" />
                      View
                    </Button>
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
