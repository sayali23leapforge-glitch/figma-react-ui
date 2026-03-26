import { useState, useEffect } from "react";
import { Clock, LogOut, RefreshCw } from "lucide-react";

export function SessionTimeoutWarning() {
  const [seconds, setSeconds] = useState(59);

  useEffect(() => {
    const timer = setInterval(() => {
      setSeconds((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const percentage = (seconds / 60) * 100;

  return (
    <div className="min-h-screen bg-slate-600 flex items-center justify-center p-4">
      <div className="bg-gradient-to-b from-yellow-100 to-white rounded-2xl shadow-2xl p-8 w-full max-w-md">
        {/* Timer Circle */}
        <div className="flex justify-center mb-6">
          <div className="relative w-32 h-32">
            {/* Background Circle */}
            <svg className="w-full h-full transform -rotate-90">
              <circle
                cx="64"
                cy="64"
                r="56"
                stroke="#FDE68A"
                strokeWidth="8"
                fill="none"
              />
              <circle
                cx="64"
                cy="64"
                r="56"
                stroke="#F59E0B"
                strokeWidth="8"
                fill="none"
                strokeDasharray={`${2 * Math.PI * 56}`}
                strokeDashoffset={`${2 * Math.PI * 56 * (1 - percentage / 100)}`}
                strokeLinecap="round"
                className="transition-all duration-1000"
              />
            </svg>
            {/* Center Icon and Number */}
            <div className="absolute inset-0 flex flex-col items-center justify-center">
              <div className="w-12 h-12 bg-orange-500 rounded-full flex items-center justify-center mb-1">
                <Clock className="w-6 h-6 text-white" />
              </div>
            </div>
          </div>
        </div>

        {/* Timer Display */}
        <div className="text-center mb-6">
          <div className="text-6xl font-bold text-orange-900 mb-2">{seconds}</div>
          <div className="text-sm text-orange-700 uppercase tracking-wider font-semibold">Seconds Remaining</div>
        </div>

        {/* Divider */}
        <div className="w-full h-1 bg-gradient-to-r from-transparent via-orange-400 to-transparent mb-6"></div>

        {/* Warning Title */}
        <h2 className="text-xl font-bold text-gray-900 text-center mb-2">Session Timeout Warning</h2>
        <p className="text-sm text-gray-600 text-center mb-6">
          Your session is about to expire due to inactivity
        </p>

        {/* Info Box */}
        <div className="bg-blue-50 border border-blue-200 rounded-lg p-3 mb-6">
          <div className="flex items-start gap-2">
            <svg className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd" />
            </svg>
            <p className="text-xs text-blue-900">
              For security, you will be automatically logged out when the timer reaches zero
            </p>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex items-center gap-3">
          <button className="flex-1 flex items-center justify-center gap-2 px-6 py-3 border-2 border-gray-300 text-gray-700 rounded-xl hover:bg-gray-50 transition-colors font-medium">
            <LogOut className="w-5 h-5" />
            <span>Logout</span>
          </button>
          <button className="flex-1 flex items-center justify-center gap-2 px-6 py-3 bg-orange-500 text-white rounded-xl hover:bg-orange-600 transition-colors font-medium shadow-lg">
            <RefreshCw className="w-5 h-5" />
            <span>Extend Session</span>
          </button>
        </div>
      </div>
    </div>
  );
}
