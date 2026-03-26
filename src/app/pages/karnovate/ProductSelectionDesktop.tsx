import { Link } from "react-router";
import {
  Bell, User, Plus, ChevronDown, Settings, Server, Shield,
  FileText, Activity, HelpCircle, Headphones, Users, Calendar,
  ShoppingCart, BarChart3, Store, Search, Filter
} from "lucide-react";

export function ProductSelectionDesktop() {
  const products = [
    { id: "iam", name: "IAM Admin", description: "Identity and Access Management platform for user authentication, authorization, and security policies across your organization.", icon: Shield, color: "bg-blue-500", badge: "RECENTLY USED", users: 1247, tenants: 24, access: "Admin Access", control: "Full Control" },
    { id: "hrm", name: "HRM Suite", description: "Human Resource Management system for employee data, payroll, attendance, performance reviews, and workforce analytics.", icon: Users, color: "bg-purple-500", badge: null, employees: 892, departments: 12, access: "User Access", control: "Standard" },
    { id: "ticketing", name: "Ticketing System", description: "IT service and support ticket management platform for handling customer inquiries, issues, and service requests.", icon: Calendar, color: "bg-orange-500", badge: "RESTRICTED", tickets: 1295, teams: 18, access: "No Access", control: "Restricted" },
    { id: "crm", name: "CRM Platform", description: "Customer Relationship Management platform for sales pipeline, lead tracking, customer interactions, and revenue analytics.", icon: ShoppingCart, color: "bg-green-500", badge: "BETA", contacts: 5430, deals: 234, access: "User Access", control: "Read Only" },
    { id: "analytics", name: "Analytics Hub", description: "Business intelligence and analytics platform with dashboards, reports, data visualization, and predictive insights.", icon: BarChart3, color: "bg-indigo-500", badge: null, datasets: 40, reports: 128, access: "Admin Access", control: "Full Control" },
    { id: "marketplace", name: "App Marketplace", description: "Enterprise app store for discovering, installing, and managing third-party integrations and add-on extensions.", icon: Store, color: "bg-pink-500", badge: "COMING SOON", apps: 100, categories: 75, access: "Coming Soon", control: "Preview" },
  ];

  return (
    <div className="flex min-h-screen bg-gray-50">
      {/* Sidebar */}
      <div className="w-64 bg-slate-800 text-white flex flex-col">
        <div className="p-4 border-b border-slate-700">
          <div className="flex items-center gap-2 mb-4">
            <div className="w-10 h-10 bg-orange-500 rounded-lg flex items-center justify-center">
              <span className="text-xl">K</span>
            </div>
            <div>
              <h1 className="font-semibold">Karnovate</h1>
              <p className="text-xs text-gray-400">Enterprise Suite</p>
            </div>
          </div>
          <div className="flex items-center gap-2 px-3 py-2 bg-green-500/20 rounded-md">
            <div className="w-2 h-2 bg-green-500 rounded-full"></div>
            <span className="text-sm text-green-400">Production</span>
          </div>
        </div>

        <div className="p-4 border-b border-slate-700">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 bg-orange-500 rounded-full flex items-center justify-center">
              <span className="text-sm">IA</span>
            </div>
            <div className="flex-1">
              <p className="text-sm font-medium">IAM Admin</p>
              <p className="text-xs text-gray-400">Identity & Access</p>
            </div>
            <ChevronDown className="w-4 h-4" />
          </div>
        </div>

        <nav className="flex-1 py-4">
          <Link to="/karnovate" className="flex items-center gap-3 px-4 py-2.5 text-gray-300 hover:bg-slate-700">
            <Activity className="w-5 h-5" />
            <span>Dashboard</span>
          </Link>

          <div className="mt-4 px-4 text-xs font-semibold text-gray-500 mb-2">CORE MANAGEMENT</div>

          <Link to="/karnovate/tenants" className="flex items-center gap-3 px-4 py-2.5 text-gray-300 hover:bg-slate-700">
            <Server className="w-5 h-5" />
            <span>Tenants</span>
            <span className="ml-auto text-xs bg-gray-700 px-2 py-0.5 rounded-full">8</span>
          </Link>

          <Link to="/karnovate/users" className="flex items-center gap-3 px-4 py-2.5 text-gray-300 hover:bg-slate-700">
            <User className="w-5 h-5" />
            <span>Users</span>
            <span className="ml-auto text-xs bg-gray-700 px-2 py-0.5 rounded-full">247</span>
          </Link>

          <Link to="/karnovate/products" className="flex items-center gap-3 px-4 py-2.5 bg-slate-700 text-white border-l-4 border-orange-500">
            <Settings className="w-5 h-5" />
            <span>Product Selection</span>
          </Link>
        </nav>

        <div className="border-t border-slate-700 py-4">
          <Link to="/help" className="flex items-center gap-3 px-4 py-2.5 text-gray-300 hover:bg-slate-700">
            <HelpCircle className="w-5 h-5" />
            <span>Help Center</span>
          </Link>
        </div>

        <div className="p-4 border-t border-slate-700">
          <div className="flex items-center gap-3">
            <img
              src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=40&h=40&fit=crop"
              alt="User"
              className="w-10 h-10 rounded-full"
            />
            <div className="flex-1">
              <p className="text-sm font-medium">Michael Chen</p>
              <p className="text-xs text-gray-400">Super Admin</p>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1">
        {/* Header */}
        <div className="bg-white border-b px-8 py-4">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-semibold text-gray-900">Product Selection</h1>
              <div className="flex items-center gap-2 text-sm text-gray-500 mt-1">
                <Link to="/" className="hover:text-gray-700">Home</Link>
                <span>/</span>
                <span className="text-gray-900">Products</span>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <button className="p-2 hover:bg-gray-100 rounded-lg relative">
                <Bell className="w-5 h-5 text-gray-600" />
                <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full"></span>
              </button>
              <button className="flex items-center gap-2 px-4 py-2 bg-orange-500 text-white rounded-lg hover:bg-orange-600">
                <span>Request Access</span>
              </button>
            </div>
          </div>
        </div>

        {/* Welcome Banner */}
        <div className="mx-8 my-6">
          <div className="bg-gradient-to-r from-blue-600 to-purple-600 rounded-xl p-8 text-white">
            <div className="flex items-start justify-between">
              <div className="flex-1">
                <h2 className="text-2xl font-semibold mb-2">Welcome to Karnovate Enterprise Suite</h2>
                <p className="text-blue-100 mb-4">
                  Select a product to launch and start managing your enterprise operations
                </p>
                <div className="flex items-center gap-6">
                  <div className="flex items-center gap-2">
                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M10.894 2.553a1 1 0 00-1.788 0l-7 14a1 1 0 001.169 1.409l5-1.429A1 1 0 009 15.571V11a1 1 0 112 0v4.571a1 1 0 00.725.962l5 1.428a1 1 0 001.17-1.408l-7-14z" />
                    </svg>
                    <span className="text-sm">3 Products Available</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M10 9a3 3 0 100-6 3 3 0 000 6zm-7 9a7 7 0 1114 0H3z" clipRule="evenodd" />
                    </svg>
                    <span className="text-sm">Last accessed: IAM Admin</span>
                  </div>
                </div>
              </div>
              <div className="w-20 h-20 bg-white/20 rounded-full flex items-center justify-center backdrop-blur-sm">
                <svg className="w-10 h-10" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M10.894 2.553a1 1 0 00-1.788 0l-7 14a1 1 0 001.169 1.409l5-1.429A1 1 0 009 15.571V11a1 1 0 112 0v4.571a1 1 0 00.725.962l5 1.428a1 1 0 001.17-1.408l-7-14z" />
                </svg>
              </div>
            </div>
          </div>
        </div>

        {/* Filters */}
        <div className="px-8 mb-6 flex items-center justify-between">
          <h2 className="text-lg font-semibold text-gray-900">Available Products</h2>
          <div className="flex items-center gap-3">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
              <input
                type="text"
                placeholder="Search products..."
                className="pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
            <button className="flex items-center gap-2 px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50">
              <Filter className="w-4 h-4" />
              <span>All Products</span>
            </button>
            <button className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50">
              Sort by Name
            </button>
          </div>
        </div>

        {/* Products Grid */}
        <div className="px-8 pb-8 grid grid-cols-2 gap-6">
          {products.map((product) => {
            const Icon = product.icon;
            return (
              <div key={product.id} className="bg-white border border-gray-200 rounded-lg p-6 hover:shadow-lg transition-shadow">
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-center gap-3">
                    <div className={`w-14 h-14 ${product.color} rounded-xl flex items-center justify-center`}>
                      <Icon className="w-7 h-7 text-white" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-gray-900">{product.name}</h3>
                      {product.badge && (
                        <span className={`inline-block mt-1 text-xs px-2 py-0.5 rounded ${
                          product.badge === "RECENTLY USED" ? "bg-green-100 text-green-700" :
                          product.badge === "RESTRICTED" ? "bg-red-100 text-red-700" :
                          product.badge === "BETA" ? "bg-blue-100 text-blue-700" :
                          "bg-orange-100 text-orange-700"
                        }`}>
                          {product.badge}
                        </span>
                      )}
                    </div>
                  </div>
                </div>

                <p className="text-sm text-gray-600 mb-4">{product.description}</p>

                <div className="flex items-center gap-4 mb-4">
                  {Object.entries(product).filter(([key]) => !['id', 'name', 'description', 'icon', 'color', 'badge', 'access', 'control'].includes(key)).map(([key, value], idx) => (
                    <div key={idx} className="text-sm">
                      <span className="text-gray-500 capitalize">{key}:</span>
                      <span className="font-semibold text-gray-900 ml-1">{value}</span>
                    </div>
                  ))}
                </div>

                <div className="flex items-center gap-2 mb-4">
                  <span className={`inline-flex items-center gap-1 px-2.5 py-1 rounded text-xs font-medium ${
                    product.access.includes("Admin") ? "bg-blue-100 text-blue-700" :
                    product.access.includes("No") ? "bg-gray-100 text-gray-700" :
                    product.access.includes("Coming") ? "bg-orange-100 text-orange-700" :
                    "bg-green-100 text-green-700"
                  }`}>
                    <Shield className="w-3 h-3" />
                    {product.access}
                  </span>
                  <span className="text-xs px-2.5 py-1 bg-gray-100 text-gray-700 rounded font-medium">
                    {product.control}
                  </span>
                </div>

                <button className={`w-full py-2.5 rounded-lg font-medium ${
                  product.access === "No Access" || product.access === "Coming Soon"
                    ? "bg-gray-100 text-gray-400 cursor-not-allowed"
                    : product.color + " text-white hover:opacity-90"
                }`} disabled={product.access === "No Access" || product.access === "Coming Soon"}>
                  {product.access === "No Access" ? "Access Restricted" :
                   product.access === "Coming Soon" ? "Coming Soon" :
                   `Launch ${product.name} →`}
                </button>
              </div>
            );
          })}
        </div>

        {/* Bottom Stats */}
        <div className="px-8 pb-8">
          <div className="bg-white border border-gray-200 rounded-lg p-6">
            <div className="grid grid-cols-4 gap-6 text-center">
              <div>
                <div className="text-3xl font-semibold text-gray-900 mb-1">6</div>
                <div className="text-sm text-gray-500">Total Products</div>
              </div>
              <div>
                <div className="text-3xl font-semibold text-green-600 mb-1">4</div>
                <div className="text-sm text-gray-500">Accessible Products</div>
              </div>
              <div>
                <div className="text-3xl font-semibold text-blue-600 mb-1">2</div>
                <div className="text-sm text-gray-500">Admin Access</div>
              </div>
              <div>
                <div className="text-3xl font-semibold text-orange-600 mb-1">1</div>
                <div className="text-sm text-gray-500">Recently Used</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
