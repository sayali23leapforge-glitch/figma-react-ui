import { Link } from "react-router";

export function EditUserProfile() {
  return (
    <div className="p-6">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Edit Profile</h1>
          <nav className="flex items-center gap-2 text-sm text-gray-500 mt-1">
            <Link to="/karnovate" className="text-blue-600 hover:underline">Home</Link>
            <span>/</span>
            <Link to="/karnovate" className="text-blue-600 hover:underline">IAM</Link>
            <span>/</span>
            <Link to="/karnovate/users" className="text-blue-600 hover:underline">Users</Link>
            <span>/</span>
            <Link to="/karnovate/user-profile-page" className="text-blue-600 hover:underline">Sarah Johnson</Link>
            <span>/</span>
            <span className="text-gray-900">Edit</span>
          </nav>
        </div>
        <Link
          to="/karnovate/user-profile-page"
          className="px-4 py-2 text-gray-700 hover:bg-gray-50 rounded-lg flex items-center gap-2"
        >
          ← Back to Profile
        </Link>
      </div>

      <div className="max-w-4xl">
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 space-y-8">
          {/* Profile Photo */}
          <div>
            <h3 className="font-bold text-gray-900 mb-4">Profile Photo</h3>
            <div className="flex items-center gap-6">
              <img
                src="https://i.pravatar.cc/150?img=5"
                alt="Sarah Johnson"
                className="w-24 h-24 rounded-full"
              />
              <div className="flex-1">
                <div className="flex gap-2 mb-2">
                  <button className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700">
                    📁 Choose File
                  </button>
                  <button className="px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50">
                    Remove
                  </button>
                </div>
                <p className="text-sm text-gray-600">JPG, GIF or PNG. Max size of 5MB</p>
              </div>
            </div>
          </div>

          {/* Personal Information */}
          <div className="pt-6 border-t border-gray-200">
            <h3 className="font-bold text-gray-900 mb-4">Personal Information</h3>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  First Name <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  defaultValue="Sarah"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Last Name <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  defaultValue="Johnson"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg"
                />
              </div>

              <div className="col-span-2">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Email Address <span className="text-red-500">*</span>
                </label>
                <input
                  type="email"
                  defaultValue="sarah.johnson@company.com"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Phone Number</label>
                <input
                  type="tel"
                  defaultValue="+1 (555) 123-4567"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Employee ID</label>
                <input
                  type="text"
                  defaultValue="EMP-2023-0158"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Department</label>
                <input
                  type="text"
                  defaultValue="Product Development"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Office Location</label>
                <input
                  type="text"
                  defaultValue="San Francisco, CA"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Reports To</label>
                <input
                  type="text"
                  defaultValue="John Doe - VP Product"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Start Date</label>
                <input
                  type="date"
                  defaultValue="2023-01-15"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg"
                />
              </div>
            </div>
          </div>

          {/* Role & Access Settings */}
          <div className="pt-6 border-t border-gray-200">
            <h3 className="font-bold text-gray-900 mb-4">Role & Access Settings</h3>

            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Primary Role</label>
                <select className="w-full px-4 py-2 border border-gray-300 rounded-lg">
                  <option>Manager</option>
                  <option>Senior Developer</option>
                  <option>Team Lead</option>
                  <option>Administrator</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-3">Account Status</label>
                <div className="space-y-2">
                  <label className="flex items-center gap-2">
                    <input type="radio" name="status" defaultChecked />
                    <span className="text-sm text-gray-700">Active</span>
                  </label>
                  <label className="flex items-center gap-2">
                    <input type="radio" name="status" />
                    <span className="text-sm text-gray-700">Suspended</span>
                  </label>
                  <label className="flex items-center gap-2">
                    <input type="radio" name="status" />
                    <span className="text-sm text-gray-700">Inactive</span>
                  </label>
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-3">Permissions</label>
                <div className="space-y-2">
                  <label className="flex items-center gap-2">
                    <input type="checkbox" defaultChecked />
                    <span className="text-sm text-gray-700">User Management</span>
                  </label>
                  <label className="flex items-center gap-2">
                    <input type="checkbox" defaultChecked />
                    <span className="text-sm text-gray-700">Product Access</span>
                  </label>
                  <label className="flex items-center gap-2">
                    <input type="checkbox" defaultChecked />
                    <span className="text-sm text-gray-700">Reports & Analytics</span>
                  </label>
                  <label className="flex items-center gap-2">
                    <input type="checkbox" />
                    <span className="text-sm text-gray-700">System Administration</span>
                  </label>
                </div>
              </div>
            </div>
          </div>

          {/* Security Preferences */}
          <div className="pt-6 border-t border-gray-200">
            <h3 className="font-bold text-gray-900 mb-4">Security Preferences</h3>

            <div className="space-y-4">
              <label className="flex items-center justify-between p-4 border border-gray-200 rounded-lg">
                <div>
                  <p className="font-medium text-gray-900">Require Multi-Factor Authentication</p>
                  <p className="text-sm text-gray-600">User must use MFA to access the system</p>
                </div>
                <input type="checkbox" defaultChecked className="w-12 h-6" />
              </label>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Session Timeout (hours)</label>
                <input
                  type="number"
                  defaultValue="8"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg"
                />
              </div>

              <label className="flex items-center justify-between p-4 border border-gray-200 rounded-lg">
                <div>
                  <p className="font-medium text-gray-900">Force Password Reset</p>
                  <p className="text-sm text-gray-600">User will be required to change password on next login</p>
                </div>
                <input type="checkbox" className="w-12 h-6" />
              </label>
            </div>
          </div>

          {/* Submit */}
          <div className="pt-6 border-t border-gray-200">
            <div className="flex items-center gap-2 mb-6">
              <input type="checkbox" id="confirm-changes" />
              <label htmlFor="confirm-changes" className="text-sm text-gray-700">
                Changes will be applied immediately
              </label>
            </div>

            <div className="flex justify-end gap-3">
              <button className="px-6 py-3 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 font-medium">
                Cancel
              </button>
              <button className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 font-medium flex items-center gap-2">
                💾 Save Changes
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
