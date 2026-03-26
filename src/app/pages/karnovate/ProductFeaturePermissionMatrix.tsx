import { useState } from "react";
import { Link } from "react-router";
import { Settings, Save, Users, Shield, BarChart, Settings as SettingsIcon, FileText } from "lucide-react";

interface Permission {
  feature: string;
  description: string;
  icon: any;
  iconColor: string;
  superAdmin: boolean;
  administrator: boolean;
  manager: boolean;
  powerUser: boolean;
  standardUser: boolean;
}

export function ProductFeaturePermissionMatrix() {
  const [hasChanges, setHasChanges] = useState(false);

  const permissions: Permission[] = [
    {
      feature: "User Management",
      description: "Create, edit, and delete users",
      icon: Users,
      iconColor: "text-blue-600",
      superAdmin: true,
      administrator: true,
      manager: false,
      powerUser: false,
      standardUser: false,
    },
    {
      feature: "Role Management",
      description: "Create and assign roles",
      icon: Shield,
      iconColor: "text-green-600",
      superAdmin: true,
      administrator: true,
      manager: true,
      powerUser: false,
      standardUser: false,
    },
    {
      feature: "Analytics & Reports",
      description: "View system analytics",
      icon: BarChart,
      iconColor: "text-purple-600",
      superAdmin: true,
      administrator: true,
      manager: true,
      powerUser: true,
      standardUser: false,
    },
    {
      feature: "System Configuration",
      description: "Modify system settings",
      icon: SettingsIcon,
      iconColor: "text-orange-600",
      superAdmin: true,
      administrator: true,
      manager: false,
      powerUser: false,
      standardUser: false,
    },
    {
      feature: "Audit Logs",
      description: "Access system audit trails",
      icon: FileText,
      iconColor: "text-red-600",
      superAdmin: true,
      administrator: true,
      manager: true,
      powerUser: false,
      standardUser: false,
    },
  ];

  const togglePermission = (index: number, role: keyof Permission) => {
    setHasChanges(true);
    // Logic to toggle permission would go here
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b border-gray-200 px-8 py-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-semibold text-gray-900">Product Access Management</h1>
            <div className="flex items-center gap-2 mt-1 text-sm text-gray-500">
              <Link to="/karnovate" className="hover:text-blue-600">Home</Link>
              <span>/</span>
              <Link to="/karnovate/products-apps-grid-view" className="hover:text-blue-600">Products</Link>
              <span>/</span>
              <span className="text-gray-900">Access Management</span>
            </div>
          </div>
          <button className="flex items-center gap-2 px-4 py-2 bg-orange-500 text-white rounded-lg hover:bg-orange-600">
            <span className="text-xl">+</span>
            New Product
          </button>
        </div>
      </div>

      <div className="px-8 py-6">
        {/* Product Info Card */}
        <div className="bg-white rounded-lg border border-gray-200 p-6 mb-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="w-16 h-16 bg-blue-500 rounded-xl flex items-center justify-center">
                <Settings className="w-8 h-8 text-white" />
              </div>
              <div>
                <h2 className="text-xl font-semibold text-gray-900">IAM Security Suite</h2>
                <p className="text-gray-600">Identity and Access Management Platform</p>
                <div className="flex items-center gap-4 mt-2">
                  <span className="flex items-center gap-1 text-sm">
                    <span className="w-2 h-2 bg-green-500 rounded-full"></span>
                    <span className="text-gray-600">Active</span>
                  </span>
                  <span className="text-sm text-gray-600">Version 2.1.0</span>
                  <span className="text-sm text-gray-600">247 Users</span>
                </div>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <button className="flex items-center gap-2 px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50">
                <Settings className="w-4 h-4" />
                Configure
              </button>
              <button className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700">
                <Save className="w-4 h-4" />
                Save Changes
              </button>
            </div>
          </div>
        </div>

        {/* Tabs */}
        <div className="bg-white border-b border-gray-200 mb-6">
          <div className="flex items-center gap-8 px-6">
            <button className="px-4 py-3 text-gray-600 hover:text-gray-900 border-b-2 border-transparent">
              Overview
            </button>
            <button className="px-4 py-3 text-gray-600 hover:text-gray-900 border-b-2 border-transparent">
              Users
            </button>
            <button className="px-4 py-3 text-gray-600 hover:text-gray-900 border-b-2 border-transparent">
              Roles
            </button>
            <button className="px-4 py-3 text-blue-600 border-b-2 border-blue-600 font-medium">
              Features
            </button>
            <button className="px-4 py-3 text-gray-600 hover:text-gray-900 border-b-2 border-transparent">
              Access
            </button>
          </div>
        </div>

        {/* Permission Matrix */}
        <div className="bg-white rounded-lg border border-gray-200">
          <div className="px-6 py-4 border-b border-gray-200 flex items-center justify-between">
            <div>
              <h3 className="text-lg font-semibold text-gray-900">Permission Matrix</h3>
              <p className="text-sm text-gray-600 mt-1">Configure feature access permissions for each role</p>
            </div>
            <div className="flex items-center gap-3">
              <button className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 text-sm">
                Select User
              </button>
              <button className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 text-sm">
                Reset Changes
              </button>
              <button className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 text-sm">
                Preview Changes
              </button>
            </div>
          </div>

          <div className="p-6">
            <table className="w-full">
              <thead>
                <tr className="border-b border-gray-200">
                  <th className="text-left pb-4 pr-4">
                    <span className="text-sm font-semibold text-gray-900 uppercase tracking-wider">Features</span>
                  </th>
                  <th className="text-center pb-4 px-4">
                    <span className="text-sm font-semibold text-gray-900 uppercase tracking-wider">Super Admin</span>
                  </th>
                  <th className="text-center pb-4 px-4">
                    <span className="text-sm font-semibold text-gray-900 uppercase tracking-wider">Administrator</span>
                  </th>
                  <th className="text-center pb-4 px-4">
                    <span className="text-sm font-semibold text-gray-900 uppercase tracking-wider">Manager</span>
                  </th>
                  <th className="text-center pb-4 px-4">
                    <span className="text-sm font-semibold text-gray-900 uppercase tracking-wider">Power User</span>
                  </th>
                  <th className="text-center pb-4 px-4">
                    <span className="text-sm font-semibold text-gray-900 uppercase tracking-wider">Standard User</span>
                  </th>
                </tr>
              </thead>
              <tbody>
                {permissions.map((permission, index) => (
                  <tr key={index} className="border-b border-gray-100 hover:bg-gray-50">
                    <td className="py-4 pr-4">
                      <div className="flex items-center gap-3">
                        <div className={`w-10 h-10 rounded-lg bg-gray-100 flex items-center justify-center`}>
                          <permission.icon className={`w-5 h-5 ${permission.iconColor}`} />
                        </div>
                        <div>
                          <div className="font-medium text-gray-900">{permission.feature}</div>
                          <div className="text-sm text-gray-600">{permission.description}</div>
                        </div>
                      </div>
                    </td>
                    <td className="py-4 px-4 text-center">
                      <input
                        type="checkbox"
                        checked={permission.superAdmin}
                        onChange={() => togglePermission(index, 'superAdmin')}
                        className="w-5 h-5 rounded border-2 border-blue-600 text-blue-600 focus:ring-2 focus:ring-blue-500"
                      />
                    </td>
                    <td className="py-4 px-4 text-center">
                      <input
                        type="checkbox"
                        checked={permission.administrator}
                        onChange={() => togglePermission(index, 'administrator')}
                        className="w-5 h-5 rounded border-2 border-blue-600 text-blue-600 focus:ring-2 focus:ring-blue-500"
                      />
                    </td>
                    <td className="py-4 px-4 text-center">
                      <input
                        type="checkbox"
                        checked={permission.manager}
                        onChange={() => togglePermission(index, 'manager')}
                        className="w-5 h-5 rounded border-2 border-blue-600 text-blue-600 focus:ring-2 focus:ring-blue-500"
                      />
                    </td>
                    <td className="py-4 px-4 text-center">
                      <input
                        type="checkbox"
                        checked={permission.powerUser}
                        onChange={() => togglePermission(index, 'powerUser')}
                        className="w-5 h-5 rounded border-2 border-blue-600 text-blue-600 focus:ring-2 focus:ring-blue-500"
                      />
                    </td>
                    <td className="py-4 px-4 text-center">
                      <input
                        type="checkbox"
                        checked={permission.standardUser}
                        onChange={() => togglePermission(index, 'standardUser')}
                        className="w-5 h-5 rounded border-2 border-blue-600 text-blue-600 focus:ring-2 focus:ring-blue-500"
                      />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}
