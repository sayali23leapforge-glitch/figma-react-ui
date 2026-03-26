import { Link } from "react-router";
import { useState } from "react";

export function EditPasswordPolicyRules() {
  const [minLength, setMinLength] = useState(12);
  const [maxLength, setMaxLength] = useState(64);

  return (
    <div className="p-6">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Edit Password Policy Rules</h1>
          <nav className="flex items-center gap-2 text-sm text-gray-500 mt-1">
            <Link to="/karnovate/security-alerts-page" className="text-blue-600 hover:underline">Security Policies</Link>
            <span>/</span>
            <Link to="/karnovate/security-alerts-page" className="text-blue-600 hover:underline">Password Policy</Link>
            <span>/</span>
            <span className="text-gray-900">Edit Rules</span>
          </nav>
        </div>
        <div className="flex gap-2">
          <button className="px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50">
            ✕ Cancel
          </button>
          <button className="px-4 py-2 bg-orange-500 text-white rounded-lg hover:bg-orange-600">
            👁️ Preview Changes
          </button>
          <button className="px-4 py-2 bg-orange-500 text-white rounded-lg hover:bg-orange-600">
            💾 Save Rules
          </button>
        </div>
      </div>

      {/* Warning Banner */}
      <div className="bg-orange-50 border border-orange-200 rounded-lg p-4 mb-6">
        <div className="flex items-center gap-2">
          <span className="text-orange-600">✏️</span>
          <div>
            <h3 className="font-bold text-orange-900">Editing Password Policy Rules</h3>
            <p className="text-sm text-orange-900">Changes will affect 247 users. Preview impact before applying.</p>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h2 className="text-xl font-bold text-gray-900">Password Rule Configuration</h2>
            <p className="text-gray-600">Modify password complexity and security requirements</p>
          </div>
          <span className="px-3 py-1 bg-orange-100 text-orange-700 rounded-lg text-sm font-medium">
            ● Editing Mode
          </span>
        </div>

        <div className="space-y-8">
          {/* Length Requirements */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <span className="text-blue-600">🔧</span>
              <h3 className="font-bold text-gray-900">Length Requirements</h3>
              <span className="px-2 py-0.5 bg-blue-100 text-blue-700 rounded text-xs">Modified</span>
            </div>

            <div className="grid grid-cols-2 gap-8">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Minimum Length</label>
                <input
                  type="range"
                  min="6"
                  max="32"
                  value={minLength}
                  onChange={(e) => setMinLength(Number(e.target.value))}
                  className="w-full mb-2"
                />
                <div className="flex items-center justify-between text-xs text-gray-500 mb-4">
                  <span>6</span>
                  <span className="font-bold text-blue-600">{minLength}</span>
                  <span>32</span>
                </div>
                <div className="p-3 bg-blue-50 rounded-lg">
                  <p className="font-bold text-blue-900">{minLength} characters</p>
                  <p className="text-sm text-blue-700">Current: 6 characters</p>
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Maximum Length</label>
                <input
                  type="range"
                  min="32"
                  max="256"
                  value={maxLength}
                  onChange={(e) => setMaxLength(Number(e.target.value))}
                  className="w-full mb-2"
                />
                <div className="flex items-center justify-between text-xs text-gray-500 mb-4">
                  <span>32</span>
                  <span className="font-bold text-purple-600">{maxLength}</span>
                  <span>256</span>
                </div>
                <div className="p-3 bg-purple-50 rounded-lg">
                  <p className="font-bold text-purple-900">{maxLength} characters</p>
                  <p className="text-sm text-purple-700">Current: 128 characters</p>
                </div>
              </div>
            </div>
          </div>

          {/* Character Type Requirements */}
          <div className="pt-6 border-t border-gray-200">
            <div className="flex items-center gap-2 mb-4">
              <span className="text-green-600">⚠️</span>
              <h3 className="font-bold text-gray-900">Character Type Requirements</h3>
              <span className="px-2 py-0.5 bg-green-100 text-green-700 rounded text-xs">Modified</span>
            </div>

            <div className="grid grid-cols-2 gap-4">
              {/* Uppercase Letters */}
              <div className="p-4 border-2 border-blue-300 bg-blue-50 rounded-lg">
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center gap-2">
                    <div className="w-8 h-8 bg-blue-500 rounded flex items-center justify-center text-white text-sm">
                      A
                    </div>
                    <h4 className="font-bold text-gray-900">Uppercase Letters</h4>
                  </div>
                  <input type="checkbox" defaultChecked className="w-6 h-6 text-blue-600" />
                </div>
                <div className="flex items-center gap-2">
                  <label className="text-sm text-gray-700">Minimum required:</label>
                  <input
                    type="number"
                    defaultValue="2"
                    min="0"
                    max="10"
                    className="w-20 px-3 py-1 border border-gray-300 rounded"
                  />
                </div>
              </div>

              {/* Numbers */}
              <div className="p-4 border-2 border-green-300 bg-green-50 rounded-lg">
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center gap-2">
                    <div className="w-8 h-8 bg-green-500 rounded flex items-center justify-center text-white text-sm">
                      1
                    </div>
                    <h4 className="font-bold text-gray-900">Numbers</h4>
                  </div>
                  <input type="checkbox" defaultChecked className="w-6 h-6 text-green-600" />
                </div>
                <div className="flex items-center gap-2">
                  <label className="text-sm text-gray-700">Minimum required:</label>
                  <input
                    type="number"
                    defaultValue="2"
                    min="0"
                    max="10"
                    className="w-20 px-3 py-1 border border-gray-300 rounded"
                  />
                </div>
              </div>

              {/* Lowercase Letters */}
              <div className="p-4 border-2 border-purple-300 bg-purple-50 rounded-lg">
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center gap-2">
                    <div className="w-8 h-8 bg-purple-500 rounded flex items-center justify-center text-white text-sm">
                      a
                    </div>
                    <h4 className="font-bold text-gray-900">Lowercase Letters</h4>
                  </div>
                  <input type="checkbox" defaultChecked className="w-6 h-6 text-purple-600" />
                </div>
                <div className="flex items-center gap-2">
                  <label className="text-sm text-gray-700">Minimum required:</label>
                  <input
                    type="number"
                    defaultValue="1"
                    min="0"
                    max="10"
                    className="w-20 px-3 py-1 border border-gray-300 rounded"
                  />
                </div>
              </div>

              {/* Special Characters */}
              <div className="p-4 border-2 border-red-300 bg-red-50 rounded-lg">
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center gap-2">
                    <div className="w-8 h-8 bg-red-500 rounded flex items-center justify-center text-white text-sm">
                      !
                    </div>
                    <h4 className="font-bold text-gray-900">Special Characters</h4>
                  </div>
                  <input type="checkbox" defaultChecked className="w-6 h-6 text-red-600" />
                </div>
                <div className="flex items-center gap-2">
                  <label className="text-sm text-gray-700">Minimum required:</label>
                  <input
                    type="number"
                    defaultValue="1"
                    min="0"
                    max="10"
                    className="w-20 px-3 py-1 border border-gray-300 rounded"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Security & Expiration Rules */}
          <div className="pt-6 border-t border-gray-200">
            <div className="flex items-center gap-2 mb-4">
              <span className="text-orange-600">🔒</span>
              <h3 className="font-bold text-gray-900">Security & Expiration Rules</h3>
            </div>

            <div className="grid grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-3">Password Expiration</label>
                <div className="space-y-2">
                  <label className="flex items-center gap-2">
                    <input type="radio" name="expiration" />
                    <span className="text-sm text-gray-700">30 days</span>
                  </label>
                  <label className="flex items-center gap-2">
                    <input type="radio" name="expiration" defaultChecked />
                    <span className="text-sm text-gray-700 flex items-center gap-2">
                      60 days
                      <span className="px-1.5 py-0.5 bg-orange-100 text-orange-700 rounded text-xs">Changed</span>
                    </span>
                  </label>
                  <label className="flex items-center gap-2">
                    <input type="radio" name="expiration" />
                    <span className="text-sm text-gray-700">90 days (current)</span>
                  </label>
                  <label className="flex items-center gap-2">
                    <input type="radio" name="expiration" />
                    <span className="text-sm text-gray-700">Never expires</span>
                  </label>
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-3">Account Lockout Policy</label>
                <div className="space-y-3">
                  <div>
                    <label className="text-sm text-gray-700 mb-1 block">Failed attempts before lockout</label>
                    <input
                      type="number"
                      defaultValue="3"
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg"
                    />
                  </div>
                  <div>
                    <label className="text-sm text-gray-700 mb-1 block">Lockout duration</label>
                    <input
                      type="text"
                      defaultValue="1 hour"
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg"
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Rule Validation & Impact */}
          <div className="pt-6 border-t border-gray-200">
            <div className="flex items-center gap-2 mb-4">
              <span className="text-yellow-600">⚠️</span>
              <h3 className="font-bold text-gray-900">Rule Validation & Impact</h3>
            </div>

            <div className="grid grid-cols-3 gap-4">
              <div className="p-4 bg-red-50 border-l-4 border-red-500 rounded-lg">
                <p className="text-sm text-red-900 mb-1">Non-Compliant Passwords</p>
                <p className="text-3xl font-bold text-red-600">156</p>
                <p className="text-xs text-red-700">Will require immediate reset</p>
              </div>

              <div className="p-4 bg-yellow-50 border-l-4 border-yellow-500 rounded-lg">
                <p className="text-sm text-yellow-900 mb-1">Partially Compliant</p>
                <p className="text-3xl font-bold text-yellow-600">67</p>
                <p className="text-xs text-yellow-700">Meet some requirements</p>
              </div>

              <div className="p-4 bg-green-50 border-l-4 border-green-500 rounded-lg">
                <p className="text-sm text-green-900 mb-1">Fully Compliant</p>
                <p className="text-3xl font-bold text-green-600">24</p>
                <p className="text-xs text-green-700">Meet all new requirements</p>
              </div>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex gap-3 pt-6 border-t border-gray-200">
            <button className="px-6 py-3 bg-gray-600 text-white rounded-lg hover:bg-gray-700 flex items-center gap-2">
              🔄 Reset to Defaults
            </button>
            <Link
              to="/karnovate/password-policy-saved"
              className="flex-1 px-6 py-3 bg-orange-500 text-white rounded-lg hover:bg-orange-600 flex items-center justify-center gap-2"
            >
              👁️ Preview Impact
            </Link>
            <Link
              to="/karnovate/password-policy-saved"
              className="flex-1 px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 flex items-center justify-center gap-2"
            >
              💾 Save Rules
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
