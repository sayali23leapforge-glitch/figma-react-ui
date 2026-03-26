import { Shield, Users, Key, Copy, Eye, EyeOff, CheckCircle, XCircle, ArrowLeft } from "lucide-react";
import { Badge } from "../../components/ui/badge";
import { Button } from "../../components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "../../components/ui/avatar";
import { Link } from "react-router";
import { useState } from "react";

export function APITokenDetail() {
  const [showToken, setShowToken] = useState(false);

  const tokenData = {
    name: "Production API Key",
    id: "tok_prod_a8r3g5j3km4s2q2",
    key: "sk-prod-123456789abcdef...",
    type: "Admin Access",
    typeColor: "bg-green-100 text-green-700",
    environment: "Production",
    envColor: "bg-blue-100 text-blue-700",
    status: "Active",
    statusColor: "bg-green-100 text-green-700",
    created: "Dec 15, 2024",
    expires: "Dec 15, 2025",
    lastUsed: "2 hours ago",
  };

  const stats = {
    totalRequests: "142,847",
    successRate: "99.8%",
    errorRate: "0.2%",
    avgResponseTime: "247ms",
  };

  const permissions = [
    { name: "Read Access", description: "All resources", enabled: true },
    { name: "Write Access", description: "All resources", enabled: true },
    { name: "Delete Access", description: "Limited resources", enabled: true },
    { name: "User Management", description: "Full control", enabled: true },
    { name: "Role Management", description: "Full control", enabled: true },
    { name: "Analytics Access", description: "Read only", enabled: true },
  ];

  const recentActivity = [
    {
      type: "success",
      title: "Successful API Request",
      details: "GET /api/v1/users - 200 OK",
      time: "2 hours ago",
    },
    {
      type: "success",
      title: "Successful API Request",
      details: "POST /api/v1/forms - 201 Created",
      time: "5 hours ago",
    },
    {
      type: "success",
      title: "Successful API Request",
      details: "GET /api/v1/releases - 200 OK",
      time: "8 hours ago",
    },
    {
      type: "error",
      title: "Failed API Request",
      details: "DELETE /api/v1/owner - 403 Forbidden",
      time: "12 hours ago",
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
              <p className="text-xs text-slate-400">Identity & Access</p>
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
                  Save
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

          {/* Back Button */}
          <div className="bg-white border-x border-gray-200 p-4">
            <Link to="/karnovate/api-tokens" className="flex items-center gap-2 text-blue-600 hover:text-blue-700">
              <ArrowLeft className="w-4 h-4" />
              <span className="text-sm font-medium">Back to Tokens</span>
            </Link>
          </div>

          {/* Content */}
          <div className="bg-white rounded-b-xl shadow-sm border border-gray-200 p-8">
            <h3 className="text-lg font-bold text-gray-900 mb-1">Token Details</h3>
            <p className="text-sm text-gray-600 mb-6">View complete information for this API token</p>

            {/* Token Header Card */}
            <div className="bg-green-50 border border-green-200 rounded-xl p-6 mb-6">
              <div className="flex items-start gap-4">
                <div className="bg-green-600 p-3 rounded-lg flex-shrink-0">
                  <Key className="w-6 h-6 text-white" />
                </div>
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-2">
                    <h3 className="text-xl font-bold text-gray-900">{tokenData.name}</h3>
                    <Badge className={tokenData.statusColor}>
                      <CheckCircle className="w-3 h-3 mr-1" />
                      {tokenData.status}
                    </Badge>
                  </div>
                  <p className="text-sm text-gray-600 mb-4">
                    Primary API key for production environment access and authentication
                  </p>
                  <div className="flex items-center gap-6 text-sm text-gray-700">
                    <div className="flex items-center gap-2">
                      <span className="font-medium">Created:</span>
                      <span>{tokenData.created}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="font-medium">Expires:</span>
                      <span>{tokenData.expires}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="font-medium">Last used:</span>
                      <span>{tokenData.lastUsed}</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-6 mb-6">
              {/* Token Information */}
              <div>
                <h4 className="font-semibold text-gray-900 mb-4">TOKEN INFORMATION</h4>
                <div className="space-y-4">
                  <div>
                    <label className="text-sm text-gray-600 mb-2 block">Token ID</label>
                    <div className="flex items-center gap-2">
                      <input
                        type="text"
                        value={tokenData.id}
                        readOnly
                        className="flex-1 px-4 py-2 bg-gray-50 border border-gray-300 rounded-lg"
                      />
                      <Button variant="outline" size="sm">
                        <Copy className="w-4 h-4" />
                      </Button>
                    </div>
                  </div>

                  <div>
                    <label className="text-sm text-gray-600 mb-2 block">Token Key</label>
                    <div className="flex items-center gap-2">
                      <input
                        type={showToken ? "text" : "password"}
                        value={tokenData.key}
                        readOnly
                        className="flex-1 px-4 py-2 bg-gray-50 border border-gray-300 rounded-lg"
                      />
                      <Button variant="outline" size="sm" onClick={() => setShowToken(!showToken)}>
                        {showToken ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                      </Button>
                      <Button variant="outline" size="sm">
                        <Copy className="w-4 h-4" />
                      </Button>
                    </div>
                  </div>

                  <div>
                    <label className="text-sm text-gray-600 mb-2 block">Token Type</label>
                    <Badge className={tokenData.typeColor}>{tokenData.type}</Badge>
                  </div>

                  <div>
                    <label className="text-sm text-gray-600 mb-2 block">Environment</label>
                    <Badge className={tokenData.envColor}>{tokenData.environment}</Badge>
                  </div>
                </div>
              </div>

              {/* Usage Statistics */}
              <div>
                <h4 className="font-semibold text-gray-900 mb-4">USAGE STATISTICS</h4>
                <div className="space-y-4">
                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm text-gray-600">Total Requests</span>
                      <span className="text-lg font-bold text-gray-900">{stats.totalRequests}</span>
                    </div>
                    <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
                      <div className="h-full bg-blue-600" style={{ width: '100%' }} />
                    </div>
                  </div>

                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm text-gray-600">Success Rate</span>
                      <span className="text-lg font-bold text-green-600">{stats.successRate}</span>
                    </div>
                    <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
                      <div className="h-full bg-green-600" style={{ width: '99.8%' }} />
                    </div>
                  </div>

                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm text-gray-600">Error Rate</span>
                      <span className="text-lg font-bold text-red-600">{stats.errorRate}</span>
                    </div>
                    <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
                      <div className="h-full bg-red-500" style={{ width: '0.2%' }} />
                    </div>
                  </div>

                  <div className="pt-4 border-t border-gray-200">
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-gray-600">Avg Response Time</span>
                      <span className="text-lg font-bold text-gray-900">{stats.avgResponseTime}</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Permissions & Scopes */}
            <div className="mb-6">
              <h4 className="font-semibold text-gray-900 mb-4">PERMISSIONS & SCOPES</h4>
              <div className="grid grid-cols-2 gap-4">
                {permissions.map((permission, index) => (
                  <div key={index} className="bg-green-50 border border-green-200 rounded-lg p-4 flex items-center gap-3">
                    <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0" />
                    <div className="flex-1">
                      <p className="font-medium text-gray-900">{permission.name}</p>
                      <p className="text-sm text-gray-600">{permission.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Recent Activity */}
            <div>
              <h4 className="font-semibold text-gray-900 mb-4">RECENT ACTIVITY</h4>
              <div className="space-y-3">
                {recentActivity.map((activity, index) => (
                  <div key={index} className={`flex items-start gap-3 p-4 rounded-lg ${activity.type === 'success' ? 'bg-green-50' : 'bg-red-50'}`}>
                    <div className={`p-2 rounded-full ${activity.type === 'success' ? 'bg-green-100' : 'bg-red-100'}`}>
                      {activity.type === 'success' ? (
                        <CheckCircle className="w-4 h-4 text-green-600" />
                      ) : (
                        <XCircle className="w-4 h-4 text-red-600" />
                      )}
                    </div>
                    <div className="flex-1">
                      <p className="font-medium text-gray-900">{activity.title}</p>
                      <p className="text-sm text-gray-600">{activity.details}</p>
                    </div>
                    <span className="text-sm text-gray-500">{activity.time}</span>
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
