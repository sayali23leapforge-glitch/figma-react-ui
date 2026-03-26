import { Shield, AlertTriangle } from "lucide-react";

export function LoadingPermissionsDesktop() {
  return (
    <div className="min-h-screen bg-white flex flex-col">
      {/* Header */}
      <div className="bg-white border-b px-6 py-4 flex items-center gap-3">
        <div className="w-10 h-10 bg-slate-800 rounded-xl flex items-center justify-center">
          <Shield className="w-6 h-6 text-orange-500" />
        </div>
        <span className="text-lg font-semibold text-slate-800">Karnovate</span>
      </div>

      {/* Content */}
      <div className="flex-1 flex flex-col items-center justify-center p-8">
        {/* Shield Icon */}
        <div className="relative mb-12">
          <div className="w-32 h-32 bg-slate-800 rounded-full flex items-center justify-center">
            <Shield className="w-16 h-16 text-orange-500" />
          </div>
          <div className="absolute -bottom-2 -right-2 w-12 h-12 bg-green-500 rounded-full flex items-center justify-center border-4 border-white">
            <svg className="w-6 h-6 text-white" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
            </svg>
          </div>
        </div>

        {/* Title */}
        <h1 className="text-4xl font-bold text-gray-900 mb-8">Loading Your Access Permissions</h1>

        {/* Subtitle */}
        <p className="text-gray-600 mb-8">Fetching access policies...</p>

        {/* Skeleton Loaders */}
        <div className="w-full max-w-2xl space-y-4 mb-8">
          {[1, 2, 3, 4].map((i) => (
            <div key={i} className="flex items-center gap-4 animate-pulse">
              <div className="w-12 h-12 bg-gray-200 rounded-full"></div>
              <div className="flex-1 space-y-3">
                <div className="h-4 bg-gray-200 rounded w-3/4"></div>
                <div className="h-3 bg-gray-200 rounded w-1/2"></div>
              </div>
            </div>
          ))}
        </div>

        {/* Status */}
        <div className="flex items-center gap-2 text-sm text-gray-500 mb-12">
          <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
            <path fillRule="evenodd" d="M5 9V7a5 5 0 0110 0v2a2 2 0 012 2v5a2 2 0 01-2 2H5a2 2 0 01-2-2v-5a2 2 0 012-2zm8-2v2H7V7a3 3 0 016 0z" clipRule="evenodd" />
          </svg>
          <span>Establishing secure session...</span>
        </div>

        {/* Warning Alert */}
        <div className="w-full max-w-2xl bg-yellow-50 border border-yellow-200 rounded-xl p-6">
          <div className="flex gap-4">
            <div className="flex-shrink-0">
              <AlertTriangle className="w-6 h-6 text-yellow-600" />
            </div>
            <div className="flex-1">
              <h3 className="font-semibold text-yellow-900 mb-2">Taking longer than expected</h3>
              <p className="text-sm text-yellow-800 mb-4">
                We're still loading your permissions. This may take a moment.
              </p>
              <button className="text-sm text-yellow-700 hover:text-yellow-800 font-medium flex items-center gap-2">
                Contact Support
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
