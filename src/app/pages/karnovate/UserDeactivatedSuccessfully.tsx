import { Avatar, AvatarFallback, AvatarImage } from "../../components/ui/avatar";

export function UserDeactivatedSuccessfully() {
  return (
    <div className="p-6">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">User Management</h1>
          <nav className="flex items-center gap-2 text-sm text-gray-500 mt-1">
            <span className="text-blue-600">Home</span>
            <span>/</span>
            <span className="text-blue-600">Users</span>
            <span>/</span>
            <span className="text-gray-900">Sarah Johnson</span>
          </nav>
        </div>
        <button className="px-4 py-2 bg-orange-500 text-white rounded-lg hover:bg-orange-600">
          + New User
        </button>
      </div>

      <div className="grid grid-cols-3 gap-6">
        {/* User Profile */}
        <div className="col-span-2">
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 mb-6">
            <div className="flex items-center gap-4 mb-6">
              <div className="relative">
                <Avatar className="w-20 h-20">
                  <AvatarImage src="https://i.pravatar.cc/150?img=5" />
                  <AvatarFallback>SJ</AvatarFallback>
                </Avatar>
                <div className="absolute -bottom-1 -right-1 w-6 h-6 bg-red-500 rounded-full flex items-center justify-center border-2 border-white">
                  <span className="text-white text-xs">✕</span>
                </div>
              </div>
              <div className="flex-1">
                <h2 className="text-xl font-bold text-gray-900">Sarah Johnson</h2>
                <p className="text-gray-600">sarah.johnson@company.com</p>
                <div className="flex items-center gap-2 mt-2">
                  <span className="px-2 py-1 bg-red-100 text-red-700 rounded text-xs font-medium">
                    ● Deactivated
                  </span>
                  <span className="text-sm text-gray-600">Employee ID: 0156</span>
                  <span className="text-sm text-gray-600">Tech Group</span>
                </div>
              </div>
              <div className="flex gap-2">
                <button className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 flex items-center gap-2">
                  <span>↻</span>
                  <span>Reactivate User</span>
                </button>
                <button className="px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50">
                  ✏️ Edit Profile
                </button>
              </div>
            </div>
          </div>

          {/* Tabs */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-200">
            <div className="border-b border-gray-200 px-6">
              <div className="flex gap-6">
                {["Account Details", "Activity Log", "Permissions", "Security"].map((tab, i) => (
                  <button
                    key={tab}
                    className={`px-4 py-4 text-sm font-medium ${
                      i === 0 ? "text-blue-600 border-b-2 border-blue-600" : "text-gray-600 hover:text-gray-900"
                    }`}
                  >
                    {tab}
                  </button>
                ))}
              </div>
            </div>

            <div className="p-6">
              <h3 className="font-bold text-gray-900 mb-4">Personal Information</h3>

              <div className="grid grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm text-gray-600 mb-2">Full Name</label>
                  <input
                    type="text"
                    defaultValue="Sarah Johnson"
                    disabled
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg bg-gray-50"
                  />
                </div>

                <div>
                  <label className="block text-sm text-gray-600 mb-2">Email Address</label>
                  <input
                    type="email"
                    defaultValue="sarah.johnson@company.com"
                    disabled
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg bg-gray-50"
                  />
                </div>

                <div>
                  <label className="block text-sm text-gray-600 mb-2">Phone Number</label>
                  <input
                    type="tel"
                    defaultValue="+1 (555) 123-4567"
                    disabled
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg bg-gray-50"
                  />
                </div>

                <div>
                  <label className="block text-sm text-gray-600 mb-2">Job Title</label>
                  <input
                    type="text"
                    defaultValue="Marketing Manager"
                    disabled
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg bg-gray-50"
                  />
                </div>
              </div>

              <div className="mt-6">
                <h4 className="font-bold text-gray-900 mb-3">Assigned Roles (2)</h4>
                <div className="flex gap-3">
                  <div className="px-4 py-2 bg-blue-100 text-blue-700 rounded-lg flex items-center gap-2">
                    <span className="text-xl">👤</span>
                    <span className="font-medium">Marketing Manager</span>
                    <span className="text-blue-600">Employee</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Deactivation Info Sidebar */}
        <div className="space-y-6">
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <h3 className="font-bold text-gray-900 mb-4">Deactivation Information</h3>

            <div className="space-y-4">
              <div>
                <label className="block text-sm text-gray-600 mb-1">Employee ID</label>
                <p className="font-medium text-gray-900">0156</p>
              </div>

              <div>
                <label className="block text-sm text-gray-600 mb-1">Joined Date</label>
                <p className="font-medium text-gray-900">April 15, 2024</p>
              </div>

              <div>
                <label className="block text-sm text-gray-600 mb-1">Deactivated On</label>
                <p className="font-medium text-gray-900">January 12, 2026 at 4:45 PM</p>
              </div>

              <div>
                <label className="block text-sm text-gray-600 mb-1">Last Login</label>
                <p className="font-medium text-gray-900">January 11, 2026</p>
              </div>

              <div>
                <label className="block text-sm text-gray-600 mb-1">Status</label>
                <span className="px-2 py-1 bg-red-100 text-red-700 rounded text-xs font-medium inline-block">
                  Deactivated
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* User Deactivated Modal */}
      <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
        <div className="bg-white rounded-xl shadow-xl w-full max-w-md">
          <div className="p-6">
            <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <span className="text-green-600 text-3xl">✓</span>
            </div>

            <h2 className="text-xl font-bold text-gray-900 text-center mb-2">User Deactivated Successfully</h2>
            <p className="text-gray-600 text-center mb-6">
              Sarah Johnson's account has been deactivated. All active sessions have been terminated and access permissions have been revoked.
            </p>

            <div className="bg-gray-50 rounded-lg p-4 mb-6">
              <div className="space-y-3 text-sm">
                <div className="flex justify-between">
                  <span className="text-gray-600">Deactivated on:</span>
                  <span className="font-medium text-gray-900">February 21, 2026 at 07:25 PM</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Reason:</span>
                  <span className="font-medium text-gray-900">Employee departure</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Sessions terminated:</span>
                  <span className="font-medium text-red-600">3 active sessions</span>
                </div>
              </div>
            </div>

            <div className="bg-red-50 border border-red-200 rounded-lg p-4 mb-6">
              <div className="flex items-start gap-3">
                <div className="w-8 h-8 bg-red-500 rounded-full flex items-center justify-center text-white flex-shrink-0">
                  ⚠️
                </div>
                <div>
                  <p className="font-bold text-red-900 text-sm mb-1">Active Sessions Terminated</p>
                  <div className="space-y-1 text-xs">
                    <p className="text-gray-700">Web Browser (Chrome, Windows) <span className="text-red-600 font-medium">Terminated</span></p>
                    <p className="text-gray-700">Mobile App (iOS 17.2) <span className="text-red-600 font-medium">Terminated</span></p>
                    <p className="text-gray-700">Web Browser (Safari, MacOS) <span className="text-red-600 font-medium">Terminated</span></p>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-green-50 border border-green-200 rounded-lg p-3 mb-6">
              <div className="flex items-center gap-2">
                <span className="text-green-600">✓</span>
                <p className="text-sm text-gray-700">An audit log entry has been created for this action.</p>
              </div>
            </div>

            <button className="w-full px-4 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 font-medium">
              Continue
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
