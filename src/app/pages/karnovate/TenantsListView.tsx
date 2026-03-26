import { Shield, Users, Building2, CheckCircle, Filter, Download, LayoutGrid, X, Crown } from "lucide-react";
import { Badge } from "../../components/ui/badge";
import { Button } from "../../components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "../../components/ui/avatar";
import { Link } from "react-router";
import { useState } from "react";

export function TenantsListView() {
  const [activeFilters, setActiveFilters] = useState([
    { label: "Status: Active", value: "status-active" },
    { label: "Plan: Enterprise", value: "plan-enterprise" },
  ]);

  const stats = [
    { icon: Building2, iconBg: "bg-blue-100", iconColor: "text-blue-600", label: "Total Tenants", value: "8" },
    { icon: CheckCircle, iconBg: "bg-green-100", iconColor: "text-green-600", label: "Active Tenants", value: "6" },
    { icon: Crown, iconBg: "bg-purple-100", iconColor: "text-purple-600", label: "Enterprise Plans", value: "3" },
    { icon: Users, iconBg: "bg-orange-100", iconColor: "text-orange-600", label: "Total Users", value: "247" },
  ];

  const tenants = [
    {
      initials: "AC",
      initialsColor: "bg-blue-600",
      name: "Acme Corporation",
      id: "TNT-001",
      domain: "acme.example.com",
      subscription: "Enterprise",
      users: 47,
      status: "Active",
      statusColor: "bg-green-100 text-green-700",
      created: "Jan 15, 2024",
    },
    {
      initials: "GS",
      initialsColor: "bg-teal-600",
      name: "GlobalSync Inc",
      id: "TNT-002",
      domain: "globalsync.app",
      subscription: "Enterprise",
      users: 89,
      status: "Active",
      statusColor: "bg-green-100 text-green-700",
      created: "Dec 8, 2023",
    },
    {
      initials: "TI",
      initialsColor: "bg-orange-600",
      name: "TechInnovate",
      id: "TNT-003",
      domain: "techinnovate.io",
      subscription: "Professional",
      users: 32,
      status: "Active",
      statusColor: "bg-green-100 text-green-700",
      created: "Nov 22, 2023",
    },
    {
      initials: "DS",
      initialsColor: "bg-pink-600",
      name: "DataStream Co",
      id: "TNT-004",
      domain: "datastream.net",
      subscription: "Enterprise",
      users: 56,
      status: "Suspended",
      statusColor: "bg-yellow-100 text-yellow-700",
      created: "Oct 5, 2023",
    },
    {
      initials: "CS",
      initialsColor: "bg-cyan-600",
      name: "CloudSphere Ltd",
      id: "TNT-005",
      domain: "cloudsphere.com",
      subscription: "Starter",
      users: 12,
      status: "Active",
      statusColor: "bg-green-100 text-green-700",
      created: "Feb 1, 2024",
    },
  ];

  const removeFilter = (value: string) => {
    setActiveFilters(activeFilters.filter(f => f.value !== value));
  };

  const clearAllFilters = () => {
    setActiveFilters([]);
  };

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
              <div className="relative">
                <div className="absolute -top-1 -right-1 w-5 h-5 bg-red-500 rounded-full flex items-center justify-center">
                  <span className="text-white text-xs font-semibold">3</span>
                </div>
                <Button variant="outline" size="icon" className="w-10 h-10">
                  <span className="text-xl">🔔</span>
                </Button>
              </div>
              <Button className="bg-orange-500 hover:bg-orange-600 text-white">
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
                  <div className="flex items-center justify-between">
                    <div className={`${stat.iconBg} p-3 rounded-lg`}>
                      <Icon className={`w-6 h-6 ${stat.iconColor}`} />
                    </div>
                  </div>
                  <p className="text-3xl font-bold text-gray-900 mt-4">{stat.value}</p>
                  <p className="text-sm text-gray-600 mt-1">{stat.label}</p>
                </div>
              );
            })}
          </div>

          {/* Search and Filters */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 mb-6">
            <div className="flex items-center gap-4 mb-4">
              <div className="flex-1 relative">
                <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">🔍</span>
                <input
                  type="text"
                  placeholder="Search tenants..."
                  className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>
              <Button variant="outline">
                <Filter className="w-4 h-4 mr-2" />
                Filters
              </Button>
            </div>

            {activeFilters.length > 0 && (
              <div className="flex items-center gap-2 flex-wrap">
                <span className="text-sm text-gray-600">Active Filters:</span>
                {activeFilters.map((filter) => (
                  <Badge key={filter.value} className="bg-blue-100 text-blue-700 pr-1">
                    {filter.label}
                    <button
                      onClick={() => removeFilter(filter.value)}
                      className="ml-2 hover:bg-blue-200 rounded-full p-0.5"
                    >
                      <X className="w-3 h-3" />
                    </button>
                  </Badge>
                ))}
                <Button variant="link" size="sm" onClick={clearAllFilters} className="text-blue-600 h-auto p-0">
                  Clear All
                </Button>
              </div>
            )}
          </div>

          {/* Tenants Table */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
            <div className="border-b border-gray-200 px-6 py-4 flex items-center justify-between">
              <div className="flex items-center gap-4">
                <input type="checkbox" className="w-4 h-4 rounded border-gray-300" />
                <span className="text-sm text-gray-600">Select all</span>
              </div>
              <div className="flex items-center gap-2">
                <Button variant="outline" size="sm">
                  <Download className="w-4 h-4 mr-2" />
                  Export
                </Button>
                <Button variant="outline" size="sm">
                  <LayoutGrid className="w-4 h-4 mr-2" />
                  View
                </Button>
              </div>
            </div>

            <table className="w-full">
              <thead className="bg-gray-50">
                <tr>
                  <th className="text-left py-3 px-6 text-xs font-medium text-gray-700 uppercase">
                    <input type="checkbox" className="w-4 h-4 rounded border-gray-300" />
                  </th>
                  <th className="text-left py-3 px-4 text-xs font-medium text-gray-700 uppercase">Tenant</th>
                  <th className="text-left py-3 px-4 text-xs font-medium text-gray-700 uppercase">Domain</th>
                  <th className="text-left py-3 px-4 text-xs font-medium text-gray-700 uppercase">Subscription</th>
                  <th className="text-left py-3 px-4 text-xs font-medium text-gray-700 uppercase">Users</th>
                  <th className="text-left py-3 px-4 text-xs font-medium text-gray-700 uppercase">Status</th>
                  <th className="text-left py-3 px-4 text-xs font-medium text-gray-700 uppercase">Created</th>
                  <th className="text-left py-3 px-4 text-xs font-medium text-gray-700 uppercase">Actions</th>
                </tr>
              </thead>
              <tbody>
                {tenants.map((tenant, index) => (
                  <tr key={index} className="border-t border-gray-200 hover:bg-gray-50">
                    <td className="py-4 px-6">
                      <input type="checkbox" className="w-4 h-4 rounded border-gray-300" />
                    </td>
                    <td className="py-4 px-4">
                      <div className="flex items-center gap-3">
                        <div className={`${tenant.initialsColor} w-10 h-10 rounded-lg flex items-center justify-center`}>
                          <span className="text-white font-bold text-sm">{tenant.initials}</span>
                        </div>
                        <div>
                          <p className="font-medium text-gray-900">{tenant.name}</p>
                          <p className="text-sm text-gray-600">{tenant.id}</p>
                        </div>
                      </div>
                    </td>
                    <td className="py-4 px-4">
                      <span className="text-sm text-gray-900">{tenant.domain}</span>
                    </td>
                    <td className="py-4 px-4">
                      <Badge className={tenant.subscription === "Enterprise" ? "bg-purple-100 text-purple-700" : tenant.subscription === "Professional" ? "bg-blue-100 text-blue-700" : "bg-gray-100 text-gray-700"}>
                        {tenant.subscription === "Enterprise" && <Crown className="w-3 h-3 mr-1" />}
                        {tenant.subscription}
                      </Badge>
                    </td>
                    <td className="py-4 px-4">
                      <span className="text-sm text-gray-900">{tenant.users}</span>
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
                      <Button variant="ghost" size="sm">⋮</Button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>

            <div className="border-t border-gray-200 px-6 py-4 flex items-center justify-between">
              <p className="text-sm text-gray-600">Showing 1-5 of 8 tenants</p>
              <div className="flex items-center gap-2">
                <Button variant="outline" size="sm">&lt;</Button>
                <Button variant="outline" size="sm" className="bg-blue-600 text-white">1</Button>
                <Button variant="outline" size="sm">2</Button>
                <Button variant="outline" size="sm">&gt;</Button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
