import { Shield, Eye, Key, Clock, AlertCircle, CheckCircle, Hash, Lock } from "lucide-react";
import { Badge } from "../../components/ui/badge";
import { Button } from "../../components/ui/button";
import { Switch } from "../../components/ui/switch";
import { Input } from "../../components/ui/input";
import { Label } from "../../components/ui/label";
import { Link } from "react-router";

export function PasswordPolicyConfig() {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b border-gray-200 px-8 py-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Password Policy Configuration</h1>
            <nav className="flex items-center gap-2 text-sm text-gray-500 mt-2">
              <Link to="/karnovate/security-policies" className="text-blue-600 hover:text-blue-700">
                Security Policies
              </Link>
              <span>/</span>
              <span className="text-gray-900">Password Policy</span>
            </nav>
          </div>
          <Button className="bg-orange-500 hover:bg-orange-600 text-white">
            Save Changes
          </Button>
        </div>
      </div>

      <div className="max-w-5xl mx-auto p-8">
        {/* Policy Header */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 mb-6">
          <div className="flex items-start justify-between">
            <div className="flex items-start gap-4">
              <div className="bg-blue-100 p-3 rounded-lg">
                <Shield className="w-6 h-6 text-blue-600" />
              </div>
              <div>
                <h2 className="text-xl font-semibold text-gray-900">Password Policy</h2>
                <p className="text-sm text-gray-600 mt-1">Configure password complexity and security requirements</p>
                <div className="flex items-center gap-3 mt-3">
                  <Badge className="bg-green-100 text-green-700">Active</Badge>
                  <span className="text-sm text-gray-500">Affects 247 users</span>
                  <span className="text-sm text-gray-500">•</span>
                  <span className="text-sm text-gray-500">Last updated 2 days ago</span>
                </div>
              </div>
            </div>
            <div className="flex gap-2">
              <Button variant="outline" size="sm">
                <Eye className="w-4 h-4 mr-2" />
                Preview Impact
              </Button>
              <Button variant="outline" size="sm" className="text-blue-600 border-blue-300 hover:bg-blue-50">
                Apply Policy
              </Button>
            </div>
          </div>
        </div>

        {/* Password Requirements */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 mb-6">
          <h3 className="font-semibold text-gray-900 mb-4 flex items-center gap-2">
            <Key className="w-5 h-5 text-blue-600" />
            Password Requirements
          </h3>
          <p className="text-sm text-gray-600 mb-6">Define the complexity and security rules for user passwords</p>

          {/* Basic Requirements */}
          <div className="mb-6 pb-6 border-b border-gray-200">
            <div className="flex items-center gap-2 mb-4">
              <Hash className="w-4 h-4 text-blue-600" />
              <h4 className="font-medium text-gray-900">Basic Requirements</h4>
            </div>
            <div className="grid grid-cols-2 gap-6">
              <div>
                <Label className="text-sm font-medium text-gray-700 mb-2 block">Minimum Length</Label>
                <div className="flex items-center gap-2">
                  <Input type="number" defaultValue="8" className="w-24" />
                  <span className="text-sm text-gray-600">characters</span>
                </div>
                <p className="text-xs text-gray-500 mt-1">Minimum: Minimum 12 characters</p>
              </div>
              <div>
                <Label className="text-sm font-medium text-gray-700 mb-2 block">Maximum Length</Label>
                <div className="flex items-center gap-2">
                  <Input type="number" defaultValue="128" className="w-24" />
                  <span className="text-sm text-gray-600">characters</span>
                </div>
                <p className="text-xs text-gray-500 mt-1">Maximum allowed password length</p>
              </div>
            </div>
          </div>

          {/* Complexity Rules */}
          <div className="mb-6 pb-6 border-b border-gray-200">
            <div className="flex items-center gap-2 mb-4">
              <Shield className="w-4 h-4 text-green-600" />
              <h4 className="font-medium text-gray-900">Complexity Rules</h4>
            </div>
            <div className="space-y-4">
              <div className="flex items-start justify-between p-4 bg-blue-50 rounded-lg">
                <div className="flex items-start gap-3">
                  <div className="bg-blue-100 p-1 rounded">
                    <span className="text-blue-600 font-bold text-lg">A</span>
                  </div>
                  <div>
                    <p className="font-medium text-gray-900">Uppercase Letters</p>
                    <p className="text-sm text-gray-600">Require at least one uppercase letter (A-Z)</p>
                  </div>
                </div>
                <Switch defaultChecked className="data-[state=checked]:bg-blue-600" />
              </div>

              <div className="flex items-start justify-between p-4 bg-purple-50 rounded-lg">
                <div className="flex items-start gap-3">
                  <div className="bg-purple-100 p-1 rounded">
                    <span className="text-purple-600 font-bold text-lg">a</span>
                  </div>
                  <div>
                    <p className="font-medium text-gray-900">Lowercase Letters</p>
                    <p className="text-sm text-gray-600">Require at least one lowercase letter (a-z)</p>
                  </div>
                </div>
                <Switch defaultChecked className="data-[state=checked]:bg-purple-600" />
              </div>

              <div className="flex items-start justify-between p-4 bg-green-50 rounded-lg">
                <div className="flex items-start gap-3">
                  <div className="bg-green-100 p-1 rounded">
                    <span className="text-green-600 font-bold text-lg">#</span>
                  </div>
                  <div>
                    <p className="font-medium text-gray-900">Numbers</p>
                    <p className="text-sm text-gray-600">Require at least one numeric digit (0-9)</p>
                  </div>
                </div>
                <Switch defaultChecked className="data-[state=checked]:bg-green-600" />
              </div>

              <div className="flex items-start justify-between p-4 bg-red-50 rounded-lg">
                <div className="flex items-start gap-3">
                  <div className="bg-red-100 p-1 rounded">
                    <span className="text-red-600 font-bold text-lg">@</span>
                  </div>
                  <div>
                    <p className="font-medium text-gray-900">Special Characters</p>
                    <p className="text-sm text-gray-600">Require at least one special character (!@#$%^&*)</p>
                  </div>
                </div>
                <Switch defaultChecked className="data-[state=checked]:bg-red-600" />
              </div>
            </div>
          </div>

          {/* Security Settings */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <Lock className="w-4 h-4 text-orange-600" />
              <h4 className="font-medium text-gray-900">Security Settings</h4>
            </div>
            <div className="grid grid-cols-2 gap-6">
              <div>
                <Label className="text-sm font-medium text-gray-700 mb-2 block">Password Expiration</Label>
                <div className="flex items-center gap-2">
                  <Input type="number" defaultValue="90" className="w-24" />
                  <span className="text-sm text-gray-600">days</span>
                </div>
                <p className="text-xs text-gray-500 mt-1">How often users must change passwords</p>
              </div>
              <div>
                <Label className="text-sm font-medium text-gray-700 mb-2 block">Password History</Label>
                <div className="flex items-center gap-2">
                  <Input defaultValue="Last 5 passwords" className="flex-1" />
                </div>
                <p className="text-xs text-gray-500 mt-1">Prevent reusing recent passwords</p>
              </div>
              <div>
                <Label className="text-sm font-medium text-gray-700 mb-2 block">Account Lockout</Label>
                <div className="flex items-center gap-2">
                  <Input defaultValue="After 5 failed attempts" className="flex-1" />
                </div>
                <p className="text-xs text-gray-500 mt-1">Lock account after failed login attempts</p>
              </div>
              <div>
                <Label className="text-sm font-medium text-gray-700 mb-2 block">Lockout Duration</Label>
                <div className="flex items-center gap-2">
                  <Input type="number" defaultValue="30" className="w-24" />
                  <span className="text-sm text-gray-600">minutes</span>
                </div>
                <p className="text-xs text-gray-500 mt-1">How long accounts remain locked</p>
              </div>
            </div>
          </div>
        </div>

        {/* Advanced Options */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 mb-6">
          <div className="flex items-center gap-2 mb-4">
            <AlertCircle className="w-5 h-5 text-purple-600" />
            <h3 className="font-semibold text-gray-900">Advanced Options</h3>
          </div>
          <div className="space-y-4">
            <div className="flex items-start justify-between p-4 border border-gray-200 rounded-lg">
              <div>
                <p className="font-medium text-gray-900">Common Password Detection</p>
                <p className="text-sm text-gray-600">Block commonly used passwords and dictionary words</p>
              </div>
              <Switch defaultChecked className="data-[state=checked]:bg-blue-600" />
            </div>
            <div className="flex items-start justify-between p-4 border border-gray-200 rounded-lg">
              <div>
                <p className="font-medium text-gray-900">Personal Information Check</p>
                <p className="text-sm text-gray-600">Prevent passwords containing user's personal information</p>
              </div>
              <Switch defaultChecked className="data-[state=checked]:bg-blue-600" />
            </div>
            <div className="flex items-start justify-between p-4 border border-gray-200 rounded-lg bg-gray-50">
              <div>
                <p className="font-medium text-gray-900">Breach Database Check</p>
                <p className="text-sm text-gray-600">Check passwords against known breach databases</p>
              </div>
              <Switch className="data-[state=checked]:bg-blue-600" />
            </div>
          </div>
        </div>

        {/* Policy Impact Preview */}
        <div className="bg-blue-50 border border-blue-200 rounded-xl p-6 mb-6">
          <div className="flex items-center gap-2 mb-4">
            <Eye className="w-5 h-5 text-blue-600" />
            <h3 className="font-semibold text-gray-900">Policy Impact Preview</h3>
          </div>
          <div className="grid grid-cols-3 gap-6">
            <div className="bg-white rounded-lg p-4 border border-blue-200">
              <div className="flex items-center gap-3 mb-2">
                <div className="bg-blue-100 p-2 rounded-lg">
                  <CheckCircle className="w-5 h-5 text-blue-600" />
                </div>
                <div>
                  <p className="text-2xl font-bold text-gray-900">247</p>
                  <p className="text-sm text-gray-600">Affected Users</p>
                </div>
              </div>
              <p className="text-xs text-gray-600">All active users</p>
            </div>
            <div className="bg-white rounded-lg p-4 border border-blue-200">
              <div className="flex items-center gap-3 mb-2">
                <div className="bg-orange-100 p-2 rounded-lg">
                  <AlertCircle className="w-5 h-5 text-orange-600" />
                </div>
                <div>
                  <p className="text-2xl font-bold text-gray-900">89</p>
                  <p className="text-sm text-gray-600">Passwords Resets Required</p>
                </div>
              </div>
              <p className="text-xs text-gray-600">Non-compliant passwords</p>
            </div>
            <div className="bg-white rounded-lg p-4 border border-blue-200">
              <div className="flex items-center gap-3 mb-2">
                <div className="bg-green-100 p-2 rounded-lg">
                  <CheckCircle className="w-5 h-5 text-green-600" />
                </div>
                <div>
                  <p className="text-2xl font-bold text-gray-900">64%</p>
                  <p className="text-sm text-gray-600">Estimated Compliance</p>
                </div>
              </div>
              <p className="text-xs text-gray-600">Current password strength</p>
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex items-center gap-3">
          <Button className="flex-1 bg-blue-600 hover:bg-blue-700 text-white">
            Save Policy
          </Button>
          <Button className="flex-1 bg-green-600 hover:bg-green-700 text-white">
            Save & Apply Now
          </Button>
        </div>
      </div>
    </div>
  );
}
