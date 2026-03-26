import { Link } from "react-router";

export function ApplicationsPage() {
  const applications = [
    { name: "E-Commerce Dashboard", desc: "Customer-facing shopping platform", status: "Active", users: 1234, environment: "Production", lastDeployed: "2 hours ago", color: "bg-blue-100" },
    { name: "Internal Admin Portal", desc: "Employee management system", status: "Active", users: 247, environment: "Production", lastDeployed: "1 day ago", color: "bg-purple-100" },
    { name: "Analytics Platform", desc: "Business intelligence dashboard", status: "Development", users: 12, environment: "Staging", lastDeployed: "3 days ago", color: "bg-green-100" },
    { name: "Mobile App API", desc: "REST API for mobile applications", status: "Active", users: 5678, environment: "Production", lastDeployed: "5 hours ago", color: "bg-orange-100" },
  ];

  return (
    <div className="p-6">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Products & Applications</h1>
          <nav className="flex items-center gap-2 text-sm text-gray-500 mt-1">
            <Link to="/karnovate" className="text-blue-600 hover:underline">Home</Link>
            <span>/</span>
            <span className="text-gray-900">Applications</span>
          </nav>
        </div>
        <Link
          to="/karnovate/enable-product"
          className="px-4 py-2 bg-orange-500 text-white rounded-lg hover:bg-orange-600 flex items-center gap-2"
        >
          + Add Product
        </Link>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-4 gap-6 mb-6">
        {[
          { label: "Total Applications", value: "24", icon: "📱", color: "bg-blue-100" },
          { label: "Active Apps", value: "18", icon: "✅", color: "bg-green-100" },
          { label: "In Development", value: "6", icon: "🔧", color: "bg-orange-100" },
          { label: "Total Users", value: "7.2K", icon: "👥", color: "bg-purple-100" },
        ].map((stat, i) => (
          <div key={i} className="bg-white rounded-xl shadow-sm border p-6">
            <div className={`w-12 h-12 ${stat.color} rounded-lg flex items-center justify-center text-2xl mb-2`}>
              {stat.icon}
            </div>
            <p className="text-3xl font-bold text-gray-900">{stat.value}</p>
            <p className="text-sm text-gray-600">{stat.label}</p>
          </div>
        ))}
      </div>

      {/* Applications Grid */}
      <div className="bg-white rounded-xl shadow-sm border">
        <div className="p-6 border-b flex items-center justify-between">
          <div>
            <h2 className="font-bold text-gray-900">Applications</h2>
            <p className="text-sm text-gray-600">Manage your OAuth2/OIDC applications</p>
          </div>
          <div className="flex gap-2">
            <input
              type="text"
              placeholder="Search applications..."
              className="px-4 py-2 border rounded-lg"
            />
            <select className="px-4 py-2 border rounded-lg">
              <option>All Status</option>
              <option>Active</option>
              <option>Development</option>
            </select>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-6 p-6">
          {applications.map((app, i) => (
            <div key={i} className="border border-gray-200 rounded-lg p-6 hover:shadow-md transition-shadow">
              <div className="flex items-start justify-between mb-4">
                <div className={`w-12 h-12 ${app.color} rounded-lg flex items-center justify-center text-2xl`}>
                  📱
                </div>
                <span className={`px-3 py-1 rounded text-xs font-medium ${app.status === "Active" ? "bg-green-100 text-green-700" : "bg-yellow-100 text-yellow-700"}`}>
                  {app.status}
                </span>
              </div>

              <h3 className="font-bold text-gray-900 mb-1">{app.name}</h3>
              <p className="text-sm text-gray-600 mb-4">{app.desc}</p>

              <div className="space-y-2 mb-4">
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600">Users</span>
                  <span className="font-bold text-gray-900">{app.users.toLocaleString()}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600">Environment</span>
                  <span className="font-bold text-gray-900">{app.environment}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600">Last Deployed</span>
                  <span className="font-bold text-gray-900">{app.lastDeployed}</span>
                </div>
              </div>

              <div className="flex gap-2">
                <Link
                  to={`/karnovate/applications/${i + 1}`}
                  className="flex-1 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 text-sm font-medium text-center"
                >
                  Manage
                </Link>
                <button className="p-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50">
                  ⋯
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}