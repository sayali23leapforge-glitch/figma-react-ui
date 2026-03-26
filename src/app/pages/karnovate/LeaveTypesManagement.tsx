import { Plus, Edit2, Trash2, Copy, Eye } from "lucide-react";

export function LeaveTypesManagement() {
  const leaveTypes = [
    {
      name: "Annual Leave",
      description: "Vacation days",
      icon: "✈️",
      color: "bg-blue-500",
      status: "Active",
      statusColor: "bg-green-100 text-green-700",
      annualAllocation: "25 days",
      maxConsecutive: "15 days",
      noticeRequired: "7 days",
      requiresApproval: "Yes",
      usageRate: 78,
      usageColor: "bg-blue-500",
    },
    {
      name: "Sick Leave",
      description: "Medical leave",
      icon: "🏥",
      color: "bg-red-500",
      status: "Active",
      statusColor: "bg-green-100 text-green-700",
      annualAllocation: "12 days",
      maxConsecutive: "7 days",
      noticeRequired: "Same day",
      requiresApproval: "No",
      usageRate: 45,
      usageColor: "bg-red-500",
    },
    {
      name: "Maternity Leave",
      description: "Parental leave for new mothers",
      icon: "👶",
      color: "bg-purple-500",
      status: "Active",
      statusColor: "bg-green-100 text-green-700",
      annualAllocation: "90 days",
      maxConsecutive: "90 days",
      noticeRequired: "30 days",
      requiresApproval: "Yes",
      usageRate: 12,
      usageColor: "bg-purple-500",
    },
    {
      name: "Casual Leave",
      description: "Personal time off",
      icon: "☕",
      color: "bg-green-500",
      status: "Active",
      statusColor: "bg-green-100 text-green-700",
      annualAllocation: "8 days",
      maxConsecutive: "3 days",
      noticeRequired: "2 days",
      requiresApproval: "Yes",
      usageRate: 92,
      usageColor: "bg-green-500",
    },
  ];

  return (
    <div className="p-6">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Leave Types Management</h1>
          <nav className="flex items-center gap-2 text-sm text-gray-500 mt-2">
            <span>Home</span>
            <span>/</span>
            <span>HRM</span>
            <span>/</span>
            <span>Leave Management</span>
            <span>/</span>
            <span className="text-gray-900">Leave Types</span>
          </nav>
        </div>
        <button className="px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 flex items-center gap-2">
          <Plus className="w-4 h-4" />
          Add Leave Type
        </button>
      </div>

      {/* Tabs */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 mb-6">
        <div className="flex items-center gap-6 px-6 border-b border-gray-200">
          <button className="px-4 py-3 text-gray-600 hover:text-gray-900">
            General Policies
          </button>
          <button className="px-4 py-3 text-blue-600 border-b-2 border-blue-600 font-medium">
            Leave Types
          </button>
          <button className="px-4 py-3 text-gray-600 hover:text-gray-900">
            Approval Rules
          </button>
          <button className="px-4 py-3 text-gray-600 hover:text-gray-900">
            Calendar Settings
          </button>
        </div>

        <div className="flex items-center justify-between px-6 py-3 bg-gray-50">
          <div className="flex items-center gap-2 text-sm">
            <span className="text-gray-700">4 Active Types</span>
            <span className="w-2 h-2 bg-green-500 rounded-full"></span>
            <span className="text-green-700 font-medium">All Configured</span>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-3 gap-6">
        {/* Leave Type Cards */}
        <div className="col-span-2">
          <div className="grid grid-cols-2 gap-6 mb-6">
            {leaveTypes.map((type) => (
              <div key={type.name} className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-center gap-3">
                    <div className={`w-12 h-12 ${type.color} rounded-lg flex items-center justify-center text-2xl`}>
                      {type.icon}
                    </div>
                    <div>
                      <h3 className="font-bold text-gray-900">{type.name}</h3>
                      <p className="text-sm text-gray-600">{type.description}</p>
                    </div>
                  </div>
                  <span className={`px-2 py-1 rounded text-xs font-medium ${type.statusColor}`}>
                    {type.status}
                  </span>
                </div>

                <div className="space-y-3 mb-4">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-gray-600">Annual Allocation</span>
                    <span className="font-bold text-gray-900">{type.annualAllocation}</span>
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-gray-600">Max Consecutive</span>
                    <span className="font-bold text-gray-900">{type.maxConsecutive}</span>
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-gray-600">Notice Period</span>
                    <span className="font-bold text-gray-900">{type.noticeRequired}</span>
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-gray-600">Requires Approval</span>
                    <span className={`font-bold ${type.requiresApproval === "Yes" ? "text-green-600" : "text-red-600"}`}>
                      {type.requiresApproval}
                    </span>
                  </div>
                </div>

                <div className="mb-4">
                  <div className="flex items-center justify-between text-sm mb-2">
                    <span className="text-gray-600">Usage Rate</span>
                    <span className="font-bold text-gray-900">{type.usageRate}%</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div
                      className={`${type.usageColor} h-2 rounded-full`}
                      style={{ width: `${type.usageRate}%` }}
                    />
                  </div>
                </div>

                <div className="flex gap-2 pt-4 border-t border-gray-200">
                  <button className="flex-1 px-3 py-2 bg-blue-50 text-blue-600 rounded-lg hover:bg-blue-100 text-sm font-medium flex items-center justify-center gap-1">
                    <Edit2 className="w-4 h-4" />
                    Edit
                  </button>
                  <button className="px-3 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50">
                    <Copy className="w-4 h-4" />
                  </button>
                  <button className="px-3 py-2 border border-gray-300 text-red-600 rounded-lg hover:bg-red-50">
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* Detailed Configuration Table */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-200">
            <div className="p-6 border-b border-gray-200">
              <h2 className="font-bold text-gray-900">Detailed Configuration</h2>
            </div>

            <table className="w-full">
              <thead className="bg-gray-50 border-b border-gray-200">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Leave Type</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Allocation</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Max Days</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Notice</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Status</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {leaveTypes.map((type) => (
                  <tr key={type.name} className="hover:bg-gray-50">
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        <div className={`w-8 h-8 ${type.color} rounded-lg flex items-center justify-center text-lg`}>
                          {type.icon}
                        </div>
                        <div>
                          <p className="font-medium text-gray-900">{type.name}</p>
                          <p className="text-xs text-gray-600">{type.description}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4 font-medium text-gray-900">{type.annualAllocation}</td>
                    <td className="px-6 py-4 font-medium text-gray-900">{type.maxConsecutive}</td>
                    <td className="px-6 py-4 text-gray-900">{type.noticeRequired}</td>
                    <td className="px-6 py-4">
                      <span className={`px-2 py-1 rounded text-xs font-medium ${type.statusColor}`}>
                        {type.status}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex gap-2">
                        <button className="p-1 text-blue-600 hover:bg-blue-50 rounded">
                          <Edit2 className="w-4 h-4" />
                        </button>
                        <button className="p-1 text-gray-600 hover:bg-gray-100 rounded">
                          <Eye className="w-4 h-4" />
                        </button>
                        <button className="p-1 text-red-600 hover:bg-red-50 rounded">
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

        {/* Sidebar */}
        <div className="space-y-6">
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <h3 className="font-bold text-gray-900 mb-4">Quick Stats</h3>
            
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                  <span className="text-sm text-gray-700">Total Types</span>
                </div>
                <span className="text-lg font-bold text-gray-900">4</span>
              </div>

              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                  <span className="text-sm text-gray-700">Active</span>
                </div>
                <span className="text-lg font-bold text-green-600">4</span>
              </div>

              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 bg-gray-400 rounded-full"></div>
                  <span className="text-sm text-gray-700">Inactive</span>
                </div>
                <span className="text-lg font-bold text-gray-600">0</span>
              </div>
            </div>
          </div>

          <div className="bg-blue-500 rounded-xl p-6 text-white">
            <div className="w-12 h-12 bg-white/20 rounded-lg flex items-center justify-center mb-4 text-2xl">
              ➕
            </div>
            <h3 className="font-bold mb-2 text-lg">Add New Leave Type</h3>
            <p className="text-sm text-blue-100 mb-4">
              Create custom leave types for your organization
            </p>
            <button className="w-full px-4 py-2 bg-white text-blue-600 rounded-lg font-medium hover:bg-blue-50">
              Create New Type
            </button>
          </div>

          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <h3 className="font-bold text-gray-900 mb-4">Quick Actions</h3>
            
            <div className="space-y-2">
              <button className="w-full flex items-center gap-3 p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors">
                <div className="w-8 h-8 bg-blue-100 rounded-lg flex items-center justify-center">
                  📋
                </div>
                <div className="text-left flex-1">
                  <p className="text-sm font-medium text-gray-900">Export Policy</p>
                </div>
              </button>

              <button className="w-full flex items-center gap-3 p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors">
                <div className="w-8 h-8 bg-purple-100 rounded-lg flex items-center justify-center">
                  📊
                </div>
                <div className="text-left flex-1">
                  <p className="text-sm font-medium text-gray-900">Duplicate Policy</p>
                </div>
              </button>

              <button className="w-full flex items-center gap-3 p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors">
                <div className="w-8 h-8 bg-green-100 rounded-lg flex items-center justify-center">
                  📅
                </div>
                <div className="text-left flex-1">
                  <p className="text-sm font-medium text-gray-900">View History</p>
                </div>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
