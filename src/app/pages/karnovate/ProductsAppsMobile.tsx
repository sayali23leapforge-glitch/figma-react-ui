import { useState } from "react";
import { Link } from "react-router";
import { Menu, Search, ChevronRight } from "lucide-react";

interface Product {
  id: string;
  name: string;
  domain: string;
  status: "Enabled" | "Disabled" | "Updated";
  description: string;
  assignedUsers: number;
  assignedRoles: number;
  icon: string;
  color: string;
  statusColor: string;
}

export function ProductsAppsMobile() {
  const [searchQuery, setSearchQuery] = useState("");

  const products: Product[] = [
    {
      id: "hrm",
      name: "Human Resource Management",
      domain: "app-hrm.core",
      status: "Enabled",
      description: "Complete HR solution for employee management, payroll, attendance, and performance tracking",
      assignedUsers: 184,
      assignedRoles: 12,
      icon: "👥",
      color: "bg-blue-500",
      statusColor: "bg-green-500",
    },
    {
      id: "helpdesk",
      name: "Helpdesk & Support",
      domain: "app-helpdesk.core",
      status: "Enabled",
      description: "Ticket management system for customer support, internal IT help, and service requests",
      assignedUsers: 92,
      assignedRoles: 8,
      icon: "🎧",
      color: "bg-orange-500",
      statusColor: "bg-green-500",
    },
    {
      id: "crm",
      name: "Customer Relationship",
      domain: "app-crm.core",
      status: "Enabled",
      description: "Manage customer interactions, sales pipeline, leads, and relationship tracking",
      assignedUsers: 156,
      assignedRoles: 10,
      icon: "🤝",
      color: "bg-green-500",
      statusColor: "bg-green-500",
    },
    {
      id: "finance",
      name: "Finance & Accounting",
      domain: "app-finance.core",
      status: "Disabled",
      description: "Comprehensive financial management including invoicing, expenses, and reporting",
      assignedUsers: 0,
      assignedRoles: 0,
      icon: "📊",
      color: "bg-teal-500",
      statusColor: "bg-gray-400",
    },
    {
      id: "project",
      name: "Project Management",
      domain: "app-project.core",
      status: "Enabled",
      description: "Track projects, tasks, milestones, and team collaboration in one place",
      assignedUsers: 203,
      assignedRoles: 14,
      icon: "📋",
      color: "bg-purple-500",
      statusColor: "bg-green-500",
    },
    {
      id: "inventory",
      name: "Inventory Management",
      domain: "app-inventory.core",
      status: "Enabled",
      description: "Stock tracking, warehouse management, and supply chain operations",
      assignedUsers: 67,
      assignedRoles: 6,
      icon: "📦",
      color: "bg-red-500",
      statusColor: "bg-green-500",
    },
    {
      id: "analytics",
      name: "Analytics & Reports",
      domain: "app-analytics.core",
      status: "Enabled",
      description: "Business intelligence, data visualization, and custom reporting dashboards",
      assignedUsers: 128,
      assignedRoles: 9,
      icon: "📈",
      color: "bg-indigo-500",
      statusColor: "bg-green-500",
    },
    {
      id: "marketplace",
      name: "Marketplace",
      domain: "app-marketplace.core",
      status: "Updated",
      description: "E-commerce platform for product listings, orders, and vendor management",
      assignedUsers: 45,
      assignedRoles: 7,
      icon: "🛒",
      color: "bg-pink-500",
      statusColor: "bg-orange-500",
    },
  ];

  const filteredProducts = products.filter(
    (product) =>
      product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      product.domain.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      {/* Header */}
      <div className="bg-white border-b">
        <div className="px-4 py-3 flex items-center justify-between">
          <button className="p-2 hover:bg-gray-100 rounded-lg">
            <Menu className="w-6 h-6 text-gray-700" />
          </button>

          <h1 className="text-lg font-semibold text-gray-900">Products & Apps</h1>

          <button className="p-2 hover:bg-gray-100 rounded-lg">
            <Search className="w-5 h-5 text-gray-600" />
          </button>
        </div>
      </div>

      {/* Breadcrumb */}
      <div className="bg-white border-b px-4 py-2">
        <div className="flex items-center gap-2 text-sm text-gray-500">
          <Link to="/karnovate" className="hover:text-gray-700">Home</Link>
          <ChevronRight className="w-4 h-4" />
          <Link to="/karnovate/iam" className="hover:text-gray-700">IAM</Link>
          <ChevronRight className="w-4 h-4" />
          <span className="text-gray-900">Products & Applications</span>
        </div>
      </div>

      {/* Products List */}
      <div className="flex-1 overflow-y-auto p-4 space-y-3">
        {filteredProducts.map((product) => (
          <Link
            key={product.id}
            to={`/karnovate/products/${product.id}`}
            className="block bg-white rounded-lg border border-gray-200 p-4 hover:shadow-md transition-shadow"
          >
            <div className="flex items-start justify-between mb-3">
              <div className="flex items-center gap-3">
                <div className={`w-12 h-12 ${product.color} rounded-xl flex items-center justify-center text-2xl`}>
                  {product.icon}
                </div>
                <div className="flex-1">
                  <h3 className="font-semibold text-gray-900">{product.name}</h3>
                  <p className="text-xs text-gray-500 mt-0.5">{product.domain}</p>
                </div>
              </div>

              <label className="relative inline-flex items-center cursor-pointer">
                <input
                  type="checkbox"
                  className="sr-only peer"
                  checked={product.status === "Enabled" || product.status === "Updated"}
                  onChange={(e) => e.preventDefault()}
                />
                <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-green-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-green-500"></div>
              </label>
            </div>

            <div className="mb-3">
              <span
                className={`inline-block px-2 py-1 text-xs rounded ${
                  product.status === "Enabled"
                    ? "bg-green-100 text-green-700"
                    : product.status === "Updated"
                    ? "bg-orange-100 text-orange-700"
                    : "bg-gray-100 text-gray-700"
                }`}
              >
                {product.status}
              </span>
            </div>

            <p className="text-sm text-gray-600 mb-4">{product.description}</p>

            <div className="flex items-center gap-6">
              <div>
                <p className="text-xs text-gray-500 mb-1">Assigned Users</p>
                <p className="text-xl font-semibold text-blue-600">{product.assignedUsers}</p>
              </div>
              <div>
                <p className="text-xs text-gray-500 mb-1">Assigned Roles</p>
                <p className="text-xl font-semibold text-purple-600">{product.assignedRoles}</p>
              </div>
            </div>

            {product.status !== "Disabled" && (
              <div className="mt-4 pt-4 border-t border-gray-100">
                <div className="flex items-center gap-2 text-xs text-gray-500">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
                    />
                  </svg>
                  <span>All changes are logged in audit trail</span>
                </div>
              </div>
            )}
          </Link>
        ))}
      </div>
    </div>
  );
}
