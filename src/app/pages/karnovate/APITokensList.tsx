import { Shield, Users, Key, Copy, Eye, Trash2, RotateCcw, Plus } from "lucide-react";
import { Badge } from "../../components/ui/badge";
import { Button } from "../../components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "../../components/ui/avatar";
import { Link } from "react-router";

export function APITokensList() {
  const tokens = [
    {
      icon: Key,
      iconBg: "bg-green-100",
      iconColor: "text-green-600",
      name: "Production API Key",
      description: "Used for production environment access",
      type: "Admin",
      typeColor: "bg-green-100 text-green-700",
      status: "Active",
      statusColor: "bg-green-100 text-green-700",
      created: "Dec 15, 2024",
      expires: "Dec 15, 2025",
      lastUsed: "2 hours ago",
    },
    {
      icon: Key,
      iconBg: "bg-blue-100",
      iconColor: "text-blue-600",
      name: "Service Integration Token",
      description: "For automated service-to-service communication",
      type: "Service",
      typeColor: "bg-blue-100 text-blue-700",
      status: "Active",
      statusColor: "bg-green-100 text-green-700",
      created: "Nov 28, 2024",
      expires: "Nov 28, 2025",
      lastUsed: "15 minutes ago",
    },
    {
      icon: Key,
      iconBg: "bg-gray-100",
      iconColor: "text-gray-600",
      name: "Development Token",
      description: "Used for development environment testing",
      type: "User",
      typeColor: "bg-gray-100 text-gray-700",
      status: "Expired",
      statusColor: "bg-gray-100 text-gray-700",
      created: "Oct 15, 2024",
      expires: "Dec 15, 2024",
      lastUsed: "3 days ago",
    },
  ];

  return (
    <div className="flex h-screen bg-gray-50">
      {/* Sidebar */}
      <div className="w-64 bg-slate-900 text-white flex flex-col">
        <div className="p-4 border-b border-slate-800">
          <div className="flex items-center gap-3">
            <div className="bg-blue-600 p-2 rounded-lg">
              <Shield className="w-5 h-5" />
            </div>
            <div>
              <h1 className="font-bold">Karnovate</h1>
              <p className="text-xs text-slate-400">Enterprise Suite</p>
            </div>
          </div>
          <div className="flex items-center gap-2 mt-3">
            <div className="w-2 h-2 bg-green-500 rounded-full" />
            <span className="text-xs text-green-400">Production</span>
          </div>
        </div>

        <div className="p-4 border-b border-slate-800">
          <div className="flex items-center gap-2">
            <div className="bg-orange-600 p-2 rounded-full">
              <Users className="w-4 h-4" />
            </div>
            <div>
              <p className="text-sm font-semibold">IAM Admin</p>
              <p className="text-xs text-slate-400">Security & Access</p>
            </div>
          </div>
        </div>

        <nav className="flex-1 p-4 space-y-1">
          <Link
            to="/karnovate"
            className="flex items-center gap-3 px-3 py-2 rounded-lg text-slate-300 hover:bg-slate-800"
          >
            <span className="text-lg">📊</span>
            <span className="text-sm">Dashboard</span>
            <Badge className="ml-auto bg-orange-500 text-white">12</Badge>
          </Link>

          <div className="pt-4">
            <p className="text-xs text-slate-500 uppercase px-3 mb-2">Core Management</p>
            <Link
              to="/karnovate/tenants"
              className="flex items-center gap-3 px-3 py-2 rounded-lg text-slate-300 hover:bg-slate-800"
            >
              <Shield className="w-4 h-4" />
              <span className="text-sm">Tenants</span>
              <Badge className="ml-auto bg-slate-700 text-white">8</Badge>
            </Link>
            <Link
              to="/karnovate/users"
              className="flex items-center gap-3 px-3 py-2 rounded-lg text-slate-300 hover:bg-slate-800"
            >
              <Users className="w-4 h-4" />
              <span className="text-sm">Users</span>
              <Badge className="ml-auto bg-slate-700 text-white">247</Badge>
            </Link>
            <Link
              to="/karnovate/roles"
              className="flex items-center gap-3 px-3 py-2 rounded-lg text-slate-300 hover:bg-slate-800"
            >
              <Shield className="w-4 h-4" />
              <span className="text-sm">Roles & Permissions</span>
            </Link>
            <Link
              to="/karnovate/products"
              className="flex items-center gap-3 px-3 py-2 rounded-lg bg-blue-600 text-white"
            >
              <Key className="w-4 h-4" />
              <span className="text-sm">Products & App</span>
            </Link>
          </div>
        </nav>

        <div className="p-4 border-t border-slate-800">
          <div className="flex items-center gap-3">
            <Avatar className="w-10 h-10">
              <AvatarImage src="https://i.pravatar.cc/150?img=33" />
              <AvatarFallback>MC</AvatarFallback>
            </Avatar>
            <div>
              <p className="text-sm font-semibold">Michael Chen</p>
              <p className="text-xs text-slate-400">Super Admin</p>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Header */}
        <div className="bg-white border-b border-gray-200 px-8 py-6">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold text-gray-900">Product Access Management</h1>
              <nav className="flex items-center gap-2 text-sm text-gray-500 mt-1">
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
                  <span className="text-white text-xs font-semibold">2</span>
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

        <div className="flex-1 overflow-auto p-8">
          {/* Product Header */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 mb-6">
            <div className="flex items-start justify-between">
              <div className="flex items-center gap-4">
                <div className="bg-blue-600 p-4 rounded-xl">
                  <Shield className="w-8 h-8 text-white" />
                </div>
                <div>
                  <h2 className="text-xl font-bold text-gray-900">IAM Security Suite</h2>
                  <p className="text-gray-600">Identity and Access Management Platform</p>
                  <div className="flex items-center gap-3 mt-2">
                    <Badge className="bg-green-100 text-green-700">
                      <div className="w-2 h-2 bg-green-600 rounded-full mr-1" />
                      Active
                    </Badge>
                    <span className="text-sm text-gray-600">Version 2.1.0</span>
                    <span className="text-sm text-gray-600">• 247 Users</span>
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
              <Link to="/karnovate/products/overview" className="flex items-center gap-2 py-4 border-b-2 border-transparent text-gray-600 hover:text-gray-900">
                <span className="text-lg">ℹ️</span>
                <span className="font-medium">Overview</span>
              </Link>
              <Link to="/karnovate/products/users" className="flex items-center gap-2 py-4 border-b-2 border-transparent text-gray-600 hover:text-gray-900">
                <Users className="w-4 h-4" />
                <span className="font-medium">Users</span>
              </Link>
              <Link to="/karnovate/products/roles" className="flex items-center gap-2 py-4 border-b-2 border-transparent text-gray-600 hover:text-gray-900">
                <Shield className="w-4 h-4" />
                <span className="font-medium">Roles</span>
              </Link>
              <Link to="/karnovate/products/features" className="flex items-center gap-2 py-4 border-b-2 border-transparent text-gray-600 hover:text-gray-900">
                <span className="text-lg">⭐</span>
                <span className="font-medium">Features</span>
              </Link>
              <button className="flex items-center gap-2 py-4 border-b-2 border-blue-600 text-blue-600">
                <Key className="w-4 h-4" />
                <span className="font-medium">Tokens</span>
              </button>
            </div>
          </div>

          {/* Content */}
          <div className="bg-white rounded-b-xl shadow-sm border border-gray-200 p-8">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h3 className="text-lg font-bold text-gray-900">API Tokens</h3>
                <p className="text-sm text-gray-600">Manage API access tokens for IAM Security Suite</p>
              </div>
              <Button className="bg-blue-600 hover:bg-blue-700 text-white">
                <Plus className="w-4 h-4 mr-2" />
                Generate Token
              </Button>
            </div>

            {/* Search and Filters */}
            <div className="flex items-center gap-4 mb-6">
              <div className="flex-1 relative">
                <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">🔍</span>
                <input
                  type="text"
                  placeholder="Search tokens by name or description..."
                  className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>
              <select className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent">
                <option>All Types</option>
                <option>Admin</option>
                <option>Service</option>
                <option>User</option>
              </select>
              <select className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent">
                <option>All Status</option>
                <option>Active</option>
                <option>Expired</option>
              </select>
            </div>

            {/* Tokens List */}
            <div className="space-y-4">
              {tokens.map((token, index) => {
                const Icon = token.icon;
                return (
                  <div key={index} className="border border-gray-200 rounded-xl p-6 hover:border-blue-300 transition-colors">
                    <div className="flex items-start justify-between">
                      <div className="flex items-start gap-4 flex-1">
                        <div className={`${token.iconBg} p-3 rounded-lg flex-shrink-0`}>
                          <Icon className={`w-6 h-6 ${token.iconColor}`} />
                        </div>
                        <div className="flex-1">
                          <div className="flex items-center gap-3 mb-2">
                            <h4 className="font-bold text-gray-900">{token.name}</h4>
                            <Badge className={token.typeColor}>{token.type}</Badge>
                            <Badge className={token.statusColor}>
                              <span className="mr-1">●</span>
                              {token.status}
                            </Badge>
                          </div>
                          <p className="text-sm text-gray-600 mb-4">{token.description}</p>
                          <div className="flex items-center gap-6 text-sm text-gray-600">
                            <div className="flex items-center gap-2">
                              <span className="font-medium">Created:</span>
                              <span>{token.created}</span>
                            </div>
                            <div className="flex items-center gap-2">
                              <span className="font-medium">Expires:</span>
                              <span>{token.expires}</span>
                            </div>
                            <div className="flex items-center gap-2">
                              <span className="font-medium">Last used:</span>
                              <span>{token.lastUsed}</span>
                            </div>
                          </div>
                        </div>
                      </div>
                      <div className="flex items-center gap-2 ml-4">
                        <Button variant="ghost" size="sm" title="Copy">
                          <Copy className="w-4 h-4" />
                        </Button>
                        <Button variant="ghost" size="sm" title="View">
                          <Eye className="w-4 h-4" />
                        </Button>
                        <Button variant="ghost" size="sm" title="Regenerate">
                          <RotateCcw className="w-4 h-4" />
                        </Button>
                        <Button variant="ghost" size="sm" className="text-red-600 hover:text-red-700 hover:bg-red-50" title="Delete">
                          <Trash2 className="w-4 h-4" />
                        </Button>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
