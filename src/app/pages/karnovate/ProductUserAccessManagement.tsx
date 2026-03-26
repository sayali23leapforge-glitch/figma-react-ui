import { useState } from "react";
import { Link } from "react-router";
import { Settings, Save, Search, Filter, UserPlus, Edit2, Eye, Trash2 } from "lucide-react";

interface UserAccess {
  id: string;
  name: string;
  email: string;
  avatar: string;
  role: string;
  accessLevel: string;
  status: "Active" | "Pending";
  lastActivity: string;
}

export function ProductUserAccessManagement() {
  const [searchQuery, setSearchQuery] = useState("");
  const [roleFilter, setRoleFilter] = useState("All Roles");
  const [statusFilter, setStatusFilter] = useState("All Status");

  const users: UserAccess[] = [
    {
      id: "1",
      name: "Emily Carter",
      email: "emily.carter@company.com",
      avatar: "https://i.pravatar.cc/150?img=5",
      role: "Admin",
      accessLevel: "Full Access",
      status: "Active",
      lastActivity: "2 hours ago",
    },
    {
      id: "2",
      name: "James Rodriguez",
      email: "james.rodriguez@company.com",
      avatar: "https://i.pravatar.cc/150?img=13",
      role: "Manager",
      accessLevel: "Read/Write",
      status: "Active",
      lastActivity: "1 day ago",
    },
    {
      id: "3",
      name: "Lisa Thompson",
      email: "lisa.thompson@company.com",
      avatar: "https://i.pravatar.cc/150?img=9",
      role: "User",
      accessLevel: "Read Only",
      status: "Pending",
      lastActivity: "3 days ago",
    },
    {
      id: "4",
      name: "David Park",
      email: "david.park@company.com",
      avatar: "https://i.pravatar.cc/150?img=14",
      role: "Viewer",
      accessLevel: "Read Only",
      status: "Pending",
      lastActivity: "5 days ago",
    },
  ];

  const stats = [
    { label: "Total Users", value: "247", color: "text-blue-600" },
    { label: "Active", value: "198", color: "text-green-600" },
    { label: "Pending", value: "32", color: "text-yellow-600" },
    { label: "Inactive", value: "17", color: "text-red-600" },
  ];

  const getRoleIcon = (role: string) => {
    const colors: { [key: string]: string } = {
      Admin: "bg-blue-100 text-blue-600",
      Manager: "bg-green-100 text-green-600",
      User: "bg-gray-100 text-gray-600",
      Viewer: "bg-purple-100 text-purple-600",
    };
    return colors[role] || "bg-gray-100 text-gray-600";
  };

  const getAccessLevelColor = (level: string) => {
    if (level === "Full Access") return "bg-green-100 text-green-700";
    if (level === "Read/Write") return "bg-blue-100 text-blue-700";
    return "bg-gray-100 text-gray-700";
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
            <UserPlus className="w-4 h-4" />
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
            <button className="px-4 py-3 text-blue-600 border-b-2 border-blue-600 font-medium">
              Users
            </button>
            <button className="px-4 py-3 text-gray-600 hover:text-gray-900 border-b-2 border-transparent">
              Roles
            </button>
            <button className="px-4 py-3 text-gray-600 hover:text-gray-900 border-b-2 border-transparent">
              Features
            </button>
            <button className="px-4 py-3 text-gray-600 hover:text-gray-900 border-b-2 border-transparent">
              Access
            </button>
          </div>
        </div>

        {/* User Access Management Section */}
        <div className="bg-white rounded-lg border border-gray-200 p-6 mb-6">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h3 className="text-lg font-semibold text-gray-900">User Access Management</h3>
              <p className="text-sm text-gray-600 mt-1">Manage user access and permissions for IAM Security Suite</p>
            </div>
            <button className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700">
              <UserPlus className="w-4 h-4" />
              Assign User Access
            </button>
          </div>

          {/* Search and Filters */}
          <div className="flex items-center gap-4 mb-6">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
              <input
                type="text"
                placeholder="Search users by name, email, or role..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
            <select
              value={roleFilter}
              onChange={(e) => setRoleFilter(e.target.value)}
              className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option>All Roles</option>
              <option>Admin</option>
              <option>Manager</option>
              <option>User</option>
              <option>Viewer</option>
            </select>
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option>All Status</option>
              <option>Active</option>
              <option>Pending</option>
            </select>
            <button className="flex items-center gap-2 px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50">
              <Filter className="w-4 h-4" />
              Filter
            </button>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-4 gap-4 mb-6">
            {stats.map((stat, index) => (
              <div key={index} className="bg-gray-50 rounded-lg p-4 text-center">
                <div className={`text-3xl font-bold ${stat.color} mb-1`}>{stat.value}</div>
                <div className="text-sm text-gray-600">{stat.label}</div>
              </div>
            ))}
          </div>

          {/* User Table */}
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50 border-b border-gray-200">
                <tr>
                  <th className="px-6 py-3 text-left">
                    <input type="checkbox" className="w-4 h-4 rounded border-gray-300" />
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">User</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Role</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Access Level</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Last Activity</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {users.map((user) => (
                  <tr key={user.id} className="hover:bg-gray-50">
                    <td className="px-6 py-4">
                      <input type="checkbox" className="w-4 h-4 rounded border-gray-300" />
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        <img src={user.avatar} alt={user.name} className="w-10 h-10 rounded-full" />
                        <div>
                          <div className="font-medium text-gray-900">{user.name}</div>
                          <div className="text-sm text-gray-500">{user.email}</div>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getRoleIcon(user.role)}`}>
                        {user.role}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getAccessLevelColor(user.accessLevel)}`}>
                        {user.accessLevel}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                        user.status === "Active" ? "bg-green-100 text-green-700" : "bg-yellow-100 text-yellow-700"
                      }`}>
                        ● {user.status}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-sm text-gray-600">{user.lastActivity}</td>
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-2">
                        <button className="p-1 hover:bg-blue-50 text-blue-600 rounded" title="Edit">
                          <Edit2 className="w-4 h-4" />
                        </button>
                        <button className="p-1 hover:bg-blue-50 text-blue-600 rounded" title="View">
                          <Eye className="w-4 h-4" />
                        </button>
                        <button className="p-1 hover:bg-red-50 text-red-600 rounded" title="Remove">
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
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
