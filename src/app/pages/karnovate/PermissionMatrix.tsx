import React from 'react';

export function PermissionMatrix() {
  const roles = ["Super Admin", "Admin", "Manager", "Editor", "Viewer"];
  const permissions = [
    { category: "User Management", items: ["Create Users", "Edit Users", "Delete Users", "View Users"] },
    { category: "Role Management", items: ["Create Roles", "Edit Roles", "Delete Roles", "Assign Roles"] },
    { category: "Security", items: ["Security Policies", "Audit Logs", "MFA Settings", "Session Management"] },
    { category: "Billing", items: ["View Billing", "Manage Billing", "Payment Methods", "Invoices"] },
    { category: "System", items: ["System Config", "Integrations", "API Access", "Webhooks"] },
  ];

  const hasPermission = (roleIndex: number, permissionIndex: number) => {
    if (roleIndex === 0) return true; // Super Admin has all
    if (roleIndex === 1 && permissionIndex < 12) return true; // Admin
    if (roleIndex === 2 && permissionIndex < 8) return true; // Manager
    if (roleIndex === 3 && permissionIndex < 4) return true; // Editor
    return false; // Viewer has minimal
  };

  return (
    <div className="p-6">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Permission Matrix</h1>
          <nav className="flex items-center gap-2 text-sm text-gray-500 mt-1">
            <span className="text-blue-600">Home</span> / <span className="text-blue-600">IAM</span> / <span className="text-blue-600">Roles</span> / <span className="text-gray-900">Permission Matrix</span>
          </nav>
        </div>
        <div className="flex gap-2">
          <button className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50">📤 Export</button>
          <button className="px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600">💾 Save Changes</button>
        </div>
      </div>

      <div className="bg-white rounded-xl shadow-sm border overflow-x-auto">
        <div className="p-6 border-b">
          <h2 className="font-bold text-gray-900">Role Permissions</h2>
          <p className="text-sm text-gray-600">Configure permissions for each role</p>
        </div>

        <table className="w-full">
          <thead className="bg-gray-50 border-b">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase sticky left-0 bg-gray-50">Permission</th>
              {roles.map(role => (
                <th key={role} className="px-6 py-3 text-center text-xs font-medium text-gray-500 uppercase">{role}</th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y">
            {permissions.map((category, catIdx) => (
              <React.Fragment key={`cat-${catIdx}`}>
                <tr className="bg-gray-100">
                  <td colSpan={6} className="px-6 py-3 font-bold text-gray-900 sticky left-0 bg-gray-100">{category.category}</td>
                </tr>
                {category.items.map((perm, permIdx) => {
                  const globalIdx = catIdx * 4 + permIdx;
                  return (
                    <tr key={`perm-${catIdx}-${permIdx}`} className="hover:bg-gray-50">
                      <td className="px-6 py-4 text-gray-900 sticky left-0 bg-white">{perm}</td>
                      {roles.map((role, roleIdx) => (
                        <td key={`${role}-${roleIdx}`} className="px-6 py-4 text-center">
                          <input
                            type="checkbox"
                            defaultChecked={hasPermission(roleIdx, globalIdx)}
                            className="w-5 h-5 text-blue-600 rounded"
                          />
                        </td>
                      ))}
                    </tr>
                  );
                })}
              </React.Fragment>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}