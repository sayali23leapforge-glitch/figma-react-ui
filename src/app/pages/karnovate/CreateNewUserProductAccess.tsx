import { Link } from "react-router";

export function CreateNewUserProductAccess() {
  const products = [
    {
      name: "Analytics Pro",
      subtitle: "Business Intelligence",
      icon: "📊",
      color: "bg-blue-100",
      borderColor: "border-blue-500",
      features: ["Full Dashboard Access", "Custom Reports", "Data Export"],
      selected: true,
    },
    {
      name: "CRM Suite",
      subtitle: "Customer Management",
      icon: "💼",
      color: "bg-purple-100",
      borderColor: "border-purple-500",
      features: ["Contact Management", "Sales Pipeline", "Email Integration"],
      selected: true,
    },
    {
      name: "E-Commerce",
      subtitle: "Online Store",
      icon: "🛒",
      color: "bg-green-100",
      borderColor: "border-green-500",
      features: ["Product Catalog", "Order Management", "Payment Gateway"],
      selected: false,
    },
    {
      name: "Project Hub",
      subtitle: "Task Management",
      icon: "📋",
      color: "bg-orange-100",
      borderColor: "border-orange-500",
      features: ["Task Tracking", "Team Collaboration", "Time Tracking"],
      selected: false,
    },
    {
      name: "Finance Pro",
      subtitle: "Accounting",
      icon: "💰",
      color: "bg-red-100",
      borderColor: "border-red-500",
      features: ["Invoicing", "Expense Tracking", "Financial Reports"],
      selected: false,
    },
    {
      name: "Learning Hub",
      subtitle: "Training Platform",
      icon: "🎓",
      color: "bg-indigo-100",
      borderColor: "border-indigo-500",
      features: ["Course Management", "Progress Tracking", "Certifications"],
      selected: false,
    },
  ];

  return (
    <div className="p-6">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Create New User</h1>
          <nav className="flex items-center gap-2 text-sm text-gray-500 mt-1">
            <Link to="/karnovate" className="text-blue-600 hover:underline">Home</Link>
            <span>/</span>
            <Link to="/karnovate" className="text-blue-600 hover:underline">IAM</Link>
            <span>/</span>
            <Link to="/karnovate/users" className="text-blue-600 hover:underline">Users</Link>
            <span>/</span>
            <span className="text-gray-900">Create</span>
          </nav>
        </div>
        <Link to="/karnovate/users" className="text-gray-600 hover:text-gray-900">← Back to Users</Link>
      </div>

      {/* Progress Steps */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 mb-6">
        <div className="flex items-center justify-between">
          {[
            { icon: "✓", label: "Basic Info", active: false, complete: true },
            { icon: "✓", label: "Assign Role", active: false, complete: true },
            { icon: "🎯", label: "Product Access", active: true, complete: false },
            { icon: "👁️", label: "Review", active: false, complete: false },
          ].map((step, i) => (
            <div key={i} className="flex items-center flex-1">
              <div className="flex items-center gap-3">
                <div className={`w-12 h-12 rounded-full flex items-center justify-center font-bold ${step.active ? "bg-orange-500 text-white" : step.complete ? "bg-green-500 text-white" : "bg-gray-200 text-gray-600"}`}>
                  {step.icon}
                </div>
                <span className={`text-sm font-medium ${step.active ? "text-orange-600" : step.complete ? "text-green-600" : "text-gray-600"}`}>
                  {step.label}
                </span>
              </div>
              {i < 3 && <div className="flex-1 h-1 bg-gray-200 mx-6"></div>}
            </div>
          ))}
        </div>
      </div>

      {/* Product Access */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 mb-6">
        <div className="flex items-start gap-3 mb-6">
          <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center text-blue-600 text-xl">
            🎯
          </div>
          <div>
            <h3 className="font-bold text-gray-900">Product Access</h3>
            <p className="text-sm text-gray-600">Configure access to specific products and applications</p>
          </div>
        </div>

        <div className="grid grid-cols-3 gap-6">
          {products.map((product, i) => (
            <div
              key={i}
              className={`border-2 rounded-xl p-6 relative ${product.selected ? product.borderColor : "border-gray-200"} hover:shadow-md transition-shadow cursor-pointer`}
            >
              {product.selected && (
                <div className="absolute -top-3 -right-3 w-8 h-8 bg-green-500 rounded-full flex items-center justify-center text-white">
                  ✓
                </div>
              )}

              <div className={`w-14 h-14 ${product.color} rounded-xl flex items-center justify-center text-3xl mb-4`}>
                {product.icon}
              </div>

              <h4 className="font-bold text-gray-900 mb-1">{product.name}</h4>
              <p className="text-sm text-gray-600 mb-4">{product.subtitle}</p>

              <div className="space-y-2 mb-4">
                {product.features.map((feature, j) => (
                  <div key={j} className="flex items-center gap-2 text-sm text-gray-700">
                    <span className="text-green-600">✓</span>
                    <span>{feature}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Access Level Configuration */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 mb-6">
        <h3 className="font-bold text-gray-900 mb-6">Access Level Configuration</h3>

        <div className="grid grid-cols-2 gap-8">
          {/* Analytics Pro Access */}
          <div>
            <h4 className="font-medium text-gray-900 mb-4">Analytics Pro Access</h4>
            <div className="space-y-3">
              <label className="flex items-start gap-3 p-3 border border-blue-500 bg-blue-50 rounded-lg cursor-pointer">
                <input type="radio" name="analytics-access" defaultChecked className="mt-0.5" />
                <div>
                  <p className="font-medium text-gray-900">Full Access</p>
                  <p className="text-sm text-gray-600">Complete dashboard and reporting access</p>
                </div>
              </label>
              <label className="flex items-start gap-3 p-3 border border-gray-200 rounded-lg hover:bg-gray-50 cursor-pointer">
                <input type="radio" name="analytics-access" className="mt-0.5" />
                <div>
                  <p className="font-medium text-gray-900">View Only</p>
                  <p className="text-sm text-gray-600">Read-only access to dashboards</p>
                </div>
              </label>
            </div>
          </div>

          {/* CRM Suite Access */}
          <div>
            <h4 className="font-medium text-gray-900 mb-4">CRM Suite Access</h4>
            <div className="space-y-3">
              <label className="flex items-start gap-3 p-3 border border-blue-500 bg-blue-50 rounded-lg cursor-pointer">
                <input type="radio" name="crm-access" defaultChecked className="mt-0.5" />
                <div>
                  <p className="font-medium text-gray-900">Full Access</p>
                  <p className="text-sm text-gray-600">Complete dashboard and reporting access</p>
                </div>
              </label>
              <label className="flex items-start gap-3 p-3 border border-gray-200 rounded-lg hover:bg-gray-50 cursor-pointer">
                <input type="radio" name="crm-access" className="mt-0.5" />
                <div>
                  <p className="font-medium text-gray-900">View Only</p>
                  <p className="text-sm text-gray-600">Read-only access to dashboards</p>
                </div>
              </label>
            </div>
          </div>
        </div>
      </div>

      <div className="flex justify-between">
        <Link
          to="/karnovate/create-new-user-basic-info"
          className="px-6 py-3 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 font-medium"
        >
          ← Back
        </Link>
        <Link
          to="/karnovate/users"
          className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 font-medium"
        >
          Create User
        </Link>
      </div>
    </div>
  );
}
