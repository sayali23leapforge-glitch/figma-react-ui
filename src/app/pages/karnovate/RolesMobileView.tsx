import { useState } from "react";
import { Link } from "react-router";
import { Menu, Plus, Search, Copy, User as UserIcon, Users } from "lucide-react";

interface Role {
  id: string;
  name: string;
  type: "System" | "Custom";
  description: string;
  userCount: number;
}

export function RolesMobileView() {
  const [activeTab, setActiveTab] = useState("Roles");
  const [searchQuery, setSearchQuery] = useState("");

  const roles: Role[] = [
    {
      id: "super-admin",
      name: "Super Admi",
      type: "System",
      description: "Full system access and contro",
      userCount: 2,
    },
    {
      id: "admin",
      name: "Admin",
      type: "System",
      description: "Administrative access with limitation",
      userCount: 15,
    },
    {
      id: "manager",
      name: "Manager",
      type: "Custom",
      description: "Team and project managemen",
      userCount: 45,
    },
    {
      id: "editor",
      name: "Editor",
      type: "Custom",
      description: "Content creation and editin",
      userCount: 78,
    },
    {
      id: "viewer",
      name: "Viewer",
      type: "System",
      description: "Read-only acces",
      userCount: 107,
    },
  ];

  const filteredRoles = roles.filter((role) =>
    role.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      {/* Header */}
      <div className="bg-white border-b">
        <div className="px-4 py-3 flex items-center justify-between">
          <button className="p-2 hover:bg-gray-100 rounded-lg">
            <Menu className="w-6 h-6 text-gray-700" />
          </button>

          <h1 className="text-lg font-semibold text-gray-900">Roles & Permissions</h1>

          <button className="p-2 hover:bg-gray-100 rounded-lg text-orange-500">
            <Plus className="w-6 h-6" />
          </button>
        </div>

        {/* Tabs */}
        <div className="flex border-b">
          <button
            onClick={() => setActiveTab("Roles")}
            className={`flex-1 px-4 py-3 text-sm font-medium border-b-2 ${
              activeTab === "Roles"
                ? "border-blue-600 text-blue-600"
                : "border-transparent text-gray-600"
            }`}
          >
            Roles
          </button>
          <button
            onClick={() => setActiveTab("Permissions")}
            className={`flex-1 px-4 py-3 text-sm font-medium border-b-2 ${
              activeTab === "Permissions"
                ? "border-blue-600 text-blue-600"
                : "border-transparent text-gray-600"
            }`}
          >
            Permissions
          </button>
        </div>
      </div>

      {/* Search */}
      <div className="bg-white border-b px-4 py-3">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
          <input
            type="text"
            placeholder="Search roles.."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>
      </div>

      {/* Content */}
      <div className="flex-1 overflow-y-auto p-4">
        {/* System Roles */}
        <div className="mb-6">
          <h2 className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-3">SYSTEM ROLE</h2>
          <div className="space-y-3">
            {filteredRoles
              .filter((role) => role.type === "System")
              .map((role) => (
                <Link
                  key={role.id}
                  to={`/karnovate/roles/${role.id}`}
                  className="block bg-blue-50 border border-blue-100 rounded-lg p-4"
                >
                  <div className="flex items-start justify-between mb-2">
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-1">
                        <h3 className="font-semibold text-gray-900">{role.name}</h3>
                        <span className="px-2 py-0.5 text-xs bg-red-100 text-red-700 rounded">
                          {role.type}
                        </span>
                      </div>
                      <p className="text-sm text-gray-600">{role.description}</p>
                    </div>
                    <button className="p-2 hover:bg-blue-100 rounded-lg ml-2">
                      <Copy className="w-4 h-4 text-gray-500" />
                    </button>
                  </div>
                  <div className="flex items-center gap-1.5 text-sm text-gray-600">
                    <Users className="w-4 h-4" />
                    <span>{role.userCount} users</span>
                  </div>
                </Link>
              ))}
          </div>
        </div>

        {/* Custom Roles */}
        <div>
          <h2 className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-3">CUSTOM ROLE</h2>
          <div className="space-y-3">
            {filteredRoles
              .filter((role) => role.type === "Custom")
              .map((role) => (
                <Link
                  key={role.id}
                  to={`/karnovate/roles/${role.id}`}
                  className="block bg-white border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow"
                >
                  <div className="flex items-start justify-between mb-2">
                    <div className="flex-1">
                      <h3 className="font-semibold text-gray-900 mb-1">{role.name}</h3>
                      <p className="text-sm text-gray-600">{role.description}</p>
                    </div>
                    <button className="p-2 hover:bg-gray-100 rounded-lg ml-2">
                      <Copy className="w-4 h-4 text-gray-500" />
                    </button>
                  </div>
                  <div className="flex items-center gap-1.5 text-sm text-gray-600">
                    <Users className="w-4 h-4" />
                    <span>{role.userCount} users</span>
                  </div>
                </Link>
              ))}
          </div>
        </div>
      </div>
    </div>
  );
}
