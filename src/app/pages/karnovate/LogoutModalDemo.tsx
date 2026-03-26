import { useState } from "react";
import { LogOut, Shield } from "lucide-react";

export function LogoutModalDemo() {
  const [showModal, setShowModal] = useState(false);

  return (
    <div className="min-h-screen bg-gray-100 flex flex-col items-center justify-center p-8">
      <div className="text-center mb-8">
        <div className="w-16 h-16 bg-orange-500 rounded-2xl flex items-center justify-center mx-auto mb-4">
          <Shield className="w-10 h-10 text-white" />
        </div>
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Karnovate</h1>
        <p className="text-gray-500">Enterprise Logout Confirmation Modal</p>
      </div>

      <button
        onClick={() => setShowModal(true)}
        className="flex items-center gap-2 px-6 py-3 bg-slate-800 text-white rounded-lg hover:bg-slate-900 transition-colors"
      >
        <LogOut className="w-5 h-5" />
        <span>Open Logout Modal</span>
      </button>

      <div className="mt-8 text-center space-y-2">
        <p className="text-sm text-gray-600">
          <span className="font-medium">Press Esc</span> to cancel • <span className="font-medium">Tab</span> to navigate
        </p>
        <p className="text-xs text-gray-500">This component demonstrates the logout confirmation flow</p>
      </div>

      {/* Modal */}
      {showModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-xl shadow-2xl p-6 w-full max-w-sm animate-in fade-in zoom-in duration-200">
            <div className="flex flex-col items-center">
              {/* Icon */}
              <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mb-4">
                <LogOut className="w-8 h-8 text-red-600" />
              </div>

              {/* Title */}
              <h2 className="text-xl font-semibold text-gray-900 mb-2">Confirm Logout</h2>

              {/* Description */}
              <p className="text-sm text-gray-600 text-center mb-6">
                You will be signed out from this session
              </p>

              {/* Buttons */}
              <div className="flex items-center gap-3 w-full">
                <button
                  onClick={() => setShowModal(false)}
                  className="flex-1 px-4 py-2.5 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 font-medium transition-colors"
                >
                  Cancel
                </button>
                <button className="flex-1 px-4 py-2.5 bg-red-600 text-white rounded-lg hover:bg-red-700 font-medium transition-colors">
                  Logout
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
