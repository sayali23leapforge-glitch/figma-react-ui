import { Shield, Users, Monitor, AlertTriangle, XCircle, Activity } from "lucide-react";
import { Badge } from "../../components/ui/badge";
import { Button } from "../../components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "../../components/ui/avatar";
import { Link } from "react-router";

export function TenantSuspensionConfirm() {
  const tenantData = {
    name: "Acme Corporation",
    id: "TNT-001",
    domain: "acme.example.com",
    initials: "AC",
    plan: "Enterprise Plan",
    status: "Active",
    users: 47,
  };

  const recentActivity = [
    {
      icon: Users,
      iconBg: "bg-green-100",
      iconColor: "text-green-600",
      title: "New user registration: sarah.wilson@acme.com",
      time: "2 minutes ago",
    },
    {
      icon: Activity,
      iconBg: "bg-blue-100",
      iconColor: "text-blue-600",
      title: "Bulk user login from 192.168.1.0/24",
      time: "15 minutes ago",
    },
    {
      icon: Shield,
      iconBg: "bg-orange-100",
      iconColor: "text-orange-600",
      title: "Settings updated: MFA enforcement enabled",
      time: "1 hour ago",
    },
  ];

  const impactList = [
    "All 47 users will be immediately logged out",
    "Active sessions will be terminated",
    "API access will be revoked",
    "Data remains intact but inaccessible",
    "Billing continues during suspension",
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
              <Badge className="ml-auto bg-orange-600 text-white">3</Badge>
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
                <Link to="/karnovate/tenants/acme" className="text-blue-600 hover:text-blue-700">Acme Corporation</Link>
                <span>/</span>
                <span className="text-gray-900">Suspension</span>
              </nav>
            </div>
            <div className="flex items-center gap-3">
              <Button className="bg-red-600 hover:bg-red-700 text-white">
                <XCircle className="w-4 h-4 mr-2" />
                Suspend Tenant
              </Button>
            </div>
          </div>
        </div>

        <div className="flex-1 overflow-auto p-8">
          {/* Tenant Header */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 mb-6">
            <div className="flex items-start justify-between">
              <div className="flex items-center gap-4">
                <div className="bg-blue-600 w-16 h-16 rounded-xl flex items-center justify-center">
                  <span className="text-white text-2xl font-bold">{tenantData.initials}</span>
                </div>
                <div>
                  <h2 className="text-xl font-bold text-gray-900">{tenantData.name}</h2>
                  <p className="text-gray-600">
                    Tenant ID: {tenantData.id} • Domain: {tenantData.domain}
                  </p>
                  <div className="flex items-center gap-3 mt-2">
                    <Badge className="bg-purple-100 text-purple-700">{tenantData.plan}</Badge>
                    <Badge className="bg-green-100 text-green-700">
                      <div className="w-2 h-2 bg-green-600 rounded-full mr-1" />
                      {tenantData.status}
                    </Badge>
                    <span className="text-sm text-gray-600">{tenantData.users} Users</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Warning Alert */}
          <div className="bg-red-50 border border-red-200 rounded-xl p-6 mb-6">
            <div className="flex items-start gap-4">
              <div className="bg-red-600 p-3 rounded-full flex-shrink-0">
                <AlertTriangle className="w-6 h-6 text-white" />
              </div>
              <div className="flex-1">
                <h3 className="text-lg font-bold text-red-900 mb-2">Suspend Tenant Access</h3>
                <p className="text-red-800 mb-4">
                  This action will immediately suspend all access for {tenantData.name} and its {tenantData.users} users. Suspended tenants cannot log in or access any services until reactivated.
                </p>

                <div className="bg-red-100 rounded-lg p-4 mb-4">
                  <p className="font-semibold text-red-900 mb-3">Impact of Suspension:</p>
                  <ul className="space-y-2">
                    {impactList.map((item, index) => (
                      <li key={index} className="flex items-start gap-2 text-sm text-red-800">
                        <span className="text-red-600 mt-0.5">•</span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="flex items-center gap-3">
                  <Button className="bg-red-600 hover:bg-red-700 text-white">
                    <XCircle className="w-4 h-4 mr-2" />
                    Confirm Suspension
                  </Button>
                  <Button variant="outline">Cancel</Button>
                </div>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-3 gap-6">
            {/* Active Users */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-2">
                  <div className="bg-blue-100 p-2 rounded-lg">
                    <Users className="w-5 h-5 text-blue-600" />
                  </div>
                  <h3 className="font-semibold text-gray-900">Active Users</h3>
                </div>
                <div className="bg-green-100 w-10 h-10 rounded-full flex items-center justify-center">
                  <span className="text-green-700 font-bold">47</span>
                </div>
              </div>
              <p className="text-sm text-gray-600 mb-2">Last login: 5 minutes ago</p>
            </div>

            {/* Active Sessions */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-2">
                  <div className="bg-green-100 p-2 rounded-lg">
                    <Activity className="w-5 h-5 text-green-600" />
                  </div>
                  <h3 className="font-semibold text-gray-900">Active Sessions</h3>
                </div>
                <div className="bg-green-100 w-10 h-10 rounded-full flex items-center justify-center">
                  <span className="text-green-700 font-bold">23</span>
                </div>
              </div>
              <p className="text-sm text-gray-600 mb-2">Across all platforms</p>
            </div>

            {/* API Calls Today */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-2">
                  <div className="bg-purple-100 p-2 rounded-lg">
                    <Shield className="w-5 h-5 text-purple-600" />
                  </div>
                  <h3 className="font-semibold text-gray-900">API Calls Today</h3>
                </div>
                <div className="bg-purple-100 w-10 h-10 rounded-full flex items-center justify-center">
                  <span className="text-purple-700 font-bold">156</span>
                </div>
              </div>
              <p className="text-sm text-gray-600 mb-2">Within rate limits</p>
            </div>
          </div>

          {/* Recent Activity */}
          <div className="mt-6 bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <h3 className="text-lg font-bold text-gray-900 mb-4">Recent Activity</h3>

            <div className="space-y-4">
              {recentActivity.map((activity, index) => {
                const Icon = activity.icon;
                return (
                  <div key={index} className="flex items-start gap-3 p-4 bg-gray-50 rounded-lg">
                    <div className={`${activity.iconBg} p-2 rounded-lg flex-shrink-0`}>
                      <Icon className={`w-4 h-4 ${activity.iconColor}`} />
                    </div>
                    <div className="flex-1">
                      <p className="font-medium text-gray-900">{activity.title}</p>
                      <p className="text-sm text-gray-600 mt-1">{activity.time}</p>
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
