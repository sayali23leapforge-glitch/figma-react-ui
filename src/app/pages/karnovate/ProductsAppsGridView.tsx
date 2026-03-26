import { Shield, Users, MessageSquare, Briefcase, BarChart3, Grid3x3, List, Search } from "lucide-react";
import { Badge } from "../../components/ui/badge";
import { Button } from "../../components/ui/button";
import { Link } from "react-router";

export function ProductsAppsGridView() {
  const stats = [
    { label: "Total Products", value: "6", icon: Grid3x3, color: "text-blue-600", bg: "bg-blue-50" },
    { label: "Active", value: "3", icon: Shield, color: "text-green-600", bg: "bg-green-50" },
    { label: "Pending", value: "2", icon: MessageSquare, color: "text-yellow-600", bg: "bg-yellow-50" },
    { label: "Inactive", value: "1", icon: MessageSquare, color: "text-gray-600", bg: "bg-gray-50" },
  ];

  const products = [
    {
      id: "iam",
      name: "Identity & Access Management",
      description: "Core authentication and authorization",
      icon: Shield,
      iconBg: "bg-blue-100",
      iconColor: "text-blue-600",
      status: "Active",
      statusColor: "bg-green-100 text-green-700",
      users: 1247,
      tenants: 24,
      badge: "Active",
      badgeIcon: "🔥",
    },
    {
      id: "hrm",
      name: "Human Resource Management",
      description: "Employee management and HR workflows",
      icon: Users,
      iconBg: "bg-purple-100",
      iconColor: "text-purple-600",
      status: "Pending",
      statusColor: "bg-yellow-100 text-yellow-700",
      employees: 0,
      departments: 0,
      badge: "Pending",
      badgeIcon: "⚠️",
    },
    {
      id: "ticketing",
      name: "Ticketing System",
      description: "Support ticket management",
      icon: MessageSquare,
      iconBg: "bg-green-100",
      iconColor: "text-green-600",
      status: "Inactive",
      statusColor: "bg-gray-100 text-gray-700",
      tickets: 0,
      agents: 0,
      badge: "Inactive",
      badgeIcon: "⏸️",
    },
    {
      id: "crm",
      name: "Customer Relationship Manager",
      description: "Customer data and sales pipeline",
      icon: Briefcase,
      iconBg: "bg-orange-100",
      iconColor: "text-orange-600",
      status: "Active",
      statusColor: "bg-green-100 text-green-700",
      customers: 892,
      deals: 156,
      badge: "Active",
    },
    {
      id: "analytics",
      name: "Business Analytics",
      description: "Data insights and reporting",
      icon: BarChart3,
      iconBg: "bg-blue-100",
      iconColor: "text-blue-600",
      status: "Pending",
      statusColor: "bg-yellow-100 text-yellow-700",
      reports: 0,
      badge: "Pending",
      badgeIcon: "⚠️",
    },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b border-gray-200 px-8 py-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Products & Applications</h1>
            <nav className="flex items-center gap-2 text-sm text-gray-500 mt-2">
              <Link to="/karnovate" className="hover:text-gray-700">Home</Link>
              <span>/</span>
              <Link to="/karnovate/iam" className="hover:text-gray-700">IAM</Link>
              <span>/</span>
              <span className="text-gray-900">Products & Apps</span>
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
              + Add Product
            </Button>
          </div>
        </div>
      </div>

      <div className="p-8">
        {/* Stats Cards */}
        <div className="grid grid-cols-4 gap-6 mb-6">
          {stats.map((stat, index) => {
            const Icon = stat.icon;
            return (
              <div key={index} className={`${stat.bg} rounded-xl shadow-sm border border-gray-200 p-6`}>
                <div className="flex items-center gap-3 mb-2">
                  <div className="bg-white p-2 rounded-lg">
                    <Icon className={`w-5 h-5 ${stat.color}`} />
                  </div>
                </div>
                <h3 className="text-3xl font-bold text-gray-900 mb-1">{stat.value}</h3>
                <p className="text-sm text-gray-600">{stat.label}</p>
              </div>
            );
          })}
        </div>

        {/* Filters */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-4 mb-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4 flex-1">
              <div className="relative flex-1 max-w-md">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                <input
                  type="text"
                  placeholder="Search products..."
                  className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>
              <Button variant="outline">All Status</Button>
              <Button variant="outline">All Categories</Button>
            </div>
            <div className="flex items-center gap-2">
              <Button variant="outline" size="sm" className="bg-gray-100">
                <Grid3x3 className="w-4 h-4 mr-2" />
                Grid
              </Button>
              <Button variant="outline" size="sm">
                <List className="w-4 h-4 mr-2" />
                List
              </Button>
            </div>
          </div>
        </div>

        {/* Products Grid */}
        <div className="grid grid-cols-3 gap-6">
          {products.map((product) => {
            const Icon = product.icon;
            return (
              <div key={product.id} className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 hover:shadow-md hover:border-blue-300 transition-all">
                <div className="flex items-start justify-between mb-4">
                  <div className={`${product.iconBg} p-4 rounded-xl`}>
                    <Icon className={`w-8 h-8 ${product.iconColor}`} />
                  </div>
                  {product.badge && (
                    <Badge className={product.statusColor}>
                      {product.badgeIcon && <span className="mr-1">{product.badgeIcon}</span>}
                      {product.badge}
                    </Badge>
                  )}
                </div>

                <h3 className="text-lg font-semibold text-gray-900 mb-2">{product.name}</h3>
                <p className="text-sm text-gray-600 mb-4">{product.description}</p>

                <div className="grid grid-cols-2 gap-4 mb-4">
                  {product.users !== undefined && (
                    <div>
                      <p className="text-2xl font-bold text-gray-900">{product.users.toLocaleString()}</p>
                      <p className="text-xs text-gray-600">Users</p>
                    </div>
                  )}
                  {product.tenants !== undefined && (
                    <div>
                      <p className="text-2xl font-bold text-gray-900">{product.tenants}</p>
                      <p className="text-xs text-gray-600">Tenants</p>
                    </div>
                  )}
                  {product.employees !== undefined && (
                    <div>
                      <p className="text-2xl font-bold text-gray-900">{product.employees}</p>
                      <p className="text-xs text-gray-600">Employees</p>
                    </div>
                  )}
                  {product.departments !== undefined && (
                    <div>
                      <p className="text-2xl font-bold text-gray-900">{product.departments}</p>
                      <p className="text-xs text-gray-600">Departments</p>
                    </div>
                  )}
                  {product.tickets !== undefined && (
                    <div>
                      <p className="text-2xl font-bold text-gray-900">{product.tickets}</p>
                      <p className="text-xs text-gray-600">Tickets</p>
                    </div>
                  )}
                  {product.agents !== undefined && (
                    <div>
                      <p className="text-2xl font-bold text-gray-900">{product.agents}</p>
                      <p className="text-xs text-gray-600">Agents</p>
                    </div>
                  )}
                  {product.customers !== undefined && (
                    <div>
                      <p className="text-2xl font-bold text-gray-900">{product.customers}</p>
                      <p className="text-xs text-gray-600">Customers</p>
                    </div>
                  )}
                  {product.deals !== undefined && (
                    <div>
                      <p className="text-2xl font-bold text-gray-900">{product.deals}</p>
                      <p className="text-xs text-gray-600">Deals</p>
                    </div>
                  )}
                  {product.reports !== undefined && (
                    <div>
                      <p className="text-2xl font-bold text-gray-900">{product.reports}</p>
                      <p className="text-xs text-gray-600">Reports</p>
                    </div>
                  )}
                </div>

                <Button
                  className={`w-full ${
                    product.status === "Active"
                      ? "bg-blue-600 hover:bg-blue-700 text-white"
                      : "bg-orange-500 hover:bg-orange-600 text-white"
                  }`}
                >
                  {product.status === "Active" ? "Manage Product" : "Enable Product"}
                </Button>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
