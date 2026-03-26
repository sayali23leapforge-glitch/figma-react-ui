import { useState } from "react";
import { Link } from "react-router";
import { Menu, Plus, ChevronDown, RotateCw } from "lucide-react";

interface PermissionGroup {
  id: string;
  name: string;
  featureCount: number;
  features: string[];
}

export function PermissionsMobileView() {
  const [activeTab, setActiveTab] = useState("Permissions");
  const [expandedGroup, setExpandedGroup] = useState<string | null>(null);

  const permissionGroups: PermissionGroup[] = [
    {
      id: "user-management",
      name: "User Management",
      featureCount: 3,
      features: ["View Users", "Create Users", "Delete Users"],
    },
    {
      id: "system-setting",
      name: "System Setting",
      featureCount: 3,
      features: ["View Settings", "Modify Settings", "Delete Settings"],
    },
    {
      id: "content-management",
      name: "Content Management",
      featureCount: 3,
      features: ["View Content", "Create Content", "Edit Content"],
    },
  ];

  const toggleGroup = (groupId: string) => {
    setExpandedGroup(expandedGroup === groupId ? null : groupId);
  };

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

      {/* Content */}
      <div className="flex-1 p-4">
        {/* Permission Header */}
        <div className="bg-white rounded-lg p-4 mb-4 flex items-center justify-between">
          <div>
            <h2 className="font-semibold text-gray-900">Permission</h2>
            <p className="text-sm text-gray-500 mt-0.5">
              Configure for <span className="text-blue-600">Super Admin</span>
            </p>
          </div>
          <button className="p-2 hover:bg-gray-100 rounded-lg">
            <RotateCw className="w-5 h-5 text-gray-600" />
          </button>
        </div>

        {/* Permission Groups */}
        <div className="space-y-3">
          {permissionGroups.map((group) => (
            <div key={group.id} className="bg-white rounded-lg border border-gray-200 overflow-hidden">
              <button
                onClick={() => toggleGroup(group.id)}
                className="w-full px-4 py-4 flex items-center justify-between hover:bg-gray-50"
              >
                <div className="text-left">
                  <h3 className="font-semibold text-gray-900">{group.name}</h3>
                  <p className="text-sm text-gray-500 mt-0.5">{group.featureCount} feature</p>
                </div>
                <ChevronDown
                  className={`w-5 h-5 text-gray-400 transition-transform ${
                    expandedGroup === group.id ? "rotate-180" : ""
                  }`}
                />
              </button>

              {expandedGroup === group.id && (
                <div className="px-4 pb-4 border-t border-gray-100">
                  <div className="space-y-3 mt-3">
                    {group.features.map((feature, index) => (
                      <div key={index} className="flex items-center justify-between">
                        <span className="text-sm text-gray-700">{feature}</span>
                        <label className="relative inline-flex items-center cursor-pointer">
                          <input type="checkbox" className="sr-only peer" defaultChecked />
                          <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
                        </label>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Bottom Actions */}
      <div className="bg-white border-t p-4 space-y-3">
        <button className="w-full px-4 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 font-medium">
          Save Changes
        </button>
        <button className="w-full px-4 py-3 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 font-medium">
          Reset
        </button>
      </div>
    </div>
  );
}
