import { LogOut } from "lucide-react";

export function LogoutModal() {
  return (
    <div className="min-h-screen bg-gray-400 flex items-center justify-center p-4">
      <div className="bg-white rounded-xl shadow-xl p-6 w-full max-w-sm">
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
            <button className="flex-1 px-4 py-2.5 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 font-medium">
              Cancel
            </button>
            <button className="flex-1 px-4 py-2.5 bg-red-600 text-white rounded-lg hover:bg-red-700 font-medium">
              Logout
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
