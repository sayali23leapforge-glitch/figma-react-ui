import { useState } from "react";
import { Link } from "react-router";

export function DeactivateEmployeeModal() {
  const [showModal, setShowModal] = useState(true);
  const [confirmed, setConfirmed] = useState(false);

  return (
    <div className="p-6">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Employee Profile</h1>
          <nav className="flex items-center gap-2 text-sm text-gray-500 mt-1">
            <Link to="/karnovate" className="text-blue-600 hover:underline">Home</Link>
            <span>/</span>
            <Link to="/karnovate/employees" className="text-blue-600 hover:underline">Employee Directory</Link>
            <span>/</span>
            <span className="text-gray-900">John Smith</span>
          </nav>
        </div>
      </div>

      {/* Background Content (dimmed when modal is open) */}
      <div className={showModal ? "opacity-50 pointer-events-none" : ""}>
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <div className="flex items-center gap-4">
            <img
              src="https://i.pravatar.cc/150?img=12"
              alt="John Smith"
              className="w-20 h-20 rounded-full"
            />
            <div>
              <h2 className="text-2xl font-bold text-gray-900">John Smith</h2>
              <p className="text-gray-600">Senior Software Engineer</p>
              <p className="text-sm text-gray-500">ID: EMP-2024-001</p>
            </div>
          </div>
        </div>
      </div>

      {/* Deactivate Employee Modal */}
      {showModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-xl shadow-xl w-full max-w-lg">
            <div className="p-6">
              <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <div className="w-12 h-12 bg-red-500 rounded-full flex items-center justify-center text-white text-2xl">
                  ⚠️
                </div>
              </div>

              <h2 className="text-xl font-bold text-gray-900 text-center mb-2">Deactivate Employee</h2>
              <p className="text-gray-600 text-center mb-6">
                Are you sure you want to deactivate this employee account?
              </p>

              <div className="flex items-center gap-3 mb-6 p-4 bg-gray-50 rounded-lg">
                <img
                  src="https://i.pravatar.cc/150?img=12"
                  alt="John Smith"
                  className="w-12 h-12 rounded-full"
                />
                <div>
                  <p className="font-bold text-gray-900">John Smith</p>
                  <p className="text-sm text-gray-600">Senior Software Engineer</p>
                  <p className="text-xs text-gray-500">ID: EMP-2024-001</p>
                </div>
              </div>

              <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4 mb-6">
                <div className="flex items-center gap-2 mb-2">
                  <span className="text-yellow-600">⚠️</span>
                  <p className="font-bold text-yellow-900">This action will:</p>
                </div>
                <ul className="text-sm text-yellow-900 space-y-1 ml-7">
                  <li>• Revoke system access immediately</li>
                  <li>• Disable email and communication tools</li>
                  <li>• Archive employee records</li>
                  <li>• Notify relevant departments</li>
                </ul>
              </div>

              <div className="space-y-4 mb-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Reason for Deactivation <span className="text-red-500">*</span>
                  </label>
                  <select className="w-full px-4 py-2 border border-gray-300 rounded-lg">
                    <option>Select a reason...</option>
                    <option>Employment Terminated</option>
                    <option>Resignation</option>
                    <option>Retirement</option>
                    <option>Contract Ended</option>
                    <option>Other</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Effective Date <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="date"
                    defaultValue="2024-03-23"
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Additional Notes</label>
                  <textarea
                    rows={3}
                    placeholder="Add any additional information..."
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg"
                  />
                </div>
              </div>

              <label className="flex items-start gap-2 mb-6">
                <input
                  type="checkbox"
                  checked={confirmed}
                  onChange={(e) => setConfirmed(e.target.checked)}
                  className="mt-1"
                />
                <span className="text-sm text-gray-700">
                  I understand that this action will immediately deactivate the employee's access and cannot be easily reversed.
                </span>
              </label>

              <div className="flex gap-3">
                <button
                  onClick={() => setShowModal(false)}
                  className="flex-1 px-4 py-3 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 font-medium"
                >
                  Cancel
                </button>
                <Link
                  to="/karnovate/user-deactivated-successfully"
                  className={`flex-1 px-4 py-3 rounded-lg font-medium text-center flex items-center justify-center gap-2 ${
                    confirmed
                      ? "bg-red-600 text-white hover:bg-red-700"
                      : "bg-gray-300 text-gray-500 cursor-not-allowed"
                  }`}
                  onClick={(e) => !confirmed && e.preventDefault()}
                >
                  <span>👤</span>
                  Confirm Deactivation
                </Link>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
