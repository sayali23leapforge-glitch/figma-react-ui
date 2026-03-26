import { Shield, Users, Monitor, CheckCircle, PlayCircle, RotateCcw, Eye } from "lucide-react";
import { Badge } from "../../components/ui/badge";
import { Button } from "../../components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "../../components/ui/avatar";
import { Link } from "react-router";

export function TenantSuspendedSuccess() {
  const tenantData = {
    name: "Acme Corporation",
    id: "TNT-001",
    domain: "acme.example.com",
    initials: "AC",
    plan: "Enterprise Plan",
    users: 47,
    suspendedAt: "2:47 PM on December 15, 2024",
  };

  const completedActions = [
    "47 users logged out successfully",
    "23 active sessions terminated",
    "API access tokens revoked",
    "Audit log entry created",
  ];

  const currentStatus = [
    "All user access blocked",
    "API endpoints disabled",
    "Active sessions terminated",
    "Data preserved and encrypted",
    "Billing continues as normal",
  ];

  const recentActivity = [
    {
      title: "Tenant suspended by Michael Chen",
      time: "2 minutes ago",
      icon: "⏸️",
      bgColor: "bg-red-50",
    },
    {
      title: "All active sessions terminated (23 sessions)",
      time: "2 minutes ago",
      icon: "🔌",
      bgColor: "bg-orange-50",
    },
    {
      title: "API tokens revoked for security",
      time: "2 minutes ago",
      icon: "🔑",
      bgColor: "bg-gray-50",
    },
  ];

  return (
    <div className="flex h-screen bg-gray-50">
      {/* Sidebar */}
      <div className="w-64 bg-slate-900 text-white flex flex-col">
        <div className="p-4 border-b border-slate-800">
          <div className="flex items-center gap-3">
            <div className="bg-orange-500 p-2 rounded-lg">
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
            <div className="bg-blue-600 p-2 rounded-full">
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
            <Monitor className="w-4 h-4" />
            <span className="text-sm">Dashboard</span>
            <Badge className="ml-auto bg-orange-500 text-white">12</Badge>
          </Link>

          <div className="pt-4">
            <p className="text-xs text-slate-500 uppercase px-3 mb-2">Core Management</p>
            <Link
              to="/karnovate/tenants"
              className="flex items-center gap-3 px-3 py-2 rounded-lg bg-orange-500 text-white"
            >
              <Shield className="w-4 h-4" />
              <span className="text-sm">Tenants</span>
              <Badge className="ml-auto bg-orange-600 text-white">1</Badge>
            </Link>
            <Link
              to="/karnovate/users"
              className="flex items-center gap-3 px-3 py-2 rounded-lg text-slate-300 hover:bg-slate-800"
            >
              <Users className="w-4 h-4" />
              <span className="text-sm">Users</span>
              <Badge className="ml-auto bg-slate-700 text-white">247</Badge>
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
              <h1 className="text-2xl font-bold text-gray-900">Tenant Management</h1>
              <nav className="flex items-center gap-2 text-sm text-gray-500 mt-1">
                <Link to="/karnovate" className="text-blue-600 hover:text-blue-700">Home</Link>
                <span>/</span>
                <Link to="/karnovate/iam" className="text-blue-600 hover:text-blue-700">IAM</Link>
                <span>/</span>
                <Link to="/karnovate/tenants" className="text-blue-600 hover:text-blue-700">Tenants</Link>
                <span>/</span>
                <span className="text-gray-900">Acme Corporation</span>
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
              <Button className="bg-green-600 hover:bg-green-700 text-white">
                <PlayCircle className="w-4 h-4 mr-2" />
                Reactivate Tenant
              </Button>
            </div>
          </div>
        </div>

        <div className="flex-1 overflow-auto p-8">
          {/* Success Banner */}
          <div className="bg-green-50 border border-green-200 rounded-xl p-6 mb-6">
            <div className="flex items-start gap-4">
              <div className="bg-green-600 p-3 rounded-full flex-shrink-0">
                <CheckCircle className="w-6 h-6 text-white" />
              </div>
              <div className="flex-1">
                <h3 className="text-lg font-bold text-green-900 mb-2">Tenant Successfully Suspended</h3>
                <p className="text-green-800 mb-4">
                  {tenantData.name} has been suspended at {tenantData.suspendedAt}. All user access has been revoked.
                </p>

                <div className="bg-green-100 rounded-lg p-4">
                  <p className="font-semibold text-green-900 mb-3">Actions Completed:</p>
                  <ul className="space-y-2">
                    {completedActions.map((action, index) => (
                      <li key={index} className="flex items-start gap-2 text-sm text-green-800">
                        <CheckCircle className="w-4 h-4 text-green-600 mt-0.5 flex-shrink-0" />
                        <span>{action}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>

          {/* Tenant Header */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 mb-6">
            <div className="flex items-start justify-between">
              <div className="flex items-center gap-4">
                <div className="bg-gray-400 w-16 h-16 rounded-xl flex items-center justify-center">
                  <span className="text-white text-2xl font-bold">{tenantData.initials}</span>
                </div>
                <div>
                  <h2 className="text-xl font-bold text-gray-900">{tenantData.name}</h2>
                  <p className="text-gray-600">
                    Tenant ID: {tenantData.id} • Domain: {tenantData.domain}
                  </p>
                  <div className="flex items-center gap-3 mt-2">
                    <Badge className="bg-purple-100 text-purple-700">{tenantData.plan}</Badge>
                    <Badge className="bg-red-100 text-red-700">
                      <span className="mr-1">⏸️</span>
                      Suspended
                    </Badge>
                    <span className="text-sm text-gray-600">{tenantData.users} Users (Inactive)</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Current Status Warning */}
          <div className="bg-orange-50 border border-orange-200 rounded-xl p-6 mb-6">
            <div className="flex items-start gap-4">
              <div className="bg-orange-600 p-3 rounded-full flex-shrink-0">
                <span className="text-white text-xl">⏸️</span>
              </div>
              <div className="flex-1">
                <h3 className="text-lg font-bold text-orange-900 mb-2">Tenant Currently Suspended</h3>
                <p className="text-orange-800 mb-4">
                  This tenant is currently suspended and all users are unable to access the system. Data remains intact and secure.
                </p>

                <div className="bg-orange-100 rounded-lg p-4 mb-4">
                  <p className="font-semibold text-orange-900 mb-3">Current Status:</p>
                  <ul className="space-y-2">
                    {currentStatus.map((status, index) => (
                      <li key={index} className="flex items-start gap-2 text-sm text-orange-800">
                        <span className="text-orange-600 mt-0.5">•</span>
                        <span>{status}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="flex items-center gap-3">
                  <Button className="bg-green-600 hover:bg-green-700 text-white">
                    <PlayCircle className="w-4 h-4 mr-2" />
                    Reactivate Tenant
                  </Button>
                  <Button variant="outline">
                    <Eye className="w-4 h-4 mr-2" />
                    View Audit Log
                  </Button>
                </div>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-3 gap-6">
            {/* Suspended Users */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-2">
                  <div className="bg-gray-100 p-2 rounded-lg">
                    <Users className="w-5 h-5 text-gray-400" />
                  </div>
                  <h3 className="font-semibold text-gray-900">Suspended Users</h3>
                </div>
                <div className="bg-gray-100 w-10 h-10 rounded-full flex items-center justify-center">
                  <span className="text-gray-700 font-bold">47</span>
                </div>
              </div>
              <p className="text-sm text-gray-600">Access blocked since suspension</p>
            </div>

            {/* Active Sessions */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-2">
                  <div className="bg-gray-100 p-2 rounded-lg">
                    <RotateCcw className="w-5 h-5 text-gray-400" />
                  </div>
                  <h3 className="font-semibold text-gray-900">Active Sessions</h3>
                </div>
                <div className="bg-gray-100 w-10 h-10 rounded-full flex items-center justify-center">
                  <span className="text-gray-700 font-bold">0</span>
                </div>
              </div>
              <p className="text-sm text-gray-600">All sessions terminated</p>
            </div>

            {/* API Calls Today */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-2">
                  <div className="bg-gray-100 p-2 rounded-lg">
                    <Shield className="w-5 h-5 text-gray-400" />
                  </div>
                  <h3 className="font-semibold text-gray-900">API Calls Today</h3>
                </div>
                <div className="bg-gray-100 w-10 h-10 rounded-full flex items-center justify-center">
                  <span className="text-gray-700 font-bold">0</span>
                </div>
              </div>
              <p className="text-sm text-gray-600">Access revoked</p>
            </div>
          </div>

          {/* Recent Activity */}
          <div className="mt-6 bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <h3 className="text-lg font-bold text-gray-900 mb-4">Recent Activity</h3>

            <div className="space-y-4">
              {recentActivity.map((activity, index) => (
                <div key={index} className={`flex items-start gap-3 p-4 ${activity.bgColor} rounded-lg`}>
                  <div className="text-2xl">{activity.icon}</div>
                  <div className="flex-1">
                    <p className="font-medium text-gray-900">{activity.title}</p>
                    <p className="text-sm text-gray-600 mt-1">{activity.time}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
