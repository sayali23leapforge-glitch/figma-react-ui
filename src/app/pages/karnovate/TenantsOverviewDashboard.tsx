import { Shield, Users, Building2, TrendingUp, DollarSign, Eye, Filter, Download } from "lucide-react";
import { Badge } from "../../components/ui/badge";
import { Button } from "../../components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "../../components/ui/avatar";
import { Link } from "react-router";

export function TenantsOverviewDashboard() {
  const stats = [
    {
      icon: Building2,
      iconBg: "bg-blue-100",
      iconColor: "text-blue-600",
      label: "Total Tenants",
      value: "8",
      change: "+2 this month",
      changeColor: "text-green-600",
    },
    {
      icon: TrendingUp,
      iconBg: "bg-green-100",
      iconColor: "text-green-600",
      label: "Active Tenants",
      value: "7",
      change: "87.5% active",
      changeColor: "text-green-600",
    },
    {
      icon: Users,
      iconBg: "bg-purple-100",
      iconColor: "text-purple-600",
      label: "Total Users",
      value: "1,247",
      change: "Across all tenants",
      changeColor: "text-gray-600",
    },
    {
      icon: DollarSign,
      iconBg: "bg-yellow-100",
      iconColor: "text-yellow-600",
      label: "Monthly Revenue",
      value: "$12.4K",
      change: "+18% growth",
      changeColor: "text-green-600",
    },
  ];

  const tenants = [
    {
      initials: "AC",
      initialsColor: "bg-blue-600",
      name: "Acme Corporation",
      domain: "acme.karnovate.com",
      plan: "Enterprise",
      planColor: "bg-purple-100 text-purple-700",
      users: 247,
      revenue: "$2,990/mo",
      status: "Active",
      statusColor: "bg-green-100 text-green-700",
      created: "Jan 15, 2024",
    },
    {
      initials: "TC",
      initialsColor: "bg-teal-600",
      name: "TechCorp Solutions",
      domain: "techcorp.karnovate.com",
      plan: "Professional",
      planColor: "bg-blue-100 text-blue-700",
      users: 89,
      revenue: "$1,290/mo",
      status: "Active",
      statusColor: "bg-green-100 text-green-700",
      created: "Dec 8, 2023",
    },
    {
      initials: "SI",
      initialsColor: "bg-orange-600",
      name: "StartupInc",
      domain: "startup.karnovate.com",
      plan: "Starter",
      planColor: "bg-gray-100 text-gray-700",
      users: 12,
      revenue: "$290/mo",
      status: "Active",
      statusColor: "bg-green-100 text-green-700",
      created: "Feb 2, 2024",
    },
    {
      initials: "DL",
      initialsColor: "bg-pink-600",
      name: "DigitalLogic Ltd",
      domain: "digitallogic.karnovate.com",
      plan: "Professional",
      planColor: "bg-blue-100 text-blue-700",
      users: 156,
      revenue: "$1,890/mo",
      status: "Suspended",
      statusColor: "bg-yellow-100 text-yellow-700",
      created: "Nov 20, 2023",
    },
    {
      initials: "IS",
      initialsColor: "bg-indigo-600",
      name: "InnovateSoft",
      domain: "innovate.karnovate.com",
      plan: "Enterprise",
      planColor: "bg-purple-100 text-purple-700",
      users: 342,
      revenue: "$3,490/mo",
      status: "Active",
      statusColor: "bg-green-100 text-green-700",
      created: "Oct 5, 2023",
    },
    {
      initials: "CW",
      initialsColor: "bg-cyan-600",
      name: "CloudWorks",
      domain: "cloudworks.karnovate.com",
      plan: "Starter",
      planColor: "bg-gray-100 text-gray-700",
      users: 8,
      revenue: "$190/mo",
      status: "Active",
      statusColor: "bg-green-100 text-green-700",
      created: "Jan 28, 2024",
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
            <span className="text-lg">📊</span>
            <span className="text-sm">Dashboard</span>
            <Badge className="ml-auto bg-orange-500 text-white">12</Badge>
          </Link>

          <div className="pt-4">
            <p className="text-xs text-slate-500 uppercase px-3 mb-2">Core Management</p>
            <Link
              to="/karnovate/tenants"
              className="flex items-center gap-3 px-3 py-2 rounded-lg bg-orange-500 text-white"
            >
              <Building2 className="w-4 h-4" />
              <span className="text-sm">Tenants</span>
              <Badge className="ml-auto bg-orange-600 text-white">8</Badge>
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
              <h1 className="text-2xl font-bold text-gray-900">Tenants</h1>
              <nav className="flex items-center gap-2 text-sm text-gray-500 mt-1">
                <Link to="/karnovate" className="text-blue-600 hover:text-blue-700">Home</Link>
                <span>/</span>
                <Link to="/karnovate/iam" className="text-blue-600 hover:text-blue-700">IAM</Link>
                <span>/</span>
                <span className="text-gray-900">Tenants</span>
              </nav>
            </div>
            <div className="flex items-center gap-3">
              <Button variant="outline">Export Data</Button>
              <Button className="bg-blue-600 hover:bg-blue-700 text-white">
                + Add Tenant
              </Button>
            </div>
          </div>
        </div>

        <div className="flex-1 overflow-auto p-8">
          {/* Stats Cards */}
          <div className="grid grid-cols-4 gap-6 mb-6">
            {stats.map((stat, index) => {
              const Icon = stat.icon;
              return (
                <div key={index} className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
                  <div className="flex items-center justify-between mb-4">
                    <div className={`${stat.iconBg} p-3 rounded-lg`}>
                      <Icon className={`w-6 h-6 ${stat.iconColor}`} />
                    </div>
                  </div>
                  <p className="text-3xl font-bold text-gray-900">{stat.value}</p>
                  <p className="text-sm text-gray-600 mt-1">{stat.label}</p>
                  <p className={`text-xs ${stat.changeColor} mt-2`}>{stat.change}</p>
                </div>
              );
            })}
          </div>

          {/* Search and Filters */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-4 mb-6">
            <div className="flex items-center gap-4">
              <div className="flex-1 relative">
                <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">🔍</span>
                <input
                  type="text"
                  placeholder="Search tenants..."
                  className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>
              <select className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent">
                <option>All Status</option>
                <option>Active</option>
                <option>Suspended</option>
              </select>
              <select className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent">
                <option>All Plans</option>
                <option>Enterprise</option>
                <option>Professional</option>
                <option>Starter</option>
              </select>
              <Button variant="outline">
                <Filter className="w-4 h-4 mr-2" />
                More Filters
              </Button>
              <Button variant="outline">
                <Download className="w-4 h-4 mr-2" />
                Export
              </Button>
            </div>
          </div>

          {/* Tenants Table */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
            <table className="w-full">
              <thead className="bg-gray-50 border-b border-gray-200">
                <tr>
                  <th className="text-left py-3 px-6 text-xs font-medium text-gray-700 uppercase">Tenant</th>
                  <th className="text-left py-3 px-4 text-xs font-medium text-gray-700 uppercase">Plan</th>
                  <th className="text-left py-3 px-4 text-xs font-medium text-gray-700 uppercase">Users</th>
                  <th className="text-left py-3 px-4 text-xs font-medium text-gray-700 uppercase">Revenue</th>
                  <th className="text-left py-3 px-4 text-xs font-medium text-gray-700 uppercase">Status</th>
                  <th className="text-left py-3 px-4 text-xs font-medium text-gray-700 uppercase">Created</th>
                  <th className="text-left py-3 px-4 text-xs font-medium text-gray-700 uppercase">Actions</th>
                </tr>
              </thead>
              <tbody>
                {tenants.map((tenant, index) => (
                  <tr key={index} className="border-t border-gray-200 hover:bg-gray-50">
                    <td className="py-4 px-6">
                      <div className="flex items-center gap-3">
                        <div className={`${tenant.initialsColor} w-10 h-10 rounded-lg flex items-center justify-center`}>
                          <span className="text-white font-bold text-sm">{tenant.initials}</span>
                        </div>
                        <div>
                          <p className="font-medium text-gray-900">{tenant.name}</p>
                          <p className="text-sm text-gray-600">{tenant.domain}</p>
                        </div>
                      </div>
                    </td>
                    <td className="py-4 px-4">
                      <Badge className={tenant.planColor}>{tenant.plan}</Badge>
                    </td>
                    <td className="py-4 px-4">
                      <span className="text-sm text-gray-900">{tenant.users}</span>
                    </td>
                    <td className="py-4 px-4">
                      <span className="text-sm font-semibold text-gray-900">{tenant.revenue}</span>
                    </td>
                    <td className="py-4 px-4">
                      <Badge className={tenant.statusColor}>
                        <span className="mr-1">●</span>
                        {tenant.status}
                      </Badge>
                    </td>
                    <td className="py-4 px-4">
                      <span className="text-sm text-gray-900">{tenant.created}</span>
                    </td>
                    <td className="py-4 px-4">
                      <div className="flex items-center gap-2">
                        <Button variant="ghost" size="sm">
                          <Eye className="w-4 h-4" />
                        </Button>
                        <Button variant="ghost" size="sm">⋮</Button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}
