import { Plus, Building, Users, Shield } from "lucide-react";
import { Link } from "react-router";

export function Tenants() {
  const tenants = [
    {
      name: "Acme Corporation",
      status: "Active",
      users: 1250,
      plan: "Enterprise",
      badge: "bg-green-100 text-green-700",
    },
    {
      name: "TechStart Inc",
      status: "Active",
      users: 450,
      plan: "Business",
      badge: "bg-green-100 text-green-700",
    },
    {
      name: "GlobalCo Ltd",
      status: "Trial",
      users: 85,
      plan: "Trial",
      badge: "bg-yellow-100 text-yellow-700",
    },
  ];

  return (
    <div className="p-6">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Tenants</h1>
          <nav className="flex items-center gap-2 text-sm text-gray-500 mt-2">
            <span>Home</span>
            <span>/</span>
            <span>IAM</span>
            <span>/</span>
            <span className="text-gray-900">Tenants</span>
          </nav>
        </div>
        <Link
          to="/karnovate/create-tenant-simple"
          className="px-4 py-2 bg-orange-500 text-white rounded-lg hover:bg-orange-600 flex items-center gap-2"
        >
          <Plus className="w-4 h-4" />
          Add Tenant
        </Link>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-4 gap-6 mb-8">
        <div className="bg-blue-50 rounded-xl p-6 border border-blue-200">
          <div className="flex items-center justify-between mb-3">
            <div className="w-12 h-12 bg-blue-500 rounded-lg flex items-center justify-center">
              <Building className="w-6 h-6 text-white" />
            </div>
            <span className="px-2 py-1 bg-blue-100 text-blue-700 rounded text-xs font-medium">Total</span>
          </div>
          <p className="text-3xl font-bold text-gray-900 mb-1">24</p>
          <p className="text-sm text-gray-600">Active Tenants</p>
        </div>

        <div className="bg-green-50 rounded-xl p-6 border border-green-200">
          <div className="flex items-center justify-between mb-3">
            <div className="w-12 h-12 bg-green-500 rounded-lg flex items-center justify-center">
              <Users className="w-6 h-6 text-white" />
            </div>
            <span className="px-2 py-1 bg-green-100 text-green-700 rounded text-xs font-medium">+12%</span>
          </div>
          <p className="text-3xl font-bold text-gray-900 mb-1">3,247</p>
          <p className="text-sm text-gray-600">Total Users</p>
        </div>

        <div className="bg-purple-50 rounded-xl p-6 border border-purple-200">
          <div className="flex items-center justify-between mb-3">
            <div className="w-12 h-12 bg-purple-500 rounded-lg flex items-center justify-center">
              <Shield className="w-6 h-6 text-white" />
            </div>
            <span className="px-2 py-1 bg-purple-100 text-purple-700 rounded text-xs font-medium">Active</span>
          </div>
          <p className="text-3xl font-bold text-gray-900 mb-1">18</p>
          <p className="text-sm text-gray-600">Enterprise Plans</p>
        </div>

        <div className="bg-yellow-50 rounded-xl p-6 border border-yellow-200">
          <div className="flex items-center justify-between mb-3">
            <div className="w-12 h-12 bg-yellow-500 rounded-lg flex items-center justify-center text-white text-xl">
              🔄
            </div>
            <span className="px-2 py-1 bg-yellow-100 text-yellow-700 rounded text-xs font-medium">Trial</span>
          </div>
          <p className="text-3xl font-bold text-gray-900 mb-1">6</p>
          <p className="text-sm text-gray-600">Trial Accounts</p>
        </div>
      </div>

      {/* Tenants List */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200">
        <div className="p-6 border-b border-gray-200">
          <h2 className="text-lg font-bold text-gray-900">All Tenants</h2>
        </div>

        <table className="w-full">
          <thead className="bg-gray-50 border-b border-gray-200">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Tenant Name</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Status</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Users</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Plan</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200">
            {tenants.map((tenant) => (
              <tr key={tenant.name} className="hover:bg-gray-50">
                <td className="px-6 py-4">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
                      <Building className="w-5 h-5 text-blue-600" />
                    </div>
                    <p className="font-medium text-gray-900">{tenant.name}</p>
                  </div>
                </td>
                <td className="px-6 py-4">
                  <span className={`px-2 py-1 rounded text-xs font-medium ${tenant.badge}`}>
                    {tenant.status}
                  </span>
                </td>
                <td className="px-6 py-4 text-gray-900">{tenant.users.toLocaleString()}</td>
                <td className="px-6 py-4 text-gray-900">{tenant.plan}</td>
                <td className="px-6 py-4">
                  <Link to={`/tenants/${tenant.name}`}>
                    <button className="px-3 py-1 bg-blue-500 text-white rounded text-sm hover:bg-blue-600">
                      Manage
                    </button>
                  </Link>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}