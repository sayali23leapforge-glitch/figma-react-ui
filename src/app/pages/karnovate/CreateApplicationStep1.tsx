import { useState } from "react";
import { Link } from "react-router";
import {
  Bell, User, ChevronDown, Settings, Server, Shield, FileText,
  Activity, HelpCircle, Upload, X
} from "lucide-react";

export function CreateApplicationStep1() {
  const [appName, setAppName] = useState("");
  const [selectedType, setSelectedType] = useState<string | null>(null);
  const [description, setDescription] = useState("");

  const appTypes = [
    {
      id: "spa",
      icon: "🌐",
      name: "SPA",
      description: "Single Page Applications (React, Vue, Angular)",
      color: "border-blue-200 hover:border-blue-400",
      bgColor: "bg-blue-50",
    },
    {
      id: "web",
      icon: "🖥️",
      name: "Web",
      description: "Traditional web applications with server-side rendering",
      color: "border-green-200 hover:border-green-400",
      bgColor: "bg-green-50",
    },
    {
      id: "native",
      icon: "📱",
      name: "Native",
      description: "Mobile and desktop applications",
      color: "border-purple-200 hover:border-purple-400",
      bgColor: "bg-purple-50",
    },
    {
      id: "m2m",
      icon: "🔧",
      name: "Machine to Machine",
      description: "API services and backend applications",
      color: "border-orange-200 hover:border-orange-400",
      bgColor: "bg-orange-50",
    },
  ];

  return (
    <div className="flex min-h-screen bg-gray-50">
      {/* Sidebar */}
      <div className="w-64 bg-slate-800 text-white flex flex-col">
        <div className="p-4 border-b border-slate-700">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 bg-orange-500 rounded-lg flex items-center justify-center">
              <span className="text-xl">K</span>
            </div>
            <div>
              <h1 className="font-semibold">Karnovate</h1>
              <p className="text-xs text-gray-400">Enterprise Suite</p>
            </div>
          </div>
          <div className="flex items-center gap-2 px-3 py-2 bg-green-500/20 rounded-md mt-3">
            <div className="w-2 h-2 bg-green-500 rounded-full"></div>
            <span className="text-sm text-green-400">Production</span>
          </div>
        </div>

        <div className="p-4 border-b border-slate-700">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 bg-orange-500 rounded-full flex items-center justify-center">
              <span className="text-sm">IA</span>
            </div>
            <div className="flex-1">
              <p className="text-sm font-medium">IAM Admin</p>
              <p className="text-xs text-gray-400">Identity & Access</p>
            </div>
            <ChevronDown className="w-4 h-4" />
          </div>
        </div>

        <nav className="flex-1 py-4">
          <Link to="/karnovate" className="flex items-center gap-3 px-4 py-2.5 text-gray-300 hover:bg-slate-700">
            <Activity className="w-5 h-5" />
            <span>Dashboard</span>
            <span className="ml-auto text-xs bg-blue-600 px-2 py-0.5 rounded-full">12</span>
          </Link>

          <div className="mt-4 px-4 text-xs font-semibold text-gray-500 mb-2">CORE MANAGEMENT</div>

          <Link to="/karnovate/tenants" className="flex items-center gap-3 px-4 py-2.5 text-gray-300 hover:bg-slate-700">
            <Server className="w-5 h-5" />
            <span>Tenants</span>
            <span className="ml-auto text-xs bg-gray-700 px-2 py-0.5 rounded-full">8</span>
          </Link>

          <Link to="/karnovate/users" className="flex items-center gap-3 px-4 py-2.5 text-gray-300 hover:bg-slate-700">
            <User className="w-5 h-5" />
            <span>Users</span>
            <span className="ml-auto text-xs bg-gray-700 px-2 py-0.5 rounded-full">247</span>
          </Link>

          <div className="mt-4 px-4 text-xs font-semibold text-gray-500 mb-2">SECURITY</div>

          <Link to="/karnovate/roles" className="flex items-center gap-3 px-4 py-2.5 text-gray-300 hover:bg-slate-700">
            <Shield className="w-5 h-5" />
            <span>Roles & Permissions</span>
          </Link>

          <Link to="/karnovate/apps" className="flex items-center gap-3 px-4 py-2.5 bg-slate-700 text-white border-l-4 border-orange-500">
            <Settings className="w-5 h-5" />
            <span>Products & Apps</span>
          </Link>
        </nav>

        <div className="p-4 border-t border-slate-700">
          <div className="flex items-center gap-3">
            <img
              src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=40&h=40&fit=crop"
              alt="User"
              className="w-10 h-10 rounded-full"
            />
            <div className="flex-1">
              <p className="text-sm font-medium">Michael Chen</p>
              <p className="text-xs text-gray-400">Super Admin</p>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1">
        {/* Header */}
        <div className="bg-white border-b px-8 py-4">
          <h1 className="text-2xl font-semibold text-gray-900">Create Application</h1>
          <p className="text-sm text-gray-500 mt-1">Set up a new OAuth2/OIDC application for your organization</p>
          <div className="flex items-center gap-2 text-sm text-gray-500 mt-2">
            <Link to="/" className="hover:text-gray-700">Home</Link>
            <span>&gt;</span>
            <Link to="/karnovate" className="hover:text-gray-700">IAM</Link>
            <span>&gt;</span>
            <Link to="/karnovate/apps" className="hover:text-gray-700">Applications</Link>
            <span>&gt;</span>
            <span className="text-gray-900">Create</span>
          </div>
        </div>

        {/* Stepper */}
        <div className="bg-white border-b px-8 py-6">
          <div className="flex items-center justify-center gap-8">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-orange-500 text-white rounded-full flex items-center justify-center font-semibold">
                1
              </div>
              <span className="font-medium text-gray-900">Basic Info</span>
            </div>
            <div className="w-24 h-0.5 bg-gray-300"></div>
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-gray-200 text-gray-500 rounded-full flex items-center justify-center font-semibold">
                2
              </div>
              <span className="text-gray-500">Configuration</span>
            </div>
            <div className="w-24 h-0.5 bg-gray-300"></div>
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-gray-200 text-gray-500 rounded-full flex items-center justify-center font-semibold">
                3
              </div>
              <span className="text-gray-500">Review</span>
            </div>
          </div>
        </div>

        {/* Form Content */}
        <div className="p-8">
          <div className="max-w-4xl mx-auto">
            <div className="bg-white rounded-lg border border-gray-200 p-8">
              <h2 className="text-xl font-semibold text-gray-900 mb-2">Application Details</h2>
              <p className="text-sm text-gray-500 mb-8">Provide basic information about your application</p>

              {/* Application Name */}
              <div className="mb-6">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Application Name <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  value={appName}
                  onChange={(e) => setAppName(e.target.value)}
                  placeholder="Enter application name"
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
                <p className="text-xs text-gray-500 mt-1">This will be displayed to users during authentication</p>
              </div>

              {/* Application Type */}
              <div className="mb-6">
                <label className="block text-sm font-medium text-gray-700 mb-3">
                  Application Type <span className="text-red-500">*</span>
                </label>
                <div className="grid grid-cols-2 gap-4">
                  {appTypes.map((type) => (
                    <button
                      key={type.id}
                      onClick={() => setSelectedType(type.id)}
                      className={`p-4 border-2 rounded-lg text-left transition-all ${
                        selectedType === type.id
                          ? `${type.color.replace("hover:", "")} ${type.bgColor}`
                          : "border-gray-200 hover:border-gray-300"
                      }`}
                    >
                      <div className="flex items-start gap-3">
                        <span className="text-2xl">{type.icon}</span>
                        <div className="flex-1">
                          <h3 className="font-semibold text-gray-900 mb-1">{type.name}</h3>
                          <p className="text-xs text-gray-600">{type.description}</p>
                        </div>
                      </div>
                    </button>
                  ))}
                </div>
              </div>

              {/* Description */}
              <div className="mb-6">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Description <span className="text-gray-400">(Optional)</span>
                </label>
                <textarea
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="Describe what this application does..."
                  rows={4}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
                <p className="text-xs text-gray-500 mt-1">Help your team understand the purpose of this application</p>
              </div>

              {/* Application Logo */}
              <div className="mb-8">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Application Logo <span className="text-gray-400">(Optional)</span>
                </label>
                <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center hover:border-gray-400 transition-colors">
                  <Upload className="w-8 h-8 text-gray-400 mx-auto mb-2" />
                  <p className="text-sm font-medium text-gray-700 mb-1">Upload Logo</p>
                  <p className="text-xs text-gray-500">PNG, JPG up to 2MB. Recommended size: 256x256px</p>
                </div>
              </div>

              {/* Actions */}
              <div className="flex items-center justify-between pt-6 border-t border-gray-200">
                <button className="flex items-center gap-2 px-6 py-2.5 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50">
                  <X className="w-4 h-4" />
                  <span>Cancel</span>
                </button>
                <button
                  disabled={!appName || !selectedType}
                  className={`px-6 py-2.5 rounded-lg font-medium flex items-center gap-2 ${
                    appName && selectedType
                      ? "bg-orange-500 text-white hover:bg-orange-600"
                      : "bg-gray-200 text-gray-400 cursor-not-allowed"
                  }`}
                >
                  <span>Next Step</span>
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
