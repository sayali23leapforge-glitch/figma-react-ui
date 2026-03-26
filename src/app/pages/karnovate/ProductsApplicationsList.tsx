import { Shield, Users, BarChart3, DollarSign, Calendar, MessageSquare, FileText, Settings, Search, Filter } from "lucide-react";
import { Badge } from "../../components/ui/badge";
import { Button } from "../../components/ui/button";
import { Link } from "react-router";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../../components/ui/select";

export function ProductsApplicationsList() {
  const stats = [
    { label: "Total Products", value: "8", color: "text-blue-600", bg: "bg-blue-50" },
    { label: "Active", value: "6", color: "text-green-600", bg: "bg-green-50" },
    { label: "Total Users", value: "1,247", color: "text-purple-600", bg: "bg-purple-50" },
    { label: "License Cost", value: "$45K", color: "text-orange-600", bg: "bg-orange-50" },
  ];

  const products = [
    {
      id: "iam",
      name: "IAM Security Suite",
      description: "Identity and Access Management Platform",
      icon: Shield,
      iconBg: "bg-blue-100",
      iconColor: "text-blue-600",
      status: "Active",
      statusColor: "bg-green-100 text-green-700",
      version: "2.1.0",
      users: 247,
      lastUpdated: "2 days ago",
      category: "Security",
    },
    {
      id: "hrm",
      name: "Human Resource Management",
      description: "Comprehensive HRM solution",
      icon: Users,
      iconBg: "bg-green-100",
      iconColor: "text-green-600",
      status: "Active",
      statusColor: "bg-green-100 text-green-700",
      version: "2.4.1",
      users: 247,
      lastUpdated: "2 days ago",
      category: "HR",
    },
    {
      id: "analytics",
      name: "Analytics Suite",
      description: "Advanced data analytics and reporting",
      icon: BarChart3,
      iconBg: "bg-purple-100",
      iconColor: "text-purple-600",
      status: "Active",
      statusColor: "bg-green-100 text-green-700",
      version: "3.0.2",
      users: 189,
      lastUpdated: "1 week ago",
      category: "Analytics",
    },
    {
      id: "payroll",
      name: "Payroll Management",
      description: "Automated payroll processing",
      icon: DollarSign,
      iconBg: "bg-yellow-100",
      iconColor: "text-yellow-600",
      status: "Active",
      statusColor: "bg-green-100 text-green-700",
      version: "1.8.5",
      users: 156,
      lastUpdated: "3 days ago",
      category: "Finance",
    },
    {
      id: "scheduling",
      name: "Employee Scheduling",
      description: "Workforce scheduling and management",
      icon: Calendar,
      iconBg: "bg-orange-100",
      iconColor: "text-orange-600",
      status: "Active",
      statusColor: "bg-green-100 text-green-700",
      version: "2.2.0",
      users: 198,
      lastUpdated: "5 days ago",
      category: "Operations",
    },
    {
      id: "helpdesk",
      name: "HelpDesk Pro",
      description: "Customer support and ticketing",
      icon: MessageSquare,
      iconBg: "bg-blue-100",
      iconColor: "text-blue-600",
      status: "Active",
      statusColor: "bg-green-100 text-green-700",
      version: "4.1.2",
      users: 134,
      lastUpdated: "1 day ago",
      category: "Support",
    },
    {
      id: "compliance",
      name: "Compliance Manager",
      description: "Regulatory compliance tracking",
      icon: FileText,
      iconBg: "bg-red-100",
      iconColor: "text-red-600",
      status: "Inactive",
      statusColor: "bg-gray-100 text-gray-700",
      version: "1.5.0",
      users: 0,
      lastUpdated: "2 months ago",
      category: "Compliance",
    },
    {
      id: "settings",
      name: "System Settings",
      description: "Global system configuration",
      icon: Settings,
      iconBg: "bg-gray-100",
      iconColor: "text-gray-600",
      status: "System",
      statusColor: "bg-blue-100 text-blue-700",
      version: "1.0.0",
      users: 8,
      lastUpdated: "Always active",
      category: "System",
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
              <span className="text-gray-900">Products & Apps</span>
            </nav>
          </div>
          <Button className="bg-orange-500 hover:bg-orange-600 text-white">
            + Add Product
          </Button>
        </div>
      </div>

      <div className="p-8">
        {/* Stats Cards */}
        <div className="grid grid-cols-4 gap-6 mb-6">
          {stats.map((stat, index) => (
            <div key={index} className={`${stat.bg} rounded-xl shadow-sm border border-gray-200 p-6`}>
              <h3 className="text-3xl font-bold text-gray-900 mb-1">{stat.value}</h3>
              <p className="text-sm text-gray-600">{stat.label}</p>
            </div>
          ))}
        </div>

        {/* Filters */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-4 mb-6">
          <div className="flex items-center gap-4">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
              <input
                type="text"
                placeholder="Search products..."
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>
            <Select defaultValue="all-status">
              <SelectTrigger className="w-[180px]">
                <SelectValue placeholder="All Status" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all-status">All Status</SelectItem>
                <SelectItem value="active">Active</SelectItem>
                <SelectItem value="inactive">Inactive</SelectItem>
              </SelectContent>
            </Select>
            <Select defaultValue="all-categories">
              <SelectTrigger className="w-[180px]">
                <SelectValue placeholder="All Categories" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all-categories">All Categories</SelectItem>
                <SelectItem value="security">Security</SelectItem>
                <SelectItem value="hr">HR</SelectItem>
                <SelectItem value="finance">Finance</SelectItem>
              </SelectContent>
            </Select>
            <Button variant="outline">
              <Filter className="w-4 h-4 mr-2" />
              Filter
            </Button>
          </div>
        </div>

        {/* Products Grid */}
        <div className="grid grid-cols-2 gap-6">
          {products.map((product) => {
            const Icon = product.icon;
            return (
              <Link
                key={product.id}
                to={`/karnovate/products/${product.id}`}
                className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 hover:shadow-md hover:border-blue-300 transition-all"
              >
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-center gap-4">
                    <div className={`${product.iconBg} p-4 rounded-xl`}>
                      <Icon className={`w-8 h-8 ${product.iconColor}`} />
                    </div>
                    <div>
                      <h3 className="text-lg font-semibold text-gray-900">{product.name}</h3>
                      <p className="text-sm text-gray-600">{product.description}</p>
                    </div>
                  </div>
                  <Badge className={product.statusColor}>{product.status}</Badge>
                </div>

                <div className="grid grid-cols-3 gap-4 pt-4 border-t border-gray-200">
                  <div>
                    <p className="text-xs text-gray-600 mb-1">Version</p>
                    <p className="text-sm font-medium text-gray-900">{product.version}</p>
                  </div>
                  <div>
                    <p className="text-xs text-gray-600 mb-1">Users</p>
                    <p className="text-sm font-medium text-gray-900">{product.users}</p>
                  </div>
                  <div>
                    <p className="text-xs text-gray-600 mb-1">Category</p>
                    <p className="text-sm font-medium text-gray-900">{product.category}</p>
                  </div>
                </div>

                <div className="mt-4 pt-4 border-t border-gray-200 flex items-center justify-between">
                  <p className="text-xs text-gray-600">Updated {product.lastUpdated}</p>
                  <Button variant="link" className="text-blue-600 p-0 h-auto">
                    Manage →
                  </Button>
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </div>
  );
}
