import { Menu, Shield, Users, Calendar, ShoppingCart, BarChart3, Store, ChevronRight } from "lucide-react";

export function ProductSelectionMobile() {
  const products = [
    { id: "iam", name: "IAM Admin", icon: Shield, color: "bg-blue-500", badge: "RECENTLY USED", users: 1247, tenants: 24, access: "Admin Access", control: "Full Control" },
    { id: "hrm", name: "HRM Suite", icon: Users, color: "bg-purple-500", badge: null, users: 892, departments: 12, access: "User Access", control: "Standard" },
    { id: "ticketing", name: "Ticketing System", icon: Calendar, color: "bg-orange-500", badge: "RESTRICTED", users: 1295, teams: 18, access: "No Access", control: "Restricted" },
    { id: "crm", name: "CRM Platform", icon: ShoppingCart, color: "bg-green-500", badge: "BETA", users: 5430, contacts: 234, access: "User Access", control: "Read Only" },
    { id: "analytics", name: "Analytics Hub", icon: BarChart3, color: "bg-indigo-500", badge: "COMING SOON", users: 40, datasets: 128, access: "Admin Access", control: "Full Control" },
    { id: "marketplace", name: "App Marketplace", icon: Store, color: "bg-pink-500", badge: null, users: 100, apps: 75, access: "Coming Soon", control: "Preview" },
  ];

  return (
    <div className="min-h-screen bg-gray-50 pb-20">
      {/* Header */}
      <div className="bg-slate-800 text-white">
        <div className="px-4 py-3 flex items-center justify-between">
          <button className="p-2 hover:bg-slate-700 rounded-lg">
            <Menu className="w-6 h-6" />
          </button>
          <h1 className="text-lg font-semibold">Product Selection</h1>
          <div className="w-10"></div>
        </div>

        <div className="px-4 pb-4">
          <div className="flex items-center gap-2 text-xs text-gray-300 mb-2">
            <span>Home</span>
            <ChevronRight className="w-3 h-3" />
            <span>Products</span>
          </div>
        </div>
      </div>

      {/* Welcome Banner */}
      <div className="mx-4 my-4 bg-gradient-to-r from-blue-600 to-purple-600 rounded-xl p-6 text-white">
        <div className="flex items-start justify-between mb-3">
          <div className="flex-1">
            <h2 className="text-lg font-semibold mb-2">Welcome to Karnovate</h2>
            <p className="text-sm text-blue-100">
              Select a product to launch and start managing your enterprise operations
            </p>
          </div>
          <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center backdrop-blur-sm">
            <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 20 20">
              <path d="M10.894 2.553a1 1 0 00-1.788 0l-7 14a1 1 0 001.169 1.409l5-1.429A1 1 0 009 15.571V11a1 1 0 112 0v4.571a1 1 0 00.725.962l5 1.428a1 1 0 001.17-1.408l-7-14z" />
            </svg>
          </div>
        </div>
        <div className="flex items-center gap-4 text-sm">
          <div className="flex items-center gap-1">
            <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
              <path d="M10.894 2.553a1 1 0 00-1.788 0l-7 14a1 1 0 001.169 1.409l5-1.429A1 1 0 009 15.571V11a1 1 0 112 0v4.571a1 1 0 00.725.962l5 1.428a1 1 0 001.17-1.408l-7-14z" />
            </svg>
            <span>3 Products Available</span>
          </div>
          <div className="flex items-center gap-1">
            <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M10 9a3 3 0 100-6 3 3 0 000 6zm-7 9a7 7 0 1114 0H3z" clipRule="evenodd" />
            </svg>
            <span>Last accessed: IAM Admin</span>
          </div>
        </div>
      </div>

      {/* Products List */}
      <div className="px-4 space-y-3">
        <h3 className="text-sm font-semibold text-gray-500 uppercase tracking-wider mb-2">Available Products</h3>

        {products.map((product) => {
          const Icon = product.icon;
          return (
            <div key={product.id} className="bg-white border border-gray-200 rounded-lg p-4">
              <div className="flex items-start gap-3 mb-3">
                <div className={`w-12 h-12 ${product.color} rounded-xl flex items-center justify-center flex-shrink-0`}>
                  <Icon className="w-6 h-6 text-white" />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-1">
                    <h3 className="font-semibold text-gray-900">{product.name}</h3>
                    {product.badge && (
                      <span className={`text-xs px-2 py-0.5 rounded ${
                        product.badge === "RECENTLY USED" ? "bg-green-100 text-green-700" :
                        product.badge === "RESTRICTED" ? "bg-red-100 text-red-700" :
                        product.badge === "BETA" ? "bg-blue-100 text-blue-700" :
                        "bg-orange-100 text-orange-700"
                      }`}>
                        {product.badge}
                      </span>
                    )}
                  </div>
                  <p className="text-xs text-gray-600">
                    Identity and Access Management platform for user authentication and security policies
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3 mb-3">
                {Object.entries(product).filter(([key]) => !['id', 'name', 'icon', 'color', 'badge', 'access', 'control'].includes(key)).map(([key, value], idx) => (
                  <div key={idx} className="text-xs">
                    <span className="text-gray-500 capitalize">{key}:</span>
                    <span className="font-semibold text-gray-900 ml-1">{value}</span>
                  </div>
                ))}
              </div>

              <div className="flex items-center gap-2 mb-3">
                <span className={`inline-flex items-center gap-1 px-2 py-1 rounded text-xs ${
                  product.access.includes("Admin") ? "bg-blue-100 text-blue-700" :
                  product.access.includes("No") ? "bg-gray-100 text-gray-700" :
                  product.access.includes("Coming") ? "bg-orange-100 text-orange-700" :
                  "bg-green-100 text-green-700"
                }`}>
                  <Shield className="w-3 h-3" />
                  {product.access}
                </span>
                <span className="text-xs px-2 py-1 bg-gray-100 text-gray-700 rounded">
                  {product.control}
                </span>
              </div>

              <button className={`w-full py-2.5 rounded-lg font-medium text-sm ${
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
    </div>
  );
}
