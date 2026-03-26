import { useState } from "react";
import { Link } from "react-router";
import {
  Bell, User, ChevronDown, Settings, Server, Shield, FileText,
  Activity, Webhook, Mail, Key, Palette, RotateCw, Edit, Trash2
} from "lucide-react";

export function WebhookConfiguration() {
  const webhooks = [
    {
      id: "1",
      name: "User Registration",
      status: "Active",
      endpoint: "https://api.example.com/webhooks/users",
      events: ["user.created", "user.updated"],
      lastTriggered: "Dec 28, 2024 at 2:15 PM",
      successRate: "98.5%",
      testStatus: "Pass",
    },
    {
      id: "2",
      name: "Payment Processing",
      status: "Warning",
      endpoint: "https://payments.example.com/notify",
      events: ["payment.completed", "payment.failed"],
      lastTriggered: "Dec 28, 2024 at 1:45 PM",
      successRate: "85.2%",
      testStatus: "Pass",
    },
    {
      id: "3",
      name: "Security Alerts",
      status: "Active",
      endpoint: "https://security.example.com/alerts",
      events: ["security.breach", "login.failed"],
      lastTriggered: "Dec 27, 2024 at 11:30 AM",
      successRate: "99.1%",
      testStatus: "Pass",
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
        </div>

        <nav className="flex-1 py-4">
          <Link to="/karnovate" className="flex items-center gap-3 px-4 py-2.5 text-gray-300 hover:bg-slate-700">
            <Activity className="w-5 h-5" />
            <span>Dashboard</span>
          </Link>

          <div className="mt-4 px-4 text-xs font-semibold text-gray-500 mb-2">ANALYTICS</div>

          <Link to="/karnovate/settings" className="flex items-center gap-3 px-4 py-2.5 bg-slate-700 text-white border-l-4 border-orange-500">
            <Settings className="w-5 h-5" />
            <span>Advanced Settings</span>
            <span className="ml-auto">🔒</span>
          </Link>
        </nav>
      </div>

      {/* Main Content */}
      <div className="flex-1">
        {/* Header */}
        <div className="bg-white border-b px-8 py-4">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-semibold text-gray-900">System Settings</h1>
              <div className="flex items-center gap-2 text-sm text-gray-500 mt-1">
                <Link to="/" className="hover:text-gray-700">Home</Link>
                <span>/</span>
                <Link to="/karnovate" className="hover:text-gray-700">IAM</Link>
                <span>/</span>
                <span className="text-gray-900">System Settings</span>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <button className="flex items-center gap-2 px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50">
                <RotateCw className="w-4 h-4" />
                <span>Change History</span>
              </button>
              <button className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700">
                <span>Save All Changes</span>
              </button>
            </div>
          </div>
        </div>

        {/* Content */}
        <div className="flex h-[calc(100vh-89px)]">
          {/* Left Panel */}
          <div className="w-80 bg-white border-r p-6">
            <div className="mb-6">
              <h2 className="text-sm font-semibold text-gray-900 mb-1">Configuration</h2>
              <p className="text-sm text-gray-500">Manage system-wide settings</p>
            </div>

            <nav className="space-y-1">
              <Link to="/karnovate/settings/general" className="flex items-center gap-3 px-4 py-3 text-gray-700 hover:bg-gray-50 rounded-lg">
                <Settings className="w-5 h-5 text-gray-500" />
                <span>General Settings</span>
              </Link>

              <Link to="/karnovate/settings/email" className="flex items-center gap-3 px-4 py-3 text-gray-700 hover:bg-gray-50 rounded-lg">
                <Mail className="w-5 h-5 text-gray-500" />
                <span>Email Configuration</span>
              </Link>

              <Link to="/karnovate/settings/webhooks" className="flex items-center gap-3 px-4 py-3 bg-blue-50 text-blue-700 rounded-lg border-l-4 border-blue-600">
                <Webhook className="w-5 h-5 text-blue-600" />
                <span className="font-medium">Webhooks</span>
              </Link>

              <Link to="/karnovate/settings/api-keys" className="flex items-center gap-3 px-4 py-3 text-gray-700 hover:bg-gray-50 rounded-lg">
                <Key className="w-5 h-5 text-gray-500" />
                <span>API Keys</span>
              </Link>

              <Link to="/karnovate/settings/branding" className="flex items-center gap-3 px-4 py-3 text-gray-700 hover:bg-gray-50 rounded-lg">
                <Palette className="w-5 h-5 text-gray-500" />
                <span>Branding Settings</span>
              </Link>

              <Link to="/karnovate/settings/environment" className="flex items-center gap-3 px-4 py-3 text-gray-700 hover:bg-gray-50 rounded-lg">
                <Server className="w-5 h-5 text-gray-500" />
                <span>Environment</span>
              </Link>
            </nav>
          </div>

          {/* Right Panel */}
          <div className="flex-1 overflow-y-auto p-8">
            <div className="max-w-4xl">
              <div className="flex items-start justify-between mb-6">
                <div>
                  <h2 className="text-xl font-semibold text-gray-900">Webhook Configuration</h2>
                  <p className="text-sm text-gray-500 mt-1">Configure webhooks for real-time notifications</p>
                </div>
                <div className="text-right">
                  <p className="text-xs text-gray-500">Last updated: Dec 28, 2024 at 3:42 PM</p>
                </div>
              </div>

              {/* Webhooks List */}
              <div className="space-y-4">
                {webhooks.map((webhook) => (
                  <div key={webhook.id} className="bg-white border border-gray-200 rounded-lg p-6">
                    <div className="flex items-start justify-between mb-4">
                      <div className="flex items-center gap-3">
                        <div className={`w-3 h-3 rounded-full ${webhook.status === "Active" ? "bg-green-500" : "bg-orange-500"}`}></div>
                        <div>
                          <h3 className="font-semibold text-gray-900">{webhook.name}</h3>
                          <span
                            className={`inline-block mt-1 px-2 py-0.5 text-xs rounded ${
                              webhook.status === "Active" ? "bg-green-100 text-green-700" : "bg-orange-100 text-orange-700"
                            }`}
                          >
                            {webhook.status}
                          </span>
                        </div>
                      </div>

                      <div className="flex items-center gap-2">
                        <button className="p-2 hover:bg-gray-100 rounded-lg">
                          <Edit className="w-4 h-4 text-gray-500" />
                        </button>
                        <button className="p-2 hover:bg-gray-100 rounded-lg">
                          <Trash2 className="w-4 h-4 text-gray-500" />
                        </button>
                      </div>
                    </div>

                    <div className="mb-4">
                      <p className="text-xs text-gray-500 mb-2">Endpoint URL</p>
                      <div className="bg-gray-50 px-4 py-3 rounded border border-gray-200 font-mono text-sm text-gray-900 break-all">
                        {webhook.endpoint}
                      </div>
                    </div>

                    <div className="mb-4">
                      <p className="text-xs text-gray-500 mb-2">Events</p>
                      <div className="flex items-center gap-2">
                        {webhook.events.map((event) => (
                          <span key={event} className="px-2 py-1 bg-blue-100 text-blue-700 text-xs rounded">
                            {event}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="flex items-center justify-between pt-4 border-t border-gray-100">
                      <div className="text-xs text-gray-500">
                        Last triggered: {webhook.lastTriggered}
                      </div>
                      <div className="flex items-center gap-4 text-xs">
                        <span className="text-green-600">Success Rate: {webhook.successRate}</span>
                        <span className="text-blue-600">Test: {webhook.testStatus}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
