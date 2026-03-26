import { Users, Handshake, TrendingUp, ClipboardList, BarChart3, FileText, CheckCircle2 } from "lucide-react";
import { Badge } from "../../components/ui/badge";
import { Button } from "../../components/ui/button";
import { Link, useNavigate } from "react-router";

export function SelectProductPage() {
  const navigate = useNavigate();

  const products = [
    {
      id: "hrm",
      icon: Users,
      iconBg: "bg-blue-100",
      iconColor: "text-blue-600",
      name: "Human Resource Management",
      description: "Complete HR solution for employee management, attendance tracking, and performance evaluation.",
      status: "Active",
      statusColor: "bg-green-100 text-green-700",
      features: ["Employee Database", "Payroll Management", "Performance Tracking"],
      users: "247 Users",
      link: "/karnovate/product-detail-overview",
    },
    {
      id: "crm",
      icon: Handshake,
      iconBg: "bg-purple-100",
      iconColor: "text-purple-600",
      name: "Customer Relationship Management",
      description: "Comprehensive CRM platform for managing customer interactions, sales pipeline, and marketing campaigns.",
      status: "Pending",
      statusColor: "bg-yellow-100 text-yellow-700",
      features: ["Lead Management", "Sales Pipeline", "Customer Analytics"],
      users: "Not Activated",
      link: "/karnovate/enable-product",
    },
    {
      id: "erp",
      icon: TrendingUp,
      iconBg: "bg-green-100",
      iconColor: "text-green-600",
      name: "Enterprise Resource Planning",
      description: "Integrated business management suite covering finance, inventory control, and supply chain operations.",
      status: "Active",
      statusColor: "bg-green-100 text-green-700",
      features: ["Financial Management", "Inventory Control", "Supply Chain"],
      users: "156 Users",
      link: "/karnovate/product-detail-overview",
    },
    {
      id: "pm",
      icon: ClipboardList,
      iconBg: "bg-orange-100",
      iconColor: "text-orange-600",
      name: "Project Management",
      description: "Advanced project planning and collaboration platform with task management, timeline tracking, and team coordination.",
      status: "Inactive",
      statusColor: "bg-red-100 text-red-700",
      features: ["Task Management", "Team Collaboration", "Timeline Tracking"],
      users: "Not Activated",
      link: "/karnovate/enable-product",
    },
    {
      id: "bi",
      icon: BarChart3,
      iconBg: "bg-purple-100",
      iconColor: "text-purple-600",
      name: "Business Intelligence",
      description: "Data analytics and reporting platform with interactive dashboards, data tracking, and predictive insights.",
      status: "Pending",
      statusColor: "bg-yellow-100 text-yellow-700",
      features: ["Interactive Dashboards", "Data Analytics", "Custom Reports"],
      users: "Not Activated",
      link: "/karnovate/enable-product",
    },
    {
      id: "dm",
      icon: FileText,
      iconBg: "bg-teal-100",
      iconColor: "text-teal-600",
      name: "Document Management",
      description: "Secure document storage and collaboration system with version control, workflow automation, and compliance features.",
      status: "Active",
      statusColor: "bg-green-100 text-green-700",
      features: ["Document Storage"],
      users: "Not Activated",
      link: "/karnovate/product-detail-overview",
    },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b border-gray-200 px-8 py-6">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Select Product</h1>
            <nav className="flex items-center gap-2 text-sm text-gray-500 mt-2">
              <Link to="/karnovate" className="text-blue-600 hover:text-blue-700">Home</Link>
              <span>/</span>
              <Link to="/karnovate/products" className="text-blue-600 hover:text-blue-700">Products & Apps</Link>
              <span>/</span>
              <span className="text-gray-900">Select Product</span>
            </nav>
          </div>
          <div className="relative">
            <div className="absolute -top-1 -right-1 w-5 h-5 bg-red-500 rounded-full flex items-center justify-center">
              <span className="text-white text-xs font-semibold">3</span>
            </div>
            <Button variant="outline" size="icon" className="w-10 h-10">
              <span className="text-xl">🔔</span>
            </Button>
          </div>
        </div>
      </div>

      <div className="max-w-6xl mx-auto p-8">
        {/* Page Header */}
        <div className="text-center mb-10">
          <h2 className="text-3xl font-bold text-gray-900 mb-3">Choose a Product to View Details</h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Select any product below to view its configuration, status, and management options
          </p>
        </div>

        {/* Products Grid */}
        <div className="grid grid-cols-3 gap-6">
          {products.map((product) => {
            const Icon = product.icon;
            return (
              <button
                key={product.id}
                onClick={() => navigate(product.link)}
                className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 text-left hover:shadow-lg hover:border-blue-300 transition-all group"
              >
                <div className="flex items-start justify-between mb-4">
                  <div className={`${product.iconBg} p-4 rounded-xl group-hover:scale-110 transition-transform`}>
                    <Icon className={`w-8 h-8 ${product.iconColor}`} />
                  </div>
                  <Badge className={product.statusColor}>{product.status}</Badge>
                </div>

                <h3 className="text-lg font-bold text-gray-900 mb-2 group-hover:text-blue-600 transition-colors">
                  {product.name}
                </h3>
                <p className="text-sm text-gray-600 mb-4 line-clamp-2">{product.description}</p>

                <div className="space-y-2 mb-4">
                  {product.features.map((feature, index) => (
                    <div key={index} className="flex items-center gap-2 text-sm text-gray-700">
                      <CheckCircle2 className="w-4 h-4 text-green-600 flex-shrink-0" />
                      <span>{feature}</span>
                    </div>
                  ))}
                </div>

                <div className="pt-4 border-t border-gray-200 flex items-center justify-between">
                  <span className="text-sm text-gray-600">{product.users}</span>
                  <span className="text-blue-600 font-medium group-hover:translate-x-1 transition-transform inline-flex items-center gap-1">
                    View Details →
                  </span>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
