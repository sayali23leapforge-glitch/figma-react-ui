import { Link } from "react-router";

export function UserManagementDetail() {
  return (
    <div className="p-6">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">User Management</h1>
          <nav className="flex items-center gap-2 text-sm text-gray-500 mt-1">
            <Link to="/karnovate" className="text-blue-600 hover:underline">Home</Link>
            <span>/</span>
            <Link to="/karnovate/users" className="text-blue-600 hover:underline">Users</Link>
            <span>/</span>
            <span className="text-gray-900">Sarah Johnson</span>
          </nav>
        </div>
        <button className="px-4 py-2 bg-orange-500 text-white rounded-lg hover:bg-orange-600">
          + New User
        </button>
      </div>

      {/* User Header */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 mb-6">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="relative">
              <img
                src="https://i.pravatar.cc/150?img=5"
                alt="Sarah Johnson"
                className="w-16 h-16 rounded-full"
              />
              <div className="absolute -bottom-1 -right-1 w-5 h-5 bg-green-500 rounded-full border-2 border-white"></div>
            </div>

            <div>
              <div className="flex items-center gap-2 mb-1">
                <h2 className="text-xl font-bold text-gray-900">Sarah Johnson</h2>
                <span className="px-2 py-1 bg-green-100 text-green-700 rounded text-xs font-medium">
                  ● Active
                </span>
              </div>
              <p className="text-gray-600">sarah.johnson@company.com</p>
              <div className="flex items-center gap-3 mt-1 text-sm text-gray-600">
                <span>Employee ID: <span className="font-medium text-gray-900">EMP-2024-0156</span></span>
                <span>•</span>
                <span>Department: <span className="font-medium text-gray-900">Marketing</span></span>
                <span>•</span>
                <span>Tenant: <span className="font-medium text-gray-900">Acme Corp</span></span>
              </div>
            </div>
          </div>

          <div className="flex gap-2">
            <Link
              to="/karnovate/user-deactivated-modal"
              className="px-4 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600 flex items-center gap-2"
            >
              👤 Deactivate User
            </Link>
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
            {["Account Details", "Roles & Permissions", "Activity History", "Security Settings"].map((tab, i) => (
              <button
                key={tab}
                className={`px-4 py-4 text-sm font-medium border-b-2 ${
                  i === 0 ? "text-blue-600 border-blue-600" : "text-gray-600 border-transparent hover:text-gray-900"
                }`}
              >
                {tab}
              </button>
            ))}
          </div>
        </div>

        <div className="p-6">
          <div className="grid grid-cols-2 gap-x-12 gap-y-6">
            {/* Personal Information */}
            <div className="col-span-2 mb-4">
              <h3 className="font-bold text-gray-900">Personal Information</h3>
            </div>

            <div>
              <label className="block text-sm text-gray-600 mb-2">Full Name</label>
              <input
                type="text"
                defaultValue="Sarah Johnson"
                className="w-full px-4 py-2 border border-gray-300 rounded-lg"
              />
            </div>

            <div>
              <label className="block text-sm text-gray-600 mb-2">Email Address</label>
              <input
                type="email"
                defaultValue="sarah.johnson@company.com"
                className="w-full px-4 py-2 border border-gray-300 rounded-lg"
              />
            </div>

            <div>
              <label className="block text-sm text-gray-600 mb-2">Phone Number</label>
              <input
                type="tel"
                defaultValue="+1 (555) 123-4567"
                className="w-full px-4 py-2 border border-gray-300 rounded-lg"
              />
            </div>

            <div>
              <label className="block text-sm text-gray-600 mb-2">Job Title</label>
              <input
                type="text"
                defaultValue="Marketing Manager"
                className="w-full px-4 py-2 border border-gray-300 rounded-lg"
              />
            </div>

            {/* Account Information */}
            <div className="col-span-2 mt-6 mb-4 pt-6 border-t border-gray-200">
              <h3 className="font-bold text-gray-900">Account Information</h3>
            </div>

            <div>
              <label className="block text-sm text-gray-600 mb-2">User ID</label>
              <input
                type="text"
                defaultValue="usr_2024_0156"
                disabled
                className="w-full px-4 py-2 border border-gray-300 rounded-lg bg-gray-50"
              />
            </div>

            <div>
              <label className="block text-sm text-gray-600 mb-2">Account Created</label>
              <input
                type="text"
                defaultValue="January 15, 2024"
                disabled
                className="w-full px-4 py-2 border border-gray-300 rounded-lg bg-gray-50"
              />
            </div>

            <div>
              <label className="block text-sm text-gray-600 mb-2">Last Login</label>
              <input
                type="text"
                defaultValue="March 14, 2024 at 4:45 PM"
                disabled
                className="w-full px-4 py-2 border border-gray-300 rounded-lg bg-gray-50"
              />
            </div>

            <div>
              <label className="block text-sm text-gray-600 mb-2">Account Status</label>
              <div className="flex items-center gap-2">
                <span className="px-3 py-2 bg-green-100 text-green-700 rounded-lg text-sm font-medium flex items-center gap-1">
                  ● Active
                </span>
              </div>
            </div>

            {/* Assigned Roles */}
            <div className="col-span-2 mt-6 pt-6 border-t border-gray-200">
              <h3 className="font-bold text-gray-900 mb-4">Assigned Roles</h3>
              <div className="flex gap-3">
                <div className="flex items-center gap-3 px-4 py-3 bg-blue-50 border border-blue-200 rounded-lg">
                  <div className="w-10 h-10 bg-blue-500 rounded-lg flex items-center justify-center text-white text-xl">
                    👤
                  </div>
                  <div>
                    <p className="font-bold text-gray-900">Marketing Manager</p>
                    <p className="text-sm text-gray-600">Standard access level</p>
                  </div>
                </div>

                <div className="flex items-center gap-3 px-4 py-3 bg-purple-50 border border-purple-200 rounded-lg">
                  <div className="w-10 h-10 bg-purple-500 rounded-lg flex items-center justify-center text-white text-xl">
                    📝
                  </div>
                  <div>
                    <p className="font-bold text-gray-900">Campaign Editor</p>
                    <p className="text-sm text-gray-600">Marketing tools access</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="flex justify-end gap-3 mt-8 pt-6 border-t border-gray-200">
            <button className="px-6 py-3 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 font-medium">
              Cancel
            </button>
            <button className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 font-medium">
              Save Changes
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
