import { useState } from "react";
import { Link } from "react-router";
import {
  Search, Filter, LayoutGrid, List, Bell, User, Plus, ChevronDown,
  Settings, Server, Shield, FileText, Activity, HelpCircle, Headphones
} from "lucide-react";

interface Product {
  id: string;
  name: string;
  domain: string;
  status: "Enabled" | "Disabled";
  description: string;
  assignedUsers: number;
  assignedRoles: number;
  icon: string;
  color: string;
}

export function ProductsAppsDesktop() {
  const [viewMode, setViewMode] = useState<"card" | "table">("card");
  const [searchQuery, setSearchQuery] = useState("");

  const products: Product[] = [
    {
      id: "hrm",
      name: "Human Resource Management",
      domain: "app-hrm.core",
      status: "Enabled",
      description: "Complete HR solution for employee management, payroll, attendance, and performance tracking.",
      assignedUsers: 184,
      assignedRoles: 12,
      icon: "👥",
      color: "bg-blue-500",
    },
    {
      id: "helpdesk",
      name: "Helpdesk & Support",
      domain: "app-helpdesk.core",
      status: "Enabled",
      description: "Ticket management system for customer support, internal IT help, and service requests.",
      assignedUsers: 92,
      assignedRoles: 8,
      icon: "🎧",
      color: "bg-orange-500",
    },
    {
      id: "crm",
      name: "Customer Relationship",
      domain: "app-crm.core",
      status: "Enabled",
      description: "Manage customer interactions, sales pipeline, leads, and relationship tracking.",
      assignedUsers: 156,
      assignedRoles: 10,
      icon: "🤝",
      color: "bg-green-500",
    },
    {
      id: "finance",
      name: "Finance & Accounting",
      domain: "app-finance.core",
      status: "Disabled",
      description: "Comprehensive financial management including invoicing, expenses, and reporting.",
      assignedUsers: 0,
      assignedRoles: 0,
      icon: "💰",
      color: "bg-teal-500",
    },
    {
      id: "project",
      name: "Project Management",
      domain: "app-project.core",
      status: "Enabled",
      description: "Track projects, tasks, milestones, and team collaboration in one place.",
      assignedUsers: 203,
      assignedRoles: 14,
      icon: "📋",
      color: "bg-purple-500",
    },
    {
      id: "inventory",
      name: "Inventory Management",
      domain: "app-inventory.core",
      status: "Enabled",
      description: "Stock tracking, warehouse management, and supply chain operations.",
      assignedUsers: 67,
      assignedRoles: 6,
      icon: "📦",
      color: "bg-red-500",
    },
    {
      id: "analytics",
      name: "Analytics & Reporting",
      domain: "app-analytics.core",
      status: "Enabled",
      description: "Business intelligence, data visualization, and custom reporting dashboards.",
      assignedUsers: 128,
      assignedRoles: 9,
      icon: "📊",
      color: "bg-indigo-500",
    },
    {
      id: "compliance",
      name: "Compliance & Audit",
      domain: "app-compliance.core",
      status: "Disabled",
      description: "Regulatory compliance tracking, audit logs, and policy management system.",
      assignedUsers: 0,
      assignedRoles: 0,
      icon: "🔍",
      color: "bg-cyan-500",
    },
  ];

  const stats = {
    total: products.length,
    enabled: products.filter((p) => p.status === "Enabled").length,
    disabled: products.filter((p) => p.status === "Disabled").length,
  };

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
            <span className="ml-auto text-xs bg-blue-600 px-2 py-0.5 rounded-full">12</span>
          </Link>

          <div className="mt-6 px-4 text-xs font-semibold text-gray-500 mb-2">CORE MANAGEMENT</div>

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

          <Link to="/karnovate/roles" className="flex items-center gap-3 px-4 py-2.5 text-gray-300 hover:bg-slate-700">
            <Shield className="w-5 h-5" />
            <span>Roles & Permissions</span>
            <ChevronDown className="w-4 h-4 ml-auto" />
          </Link>

          <Link to="/karnovate/products" className="flex items-center gap-3 px-4 py-2.5 bg-slate-700 text-white border-l-4 border-orange-500">
            <Settings className="w-5 h-5" />
            <span>Products & Apps</span>
          </Link>

          <div className="mt-6 px-4 text-xs font-semibold text-gray-500 mb-2">SECURITY</div>

          <Link to="/karnovate/security" className="flex items-center gap-3 px-4 py-2.5 text-gray-300 hover:bg-slate-700">
            <Shield className="w-5 h-5" />
            <span>Security Policies</span>
            <span className="ml-auto text-xs bg-yellow-600 px-2 py-0.5 rounded-full">⚠</span>
          </Link>

          <Link to="/karnovate/audit" className="flex items-center gap-3 px-4 py-2.5 text-gray-300 hover:bg-slate-700">
            <FileText className="w-5 h-5" />
            <span>Audit Logs</span>
            <div className="w-2 h-2 bg-red-500 rounded-full ml-auto"></div>
          </Link>
        </nav>

        <div className="border-t border-slate-700 py-4">
          <Link to="/help" className="flex items-center gap-3 px-4 py-2.5 text-gray-300 hover:bg-slate-700">
            <HelpCircle className="w-5 h-5" />
            <span>Help Center</span>
          </Link>
          <Link to="/support" className="flex items-center gap-3 px-4 py-2.5 text-gray-300 hover:bg-slate-700">
            <Headphones className="w-5 h-5" />
            <span>Support</span>
          </Link>
        </div>

        <div className="p-4 border-t border-slate-700">
          <div className="flex items-center gap-3">
            <img
              src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop"
              alt="User"
              className="w-10 h-10 rounded-full"
            />
            <div className="flex-1">
              <p className="text-sm font-medium">Michael Chen</p>
              <p className="text-xs text-gray-400">Super Admin</p>
            </div>
            <button className="p-1 hover:bg-slate-700 rounded">
              <Settings className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1">
        {/* Header */}
        <div className="bg-white border-b px-8 py-4">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-semibold text-gray-900">Products & Applications</h1>
              <div className="flex items-center gap-2 text-sm text-gray-500 mt-1">
                <Link to="/" className="hover:text-gray-700">Home</Link>
                <span>/</span>
                <Link to="/karnovate" className="hover:text-gray-700">IAM</Link>
                <span>/</span>
                <span className="text-gray-900">Products & Applications</span>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                <input
                  type="text"
                  placeholder="Search products..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10 pr-4 py-2 w-64 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
              <button className="p-2 hover:bg-gray-100 rounded-lg">
                <Filter className="w-5 h-5 text-gray-600" />
              </button>
            </div>
          </div>
        </div>

        {/* Stats Bar */}
        <div className="bg-white border-b px-8 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-8">
              <div className="text-sm">
                <span className="text-gray-500">Total Products:</span>{" "}
                <span className="font-semibold text-gray-900">{stats.total}</span>
              </div>
              <div className="text-sm">
                <span className="text-gray-500">Enabled:</span>{" "}
                <span className="font-semibold text-green-600">{stats.enabled}</span>
              </div>
              <div className="text-sm">
                <span className="text-gray-500">Disabled:</span>{" "}
                <span className="font-semibold text-red-600">{stats.disabled}</span>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <button
                onClick={() => setViewMode("card")}
                className={`p-2 rounded-lg ${viewMode === "card" ? "bg-blue-100 text-blue-600" : "text-gray-600 hover:bg-gray-100"}`}
              >
                <LayoutGrid className="w-5 h-5" />
              </button>
              <button
                onClick={() => setViewMode("table")}
                className={`p-2 rounded-lg ${viewMode === "table" ? "bg-blue-100 text-blue-600" : "text-gray-600 hover:bg-gray-100"}`}
              >
                <List className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>

        {/* Products Grid */}
        <div className="p-8">
          <div className="grid grid-cols-2 gap-6">
            {products.map((product) => (
              <div key={product.id} className="bg-white border border-gray-200 rounded-lg p-6 hover:shadow-lg transition-shadow">
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-center gap-3">
                    <div className={`w-14 h-14 ${product.color} rounded-xl flex items-center justify-center text-2xl`}>
                      {product.icon}
                    </div>
                    <div>
                      <h3 className="font-semibold text-gray-900">{product.name}</h3>
                      <p className="text-sm text-gray-500 mt-0.5">{product.domain}</p>
                    </div>
                  </div>

                  <label className="relative inline-flex items-center cursor-pointer">
                    <input
                      type="checkbox"
                      className="sr-only peer"
                      checked={product.status === "Enabled"}
                      onChange={() => {}}
                    />
                    <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-green-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-green-500"></div>
                  </label>
                </div>

                <div className="mb-4">
                  <span
                    className={`inline-block px-3 py-1 text-xs font-medium rounded ${
                      product.status === "Enabled" ? "bg-green-100 text-green-700" : "bg-gray-100 text-gray-700"
                    }`}
                  >
                    {product.status}
                  </span>
                </div>

                <p className="text-sm text-gray-600 mb-6">{product.description}</p>

                <div className="flex items-center gap-8 mb-4">
                  <div>
                    <p className="text-xs text-gray-500 mb-1">Assigned Users</p>
                    <p className="text-2xl font-semibold text-blue-600">{product.assignedUsers}</p>
                  </div>
                  <div>
                    <p className="text-xs text-gray-500 mb-1">Assigned Roles</p>
                    <p className="text-2xl font-semibold text-purple-600">{product.assignedRoles}</p>
                  </div>
                </div>

                {product.status === "Enabled" && (
                  <div className="pt-4 border-t border-gray-100">
                    <div className="flex items-center gap-2 text-xs text-gray-500">
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                      <span>All changes are logged in audit trail</span>
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
