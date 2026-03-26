import { useState } from "react";
import { Menu, Search, ChevronDown, Shield, Plus } from "lucide-react";

interface UserData {
  id: string;
  name: string;
  email: string;
  role: string;
  status: "Active" | "Pending";
  mfa: "Enabled" | "Disabled";
  lastLogin: string;
  avatar: string;
}

export function UserManagementMobile() {
  const [showFilters, setShowFilters] = useState(false);

  const users: UserData[] = [
    {
      id: "1",
      name: "Sarah Johnson",
      email: "sarah.johnson@company.com",
      role: "Admin",
      status: "Active",
      mfa: "Enabled",
      lastLogin: "2 min ago",
      avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=40&h=40&fit=crop",
    },
    {
      id: "2",
      name: "Michael Chen",
      email: "michael.chen@company.com",
      role: "Super Admin",
      status: "Active",
      mfa: "Enabled",
      lastLogin: "5 min ago",
      avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=40&h=40&fit=crop",
    },
    {
      id: "3",
      name: "David Martinez",
      email: "david.martinez@company.com",
      role: "Manager",
      status: "Active",
      mfa: "Disabled",
      lastLogin: "1 hour ago",
      avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=40&h=40&fit=crop",
    },
    {
      id: "4",
      name: "Emily Roberts",
      email: "emily.roberts@company.com",
      role: "User",
      status: "Pending",
      mfa: "Disabled",
      lastLogin: "Never",
      avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=40&h=40&fit=crop",
    },
    {
      id: "5",
      name: "James Wilson",
      email: "james.wilson@company.com",
      role: "Manager",
      status: "Active",
      mfa: "Enabled",
      lastLogin: "3 hours ago",
      avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=40&h=40&fit=crop",
    },
  ];

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      {/* Header */}
      <div className="bg-slate-800 text-white">
        <div className="px-4 py-3 flex items-center justify-between">
          <button className="p-2 hover:bg-slate-700 rounded-lg">
            <Menu className="w-6 h-6" />
          </button>

          <div>
            <h1 className="text-lg font-semibold">Karnovate</h1>
            <p className="text-xs text-gray-400 text-center">User Management</p>
          </div>

          <button className="p-2 hover:bg-slate-700 rounded-lg relative">
            <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full"></span>
            <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 20 20">
              <path d="M10 2a6 6 0 00-6 6v3.586l-.707.707A1 1 0 004 14h12a1 1 0 00.707-1.707L16 11.586V8a6 6 0 00-6-6zM10 18a3 3 0 01-3-3h6a3 3 0 01-3 3z" />
            </svg>
          </button>
        </div>
      </div>

      {/* Breadcrumb */}
      <div className="bg-white border-b px-4 py-2">
        <div className="flex items-center gap-2 text-sm text-gray-500">
          <span>Home</span>
          <span>&gt;</span>
          <span>IAM</span>
          <span>&gt;</span>
          <span className="text-gray-900">Users</span>
        </div>
      </div>

      {/* Search */}
      <div className="bg-white border-b px-4 py-3">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
          <input
            type="text"
            placeholder="Search users..."
            className="w-full pl-10 pr-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>
      </div>

      {/* Advanced Filters Toggle */}
      <div className="bg-white border-b px-4 py-2">
        <button
          onClick={() => setShowFilters(!showFilters)}
          className="flex items-center justify-between w-full text-sm font-medium text-gray-700"
        >
          <span>Advanced Filters</span>
          <ChevronDown className={`w-4 h-4 transition-transform ${showFilters ? "rotate-180" : ""}`} />
        </button>
      </div>

      {/* User Count */}
      <div className="bg-white border-b px-4 py-3">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="font-semibold text-gray-900">All Users</h2>
            <p className="text-sm text-gray-500">247 total</p>
          </div>
          <button className="text-gray-600">
            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
              <path d="M6 10a2 2 0 11-4 0 2 2 0 014 0zM12 10a2 2 0 11-4 0 2 2 0 014 0zM16 12a2 2 0 100-4 2 2 0 000 4z" />
            </svg>
          </button>
        </div>
      </div>

      {/* Users List */}
      <div className="flex-1 overflow-y-auto p-4 space-y-3">
        {users.map((user) => (
          <div key={user.id} className="bg-white rounded-lg border border-gray-200 p-4">
            <div className="flex items-start gap-3 mb-3">
              <img src={user.avatar} alt={user.name} className="w-12 h-12 rounded-full flex-shrink-0" />
              <div className="flex-1 min-w-0">
                <h3 className="font-semibold text-gray-900">{user.name}</h3>
                <p className="text-sm text-gray-500 truncate">{user.email}</p>
              </div>
              <button className="p-1 text-gray-600">
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M6 10a2 2 0 11-4 0 2 2 0 014 0zM12 10a2 2 0 11-4 0 2 2 0 014 0zM16 12a2 2 0 100-4 2 2 0 000 4z" />
                </svg>
              </button>
            </div>

            <div className="flex items-center gap-2 mb-2">
              <span
                className={`px-2 py-0.5 rounded text-xs font-medium ${
                  user.role === "Super Admin"
                    ? "bg-red-100 text-red-700"
                    : user.role === "Admin"
                    ? "bg-purple-100 text-purple-700"
                    : user.role === "Manager"
                    ? "bg-blue-100 text-blue-700"
                    : "bg-gray-100 text-gray-700"
                }`}
              >
                {user.role}
              </span>
              <span
                className={`inline-flex items-center gap-1 px-2 py-0.5 rounded text-xs font-medium ${
                  user.status === "Active" ? "bg-green-100 text-green-700" : "bg-yellow-100 text-yellow-700"
                }`}
              >
                <div className={`w-1.5 h-1.5 rounded-full ${user.status === "Active" ? "bg-green-600" : "bg-yellow-600"}`}></div>
                {user.status}
              </span>
            </div>

            <div className="text-sm text-gray-600 mb-3">{user.lastLogin}</div>

            <div className="flex items-center justify-between text-sm">
              <div className="flex items-center gap-1.5">
                {user.mfa === "Enabled" ? (
                  <>
                    <Shield className="w-4 h-4 text-green-600" />
                    <span className="text-green-700 font-medium">MFA Enabled</span>
                  </>
                ) : (
                  <>
                    <Shield className="w-4 h-4 text-gray-400" />
                    <span className="text-gray-600">MFA Disabled</span>
                  </>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Pagination */}
      <div className="bg-white border-t px-4 py-3">
        <p className="text-sm text-gray-600 text-center mb-3">Showing 1 to 10 of 247 users</p>
        <div className="flex items-center justify-center gap-2">
          <button className="px-3 py-1.5 border border-gray-300 rounded hover:bg-gray-50">&lt;</button>
          <button className="px-3 py-1.5 bg-blue-600 text-white rounded">1</button>
          <button className="px-3 py-1.5 border border-gray-300 rounded hover:bg-gray-50">2</button>
          <button className="px-3 py-1.5 border border-gray-300 rounded hover:bg-gray-50">3</button>
          <span>...</span>
          <button className="px-3 py-1.5 border border-gray-300 rounded hover:bg-gray-50">25</button>
          <button className="px-3 py-1.5 border border-gray-300 rounded hover:bg-gray-50">&gt;</button>
        </div>
      </div>

      {/* Floating Action Buttons */}
      <div className="fixed bottom-6 right-6 flex flex-col gap-3">
        <button className="w-14 h-14 bg-gray-700 text-white rounded-full shadow-lg flex items-center justify-center">
          <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 20 20">
            <path d="M3 17a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm3.293-7.707a1 1 0 011.414 0L9 10.586V3a1 1 0 112 0v7.586l1.293-1.293a1 1 0 111.414 1.414l-3 3a1 1 0 01-1.414 0l-3-3a1 1 0 010-1.414z" />
          </svg>
        </button>
        <button className="w-14 h-14 bg-orange-500 text-white rounded-full shadow-lg flex items-center justify-center">
          <Plus className="w-6 h-6" />
        </button>
      </div>
    </div>
  );
}
