import { Shield, Users, CheckCircle, AlertCircle, Eye } from "lucide-react";
import { Badge } from "../../components/ui/badge";
import { Button } from "../../components/ui/button";
import { Switch } from "../../components/ui/switch";
import { Link } from "react-router";
import { Input } from "../../components/ui/input";
import { RadioGroup, RadioGroupItem } from "../../components/ui/radio-group";
import { Label } from "../../components/ui/label";
import { Checkbox } from "../../components/ui/checkbox";

export function MFAPolicyConfiguration() {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b border-gray-200 px-8 py-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Multi-Factor Authentication Policy</h1>
            <nav className="flex items-center gap-2 text-sm text-gray-500 mt-2">
              <Link to="/karnovate/security-policies" className="text-blue-600 hover:text-blue-700">
                Security Policies
              </Link>
              <span>/</span>
              <span className="text-gray-900">MFA Policy</span>
            </nav>
          </div>
          <div className="flex gap-3">
            <Button variant="outline">
              Back to Policies
            </Button>
            <Button className="bg-blue-600 hover:bg-blue-700 text-white">
              Save Changes
            </Button>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto p-8">
        {/* Warning Alert */}
        <div className="bg-yellow-50 border border-yellow-200 rounded-xl p-4 mb-6">
          <div className="flex items-start gap-3">
            <AlertCircle className="w-5 h-5 text-yellow-600 flex-shrink-0 mt-0.5" />
            <div>
              <h3 className="font-semibold text-gray-900 mb-1">MFA Policy Configuration</h3>
              <p className="text-sm text-gray-700">
                Enabling MFA enforcement will require all users to configure multi-factor authentication on their next login.
              </p>
            </div>
          </div>
        </div>

        {/* MFA Enforcement Settings */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 mb-6">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h2 className="text-lg font-semibold text-gray-900">MFA Enforcement Settings</h2>
              <p className="text-sm text-gray-600 mt-1">
                Configure multi-factor authentication requirements for your organization
              </p>
            </div>
            <div className="flex items-center gap-3">
              <span className="text-sm font-medium text-gray-700">Enabled</span>
              <Switch defaultChecked className="data-[state=checked]:bg-blue-600" />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-6">
            {/* Enforcement Level */}
            <div className="border border-gray-200 rounded-xl p-6">
              <div className="flex items-center gap-2 mb-4">
                <Shield className="w-5 h-5 text-blue-600" />
                <h3 className="font-semibold text-gray-900">Enforcement Level</h3>
              </div>
              <RadioGroup defaultValue="mandatory">
                <div className="space-y-3">
                  <div className="flex items-start gap-3 p-3 rounded-lg hover:bg-gray-50 cursor-pointer">
                    <RadioGroupItem value="mandatory" id="mandatory" />
                    <div className="flex-1">
                      <Label htmlFor="mandatory" className="font-medium text-gray-900 cursor-pointer">
                        Mandatory for All Users
                      </Label>
                      <p className="text-sm text-gray-600 mt-1">All users must enable MFA</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3 p-3 rounded-lg hover:bg-gray-50 cursor-pointer">
                    <RadioGroupItem value="role-based" id="role-based" />
                    <div className="flex-1">
                      <Label htmlFor="role-based" className="font-medium text-gray-900 cursor-pointer">
                        Role-Based Enforcement
                      </Label>
                      <p className="text-sm text-gray-600 mt-1">MFA required for specific roles only</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3 p-3 rounded-lg hover:bg-gray-50 cursor-pointer">
                    <RadioGroupItem value="optional" id="optional" />
                    <div className="flex-1">
                      <Label htmlFor="optional" className="font-medium text-gray-900 cursor-pointer">
                        Optional
                      </Label>
                      <p className="text-sm text-gray-600 mt-1">Users can enable MFA voluntarily</p>
                    </div>
                  </div>
                </div>
              </RadioGroup>
            </div>

            {/* Grace Period Settings */}
            <div className="border border-yellow-100 bg-yellow-50 rounded-xl p-6">
              <div className="flex items-center gap-2 mb-4">
                <AlertCircle className="w-5 h-5 text-yellow-600" />
                <h3 className="font-semibold text-gray-900">Grace Period Settings</h3>
              </div>
              <div className="space-y-4">
                <div>
                  <Label className="text-sm font-medium text-gray-700 mb-2 block">
                    Setup Grace Period
                  </Label>
                  <Input defaultValue="7 days" className="bg-white" />
                </div>
                <div>
                  <Label className="text-sm font-medium text-gray-700 mb-2 block">
                    Backup Codes
                  </Label>
                  <Input defaultValue="Generate automatically" className="bg-white" />
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-6 mb-6">
          {/* Allowed MFA Methods */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <div className="flex items-center gap-2 mb-4">
              <Shield className="w-5 h-5 text-purple-600" />
              <h3 className="font-semibold text-gray-900">Allowed MFA Methods</h3>
            </div>
            <div className="space-y-3">
              <div className="flex items-start gap-3 p-3 border border-gray-200 rounded-lg">
                <Checkbox id="auth-apps" defaultChecked className="mt-0.5" />
                <div className="flex-1">
                  <Label htmlFor="auth-apps" className="font-medium text-gray-900 cursor-pointer">
                    Authenticator Apps
                  </Label>
                  <p className="text-sm text-gray-600">Google Auth, Authy, Microsoft Auth</p>
                </div>
              </div>
              <div className="flex items-start gap-3 p-3 border border-gray-200 rounded-lg">
                <Checkbox id="sms" defaultChecked className="mt-0.5" />
                <div className="flex-1">
                  <Label htmlFor="sms" className="font-medium text-gray-900 cursor-pointer">
                    SMS Verification
                  </Label>
                  <p className="text-sm text-gray-600">Text message codes</p>
                </div>
              </div>
              <div className="flex items-start gap-3 p-3 border border-gray-200 rounded-lg bg-gray-50">
                <Checkbox id="email" className="mt-0.5" />
                <div className="flex-1">
                  <Label htmlFor="email" className="font-medium text-gray-900 cursor-pointer">
                    Email Verification
                  </Label>
                  <p className="text-sm text-gray-600">Email-based codes</p>
                </div>
              </div>
              <div className="flex items-start gap-3 p-3 border border-gray-200 rounded-lg">
                <Checkbox id="hardware" defaultChecked className="mt-0.5" />
                <div className="flex-1">
                  <Label htmlFor="hardware" className="font-medium text-gray-900 cursor-pointer">
                    Hardware Tokens
                  </Label>
                  <p className="text-sm text-gray-600">FIDO2, YubiKey</p>
                </div>
              </div>
            </div>
          </div>

          {/* Trusted Devices */}
          <div className="bg-green-50 border border-green-200 rounded-xl p-6">
            <div className="flex items-center gap-2 mb-4">
              <CheckCircle className="w-5 h-5 text-green-600" />
              <h3 className="font-semibold text-gray-900">Trusted Devices</h3>
            </div>
            <div className="space-y-4">
              <div className="flex items-start gap-3 p-3 bg-white border border-green-200 rounded-lg">
                <Checkbox id="device-trust" defaultChecked className="mt-0.5" />
                <div className="flex-1">
                  <Label htmlFor="device-trust" className="font-medium text-gray-900 cursor-pointer">
                    Allow Device Trust
                  </Label>
                  <p className="text-sm text-gray-600">Users can mark devices as trusted</p>
                </div>
              </div>
              <div>
                <Label className="text-sm font-medium text-gray-700 mb-2 block">
                  Trust Duration
                </Label>
                <Input defaultValue="30 days" className="bg-white" />
              </div>
            </div>
          </div>
        </div>

        {/* Impact Preview */}
        <div className="bg-blue-50 border border-blue-200 rounded-xl p-6 mb-6">
          <div className="flex items-center gap-2 mb-4">
            <Eye className="w-5 h-5 text-blue-600" />
            <h3 className="font-semibold text-gray-900">Impact Preview</h3>
          </div>
          <div className="grid grid-cols-3 gap-6">
            <div className="bg-white rounded-lg p-4 border border-blue-200">
              <div className="flex items-center gap-3 mb-2">
                <div className="bg-blue-100 p-2 rounded-lg">
                  <Users className="w-5 h-5 text-blue-600" />
                </div>
                <div>
                  <p className="text-2xl font-bold text-gray-900">247</p>
                  <p className="text-sm text-gray-600">Total Users</p>
                </div>
              </div>
              <p className="text-xs text-gray-600">Will be affected by this policy</p>
            </div>
            <div className="bg-white rounded-lg p-4 border border-blue-200">
              <div className="flex items-center gap-3 mb-2">
                <div className="bg-green-100 p-2 rounded-lg">
                  <CheckCircle className="w-5 h-5 text-green-600" />
                </div>
                <div>
                  <p className="text-2xl font-bold text-gray-900">89</p>
                  <p className="text-sm text-gray-600">Already Enabled</p>
                </div>
              </div>
              <p className="text-xs text-gray-600">Users with MFA already configured</p>
            </div>
            <div className="bg-white rounded-lg p-4 border border-blue-200">
              <div className="flex items-center gap-3 mb-2">
                <div className="bg-orange-100 p-2 rounded-lg">
                  <AlertCircle className="w-5 h-5 text-orange-600" />
                </div>
                <div>
                  <p className="text-2xl font-bold text-gray-900">158</p>
                  <p className="text-sm text-gray-600">Need Setup</p>
                </div>
              </div>
              <p className="text-xs text-gray-600">Users requiring MFA setup</p>
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex items-center gap-3">
          <Button variant="outline" className="flex-1">
            <Eye className="w-4 h-4 mr-2" />
            Preview Impact
          </Button>
          <Button className="flex-1 bg-orange-600 hover:bg-orange-700 text-white">
            Enable Enforcement
          </Button>
          <Button className="flex-1 bg-blue-600 hover:bg-blue-700 text-white">
            Save Policy
          </Button>
        </div>
      </div>
    </div>
  );
}
