import { useState } from "react";
import { Menu, Lock, Smartphone, Clock, Shield, User, CheckCircle } from "lucide-react";

export function SecurityPoliciesMobile() {
  const [passwordMinLength, setPasswordMinLength] = useState(12);
  const [passwordExpiry, setPasswordExpiry] = useState(90);
  const [sessionTimeout, setSessionTimeout] = useState(120);
  const [maxSessions, setMaxSessions] = useState(3);

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      {/* Header */}
      <div className="bg-white border-b">
        <div className="px-4 py-3 flex items-center justify-between">
          <button className="p-2 hover:bg-gray-100 rounded-lg">
            <Menu className="w-6 h-6 text-gray-700" />
          </button>
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 bg-green-500 rounded-full"></div>
            <h1 className="text-lg font-semibold text-gray-900">Security Policie</h1>
          </div>
          <div className="w-10"></div>
        </div>
      </div>

      {/* Impact Cards */}
      <div className="bg-white border-b p-4">
        <div className="grid grid-cols-3 gap-3">
          <div className="bg-blue-50 border border-blue-200 rounded-lg p-3">
            <div className="flex items-center gap-1 mb-2">
              <User className="w-3.5 h-3.5 text-blue-600" />
              <span className="text-xs font-semibold text-blue-900">Affected Users</span>
            </div>
            <div className="text-2xl font-semibold text-blue-600">247</div>
            <p className="text-xs text-blue-700 mt-0.5">All active users</p>
          </div>

          <div className="bg-orange-50 border border-orange-200 rounded-lg p-3">
            <div className="flex items-center gap-1 mb-2">
              <Shield className="w-3.5 h-3.5 text-orange-600" />
              <span className="text-xs font-semibold text-orange-900">Security Score</span>
            </div>
            <div className="text-2xl font-semibold text-orange-600">92%</div>
            <p className="text-xs text-orange-700 mt-0.5">High security level</p>
          </div>

          <div className="bg-green-50 border border-green-200 rounded-lg p-3">
            <div className="flex items-center gap-1 mb-2">
              <CheckCircle className="w-3.5 h-3.5 text-green-600" />
              <span className="text-xs font-semibold text-green-900">Compliance</span>
            </div>
            <div className="flex flex-col gap-0.5 mt-2">
              <span className="text-xs text-green-700">SOC 2 ✓</span>
              <span className="text-xs text-green-700">ISO 27001 ✓</span>
              <span className="text-xs text-green-700">GDPR ✓</span>
            </div>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {/* Password Policy */}
        <div className="bg-white rounded-lg border border-gray-200 overflow-hidden">
          <div className="p-4 bg-blue-50 border-b border-blue-100">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
                  <Lock className="w-5 h-5 text-blue-600" />
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900">Password Policy</h3>
                  <p className="text-xs text-gray-500">Configure password strength requirements</p>
                </div>
              </div>
              <label className="relative inline-flex items-center cursor-pointer">
                <input type="checkbox" className="sr-only peer" checked />
                <div className="w-11 h-6 bg-gray-200 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-green-500"></div>
              </label>
            </div>
          </div>

          <div className="p-4 space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Minimum Lengt</label>
              <input
                type="text"
                value={passwordMinLength}
                className="w-full px-4 py-2.5 border border-gray-300 rounded-lg"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Password Expiry (Days)</label>
              <input
                type="text"
                value={passwordExpiry}
                className="w-full px-4 py-2.5 border border-gray-300 rounded-lg"
              />
            </div>

            <div className="space-y-2">
              <label className="flex items-center gap-2">
                <input type="checkbox" checked className="w-4 h-4 text-blue-600 rounded" />
                <span className="text-sm text-gray-700">Require uppercase letter</span>
              </label>
              <label className="flex items-center gap-2">
                <input type="checkbox" checked className="w-4 h-4 text-blue-600 rounded" />
                <span className="text-sm text-gray-700">Require lowercase letter</span>
              </label>
              <label className="flex items-center gap-2">
                <input type="checkbox" checked className="w-4 h-4 text-blue-600 rounded" />
                <span className="text-sm text-gray-700">Require numbers</span>
              </label>
              <label className="flex items-center gap-2">
                <input type="checkbox" checked className="w-4 h-4 text-blue-600 rounded" />
                <span className="text-sm text-gray-700">Require special character</span>
              </label>
            </div>
          </div>
        </div>

        {/* MFA */}
        <div className="bg-white rounded-lg border border-gray-200 overflow-hidden">
          <div className="p-4 bg-orange-50 border-b border-orange-100">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-orange-100 rounded-lg flex items-center justify-center">
                  <Smartphone className="w-5 h-5 text-orange-600" />
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900">Multi-Factor Authentication</h3>
                  <p className="text-xs text-gray-500">Configure MFA requirements and methods</p>
                </div>
              </div>
              <label className="relative inline-flex items-center cursor-pointer">
                <input type="checkbox" className="sr-only peer" checked />
                <div className="w-11 h-6 bg-gray-200 rounded-full peer peer-checked:after:translate-x-full after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-green-500"></div>
              </label>
            </div>
          </div>

          <div className="p-4 space-y-3">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-3">Methods Allowed</label>
              <div className="space-y-3">
                <label className="flex items-center justify-between p-3 border border-gray-200 rounded-lg">
                  <div className="flex items-center gap-3">
                    <input type="checkbox" checked className="w-4 h-4 text-blue-600 rounded" />
                    <div>
                      <span className="text-sm font-medium text-gray-900">SMS</span>
                      <p className="text-xs text-gray-500">Text message verificatio</p>
                    </div>
                  </div>
                </label>

                <label className="flex items-center justify-between p-3 border border-gray-200 rounded-lg">
                  <div className="flex items-center gap-3">
                    <input type="checkbox" checked className="w-4 h-4 text-blue-600 rounded" />
                    <div>
                      <span className="text-sm font-medium text-gray-900">Authenticator Ap</span>
                      <p className="text-xs text-gray-500">TOTP-based authenticatio</p>
                    </div>
                  </div>
                </label>

                <label className="flex items-center justify-between p-3 border border-gray-200 rounded-lg">
                  <div className="flex items-center gap-3">
                    <input type="checkbox" className="w-4 h-4 text-blue-600 rounded" />
                    <div>
                      <span className="text-sm font-medium text-gray-900">Email</span>
                      <p className="text-xs text-gray-500">Email-based verificatio</p>
                    </div>
                  </div>
                </label>
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">MFA Required Fo</label>
              <div className="space-y-2">
                <label className="flex items-center gap-2">
                  <input type="checkbox" checked className="w-4 h-4 text-blue-600 rounded" />
                  <span className="text-sm text-gray-700">All admin users</span>
                </label>
                <label className="flex items-center gap-2">
                  <input type="checkbox" className="w-4 h-4 text-blue-600 rounded" />
                  <span className="text-sm text-gray-700">All users</span>
                </label>
                <label className="flex items-center gap-2">
                  <input type="checkbox" className="w-4 h-4 text-blue-600 rounded" />
                  <span className="text-sm text-gray-700">High-privilege roles only</span>
                </label>
              </div>
            </div>
          </div>
        </div>

        {/* Session Policy */}
        <div className="bg-white rounded-lg border border-gray-200 overflow-hidden">
          <div className="p-4 bg-purple-50 border-b border-purple-100">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-purple-100 rounded-lg flex items-center justify-center">
                  <Clock className="w-5 h-5 text-purple-600" />
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900">Session Policy</h3>
                  <p className="text-xs text-gray-500">Configure session timeout and behavior</p>
                </div>
              </div>
              <label className="relative inline-flex items-center cursor-pointer">
                <input type="checkbox" className="sr-only peer" checked />
                <div className="w-11 h-6 bg-gray-200 rounded-full peer peer-checked:after:translate-x-full after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-green-500"></div>
              </label>
            </div>
          </div>

          <div className="p-4 space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Session Timeou (Minutes)</label>
              <input
                type="text"
                value={sessionTimeout}
                className="w-full px-4 py-2.5 border border-gray-300 rounded-lg"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Max Concurrent Sessions</label>
              <input
                type="text"
                value={maxSessions}
                className="w-full px-4 py-2.5 border border-gray-300 rounded-lg"
              />
            </div>

            <div className="space-y-2">
              <label className="flex items-center gap-2">
                <input type="checkbox" checked className="w-4 h-4 text-blue-600 rounded" />
                <span className="text-sm text-gray-700">Force logout on browser close</span>
              </label>
              <label className="flex items-center gap-2">
                <input type="checkbox" className="w-4 h-4 text-blue-600 rounded" />
                <span className="text-sm text-gray-700">Remember device for 30 days</span>
              </label>
              <label className="flex items-center gap-2">
                <input type="checkbox" checked className="w-4 h-4 text-blue-600 rounded" />
                <span className="text-sm text-gray-700">Lock account after 5 failed attempts</span>
              </label>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Actions */}
      <div className="bg-white border-t p-4 space-y-2">
        <button className="w-full px-4 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 font-medium">
          Save Changes
        </button>
        <button className="w-full px-4 py-3 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 font-medium">
          Reset to Default
        </button>
      </div>
    </div>
  );
}
