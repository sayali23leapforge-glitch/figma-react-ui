import { Calendar, Clock, Upload, X, Check, Send, Save, AlertCircle } from "lucide-react";

export function ApplyLeave() {
  const leaveBalance = [
    { type: "Annual Leave", remaining: 18, total: 25, color: "text-blue-600" },
    { type: "Sick Leave", remaining: 8, total: 12, color: "text-red-600" },
    { type: "Casual Leave", remaining: 3, total: 8, color: "text-green-600" },
  ];

  const recentApplications = [
    { type: "Annual Leave", date: "Dec 10-12, 2024", status: "approved" },
    { type: "Sick Leave", date: "Nov 28, 2024", status: "approved" },
    { type: "Casual Leave", date: "Nov 15, 2024", status: "pending" },
  ];

  return (
    <div className="p-6">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Apply Leave</h1>
          <nav className="flex items-center gap-2 text-sm text-gray-500 mt-2">
            <span>Home</span>
            <span>/</span>
            <span>HRM</span>
            <span>/</span>
            <span>Leave Management</span>
            <span>/</span>
            <span className="text-gray-900">Apply Leave</span>
          </nav>
        </div>
        <button className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50">
          ← Back to Dashboard
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Leave Application Form */}
        <div className="lg:col-span-2 bg-white rounded-xl shadow-sm border border-gray-200">
          <div className="p-6 border-b border-gray-200 flex items-center justify-between">
            <h2 className="text-lg font-bold text-gray-900">Leave Application Form</h2>
            <span className="px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-sm font-medium">
              Draft
            </span>
          </div>
          
          <div className="p-6">
            <form className="space-y-6">
              <div className="grid grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Leave Type *
                  </label>
                  <select className="w-full px-4 py-2 border border-gray-300 rounded-lg">
                    <option>Select leave type</option>
                    <option>Annual Leave</option>
                    <option>Sick Leave</option>
                    <option>Casual Leave</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Priority Level
                  </label>
                  <input
                    type="text"
                    value="Normal"
                    readOnly
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg bg-gray-50"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Start Date *
                  </label>
                  <input
                    type="date"
                    defaultValue="2024-12-20"
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    End Date *
                  </label>
                  <input
                    type="date"
                    defaultValue="2024-12-27"
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Half Day Option
                </label>
                <div className="flex gap-6">
                  <label className="flex items-center gap-2">
                    <input type="radio" name="halfDay" value="full" defaultChecked />
                    <span className="text-sm text-gray-700">Full Day</span>
                  </label>
                  <label className="flex items-center gap-2">
                    <input type="radio" name="halfDay" value="first" />
                    <span className="text-sm text-gray-700">First Half</span>
                  </label>
                  <label className="flex items-center gap-2">
                    <input type="radio" name="halfDay" value="second" />
                    <span className="text-sm text-gray-700">Second Half</span>
                  </label>
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Reason for Leave *
                </label>
                <textarea
                  rows={4}
                  placeholder="Please provide a detailed reason for your leave request..."
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg resize-none"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Work Handover Details
                </label>
                <textarea
                  rows={3}
                  placeholder="Describe how your work will be handled during your absence..."
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg resize-none"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Attach Documents
                </label>
                <div className="border-2 border-dashed border-gray-300 rounded-lg p-8 text-center">
                  <Upload className="w-12 h-12 text-gray-400 mx-auto mb-3" />
                  <p className="text-sm text-gray-600 mb-1">Drop files here or click to upload</p>
                  <p className="text-xs text-gray-500">PDF, DOC, JPG up to 10MB</p>
                </div>
              </div>

              <div className="flex gap-3 pt-4">
                <button
                  type="submit"
                  className="px-6 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 flex items-center gap-2"
                >
                  <Send className="w-4 h-4" />
                  Submit Application
                </button>
                <button
                  type="button"
                  className="px-6 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50 flex items-center gap-2"
                >
                  <Save className="w-4 h-4" />
                  Save as Draft
                </button>
                <button
                  type="button"
                  className="px-6 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50 flex items-center gap-2"
                >
                  <X className="w-4 h-4" />
                  Cancel
                </button>
              </div>
            </form>
          </div>
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          {/* Leave Balance */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <h3 className="font-bold text-gray-900 mb-4">Your Leave Balance</h3>
            <div className="space-y-4">
              {leaveBalance.map((leave) => (
                <div key={leave.type}>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm text-gray-700">{leave.type}</span>
                    <span className={`text-2xl font-bold ${leave.color}`}>
                      {leave.remaining}
                    </span>
                  </div>
                  <div className="flex items-center justify-between text-xs text-gray-500 mb-1">
                    <span>Remaining</span>
                    <span>of {leave.total} days</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div 
                      className={`h-2 rounded-full ${
                        leave.type === "Annual Leave" ? "bg-blue-500" :
                        leave.type === "Sick Leave" ? "bg-red-500" :
                        "bg-green-500"
                      }`}
                      style={{ width: `${(leave.remaining / leave.total) * 100}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Recent Applications */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <h3 className="font-bold text-gray-900 mb-4">Recent Applications</h3>
            <div className="space-y-3">
              {recentApplications.map((app, i) => (
                <div key={i} className="pb-3 border-b border-gray-100 last:border-0">
                  <div className="flex items-start justify-between mb-1">
                    <span className="text-sm font-medium text-gray-900">{app.type}</span>
                    <span className={`px-2 py-0.5 rounded text-xs font-medium ${
                      app.status === "approved" ? "bg-green-100 text-green-700" :
                      "bg-yellow-100 text-yellow-700"
                    }`}>
                      {app.status === "approved" ? "Approved" : "Pending"}
                    </span>
                  </div>
                  <p className="text-xs text-gray-500">{app.date}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Leave Policy Reminder */}
          <div className="bg-blue-50 border border-blue-200 rounded-xl p-4">
            <div className="flex items-start gap-3">
              <AlertCircle className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
              <div>
                <h4 className="font-medium text-gray-900 mb-2">Leave Policy Reminder</h4>
                <ul className="space-y-1 text-xs text-gray-700">
                  <li>• Submit applications 7 days in advance</li>
                  <li>• Medical certificate required for sick leave &gt;3 days</li>
                  <li>• Emergency leaves require manager approval</li>
                  <li>• Maximum 5 consecutive casual leaves</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
