import { Shield, Users, BarChart3, DollarSign, Calendar, MessageSquare, Briefcase, Database, Search, Star, Download } from "lucide-react";
import { Badge } from "../../components/ui/badge";
import { Button } from "../../components/ui/button";
import { Link } from "react-router";

export function ApplicationCatalog() {
  const categories = [
    { id: "all", label: "All Apps", count: 12 },
    { id: "installed", label: "Installed", count: 8 },
    { id: "security", label: "Security", count: 3 },
    { id: "hr", label: "HR & Workforce", count: 4 },
    { id: "finance", label: "Finance", count: 2 },
    { id: "analytics", label: "Analytics", count: 3 },
  ];

  const applications = [
    {
      id: "iam",
      name: "IAM Security Suite",
      description: "Complete identity and access management platform with SSO, MFA, and RBAC",
      icon: Shield,
      iconBg: "bg-blue-100",
      iconColor: "text-blue-600",
      category: "Security",
      rating: 4.9,
      reviews: 247,
      installed: true,
      version: "2.1.0",
      price: "Enterprise",
    },
    {
      id: "hrm",
      name: "Human Resource Management",
      description: "End-to-end HR solution covering recruitment, onboarding, performance, and payroll",
      icon: Users,
      iconBg: "bg-green-100",
      iconColor: "text-green-600",
      category: "HR & Workforce",
      rating: 4.8,
      reviews: 312,
      installed: true,
      version: "2.4.1",
      price: "Premium",
    },
    {
      id: "analytics",
      name: "Analytics & BI Suite",
      description: "Advanced business intelligence with real-time dashboards and predictive analytics",
      icon: BarChart3,
      iconBg: "bg-purple-100",
      iconColor: "text-purple-600",
      category: "Analytics",
      rating: 4.7,
      reviews: 189,
      installed: true,
      version: "3.0.2",
      price: "Enterprise",
    },
    {
      id: "payroll",
      name: "Payroll Management Pro",
      description: "Automated payroll processing with compliance tracking and multi-currency support",
      icon: DollarSign,
      iconBg: "bg-yellow-100",
      iconColor: "text-yellow-600",
      category: "Finance",
      rating: 4.6,
      reviews: 156,
      installed: true,
      version: "1.8.5",
      price: "Standard",
    },
    {
      id: "scheduling",
      name: "Workforce Scheduling",
      description: "Smart employee scheduling with shift management and availability tracking",
      icon: Calendar,
      iconBg: "bg-orange-100",
      iconColor: "text-orange-600",
      category: "HR & Workforce",
      rating: 4.5,
      reviews: 134,
      installed: false,
      version: "2.2.0",
      price: "Standard",
    },
    {
      id: "helpdesk",
      name: "HelpDesk Pro",
      description: "Omnichannel support platform with AI-powered ticketing and automation",
      icon: MessageSquare,
      iconBg: "bg-blue-100",
      iconColor: "text-blue-600",
      category: "Support",
      rating: 4.8,
      reviews: 298,
      installed: true,
      version: "4.1.2",
      price: "Premium",
    },
    {
      id: "crm",
      name: "Customer Relationship Manager",
      description: "Sales pipeline management with customer insights and forecasting tools",
      icon: Briefcase,
      iconBg: "bg-teal-100",
      iconColor: "text-teal-600",
      category: "Sales",
      rating: 4.4,
      reviews: 201,
      installed: false,
      version: "3.1.0",
      price: "Premium",
    },
    {
      id: "data-warehouse",
      name: "Enterprise Data Warehouse",
      description: "Centralized data storage with ETL pipelines and data governance",
      icon: Database,
      iconBg: "bg-indigo-100",
      iconColor: "text-indigo-600",
      category: "Analytics",
      rating: 4.9,
      reviews: 87,
      installed: false,
      version: "1.0.5",
      price: "Enterprise",
    },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b border-gray-200 px-8 py-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Application Catalog</h1>
            <nav className="flex items-center gap-2 text-sm text-gray-500 mt-2">
              <Link to="/karnovate" className="hover:text-gray-700">Home</Link>
              <span>/</span>
              <Link to="/karnovate/products" className="hover:text-gray-700">Products & Apps</Link>
              <span>/</span>
              <span className="text-gray-900">Catalog</span>
            </nav>
          </div>
          <Button className="bg-blue-600 hover:bg-blue-700 text-white">
            Request New App
          </Button>
        </div>
      </div>

      <div className="p-8">
        {/* Search Bar */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-4 mb-6">
          <div className="relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
            <input
              type="text"
              placeholder="Search applications..."
              className="w-full pl-12 pr-4 py-3 border border-gray-300 rounded-lg text-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>
        </div>

        <div className="grid grid-cols-4 gap-6">
          {/* Sidebar - Categories */}
          <div className="space-y-6">
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
              <h3 className="font-semibold text-gray-900 mb-4">Categories</h3>
              <div className="space-y-2">
                {categories.map((category) => (
                  <button
                    key={category.id}
                    className={`w-full flex items-center justify-between px-3 py-2 rounded-lg transition-colors ${
                      category.id === "all"
                        ? "bg-blue-50 text-blue-700"
                        : "hover:bg-gray-50 text-gray-700"
                    }`}
                  >
                    <span className="text-sm font-medium">{category.label}</span>
                    <Badge className="bg-gray-100 text-gray-700">{category.count}</Badge>
                  </button>
                ))}
              </div>
            </div>

            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
              <h3 className="font-semibold text-gray-900 mb-4">Quick Stats</h3>
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-600">Installed Apps</span>
                  <span className="text-lg font-bold text-gray-900">8</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-600">Available Apps</span>
                  <span className="text-lg font-bold text-gray-900">12</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-600">Total Users</span>
                  <span className="text-lg font-bold text-gray-900">1,247</span>
                </div>
              </div>
            </div>
          </div>

          {/* Main Content - App Grid */}
          <div className="col-span-3">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-semibold text-gray-900">All Applications</h2>
              <div className="flex items-center gap-2">
                <span className="text-sm text-gray-600">Sort by:</span>
                <Button variant="outline" size="sm">Popular</Button>
                <Button variant="outline" size="sm">Name</Button>
                <Button variant="outline" size="sm">Rating</Button>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-6">
              {applications.map((app) => {
                const Icon = app.icon;
                return (
                  <div key={app.id} className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 hover:shadow-md hover:border-blue-300 transition-all">
                    <div className="flex items-start justify-between mb-4">
                      <div className="flex items-center gap-3">
                        <div className={`${app.iconBg} p-3 rounded-xl`}>
                          <Icon className={`w-6 h-6 ${app.iconColor}`} />
                        </div>
                        <div>
                          <h3 className="font-semibold text-gray-900">{app.name}</h3>
                          <p className="text-xs text-gray-600">{app.category}</p>
                        </div>
                      </div>
                      {app.installed && (
                        <Badge className="bg-green-100 text-green-700">Installed</Badge>
                      )}
                    </div>

                    <p className="text-sm text-gray-600 mb-4 line-clamp-2">{app.description}</p>

                    <div className="flex items-center gap-4 mb-4">
                      <div className="flex items-center gap-1">
                        <Star className="w-4 h-4 text-yellow-500 fill-yellow-500" />
                        <span className="text-sm font-medium text-gray-900">{app.rating}</span>
                        <span className="text-xs text-gray-600">({app.reviews})</span>
                      </div>
                      <div className="text-xs text-gray-600">v{app.version}</div>
                      <Badge className="bg-blue-100 text-blue-700 text-xs">{app.price}</Badge>
                    </div>

                    <div className="flex gap-2">
                      {app.installed ? (
                        <>
                          <Button variant="outline" className="flex-1" size="sm">
                            Manage
                          </Button>
                          <Button variant="outline" className="flex-1" size="sm">
                            Configure
                          </Button>
                        </>
                      ) : (
                        <>
                          <Button className="flex-1 bg-blue-600 hover:bg-blue-700 text-white" size="sm">
                            <Download className="w-4 h-4 mr-2" />
                            Install
                          </Button>
                          <Button variant="outline" className="flex-1" size="sm">
                            Details
                          </Button>
                        </>
                      )}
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
