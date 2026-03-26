import { useState } from "react";
import { Link } from "react-router";
import {
  Bell, User, Plus, Search, ChevronDown, Settings, Server, Shield,
  FileText, Activity, HelpCircle, Headphones, RotateCw, Copy, Eye
} from "lucide-react";

interface Role {
  id: string;
  name: string;
  type: "SYSTEM" | "CUSTOM";
  description: string;
  userCount: number;
}

interface PermissionMatrix {
  [feature: string]: {
    [permission: string]: boolean;
  };
}

export function RolesPermissionsDesktop() {
  const [selectedRole, setSelectedRole] = useState("super-admin");
  const [searchQuery, setSearchQuery] = useState("");

  const roles: Role[] = [
    {
      id: "super-admin",
      name: "Super Admin",
      type: "SYSTEM",
      description: "Full system access",
      userCount: 2,
    },
    {
      id: "admin",
      name: "Admin",
      type: "SYSTEM",
      description: "Administrative access",
      userCount: 34,
    },
    {
      id: "manager",
      name: "Manager",
      type: "CUSTOM",
      description: "Team management",
      userCount: 56,
    },
    {
      id: "user",
      name: "User",
      type: "SYSTEM",
      description: "Standard user access",
      userCount: 98,
    },
    {
      id: "viewer",
      name: "Viewer",
      type: "SYSTEM",
      description: "Read-only access",
      userCount: 47,
    },
  ];

  const [permissions, setPermissions] = useState<PermissionMatrix>({
    "User Management": {
      VIEW: true,
      CREATE: true,
      UPDATE: true,
      DELETE: true,
      ADMIN: true,
    },
    Users: {
      VIEW: true,
      CREATE: true,
      UPDATE: true,
      DELETE: true,
      ADMIN: true,
    },
    Roles: {
      VIEW: true,
      CREATE: true,
      UPDATE: true,
      DELETE: true,
      ADMIN: true,
    },
  });

  const togglePermission = (feature: string, permission: string) => {
    setPermissions((prev) => ({
      ...prev,
      [feature]: {
        ...prev[feature],
        [permission]: !prev[feature][permission],
      },
    }));
  };

  const selectedRoleData = roles.find((r) => r.id === selectedRole);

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

          <Link to="/karnovate/roles" className="flex items-center gap-3 px-4 py-2.5 bg-slate-700 text-white border-l-4 border-orange-500">
            <Shield className="w-5 h-5" />
            <span>Roles & Permissions</span>
            <ChevronDown className="w-4 h-4 ml-auto" />
          </Link>

          <Link to="/karnovate/products" className="flex items-center gap-3 px-4 py-2.5 text-gray-300 hover:bg-slate-700">
            <Settings className="w-5 h-5" />
            <span>Products & Apps</span>
          </Link>

          <div className="mt-6 px-4 text-xs font-semibold text-gray-500 mb-2">SECURITY</div>

          <Link to="/karnovate/security" className="flex items-center gap-3 px-4 py-2.5 text-gray-300 hover:bg-slate-700">
            <Shield className="w-5 h-5" />
            <span>Security Policies</span>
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
              <h1 className="text-2xl font-semibold text-gray-900">Roles & Permissions</h1>
              <div className="flex items-center gap-2 text-sm text-gray-500 mt-1">
                <Link to="/" className="hover:text-gray-700">Home</Link>
                <span>/</span>
                <Link to="/karnovate" className="hover:text-gray-700">IAM</Link>
                <span>/</span>
                <span className="text-gray-900">Roles & Permissions</span>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <button className="p-2 hover:bg-gray-100 rounded-lg relative">
                <Bell className="w-5 h-5 text-gray-600" />
                <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full"></span>
              </button>
              <button className="flex items-center gap-2 px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50">
                <Eye className="w-4 h-4" />
                <span>View History</span>
              </button>
              <button className="flex items-center gap-2 px-4 py-2 bg-orange-500 text-white rounded-lg hover:bg-orange-600">
                <Plus className="w-4 h-4" />
                <span>Create Role</span>
              </button>
            </div>
          </div>
        </div>

        {/* Content */}
        <div className="flex h-[calc(100vh-80px)]">
          {/* Roles List */}
          <div className="w-96 bg-white border-r p-6">
            <div className="mb-6">
              <h2 className="font-semibold text-gray-900 mb-4">Roles</h2>
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                <input
                  type="text"
                  placeholder="Search roles..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
            </div>

            <div className="space-y-2">
              {roles.map((role) => (
                <button
                  key={role.id}
                  onClick={() => setSelectedRole(role.id)}
                  className={`w-full p-4 text-left rounded-lg border transition-colors ${
                    selectedRole === role.id
                      ? "bg-blue-50 border-blue-200"
                      : "bg-white border-gray-200 hover:bg-gray-50"
                  }`}
                >
                  <div className="flex items-start justify-between mb-2">
                    <div>
                      <h3 className="font-semibold text-gray-900">{role.name}</h3>
                      <span
                        className={`inline-block mt-1 px-2 py-0.5 text-xs rounded ${
                          role.type === "SYSTEM"
                            ? "bg-red-100 text-red-700"
                            : "bg-blue-100 text-blue-700"
                        }`}
                      >
                        {role.type}
                      </span>
                    </div>
                    <button className="p-1 hover:bg-gray-200 rounded">
                      <Copy className="w-4 h-4 text-gray-500" />
                    </button>
                  </div>
                  <p className="text-sm text-gray-500 mb-2">{role.description}</p>
                  <div className="flex items-center gap-1 text-xs text-gray-500">
                    <User className="w-3 h-3" />
                    <span>{role.userCount} users</span>
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* Permission Matrix */}
          <div className="flex-1 p-8 overflow-y-auto">
            <div className="mb-6 flex items-center justify-between">
              <div>
                <h2 className="text-xl font-semibold text-gray-900">Permission Matrix</h2>
                <p className="text-sm text-gray-500 mt-1">{selectedRoleData?.name} Role</p>
              </div>
              <button className="flex items-center gap-2 px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50">
                <RotateCw className="w-4 h-4" />
                <span>Reset to Default</span>
              </button>
            </div>

            {/* Permission Table */}
            <div className="bg-white border border-gray-200 rounded-lg overflow-hidden">
              <table className="w-full">
                <thead>
                  <tr className="bg-gray-50 border-b border-gray-200">
                    <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900">FEATURE</th>
                    <th className="px-6 py-4 text-center text-sm font-semibold text-gray-900">VIEW</th>
                    <th className="px-6 py-4 text-center text-sm font-semibold text-gray-900">CREATE</th>
                    <th className="px-6 py-4 text-center text-sm font-semibold text-gray-900">UPDATE</th>
                    <th className="px-6 py-4 text-center text-sm font-semibold text-gray-900">DELETE</th>
                    <th className="px-6 py-4 text-center text-sm font-semibold text-gray-900">ADMIN</th>
                  </tr>
                </thead>
                <tbody>
                  <tr className="border-b border-gray-100">
                    <td colSpan={6} className="px-6 py-3 bg-gray-50">
                      <div className="flex items-center gap-2">
                        <User className="w-4 h-4 text-gray-600" />
                        <span className="text-sm font-semibold text-gray-700">USER MANAGEMENT</span>
                      </div>
                    </td>
                  </tr>
                  <tr className="border-b border-gray-100 hover:bg-gray-50">
                    <td className="px-6 py-4 text-sm text-gray-900">Users</td>
                    {["VIEW", "CREATE", "UPDATE", "DELETE", "ADMIN"].map((perm) => (
                      <td key={perm} className="px-6 py-4 text-center">
                        <input
                          type="checkbox"
                          checked={permissions["Users"]?.[perm]}
                          onChange={() => togglePermission("Users", perm)}
                          className="w-4 h-4 text-blue-600 rounded focus:ring-blue-500"
                        />
                      </td>
                    ))}
                  </tr>
                  <tr className="border-b border-gray-100 hover:bg-gray-50">
                    <td className="px-6 py-4 text-sm text-gray-900">Roles</td>
                    {["VIEW", "CREATE", "UPDATE", "DELETE", "ADMIN"].map((perm) => (
                      <td key={perm} className="px-6 py-4 text-center">
                        <input
                          type="checkbox"
                          checked={permissions["Roles"]?.[perm]}
                          onChange={() => togglePermission("Roles", perm)}
                          className="w-4 h-4 text-blue-600 rounded focus:ring-blue-500"
                        />
                      </td>
                    ))}
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
