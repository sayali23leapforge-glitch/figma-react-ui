import { useState } from "react";
import { Search, Filter, Download, Users, UserCheck, UserPlus, UserX, Edit2, Eye, Trash2 } from "lucide-react";
import { Link } from "react-router";

interface User {
  id: string;
  name: string;
  email: string;
  avatar: string;
  tenant: string;
  role: string;
  status: "Active" | "Pending" | "Suspended";
  lastLogin: string;
}

export function UserManagementMain() {
  const [selectedUsers, setSelectedUsers] = useState<string[]>([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [tenantFilter, setTenantFilter] = useState("All Tenants");
  const [roleFilter, setRoleFilter] = useState("All Roles");
  const [statusFilter, setStatusFilter] = useState("All Status");

  const stats = [
    { label: "Total Users", value: "1,247", change: "+8", trend: "up", icon: Users, color: "bg-blue-50 text-blue-600" },
    { label: "Active Users", value: "1,156", change: "+5%", trend: "up", icon: UserCheck, color: "bg-green-50 text-green-600" },
    { label: "Pending Users", value: "67", change: "+12", trend: "neutral", icon: UserPlus, color: "bg-yellow-50 text-yellow-600" },
    { label: "Suspended", value: "24", change: "-3", trend: "down", icon: UserX, color: "bg-red-50 text-red-600" },
  ];

  const users: User[] = [
    {
      id: "1",
      name: "Sarah Johnson",
      email: "sarah.johnson@company.com",
      avatar: "https://i.pravatar.cc/150?img=1",
      tenant: "Acme Corp",
      role: "Admin",
      status: "Active",
      lastLogin: "2 hours ago",
    },
    {
      id: "2",
      name: "Michael Chen",
      email: "michael.chen@techstart.com",
      avatar: "https://i.pravatar.cc/150?img=12",
      tenant: "TechStart Inc",
      role: "Super Admin",
      status: "Active",
      lastLogin: "5 minutes ago",
    },
    {
      id: "3",
      name: "Emily Rodriguez",
      email: "emily.rodriguez@global.com",
      avatar: "https://i.pravatar.cc/150?img=5",
      tenant: "Global Systems",
      role: "Manager",
      status: "Pending",
      lastLogin: "Never",
    },
    {
      id: "4",
      name: "David Park",
      email: "david.park@acme.com",
      avatar: "https://i.pravatar.cc/150?img=13",
      tenant: "Acme Corp",
      role: "User",
      status: "Active",
      lastLogin: "1 day ago",
    },
    {
      id: "5",
      name: "Lisa Martinez",
      email: "lisa.martinez@techstart.com",
      avatar: "https://i.pravatar.cc/150?img=9",
      tenant: "TechStart Inc",
      role: "Viewer",
      status: "Suspended",
      lastLogin: "2 weeks ago",
    },
  ];

  const toggleUserSelection = (userId: string) => {
    setSelectedUsers(prev =>
      prev.includes(userId) ? prev.filter(id => id !== userId) : [...prev, userId]
    );
  };

  const toggleSelectAll = () => {
    setSelectedUsers(selectedUsers.length === users.length ? [] : users.map(u => u.id));
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "Active": return "bg-green-100 text-green-700";
      case "Pending": return "bg-yellow-100 text-yellow-700";
      case "Suspended": return "bg-red-100 text-red-700";
      default: return "bg-gray-100 text-gray-700";
    }
  };

  const getRoleColor = (role: string) => {
    switch (role) {
      case "Super Admin": return "bg-purple-100 text-purple-700";
      case "Admin": return "bg-blue-100 text-blue-700";
      case "Manager": return "bg-teal-100 text-teal-700";
      case "User": return "bg-gray-100 text-gray-700";
      case "Viewer": return "bg-orange-100 text-orange-700";
      default: return "bg-gray-100 text-gray-700";
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b border-gray-200 px-8 py-6">
        <div className="flex items-center justify-between mb-2">
          <div>
            <h1 className="text-2xl font-semibold text-gray-900">User Management</h1>
            <div className="flex items-center gap-2 mt-1 text-sm text-gray-500">
              <Link to="/karnovate" className="hover:text-blue-600">Home</Link>
              <span>/</span>
              <span>IAM</span>
              <span>/</span>
              <span className="text-gray-900">Users</span>
            </div>
          </div>
          <button className="flex items-center gap-2 px-4 py-2 bg-orange-500 text-white rounded-lg hover:bg-orange-600">
            <span className="text-xl">+</span>
            Add New User
          </button>
        </div>
      </div>

      {/* Filters */}
      <div className="bg-white border-b border-gray-200 px-8 py-4">
        <div className="flex items-center gap-4">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
            <input
              type="text"
              placeholder="Search users..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
          <select
            value={tenantFilter}
            onChange={(e) => setTenantFilter(e.target.value)}
            className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option>All Tenants</option>
            <option>Acme Corp</option>
            <option>TechStart Inc</option>
            <option>Global Systems</option>
          </select>
          <select
            value={roleFilter}
            onChange={(e) => setRoleFilter(e.target.value)}
            className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option>All Roles</option>
            <option>Super Admin</option>
            <option>Admin</option>
            <option>Manager</option>
            <option>User</option>
          </select>
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option>All Status</option>
            <option>Active</option>
            <option>Pending</option>
            <option>Suspended</option>
          </select>
          <button className="flex items-center gap-2 px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50">
            <Filter className="w-4 h-4" />
            Filters
          </button>
          <button className="flex items-center gap-2 px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50">
            <Download className="w-4 h-4" />
            Export
          </button>
        </div>
      </div>

      {/* Stats */}
      <div className="px-8 py-6">
        <div className="grid grid-cols-4 gap-6 mb-6">
          {stats.map((stat, index) => (
            <div key={index} className="bg-white rounded-lg border border-gray-200 p-6">
              <div className="flex items-center justify-between mb-3">
                <span className="text-sm text-gray-600">{stat.label}</span>
                <div className={`w-10 h-10 rounded-lg ${stat.color} flex items-center justify-center`}>
                  <stat.icon className="w-5 h-5" />
                </div>
              </div>
              <div className="flex items-end justify-between">
                <span className="text-3xl font-semibold text-gray-900">{stat.value}</span>
                <span className={`text-sm ${stat.trend === "up" ? "text-green-600" : stat.trend === "down" ? "text-red-600" : "text-yellow-600"}`}>
                  {stat.change} {stat.label === "Total Users" ? "vs last month" : stat.label === "Pending Users" ? "this week" : "vs last month"}
                </span>
              </div>
            </div>
          ))}
        </div>

        {/* User List */}
        <div className="bg-white rounded-lg border border-gray-200">
          <div className="px-6 py-4 border-b border-gray-200 flex items-center justify-between">
            <h2 className="text-lg font-semibold text-gray-900">User List</h2>
            <div className="flex items-center gap-2">
              <span className="text-sm text-gray-600">Show:</span>
              <select className="px-3 py-1 border border-gray-300 rounded-lg text-sm">
                <option>25</option>
                <option>50</option>
                <option>100</option>
              </select>
              <span className="text-sm text-gray-600">entries</span>
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50 border-b border-gray-200">
                <tr>
                  <th className="px-6 py-3 text-left">
                    <input
                      type="checkbox"
                      checked={selectedUsers.length === users.length}
                      onChange={toggleSelectAll}
                      className="w-4 h-4 rounded border-gray-300"
                    />
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">User</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Tenant</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Role</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Last Login</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {users.map((user) => (
                  <tr key={user.id} className="hover:bg-gray-50">
                    <td className="px-6 py-4">
                      <input
                        type="checkbox"
                        checked={selectedUsers.includes(user.id)}
                        onChange={() => toggleUserSelection(user.id)}
                        className="w-4 h-4 rounded border-gray-300"
                      />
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
                    <td className="px-6 py-4 text-sm text-gray-900">{user.tenant}</td>
                    <td className="px-6 py-4">
                      <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getRoleColor(user.role)}`}>
                        {user.role}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getStatusColor(user.status)}`}>
                        ● {user.status}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-sm text-gray-600">{user.lastLogin}</td>
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-2">
                        <button className="p-1 hover:bg-gray-100 rounded" title="Edit">
                          <Edit2 className="w-4 h-4 text-gray-600" />
                        </button>
                        <button className="p-1 hover:bg-gray-100 rounded" title="View">
                          <Eye className="w-4 h-4 text-gray-600" />
                        </button>
                        <button className="p-1 hover:bg-gray-100 rounded" title="Delete">
                          <Trash2 className="w-4 h-4 text-gray-600" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="px-6 py-4 border-t border-gray-200 flex items-center justify-between">
            <div className="text-sm text-gray-600">
              Showing <span className="font-medium">1</span> to <span className="font-medium">5</span> of <span className="font-medium">1,247</span> results
            </div>
            <div className="flex items-center gap-2">
              <button className="px-3 py-1 border border-gray-300 rounded hover:bg-gray-50 text-sm">&lt;</button>
              <button className="px-3 py-1 bg-orange-500 text-white rounded text-sm">1</button>
              <button className="px-3 py-1 border border-gray-300 rounded hover:bg-gray-50 text-sm">2</button>
              <button className="px-3 py-1 border border-gray-300 rounded hover:bg-gray-50 text-sm">3</button>
              <span className="px-2 text-gray-600">...</span>
              <button className="px-3 py-1 border border-gray-300 rounded hover:bg-gray-50 text-sm">50</button>
              <button className="px-3 py-1 border border-gray-300 rounded hover:bg-gray-50 text-sm">&gt;</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
