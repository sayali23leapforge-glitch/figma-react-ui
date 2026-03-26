import { Link } from "react-router";

export function CreateTenantStep1() {
  return (
    <div className="p-6">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Create New Tenant</h1>
          <nav className="flex items-center gap-2 text-sm text-gray-500 mt-1">
            <Link to="/karnovate" className="text-blue-600 hover:underline">Home</Link>
            <span>/</span>
            <Link to="/karnovate" className="text-blue-600 hover:underline">IAM</Link>
            <span>/</span>
            <Link to="/karnovate/tenants" className="text-blue-600 hover:underline">Tenants</Link>
            <span>/</span>
            <span className="text-gray-900">Create</span>
          </nav>
        </div>
        <button className="text-gray-600 hover:text-gray-900">✕ Cancel</button>
      </div>

      {/* Setup Progress */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 mb-6">
        <div className="flex items-center justify-between mb-4">
          <h2 className="font-bold text-gray-900">Setup Progress</h2>
          <span className="text-sm text-gray-600">Step 1 of 4</span>
        </div>

        <div className="flex items-center gap-4">
          {[
            { step: 1, label: "Organization Details", active: true },
            { step: 2, label: "Domain Setup", active: false },
            { step: 3, label: "Subscription Plan", active: false },
            { step: 4, label: "Review & Create", active: false },
          ].map((item, i) => (
            <div key={i} className="flex items-center flex-1">
              <div className="flex items-center gap-2">
                <div className={`w-10 h-10 rounded-full flex items-center justify-center font-bold ${item.active ? "bg-blue-600 text-white" : "bg-gray-200 text-gray-600"}`}>
                  {item.step}
                </div>
                <span className={`text-sm font-medium ${item.active ? "text-blue-600" : "text-gray-600"}`}>
                  {item.label}
                </span>
              </div>
              {i < 3 && <div className="flex-1 h-1 bg-gray-200 mx-4"></div>}
            </div>
          ))}
        </div>
      </div>

      {/* Organization Details Form */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
        <h2 className="text-xl font-bold text-gray-900 mb-2">Organization Details</h2>
        <p className="text-gray-600 mb-6">Provide basic information about the organization that will use this tenant.</p>

        <div className="space-y-6">
          <div className="grid grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Organization Name <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                placeholder="Enter organization name"
                className="w-full px-4 py-2 border border-gray-300 rounded-lg"
              />
              <p className="text-xs text-gray-500 mt-1">This will be displayed as the tenant name</p>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Display Name</label>
              <input
                type="text"
                placeholder="Public display name (optional)"
                className="w-full px-4 py-2 border border-gray-300 rounded-lg"
              />
              <p className="text-xs text-gray-500 mt-1">Shown to end users if different from org name</p>
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Description</label>
            <textarea
              rows={3}
              placeholder="Brief description of the organization"
              className="w-full px-4 py-2 border border-gray-300 rounded-lg"
            />
          </div>

          <div className="grid grid-cols-3 gap-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Industry</label>
              <select className="w-full px-4 py-2 border border-gray-300 rounded-lg">
                <option>Select industry</option>
                <option>Technology</option>
                <option>Healthcare</option>
                <option>Finance</option>
                <option>Education</option>
                <option>Manufacturing</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Organization Size</label>
              <select className="w-full px-4 py-2 border border-gray-300 rounded-lg">
                <option>Select size</option>
                <option>1-10 employees</option>
                <option>11-50 employees</option>
                <option>51-200 employees</option>
                <option>201-500 employees</option>
                <option>500+ employees</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Country/Region</label>
              <select className="w-full px-4 py-2 border border-gray-300 rounded-lg">
                <option>Select country</option>
                <option>United States</option>
                <option>United Kingdom</option>
                <option>Canada</option>
                <option>Australia</option>
              </select>
            </div>
          </div>

          {/* Primary Administrator */}
          <div className="pt-6 border-t border-gray-200">
            <h3 className="font-bold text-gray-900 mb-4">Primary Administrator</h3>

            <div className="grid grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Full Name <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  placeholder="Enter administrator's full name"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Email Address <span className="text-red-500">*</span>
                </label>
                <input
                  type="email"
                  placeholder="admin@organization.com"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Job Title</label>
                <input
                  type="text"
                  placeholder="e.g., IT Administrator, CTO"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Phone Number</label>
                <input
                  type="tel"
                  placeholder="+1 (555) 123-4567"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg"
                />
              </div>
            </div>
          </div>

          <div className="p-3 bg-gray-50 rounded-lg flex items-start gap-2">
            <span className="text-gray-600">ℹ️</span>
            <div className="text-sm text-gray-700">
              <p className="font-medium mb-1">All fields marked with * are required</p>
            </div>
          </div>

          <div className="flex justify-between pt-6">
            <button className="px-6 py-3 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 font-medium">
              Save as Draft
            </button>
            <Link
              to="/karnovate/create-tenant-step2"
              className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 font-medium flex items-center gap-2"
            >
              Continue
              <span>→</span>
            </Link>
          </div>
        </div>
      </div>

      {/* Setup Tips */}
      <div className="mt-6 bg-blue-50 border border-blue-200 rounded-xl p-4">
        <div className="flex items-start gap-3">
          <div className="w-6 h-6 bg-blue-600 rounded-full flex items-center justify-center text-white flex-shrink-0">
            💡
          </div>
          <div>
            <h4 className="font-bold text-blue-900 mb-2">Setup Tips</h4>
            <ul className="text-sm text-blue-900 space-y-1">
              <li>• Choose a clear, recognizable organization name as it will be visible to all users</li>
              <li>• The primary administrator will receive setup instructions and have full tenant access</li>
              <li>• Industry and size information helps optimize default configurations</li>
              <li>• You can modify most of these settings after tenant creation</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
