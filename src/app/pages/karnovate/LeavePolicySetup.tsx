import { Settings, Calendar, Download, Copy, History, Edit2, Trash2 } from "lucide-react";

export function LeavePolicySetup() {
  const leaveTypes = [
    {
      name: "Annual Leave",
      status: "Active",
      statusColor: "bg-green-100 text-green-700",
      annualAllocation: "25 days",
      maxConsecutive: "15 days",
      requiresApproval: "Yes",
    },
    {
      name: "Sick Leave",
      status: "Active",
      statusColor: "bg-green-100 text-green-700",
      annualAllocation: "12 days",
      maxConsecutive: "7 days",
      requiresApproval: "No",
    },
    {
      name: "Maternity",
      status: "Active",
      statusColor: "bg-green-100 text-green-700",
      annualAllocation: "90 days",
      maxConsecutive: "90 days",
      requiresApproval: "Yes",
    },
    {
      name: "Casual Leave",
      status: "Active",
      statusColor: "bg-green-100 text-green-700",
      annualAllocation: "8 days",
      maxConsecutive: "3 days",
      requiresApproval: "Yes",
    },
  ];

  return (
    <div className="p-6">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Leave Policy Setup</h1>
          <nav className="flex items-center gap-2 text-sm text-gray-500 mt-2">
            <span>Home</span>
            <span>/</span>
            <span>HRM</span>
            <span>/</span>
            <span>Leave Management</span>
            <span>/</span>
            <span className="text-gray-900">Policy Setup</span>
          </nav>
        </div>
        <button className="px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 flex items-center gap-2">
          <Download className="w-4 h-4" />
          Save Changes
        </button>
      </div>

      {/* Tabs */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 mb-6">
        <div className="flex items-center gap-6 px-6 border-b border-gray-200">
          <button className="px-4 py-3 text-blue-600 border-b-2 border-blue-600 font-medium">
            General Policies
          </button>
          <button className="px-4 py-3 text-gray-600 hover:text-gray-900">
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
            <History className="w-4 h-4 text-gray-500" />
            <span className="text-gray-700">Last updated: 2 hours ago</span>
            <span className="w-2 h-2 bg-green-500 rounded-full"></span>
            <span className="text-green-700 font-medium">Active</span>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-3 gap-6">
        {/* General Leave Settings */}
        <div className="col-span-2 space-y-6">
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                <Settings className="w-6 h-6 text-blue-600" />
              </div>
              <div>
                <h2 className="font-bold text-gray-900">General Leave Settings</h2>
                <p className="text-sm text-gray-600">Configure company-wide leave policies</p>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Leave Year Start Date
                </label>
                <div className="relative">
                  <input
                    type="text"
                    value="01-01-2024"
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                  <Calendar className="absolute right-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Working Days Per Week
                </label>
                <input
                  type="text"
                  value="5 Days (Mon-Fri)"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Maximum Carry Forward Days
                </label>
                <input
                  type="number"
                  value="10"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Minimum Notice Period (Days)
                </label>
                <input
                  type="number"
                  value="3"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>
            </div>

            <div className="mt-6">
              <label className="block text-sm font-medium text-gray-700 mb-3">
                Weekend Days
              </label>
              <div className="flex gap-3">
                {["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].map((day) => (
                  <label key={day} className="flex items-center">
                    <input
                      type="checkbox"
                      checked={day === "Sat"}
                      className="w-4 h-4 text-blue-600 rounded"
                    />
                    <span className="ml-2 text-sm text-gray-700">{day}</span>
                  </label>
                ))}
              </div>
            </div>

            <div className="mt-6 pt-6 border-t border-gray-200">
              <h3 className="font-bold text-gray-900 mb-4">Additional Settings</h3>
              
              <div className="space-y-4">
                <label className="flex items-center justify-between">
                  <div>
                    <p className="font-medium text-gray-900">Allow Negative Balance</p>
                    <p className="text-sm text-gray-600">Employees can take leave before accrual</p>
                  </div>
                  <div className="relative inline-block w-12 h-6">
                    <input type="checkbox" className="sr-only peer" />
                    <div className="w-12 h-6 bg-gray-200 peer-focus:ring-2 peer-focus:ring-blue-300 rounded-full peer peer-checked:after:translate-x-6 peer-checked:bg-blue-600 after:content-[''] after:absolute after:top-0.5 after:left-0.5 after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all"></div>
                  </div>
                </label>

                <label className="flex items-center justify-between">
                  <div>
                    <p className="font-medium text-gray-900">Auto-approve Weekend Applications</p>
                    <p className="text-sm text-gray-600">Skip approval for weekend leave requests</p>
                  </div>
                  <div className="relative inline-block w-12 h-6">
                    <input type="checkbox" checked className="sr-only peer" />
                    <div className="w-12 h-6 bg-blue-600 peer-focus:ring-2 peer-focus:ring-blue-300 rounded-full peer after:content-[''] after:absolute after:top-0.5 after:right-0.5 after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all"></div>
                  </div>
                </label>

                <label className="flex items-center justify-between">
                  <div>
                    <p className="font-medium text-gray-900">Email Notifications</p>
                    <p className="text-sm text-gray-600">Send notifications for leave actions</p>
                  </div>
                  <div className="relative inline-block w-12 h-6">
                    <input type="checkbox" checked className="sr-only peer" />
                    <div className="w-12 h-6 bg-blue-600 peer-focus:ring-2 peer-focus:ring-blue-300 rounded-full peer after:content-[''] after:absolute after:top-0.5 after:right-0.5 after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all"></div>
                  </div>
                </label>
              </div>
            </div>
          </div>

          {/* Leave Types */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center">
                  📋
                </div>
                <div>
                  <h2 className="font-bold text-gray-900">Leave Types</h2>
                  <p className="text-sm text-gray-600">Manage different types of leave</p>
                </div>
              </div>
              <button className="px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 text-sm">
                + Add Type
              </button>
            </div>

            <div className="space-y-3">
              {leaveTypes.map((type) => (
                <div key={type.name} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-2">
                      <h3 className="font-bold text-gray-900">{type.name}</h3>
                      <span className={`px-2 py-1 rounded text-xs font-medium ${type.statusColor}`}>
                        {type.status}
                      </span>
                    </div>
                    <div className="grid grid-cols-3 gap-4 text-sm text-gray-600">
                      <div>
                        <span className="text-gray-500">Annual Allocation:</span>{" "}
                        <span className="font-medium text-gray-900">{type.annualAllocation}</span>
                      </div>
                      <div>
                        <span className="text-gray-500">Max Consecutive:</span>{" "}
                        <span className="font-medium text-gray-900">{type.maxConsecutive}</span>
                      </div>
                      <div>
                        <span className="text-gray-500">Requires Approval:</span>{" "}
                        <span className="font-medium text-gray-900">{type.requiresApproval}</span>
                      </div>
                    </div>
                  </div>
                  <div className="flex gap-2 ml-4">
                    <button className="p-2 text-blue-600 hover:bg-blue-50 rounded" title="Edit">
                      <Edit2 className="w-4 h-4" />
                    </button>
                    <button className="p-2 text-red-600 hover:bg-red-50 rounded" title="Delete">
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-10 h-10 bg-orange-100 rounded-lg flex items-center justify-center">
                📊
              </div>
              <h3 className="font-bold text-gray-900">Policy Summary</h3>
            </div>
            
            <div className="space-y-4">
              <div className="p-4 bg-blue-50 rounded-lg">
                <p className="text-3xl font-bold text-blue-600 mb-1">4</p>
                <p className="text-sm text-gray-700">Total Leave Types</p>
                <p className="text-xs text-gray-600 mt-1">Active policies</p>
              </div>

              <div className="p-4 bg-green-50 rounded-lg">
                <p className="text-3xl font-bold text-green-600 mb-1">135</p>
                <p className="text-sm text-gray-700">Total Annual Days</p>
                <p className="text-xs text-gray-600 mt-1">Combined allocation</p>
              </div>

              <div className="p-4 bg-purple-50 rounded-lg">
                <p className="text-3xl font-bold text-purple-600 mb-1">5</p>
                <p className="text-sm text-gray-700">Working Days</p>
                <p className="text-xs text-gray-600 mt-1">Per week</p>
              </div>

              <div className="p-4 bg-orange-50 rounded-lg">
                <p className="text-3xl font-bold text-orange-600 mb-1">10</p>
                <p className="text-sm text-gray-700">Carry Forward</p>
                <p className="text-xs text-gray-600 mt-1">Maximum days</p>
              </div>
            </div>
          </div>

          <div className="bg-blue-500 rounded-xl p-6 text-white">
            <h3 className="font-bold mb-4">Quick Actions</h3>
            
            <div className="space-y-3">
              <button className="w-full flex items-center gap-3 p-3 bg-white/20 backdrop-blur-sm rounded-lg hover:bg-white/30 transition-colors">
                <Download className="w-5 h-5" />
                <span className="text-sm font-medium">Export Policy</span>
              </button>

              <button className="w-full flex items-center gap-3 p-3 bg-white/20 backdrop-blur-sm rounded-lg hover:bg-white/30 transition-colors">
                <Copy className="w-5 h-5" />
                <span className="text-sm font-medium">Duplicate Policy</span>
              </button>

              <button className="w-full flex items-center gap-3 p-3 bg-white/20 backdrop-blur-sm rounded-lg hover:bg-white/30 transition-colors">
                <History className="w-5 h-5" />
                <span className="text-sm font-medium">View History</span>
              </button>
            </div>
          </div>

          <div className="bg-yellow-50 border border-yellow-200 rounded-xl p-4">
            <div className="flex items-start gap-3">
              <span className="text-2xl">⚠️</span>
              <div>
                <h4 className="font-bold text-yellow-900 mb-1">Unsaved Changes</h4>
                <p className="text-sm text-yellow-800">
                  You have unsaved changes. Click 'Save Changes' to apply your policy updates.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
