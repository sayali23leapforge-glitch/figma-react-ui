import { Link } from "react-router";

export function CreateNewUserBasicInfo() {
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
        <Link to="/karnovate/users" className="text-gray-600 hover:text-gray-900">← Back to Users</Link>
      </div>

      {/* Progress Steps */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 mb-6">
        <div className="flex items-center justify-between">
          {[
            { icon: "👤", label: "Basic Info", active: true, complete: false },
            { icon: "🔒", label: "Permissions", active: false, complete: false },
            { icon: "✓", label: "Review", active: false, complete: false },
          ].map((step, i) => (
            <div key={i} className="flex items-center flex-1">
              <div className="flex items-center gap-3">
                <div className={`w-12 h-12 rounded-full flex items-center justify-center font-bold ${step.active ? "bg-orange-500 text-white" : step.complete ? "bg-green-500 text-white" : "bg-gray-200 text-gray-600"}`}>
                  {step.icon}
                </div>
                <span className={`text-sm font-medium ${step.active ? "text-orange-600" : step.complete ? "text-green-600" : "text-gray-600"}`}>
                  {step.label}
                </span>
              </div>
              {i < 2 && <div className="flex-1 h-1 bg-gray-200 mx-6"></div>}
            </div>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-3 gap-6">
        {/* Main Form */}
        <div className="col-span-2 space-y-6">
          {/* Profile Picture */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <div className="flex items-start gap-3 mb-4">
              <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center text-blue-600 text-xl">
                📸
              </div>
              <div>
                <h3 className="font-bold text-gray-900">Profile Picture & Display</h3>
                <p className="text-sm text-gray-600">Set user avatar and display preferences</p>
              </div>
            </div>

            <div className="flex items-start gap-6">
              <div className="flex flex-col items-center gap-3">
                <div className="w-32 h-32 bg-gray-200 rounded-full flex items-center justify-center text-gray-400 text-4xl">
                  👤
                </div>
                <button className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 text-sm font-medium">
                  Upload Photo
                </button>
                <button className="text-sm text-gray-600 hover:text-gray-900">Remove Photo</button>
                <p className="text-xs text-gray-500 text-center">JPG, PNG or GIF. Max size 2MB</p>
              </div>

              <div className="flex-1 space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Display Name</label>
                  <input
                    type="text"
                    placeholder="How this user's name appears to others"
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg"
                  />
                  <p className="text-xs text-gray-500 mt-1">This will be shown in user lists and notifications</p>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Bio/Description</label>
                  <textarea
                    rows={3}
                    placeholder="Brief description about the user (optional)"
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg"
                  />
                  <p className="text-xs text-gray-500 mt-1">Maximum 200 characters</p>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Time Zone</label>
                    <select className="w-full px-4 py-2 border border-gray-300 rounded-lg">
                      <option>UTC (GMT+0:00)</option>
                      <option>EST (GMT-5:00)</option>
                      <option>PST (GMT-8:00)</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Language</label>
                    <select className="w-full px-4 py-2 border border-gray-300 rounded-lg">
                      <option>English (US)</option>
                      <option>English (UK)</option>
                      <option>Spanish</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-3">Profile Visibility</label>
                  <div className="space-y-3">
                    <label className="flex items-start gap-3 p-3 border border-gray-200 rounded-lg hover:bg-gray-50 cursor-pointer">
                      <input type="radio" name="visibility" defaultChecked className="mt-0.5" />
                      <div>
                        <p className="font-medium text-gray-900">Public</p>
                        <p className="text-sm text-gray-600">Profile visible to all users in the organization</p>
                      </div>
                    </label>
                    <label className="flex items-start gap-3 p-3 border border-gray-200 rounded-lg hover:bg-gray-50 cursor-pointer">
                      <input type="radio" name="visibility" className="mt-0.5" />
                      <div>
                        <p className="font-medium text-gray-900">Team Only</p>
                        <p className="text-sm text-gray-600">Profile visible only to team members and managers</p>
                      </div>
                    </label>
                    <label className="flex items-start gap-3 p-3 border border-gray-200 rounded-lg hover:bg-gray-50 cursor-pointer">
                      <input type="radio" name="visibility" className="mt-0.5" />
                      <div>
                        <p className="font-medium text-gray-900">Private</p>
                        <p className="text-sm text-gray-600">Profile visible only to administrators</p>
                      </div>
                    </label>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Basic Information */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <div className="flex items-start gap-3 mb-4">
              <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center text-blue-600 text-xl">
                👤
              </div>
              <div>
                <h3 className="font-bold text-gray-900">Basic Information</h3>
                <p className="text-sm text-gray-600">Enter the user's personal and contact details</p>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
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
                  <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">✉️</span>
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
                  <option>Marketing</option>
                  <option>Sales</option>
                  <option>HR</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Job Title</label>
                <input
                  type="text"
                  placeholder="e.g., Software Engineer"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Employee ID</label>
                <input
                  type="text"
                  placeholder="e.g., EMP-12345"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          <div className="bg-blue-50 border border-blue-200 rounded-xl p-6">
            <div className="flex items-start gap-3 mb-4">
              <div className="w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center text-white flex-shrink-0">
                💡
              </div>
              <div>
                <h4 className="font-bold text-blue-900 mb-2">Setup Guide</h4>
                <ul className="text-sm text-blue-900 space-y-2">
                  <li>✓ Upload a profile picture</li>
                  <li>✓ Enter basic information</li>
                  <li className="text-gray-600">⭘ Assign permissions</li>
                  <li className="text-gray-600">⭘ Review and create</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="flex justify-between mt-6">
        <Link
          to="/karnovate/users"
          className="px-6 py-3 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 font-medium"
        >
          Save as Draft
        </Link>
        <Link
          to="/karnovate/create-new-user-product-access"
          className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 font-medium"
        >
          Continue to Permissions
        </Link>
      </div>
    </div>
  );
}
