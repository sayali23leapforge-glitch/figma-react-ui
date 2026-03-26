import { useState } from "react";
import { Check, Lock, CheckCircle, AlertCircle, ArrowLeft } from "lucide-react";
import { Link } from "react-router";

export function CreateApplication() {
  const [step, setStep] = useState(3); // Showing Review step

  const steps = [
    { number: 1, title: "Basic Info", completed: true },
    { number: 2, title: "Configuration", completed: true },
    { number: 3, title: "Review", completed: false },
  ];

  return (
    <div className="p-6">
      {/* Breadcrumb */}
      <div className="mb-6">
        <nav className="flex items-center gap-2 text-sm text-gray-500 mb-4">
          <Link to="/karnovate" className="hover:text-gray-700">Home</Link>
          <span>/</span>
          <Link to="/karnovate/apps" className="hover:text-gray-700">IAM</Link>
          <span>/</span>
          <Link to="/karnovate/apps" className="hover:text-gray-700">Applications</Link>
          <span>/</span>
          <span className="text-gray-900">Settings</span>
        </nav>
        <h1 className="text-3xl font-bold text-gray-900">Create Application</h1>
        <p className="text-gray-500">Review and confirm your OAuth2/OIDC configuration</p>
      </div>

      {/* Progress Steps */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 mb-6">
        <div className="flex items-center justify-between max-w-2xl mx-auto">
          {steps.map((s, index) => (
            <div key={s.number} className="flex items-center flex-1">
              <div className="flex flex-col items-center">
                <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
                  s.completed ? "bg-green-500" :
                  step === s.number ? "bg-blue-500" :
                  "bg-gray-200"
                }`}>
                  {s.completed ? (
                    <Check className="w-5 h-5 text-white" />
                  ) : (
                    <span className={`text-sm font-bold ${
                      step === s.number ? "text-white" : "text-gray-400"
                    }`}>
                      {s.number}
                    </span>
                  )}
                </div>
                <p className={`text-xs mt-2 font-medium ${
                  step === s.number ? "text-blue-600" :
                  s.completed ? "text-green-600" :
                  "text-gray-400"
                }`}>
                  {s.title}
                </p>
              </div>
              {index < steps.length - 1 && (
                <div className={`flex-1 h-1 mx-4 ${
                  s.completed ? "bg-green-500" : "bg-gray-200"
                }`} />
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Application Card */}
      <div className="bg-gradient-to-r from-blue-600 to-purple-600 rounded-xl p-8 mb-6 text-white">
        <div className="flex items-center gap-4">
          <div className="w-16 h-16 bg-white rounded-lg flex items-center justify-center">
            <Lock className="w-8 h-8 text-blue-600" />
          </div>
          <div>
            <h2 className="text-2xl font-bold">Enterprise Portal App</h2>
            <p className="text-blue-100">OAuth2/OIDC Application</p>
            <span className="inline-block mt-2 px-3 py-1 bg-white/20 rounded-full text-sm">
              Ready for deployment
            </span>
          </div>
        </div>
      </div>

      {/* Basic Information */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 mb-6">
        <h3 className="text-lg font-bold text-gray-900 mb-4">Basic Information</h3>
        
        <div className="grid grid-cols-2 gap-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Application Name
            </label>
            <input
              type="text"
              value="Enterprise Portal App"
              readOnly
              className="w-full px-4 py-2 border border-gray-300 rounded-lg bg-gray-50"
            />
          </div>
          
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Application Type
            </label>
            <input
              type="text"
              value="Web Application"
              readOnly
              className="w-full px-4 py-2 border border-gray-300 rounded-lg bg-gray-50"
            />
          </div>
          
          <div className="col-span-2">
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Client ID
            </label>
            <input
              type="text"
              value="portal-app-client-2024"
              readOnly
              className="w-full px-4 py-2 border border-gray-300 rounded-lg bg-gray-50 font-mono text-sm"
            />
          </div>
          
          <div className="col-span-2">
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Description
            </label>
            <textarea
              value="Main enterprise portal for employee access and management."
              readOnly
              rows={3}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg bg-gray-50"
            />
          </div>
        </div>
      </div>

      {/* OAuth2/OIDC Configuration */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 mb-6">
        <h3 className="text-lg font-bold text-gray-900 mb-4">OAuth2/OIDC Configuration</h3>
        
        <div className="space-y-4 mb-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Redirect URIs
            </label>
            <div className="space-y-2">
              <div className="flex items-center gap-2 p-3 bg-green-50 border border-green-200 rounded-lg">
                <CheckCircle className="w-4 h-4 text-green-600" />
                <span className="text-sm font-mono text-gray-900">https://portal.company.com/callback</span>
              </div>
              <div className="flex items-center gap-2 p-3 bg-green-50 border border-green-200 rounded-lg">
                <CheckCircle className="w-4 h-4 text-green-600" />
                <span className="text-sm font-mono text-gray-900">https://portal.company.com/auth/callback</span>
              </div>
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Logout Redirect URIs
            </label>
            <div className="flex items-center gap-2 p-3 bg-green-50 border border-green-200 rounded-lg">
              <CheckCircle className="w-4 h-4 text-green-600" />
              <span className="text-sm font-mono text-gray-900">https://portal.company.com/logout</span>
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Allowed Grant Types
            </label>
            <div className="grid grid-cols-2 gap-3">
              <div className="flex items-center gap-2 p-3 bg-blue-50 border border-blue-200 rounded-lg">
                <input type="radio" checked readOnly />
                <span className="text-sm font-medium">Authorization Code</span>
              </div>
              <div className="flex items-center gap-2 p-3 bg-blue-50 border border-blue-200 rounded-lg">
                <input type="radio" checked readOnly />
                <span className="text-sm font-medium">Refresh Token</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Token Lifetime Settings */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 mb-6">
        <h3 className="text-lg font-bold text-gray-900 mb-4">Token Lifetime Settings</h3>
        
        <div className="grid grid-cols-2 gap-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Access Token Expiration
            </label>
            <div className="flex items-center gap-2">
              <input
                type="text"
                value="3600"
                readOnly
                className="flex-1 px-4 py-2 border border-gray-300 rounded-lg bg-gray-50"
              />
              <span className="text-sm text-gray-600">seconds</span>
            </div>
            <p className="text-xs text-gray-500 mt-1">1 hour</p>
          </div>
          
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Refresh Token Expiration
            </label>
            <div className="flex items-center gap-2">
              <input
                type="text"
                value="30 days"
                readOnly
                className="flex-1 px-4 py-2 border border-gray-300 rounded-lg bg-gray-50"
              />
            </div>
            <p className="text-xs text-gray-500 mt-1">30 days</p>
          </div>
          
          <div className="col-span-2">
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Authorization Code Expiration
            </label>
            <div className="flex items-center gap-2">
              <input
                type="text"
                value="60 seconds"
                readOnly
                className="w-full px-4 py-2 border border-gray-300 rounded-lg bg-gray-50"
              />
            </div>
            <p className="text-xs text-gray-500 mt-1">1 minute</p>
          </div>
        </div>
      </div>

      {/* Advanced Settings */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 mb-6">
        <h3 className="text-lg font-bold text-gray-900 mb-4">Advanced Settings</h3>
        
        <div className="space-y-3">
          <div className="flex items-center justify-between p-4 bg-green-50 border border-green-200 rounded-lg">
            <div className="flex items-center gap-3">
              <CheckCircle className="w-5 h-5 text-green-600" />
              <span className="font-medium text-gray-900">Require PKCE</span>
            </div>
            <span className="text-sm text-gray-600">Enabled for Code Exchange</span>
          </div>
          
          <div className="flex items-center justify-between p-4 border border-gray-200 rounded-lg">
            <div className="flex items-center gap-3">
              <AlertCircle className="w-5 h-5 text-gray-400" />
              <span className="font-medium text-gray-900">Require Auth Time</span>
            </div>
            <span className="text-sm text-gray-600">Disabled</span>
          </div>
          
          <div className="flex items-center justify-between p-4 bg-green-50 border border-green-200 rounded-lg">
            <div className="flex items-center gap-3">
              <CheckCircle className="w-5 h-5 text-green-600" />
              <span className="font-medium text-gray-900">Skip Consent Screen</span>
            </div>
            <span className="text-sm text-gray-600">Enabled</span>
          </div>
          
          <div className="flex items-center justify-between p-4 bg-green-50 border border-green-200 rounded-lg">
            <div className="flex items-center gap-3">
              <CheckCircle className="w-5 h-5 text-green-600" />
              <span className="font-medium text-gray-900">Rotate Refresh Tokens</span>
            </div>
            <span className="text-sm text-gray-600">Issue new refresh token on each use</span>
          </div>
        </div>

        <div className="mt-6 p-4 bg-gray-50 rounded-lg">
          <p className="text-sm font-medium text-gray-900 mb-1">Token Endpoint Auth Method</p>
          <p className="text-sm text-gray-600">Client Secret Post</p>
          
          <div className="mt-4">
            <p className="text-sm font-medium text-gray-900 mb-1">CORS Origins</p>
            <p className="text-sm text-gray-600 font-mono">None Configured</p>
          </div>
        </div>
      </div>

      {/* Security Assessment */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 mb-6">
        <h3 className="text-lg font-bold text-gray-900 mb-4">Security Assessment</h3>
        
        <div className="bg-green-50 border border-green-200 rounded-xl p-6">
          <div className="flex items-start gap-4">
            <div className="flex-shrink-0">
              <div className="w-16 h-16 bg-green-500 rounded-full flex items-center justify-center">
                <span className="text-2xl font-bold text-white">A+</span>
              </div>
            </div>
            <div className="flex-1">
              <h4 className="font-bold text-gray-900 mb-2">Security Score</h4>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <div className="flex items-center gap-2 mb-2">
                    <CheckCircle className="w-4 h-4 text-green-600" />
                    <span className="text-sm text-gray-700">PKCE enabled for enhanced security</span>
                  </div>
                  <div className="flex items-center gap-2 mb-2">
                    <CheckCircle className="w-4 h-4 text-green-600" />
                    <span className="text-sm text-gray-700">Secure token lifetime configuration</span>
                  </div>
                </div>
                <div>
                  <div className="flex items-center gap-2 mb-2">
                    <CheckCircle className="w-4 h-4 text-green-600" />
                    <span className="text-sm text-gray-700">Refresh token rotation enabled</span>
                  </div>
                  <div className="flex items-center gap-2 mb-2">
                    <CheckCircle className="w-4 h-4 text-green-600" />
                    <span className="text-sm text-gray-700">Apps HTTPS redirection URIs</span>
                  </div>
                </div>
              </div>
            </div>
            <div className="text-right">
              <div className="text-3xl font-bold text-green-600">5/5</div>
              <p className="text-sm text-gray-600">Best Practices</p>
            </div>
          </div>
          
          <div className="mt-4 flex items-center gap-2">
            <div className="flex-1 bg-green-200 h-2 rounded-full overflow-hidden">
              <div className="bg-green-600 h-full" style={{ width: "100%" }}></div>
            </div>
            <span className="text-sm font-medium text-green-600">0 Warnings</span>
          </div>
        </div>
      </div>

      {/* Action Buttons */}
      <div className="flex items-center justify-between">
        <button className="flex items-center gap-2 px-4 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50">
          <ArrowLeft className="w-4 h-4" />
          Back to Configuration
        </button>
        
        <div className="flex gap-3">
          <button className="px-6 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50">
            Save as Draft
          </button>
          <button className="px-6 py-2 bg-orange-500 text-white rounded-lg font-medium hover:bg-orange-600 flex items-center gap-2">
            Create Application
            <Check className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
}
