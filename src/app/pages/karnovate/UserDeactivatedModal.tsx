import { useState } from "react";
import { Link } from "react-router";

export function UserDeactivatedModal() {
  const [showModal, setShowModal] = useState(true);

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

      {/* Background Content (dimmed) */}
      <div className={showModal ? "opacity-50 pointer-events-none" : ""}>
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 mb-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="relative">
                <img
                  src="https://i.pravatar.cc/150?img=5"
                  alt="Sarah Johnson"
                  className="w-16 h-16 rounded-full"
                />
                <div className="absolute -bottom-1 -right-1 w-5 h-5 bg-red-500 rounded-full border-2 border-white"></div>
              </div>

              <div>
                <div className="flex items-center gap-2 mb-1">
                  <h2 className="text-xl font-bold text-gray-900">Sarah Johnson</h2>
                  <span className="px-2 py-1 bg-red-100 text-red-700 rounded text-xs font-medium">
                    ● Deactivated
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
              <button className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 flex items-center gap-2">
                ↻ Reactivate User
              </button>
              <button className="px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50">
                ✏️ Edit Profile
              </button>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-gray-200">
          <div className="border-b border-gray-200 px-6">
            <div className="flex gap-6">
              {["Account Details", "Roles & Permissions", "Activity History", "Security Settings"].map((tab, i) => (
                <button
                  key={tab}
                  className={`px-4 py-4 text-sm font-medium border-b-2 ${
                    i === 0 ? "text-blue-600 border-blue-600" : "text-gray-600 border-transparent"
                  }`}
                >
                  {tab}
                </button>
              ))}
            </div>
          </div>

          <div className="p-6">
            <div className="grid grid-cols-2 gap-x-12 gap-y-6">
              <div className="col-span-2 mb-4">
                <h3 className="font-bold text-gray-900">Personal Information</h3>
              </div>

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

              <div className="col-span-2 mt-6 pt-6 border-t border-gray-200">
                <h3 className="font-bold text-gray-900 mb-4">Assigned Roles (Suspended)</h3>
                <div className="flex gap-3 opacity-50">
                  <div className="flex items-center gap-3 px-4 py-3 bg-gray-100 border border-gray-300 rounded-lg">
                    <div className="w-10 h-10 bg-gray-400 rounded-lg flex items-center justify-center text-white text-xl">
                      👤
                    </div>
                    <div>
                      <p className="font-bold text-gray-700">Marketing Manager</p>
                      <p className="text-sm text-gray-500">Standard access level</p>
                    </div>
                  </div>

                  <div className="flex items-center gap-3 px-4 py-3 bg-gray-100 border border-gray-300 rounded-lg">
                    <div className="w-10 h-10 bg-gray-400 rounded-lg flex items-center justify-center text-white text-xl">
                      📝
                    </div>
                    <div>
                      <p className="font-bold text-gray-700">Campaign Editor</p>
                      <p className="text-sm text-gray-500">Marketing tools access</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Deactivation Success Modal */}
      {showModal && (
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
                      <p className="text-gray-700">
                        Web Browser (Chrome, Windows) <span className="text-red-600 font-medium">Terminated</span>
                      </p>
                      <p className="text-gray-700">
                        Mobile App (iOS 17.2) <span className="text-red-600 font-medium">Terminated</span>
                      </p>
                      <p className="text-gray-700">
                        Web Browser (Safari, MacOS) <span className="text-red-600 font-medium">Terminated</span>
                      </p>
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

              <Link
                to="/karnovate/users"
                onClick={() => setShowModal(false)}
                className="w-full px-4 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 font-medium text-center block"
              >
                Continue
              </Link>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
