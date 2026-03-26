import { Link } from "react-router";

export function CreateNewUserSingle() {
  return (
    <div className="p-6">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Create New User</h1>
          <nav className="flex items-center gap-2 text-sm text-gray-500 mt-1">
            <Link to="/karnovate" className="text-blue-600 hover:underline">Home</Link>
            <span>/</span>
            <Link to="/karnovate" className="text-blue-600 hover:underline">IAM</Link>
            <span>/</span>
            <Link to="/karnovate/users" className="text-blue-600 hover:underline">Users</Link>
            <span>/</span>
            <span className="text-gray-900">Create</span>
          </nav>
        </div>
        <Link
          to="/karnovate/users"
          className="px-4 py-2 text-gray-700 hover:bg-gray-50 rounded-lg flex items-center gap-2"
        >
          ← Back to Users
        </Link>
      </div>

      {/* Progress Steps */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 mb-6">
        <div className="flex items-center justify-between max-w-2xl mx-auto">
          <div className="flex flex-col items-center">
            <div className="w-10 h-10 bg-orange-500 text-white rounded-full flex items-center justify-center font-bold mb-2">
              👤
            </div>
            <span className="text-sm font-medium text-orange-500">Basic Info</span>
          </div>
          <div className="flex-1 h-px bg-gray-300 mx-4"></div>
          <div className="flex flex-col items-center">
            <div className="w-10 h-10 bg-gray-200 text-gray-500 rounded-full flex items-center justify-center font-bold mb-2">
              🔑
            </div>
            <span className="text-sm text-gray-500">Permissions</span>
          </div>
          <div className="flex-1 h-px bg-gray-300 mx-4"></div>
          <div className="flex flex-col items-center">
            <div className="w-10 h-10 bg-gray-200 text-gray-500 rounded-full flex items-center justify-center font-bold mb-2">
              ✓
            </div>
            <span className="text-sm text-gray-500">Review</span>
          </div>
        </div>
      </div>

      <div className="max-w-4xl mx-auto">
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-8">
          {/* Basic Information */}
          <div className="mb-8">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center text-blue-600 text-2xl">
                👤
              </div>
              <div>
                <h2 className="font-bold text-gray-900">Basic Information</h2>
                <p className="text-sm text-gray-600">Enter the user's personal and contact details</p>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  First Name <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  placeholder="Enter first name"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Last Name <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  placeholder="Enter last name"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg"
                />
              </div>

              <div className="col-span-2">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Email Address <span className="text-red-500">*</span>
                </label>
                <div className="relative">
                  <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">📧</span>
                  <input
                    type="email"
                    placeholder="user@company.com"
                    className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Phone Number</label>
                <div className="relative">
                  <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">📞</span>
                  <input
                    type="tel"
                    placeholder="+1 (555) 000-0000"
                    className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Department</label>
                <select className="w-full px-4 py-2 border border-gray-300 rounded-lg">
                  <option>Select department</option>
                  <option>Engineering</option>
                  <option>Product</option>
                  <option>Design</option>
                  <option>Sales</option>
                  <option>Marketing</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Job Title</label>
                <input
                  type="text"
                  placeholder="e.g. Software Engineer"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Employee ID</label>
                <input
                  type="text"
                  placeholder="e.g. EMP-12345"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg"
                />
              </div>
            </div>
          </div>

          {/* Tenant & Role Assignment */}
          <div className="mb-8 pt-8 border-t border-gray-200">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center text-purple-600 text-2xl">
                🎭
              </div>
              <div>
                <h2 className="font-bold text-gray-900">Tenant & Role Assignment</h2>
                <p className="text-sm text-gray-600">Assign tenant and define user role</p>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-6 mb-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Tenant <span className="text-red-500">*</span>
                </label>
                <select className="w-full px-4 py-2 border border-gray-300 rounded-lg">
                  <option>Select tenant</option>
                  <option>Acme Corporation</option>
                  <option>TechCorp Global</option>
                  <option>Innovation Labs</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Primary Role <span className="text-red-500">*</span>
                </label>
                <select className="w-full px-4 py-2 border border-gray-300 rounded-lg">
                  <option>Select role</option>
                  <option>Administrator</option>
                  <option>Manager</option>
                  <option>Developer</option>
                  <option>Viewer</option>
                </select>
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-3">Additional Roles</label>
              <div className="grid grid-cols-2 gap-3">
                {["Content Manager", "Data Analyst", "Report Viewer", "API Access"].map((role, i) => (
                  <label key={i} className="flex items-center gap-2">
                    <input type="checkbox" className="w-4 h-4 text-blue-600 rounded" />
                    <span className="text-sm text-gray-700">{role}</span>
                  </label>
                ))}
              </div>
            </div>
          </div>

          {/* Access & Security */}
          <div className="mb-8 pt-8 border-t border-gray-200">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center text-green-600 text-2xl">
                🔒
              </div>
              <div>
                <h2 className="font-bold text-gray-900">Access & Security</h2>
                <p className="text-sm text-gray-600">Configure authentication and access settings</p>
              </div>
            </div>

            <div className="space-y-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-3">
                  Account Status <span className="text-red-500">*</span>
                </label>
                <div className="grid grid-cols-3 gap-4">
                  <label className="flex items-center p-4 border-2 border-green-300 bg-green-50 rounded-lg cursor-pointer">
                    <input type="radio" name="status" defaultChecked className="mr-3" />
                    <div>
                      <p className="font-bold text-gray-900">Active</p>
                      <p className="text-xs text-gray-600">User can login immediately</p>
                    </div>
                  </label>

                  <label className="flex items-center p-4 border-2 border-gray-200 rounded-lg cursor-pointer hover:border-gray-300">
                    <input type="radio" name="status" className="mr-3" />
                    <div>
                      <p className="font-bold text-gray-900">Pending</p>
                      <p className="text-xs text-gray-600">Awaiting verification</p>
                    </div>
                  </label>

                  <label className="flex items-center p-4 border-2 border-gray-200 rounded-lg cursor-pointer hover:border-gray-300">
                    <input type="radio" name="status" className="mr-3" />
                    <div>
                      <p className="font-bold text-gray-900">Inactive</p>
                      <p className="text-xs text-gray-600">Account disabled</p>
                    </div>
                  </label>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Temporary Password</label>
                  <div className="flex gap-2">
                    <input
                      type="text"
                      placeholder="Auto-generated"
                      defaultValue="Auto-generated"
                      className="flex-1 px-4 py-2 border border-gray-300 rounded-lg bg-gray-50"
                      disabled
                    />
                    <button className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700">
                      Generate
                    </button>
                  </div>
                  <p className="text-xs text-gray-600 mt-1">User will be prompted to change on first login</p>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Session Timeout (minutes)</label>
                  <input
                    type="number"
                    defaultValue="30"
                    placeholder="30 minutes"
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg"
                  />
                </div>
              </div>

              <div className="space-y-3 bg-blue-50 p-4 rounded-lg">
                <label className="flex items-center gap-2">
                  <input type="checkbox" defaultChecked className="w-4 h-4 text-blue-600 rounded" />
                  <span className="text-sm text-gray-700">Send Welcome Email</span>
                  <span className="text-xs text-gray-600">User will receive login credentials and setup instructions</span>
                </label>

                <label className="flex items-center gap-2">
                  <input type="checkbox" className="w-4 h-4 text-blue-600 rounded" />
                  <span className="text-sm text-gray-700">Require Two-Factor Authentication</span>
                  <span className="text-xs text-gray-600">Increased security with MFA verification</span>
                </label>

                <label className="flex items-center gap-2">
                  <input type="checkbox" className="w-4 h-4 text-blue-600 rounded" />
                  <span className="text-sm text-gray-700">Force Password Change on First Login</span>
                  <span className="text-xs text-gray-600">User must set a new password when first log in</span>
                </label>
              </div>
            </div>
          </div>

          {/* Additional Notes */}
          <div className="pt-8 border-t border-gray-200">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-12 h-12 bg-gray-100 rounded-lg flex items-center justify-center text-gray-600 text-2xl">
                📝
              </div>
              <div>
                <h2 className="font-bold text-gray-900">Additional Notes</h2>
                <p className="text-sm text-gray-600">Optional information about this user</p>
              </div>
            </div>

            <textarea
              rows={4}
              placeholder="Add any additional notes about this user..."
              className="w-full px-4 py-2 border border-gray-300 rounded-lg"
            />
          </div>

          {/* Action Buttons */}
          <div className="flex gap-3 mt-8 pt-6 border-t border-gray-200">
            <Link
              to="/karnovate/users"
              className="flex-1 px-6 py-3 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 text-center font-medium"
            >
              Cancel
            </Link>
            <button className="flex-1 px-6 py-3 bg-gray-600 text-white rounded-lg hover:bg-gray-700 font-medium">
              Save as Draft
            </button>
            <Link
              to="/karnovate/users"
              className="flex-1 px-6 py-3 bg-orange-500 text-white rounded-lg hover:bg-orange-600 text-center font-medium"
            >
              Create User
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
