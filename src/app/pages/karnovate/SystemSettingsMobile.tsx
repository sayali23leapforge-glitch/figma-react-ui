import { useState } from "react";
import { Menu, Settings, Mail, Webhook, RotateCw } from "lucide-react";

export function SystemSettingsMobile() {
  const [activeTab, setActiveTab] = useState("general");
  const [systemName, setSystemName] = useState("Karnovate IAM Enterprise");
  const [systemUrl, setSystemUrl] = useState("https://iam.karnovate.com");
  const [timezone, setTimezone] = useState("UTC (Coordinated Universal Time)");
  const [dateFormat, setDateFormat] = useState("MM/DD/YYYY");
  const [sessionTimeout, setSessionTimeout] = useState("30");

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      {/* Header */}
      <div className="bg-slate-800 text-white">
        <div className="px-4 py-3 flex items-center justify-between">
          <button className="p-2 hover:bg-slate-700 rounded-lg">
            <Menu className="w-6 h-6" />
          </button>

          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-orange-500 rounded-lg flex items-center justify-center">
              <span className="text-sm font-semibold">MC</span>
            </div>
          </div>

          <h1 className="text-lg font-semibold">System Settings</h1>
        </div>
      </div>

      {/* Breadcrumb */}
      <div className="bg-white border-b px-4 py-2">
        <div className="flex items-center gap-2 text-sm text-gray-500">
          <span className="hover:text-gray-700">Home</span>
          <span>&gt;</span>
          <span className="hover:text-gray-700">IAM</span>
          <span>&gt;</span>
          <span className="text-gray-900">System Settings</span>
        </div>
      </div>

      {/* Tabs */}
      <div className="bg-white border-b flex overflow-x-auto">
        <button
          onClick={() => setActiveTab("general")}
          className={`flex items-center gap-2 px-4 py-3 text-sm font-medium border-b-2 whitespace-nowrap ${
            activeTab === "general"
              ? "border-blue-600 text-blue-600"
              : "border-transparent text-gray-600"
          }`}
        >
          <Settings className="w-4 h-4" />
          <span>General</span>
        </button>
        <button
          onClick={() => setActiveTab("email")}
          className={`flex items-center gap-2 px-4 py-3 text-sm font-medium border-b-2 whitespace-nowrap ${
            activeTab === "email"
              ? "border-blue-600 text-blue-600"
              : "border-transparent text-gray-600"
          }`}
        >
          <Mail className="w-4 h-4" />
          <span>Email</span>
        </button>
        <button
          onClick={() => setActiveTab("webhooks")}
          className={`flex items-center gap-2 px-4 py-3 text-sm font-medium border-b-2 whitespace-nowrap ${
            activeTab === "webhooks"
              ? "border-blue-600 text-blue-600"
              : "border-transparent text-gray-600"
          }`}
        >
          <Webhook className="w-4 h-4" />
          <span>Webhooks</span>
        </button>
      </div>

      {/* Content */}
      {activeTab === "general" && (
        <div className="flex-1 overflow-y-auto">
          <div className="p-4">
            <div className="bg-white rounded-lg border border-gray-200 p-4 mb-4">
              <h2 className="font-semibold text-gray-900 mb-1">General System Settings</h2>
              <p className="text-sm text-gray-500 mb-1">Configure basic system parameters and behaviors</p>
              <p className="text-xs text-gray-500">Last updated: Dec 28, 2024 at 3:42 PM</p>
            </div>

            <div className="space-y-4">
              <div className="bg-white rounded-lg border border-gray-200 p-4">
                <label className="block text-sm font-medium text-gray-700 mb-2">System Name</label>
                <input
                  type="text"
                  value={systemName}
                  onChange={(e) => setSystemName(e.target.value)}
                  className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>

              <div className="bg-white rounded-lg border border-gray-200 p-4">
                <label className="block text-sm font-medium text-gray-700 mb-2">System URL</label>
                <input
                  type="text"
                  value={systemUrl}
                  onChange={(e) => setSystemUrl(e.target.value)}
                  className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>

              <div className="bg-white rounded-lg border border-gray-200 p-4">
                <label className="block text-sm font-medium text-gray-700 mb-2">Default Timezon</label>
                <select
                  value={timezone}
                  onChange={(e) => setTimezone(e.target.value)}
                  className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  <option>UTC (Coordinated Universal Time)</option>
                  <option>EST (Eastern Standard Time)</option>
                  <option>PST (Pacific Standard Time)</option>
                  <option>GMT (Greenwich Mean Time)</option>
                </select>
              </div>

              <div className="bg-white rounded-lg border border-gray-200 p-4">
                <label className="block text-sm font-medium text-gray-700 mb-2">Date Format</label>
                <select
                  value={dateFormat}
                  onChange={(e) => setDateFormat(e.target.value)}
                  className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  <option>MM/DD/YYYY</option>
                  <option>DD/MM/YYYY</option>
                  <option>YYYY-MM-DD</option>
                </select>
              </div>

              <div className="bg-white rounded-lg border border-gray-200 p-4">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Session Timeout (minutes
                </label>
                <input
                  type="text"
                  value={sessionTimeout}
                  onChange={(e) => setSessionTimeout(e.target.value)}
                  className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
                <p className="text-xs text-gray-500 mt-2">
                  Idle sessions will automatically logout after this duratio
                </p>
              </div>
            </div>
          </div>

          {/* Bottom Actions */}
          <div className="sticky bottom-0 bg-white border-t p-4 space-y-2">
            <button className="w-full px-4 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 font-medium flex items-center justify-center gap-2">
              <span>Save All Changes</span>
            </button>
            <button className="w-full px-4 py-3 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 font-medium flex items-center justify-center gap-2">
              <RotateCw className="w-4 h-4" />
              <span>Change History</span>
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
