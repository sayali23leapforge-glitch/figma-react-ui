import { Check, FileText, Bell, Zap, MessageCircle } from "lucide-react";

export function AutomationBuilderCreate() {
  const quickTemplates = [
    {
      name: "Auto-Assign High Priority",
      description: "Automatically assign high priority tickets to senior agents",
      category: "Popular",
      categoryColor: "bg-blue-100 text-blue-700",
      icon: "⚡",
    },
    {
      name: "SLA Reminder",
      description: "Send notifications before SLA deadlines",
      category: "Recommended",
      categoryColor: "bg-green-100 text-green-700",
      icon: "🔔",
    },
    {
      name: "VIP Customer Priority",
      description: "Prioritize and fast track requests from VIP customers",
      category: "New",
      categoryColor: "bg-orange-100 text-orange-700",
      icon: "⭐",
    },
  ];

  return (
    <div className="p-6">
      <div className="mb-6">
        <h1 className="text-3xl font-bold text-gray-900">Automation Builder</h1>
        <nav className="flex items-center gap-2 text-sm text-gray-500 mt-2">
          <span className="text-blue-600">Home</span>
          <span>/</span>
          <span className="text-blue-600">Automation</span>
          <span>/</span>
          <span className="text-gray-900">Builder</span>
        </nav>
      </div>

      {/* Progress Steps */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 mb-8">
        <div className="flex items-center justify-between mb-2">
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-blue-500 rounded-full flex items-center justify-center text-white font-medium">
                1
              </div>
              <span className="font-medium text-blue-600">Create Rule</span>
            </div>
            <div className="w-16 h-px bg-gray-300"></div>
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-gray-200 rounded-full flex items-center justify-center text-gray-500 font-medium">
                2
              </div>
              <span className="text-gray-500">Select Trigger</span>
            </div>
            <div className="w-16 h-px bg-gray-300"></div>
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-gray-200 rounded-full flex items-center justify-center text-gray-500 font-medium">
                3
              </div>
              <span className="text-gray-500">Add Conditions</span>
            </div>
            <div className="w-16 h-px bg-gray-300"></div>
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-gray-200 rounded-full flex items-center justify-center text-gray-500 font-medium">
                4
              </div>
              <span className="text-gray-500">Define Actions</span>
            </div>
            <div className="w-16 h-px bg-gray-300"></div>
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-gray-200 rounded-full flex items-center justify-center text-gray-500 font-medium">
                5
              </div>
              <span className="text-gray-500">Preview Execute</span>
            </div>
          </div>
          <button className="px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600">Save Rule</button>
        </div>
      </div>

      <div className="grid grid-cols-3 gap-6">
        {/* Main Content */}
        <div className="col-span-2 space-y-6">
          {/* Omnichannel Flow */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center">
                <MessageCircle className="w-6 h-6 text-purple-600" />
              </div>
              <div>
                <h2 className="font-bold text-gray-900">Omnichannel Flow</h2>
                <p className="text-sm text-gray-600">Unified inbox routing for email, chat, and social messages</p>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4 mb-6">
              <div className="bg-blue-50 border border-blue-200 rounded-xl p-4">
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-10 h-10 bg-blue-500 rounded-lg flex items-center justify-center text-white">
                    📥
                  </div>
                  <div className="flex-1">
                    <h3 className="font-bold text-gray-900">Unified Inbox</h3>
                    <p className="text-sm text-gray-600">Central hub for all incoming messages</p>
                  </div>
                </div>
                <div className="text-center text-2xl mb-2">→</div>
              </div>

              <div className="space-y-3">
                <div className="bg-green-50 border border-green-200 rounded-lg p-3">
                  <div className="flex items-center gap-2">
                    <div className="w-8 h-8 bg-green-500 rounded-lg flex items-center justify-center text-white">
                      ✉️
                    </div>
                    <div>
                      <p className="font-medium text-gray-900 text-sm">Receive Email</p>
                      <p className="text-xs text-gray-600">via SMTP</p>
                    </div>
                  </div>
                </div>

                <div className="bg-blue-50 border border-blue-200 rounded-lg p-3">
                  <div className="flex items-center gap-2">
                    <div className="w-8 h-8 bg-blue-500 rounded-lg flex items-center justify-center text-white">
                      💬
                    </div>
                    <div>
                      <p className="font-medium text-gray-900 text-sm">Chat Message</p>
                      <p className="text-xs text-gray-600">Instagram, Whatsapp, Facebook</p>
                    </div>
                  </div>
                </div>

                <div className="bg-purple-50 border border-purple-200 rounded-lg p-3">
                  <div className="flex items-center gap-2">
                    <div className="w-8 h-8 bg-purple-500 rounded-lg flex items-center justify-center text-white">
                      📱
                    </div>
                    <div>
                      <p className="font-medium text-gray-900 text-sm">Social Message</p>
                      <p className="text-xs text-gray-600">Instagram, Twitter, Facebook</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
              <h4 className="font-bold text-gray-900 mb-3 flex items-center gap-2">
                <Zap className="w-5 h-5 text-yellow-600" />
                Smart Routing Features
              </h4>
              <ul className="space-y-2 text-sm text-gray-700">
                <li className="flex items-start gap-2">
                  <span className="text-green-600 mt-0.5">✓</span>
                  Auto-detect message source and priority
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-green-600 mt-0.5">✓</span>
                  Route based on customer tier and history
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-green-600 mt-0.5">✓</span>
                  Maintain conversation context across channels
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-green-600 mt-0.5">✓</span>
                  Unified response templates for all platforms
                </li>
              </ul>
            </div>
          </div>

          {/* Create New Automation Rule */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <div className="flex items-center gap-2 mb-6">
              <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
                +
              </div>
              <h2 className="font-bold text-gray-900">Create New Automation Rule</h2>
            </div>
            <p className="text-sm text-gray-600 mb-6">Set up basic information for your automation rule</p>

            <div className="space-y-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Rule Name <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  placeholder="Enter a descriptive name for your rule"
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
                <p className="text-xs text-gray-500 mt-1">Choose a clear name that describes what this rule does</p>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Description</label>
                <textarea
                  placeholder="Describe what this automation rule will do and when it should trigger"
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  rows={3}
                />
                <p className="text-xs text-gray-500 mt-1">Optional: Provide additional details about the rule's purpose</p>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-3">
                  Rule Type <span className="text-red-500">*</span>
                </label>
                <div className="grid grid-cols-2 gap-4">
                  <label className="flex items-start gap-3 p-4 border-2 border-blue-500 bg-blue-50 rounded-lg cursor-pointer">
                    <input type="radio" name="ruleType" className="mt-1" defaultChecked />
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-1">
                        <FileText className="w-5 h-5 text-blue-600" />
                        <span className="font-medium text-gray-900">Ticket Automation</span>
                      </div>
                      <p className="text-sm text-gray-600">Automate ticket assignment, priority changes, and status updates</p>
                    </div>
                  </label>

                  <label className="flex items-start gap-3 p-4 border-2 border-gray-200 rounded-lg cursor-pointer hover:border-gray-300">
                    <input type="radio" name="ruleType" className="mt-1" />
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-1">
                        <Bell className="w-5 h-5 text-purple-600" />
                        <span className="font-medium text-gray-900">Notification Automation</span>
                      </div>
                      <p className="text-sm text-gray-600">Send automated alerts, SMS, or in-app notifications</p>
                    </div>
                  </label>

                  <label className="flex items-start gap-3 p-4 border-2 border-gray-200 rounded-lg cursor-pointer hover:border-gray-300">
                    <input type="radio" name="ruleType" className="mt-1" />
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-1">
                        <span className="text-lg">⚠️</span>
                        <span className="font-medium text-gray-900">Escalation Automation</span>
                      </div>
                      <p className="text-sm text-gray-600">Automatically escalate tickets based on time or conditions</p>
                    </div>
                  </label>

                  <label className="flex items-start gap-3 p-4 border-2 border-gray-200 rounded-lg cursor-pointer hover:border-gray-300">
                    <input type="radio" name="ruleType" className="mt-1" />
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-1">
                        <Check className="w-5 h-5 text-green-600" />
                        <span className="font-medium text-gray-900">Workflow Automation</span>
                      </div>
                      <p className="text-sm text-gray-600">Create complex multi-step workflows and processes</p>
                    </div>
                  </label>
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Priority Level <span className="text-red-500">*</span>
                </label>
                <select className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent">
                  <option>Select priority level</option>
                  <option>High - Execute first when multiple rules are triggered</option>
                  <option>Medium - Standard priority</option>
                  <option>Low - Execute last</option>
                </select>
                <p className="text-xs text-gray-500 mt-1">Higher priority rules execute first when multiple rules are triggered</p>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-3">Initial Status</label>
                <div className="flex gap-4">
                  <label className="flex items-center gap-2">
                    <input type="radio" name="status" className="text-blue-600" />
                    <span className="text-sm text-gray-700">📝 Draft</span>
                  </label>
                  <label className="flex items-center gap-2">
                    <input type="radio" name="status" defaultChecked className="text-blue-600" />
                    <span className="text-sm text-gray-700">✅ Active</span>
                  </label>
                </div>
                <p className="text-xs text-gray-500 mt-1">You can activate the rule later after configuring all settings</p>
              </div>
            </div>
          </div>
        </div>

        {/* Right Sidebar */}
        <div className="space-y-6">
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <h3 className="font-bold text-gray-900 mb-4">Quick Start Templates</h3>
            <p className="text-sm text-gray-600 mb-4">Choose from pre-built templates to get started faster</p>

            <div className="space-y-3">
              {quickTemplates.map((template, i) => (
                <button
                  key={i}
                  className="w-full text-left p-4 bg-gray-50 border border-gray-200 rounded-lg hover:border-blue-500 hover:bg-blue-50 transition-colors"
                >
                  <div className="flex items-start gap-3">
                    <div className="w-10 h-10 bg-white rounded-lg flex items-center justify-center text-xl flex-shrink-0">
                      {template.icon}
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-1">
                        <span className="font-medium text-gray-900 text-sm">{template.name}</span>
                        <span className={`px-2 py-0.5 rounded text-xs font-medium ${template.categoryColor}`}>
                          {template.category}
                        </span>
                      </div>
                      <p className="text-xs text-gray-600">{template.description}</p>
                    </div>
                  </div>
                  <button className="w-full mt-3 px-3 py-1 bg-blue-500 text-white rounded text-xs hover:bg-blue-600">
                    Use Template
                  </button>
                </button>
              ))}
            </div>

            <button className="w-full mt-4 px-4 py-2 border border-blue-500 text-blue-600 rounded-lg hover:bg-blue-50 text-sm font-medium">
              View All Templates
            </button>
          </div>

          <div className="bg-blue-50 border border-blue-200 rounded-xl p-6">
            <h3 className="font-bold text-gray-900 mb-3">💡 Pro Tip</h3>
            <p className="text-sm text-gray-700 mb-3">
              Start with a template and customize it to your needs. This is faster than building from scratch.
            </p>
            <p className="text-sm text-gray-700">
              Test your automation with draft mode before activating to ensure it works as expected.
            </p>
          </div>
        </div>
      </div>

      {/* Bottom Actions */}
      <div className="flex items-center justify-between mt-6 pt-6 border-t border-gray-200">
        <button className="px-4 py-2 text-gray-700 hover:bg-gray-100 rounded-lg flex items-center gap-2">
          ✕ Cancel
        </button>
        <div className="flex gap-3">
          <button className="px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50">
            💾 Save Draft
          </button>
          <button className="px-6 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 flex items-center gap-2">
            Continue to Triggers →
          </button>
        </div>
      </div>
    </div>
  );
}
