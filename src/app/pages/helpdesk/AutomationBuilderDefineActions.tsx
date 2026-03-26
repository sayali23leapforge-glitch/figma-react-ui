import { Plus, ArrowLeft, Save, Eye, Trash2 } from "lucide-react";

export function AutomationBuilderDefineActions() {
  const quickTemplates = [
    {
      icon: "⚠️",
      title: "Escalate High Priority",
      description: "Set priority to urgent, assign to team lead, notify manager",
      color: "bg-red-50 border-red-200",
    },
    {
      icon: "👔",
      title: "VIP Treatment",
      description: "Assign to senior agent, add VIP tag, send priority email",
      color: "bg-purple-50 border-purple-200",
    },
    {
      icon: "✉️",
      title: "Auto Acknowledge",
      description: "Send confirmation email, set status to in progress",
      color: "bg-blue-50 border-blue-200",
    },
    {
      icon: "👥",
      title: "Round Robin Assign",
      description: "Assign to next available agent using round robin",
      color: "bg-green-50 border-green-200",
    },
    {
      icon: "🏷️",
      title: "Categorize & Tag",
      description: "Set department, add relevant tags, assign category",
      color: "bg-orange-50 border-orange-200",
    },
    {
      icon: "🌙",
      title: "After Hours",
      description: "Set low priority, send auto-response, queue for morning",
      color: "bg-yellow-50 border-yellow-200",
    },
  ];

  return (
    <div className="p-6">
      {/* Progress Steps */}
      <div className="flex items-center gap-3 mb-6">
        <div className="flex items-center gap-2 px-4 py-2 bg-green-100 text-green-700 rounded-full">
          <span className="w-6 h-6 bg-green-500 text-white rounded-full flex items-center justify-center text-sm font-bold">✓</span>
          <span className="font-medium">Create Rule</span>
        </div>
        <div className="flex items-center gap-2 px-4 py-2 bg-green-100 text-green-700 rounded-full">
          <span className="w-6 h-6 bg-green-500 text-white rounded-full flex items-center justify-center text-sm font-bold">✓</span>
          <span className="font-medium">Select Trigger</span>
        </div>
        <div className="flex items-center gap-2 px-4 py-2 bg-green-100 text-green-700 rounded-full">
          <span className="w-6 h-6 bg-green-500 text-white rounded-full flex items-center justify-center text-sm font-bold">✓</span>
          <span className="font-medium">Add Conditions</span>
        </div>
        <div className="flex items-center gap-2 px-4 py-2 bg-blue-500 text-white rounded-full">
          <span className="w-6 h-6 bg-white text-blue-500 rounded-full flex items-center justify-center text-sm font-bold">4</span>
          <span className="font-medium">Define Actions</span>
        </div>
        <div className="flex items-center gap-2 px-4 py-2 bg-gray-200 text-gray-600 rounded-full">
          <span className="w-6 h-6 bg-gray-400 text-white rounded-full flex items-center justify-center text-sm font-bold">5</span>
          <span className="font-medium">Preview Execution</span>
        </div>
        <div className="flex items-center gap-2 px-4 py-2 bg-gray-200 text-gray-600 rounded-full">
          <span className="w-6 h-6 bg-gray-400 text-white rounded-full flex items-center justify-center text-sm font-bold">6</span>
          <span className="font-medium">Activate</span>
        </div>
      </div>

      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Automation Builder</h1>
          <nav className="flex items-center gap-2 text-sm text-gray-500 mt-2">
            <span>Home</span>
            <span>/</span>
            <span>Automation</span>
            <span>/</span>
            <span className="text-gray-900">Builder</span>
          </nav>
        </div>
        <button className="px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600">
          Save Rule
        </button>
      </div>

      {/* Rule Summary */}
      <div className="bg-blue-50 border border-blue-200 rounded-xl p-6 mb-8">
        <div className="flex items-start gap-4">
          <div className="w-12 h-12 bg-blue-500 rounded-lg flex items-center justify-center text-white text-2xl">
            ⚡
          </div>
          <div className="flex-1">
            <div className="flex items-center justify-between mb-2">
              <h2 className="text-lg font-bold text-gray-900">Rule Summary</h2>
              <button className="text-blue-600 text-sm font-medium hover:underline flex items-center gap-1">
                ✏️ Review
              </button>
            </div>
            <p className="text-gray-700 mb-3">
              Trigger: <span className="px-2 py-0.5 bg-blue-100 text-blue-700 rounded text-sm font-medium">Ticket Created</span> | Conditions: 2 added
            </p>
            <div className="bg-white rounded-lg p-3 border border-blue-200">
              <p className="text-sm">
                <span className="font-medium">IF</span>{" "}
                <span className="px-2 py-0.5 bg-gray-100 rounded text-sm">Ticket Created</span>{" "}
                <span className="font-medium">AND</span>{" "}
                Customer Type is VIP{" "}
                <span className="font-medium">AND</span>{" "}
                Priority is High
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Main Content */}
        <div className="lg:col-span-2">
          {/* Define Actions */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 bg-green-500 rounded-lg flex items-center justify-center text-white">
                ▶
              </div>
              <div>
                <h2 className="text-lg font-bold text-gray-900">Define Actions</h2>
                <p className="text-sm text-gray-600">Set what happens when the conditions are met</p>
              </div>
            </div>

            <div className="space-y-6">
              {/* Action 1 */}
              <div>
                <div className="flex items-center justify-between mb-3">
                  <p className="font-medium text-gray-900">Action 1</p>
                  <button className="text-red-500 hover:text-red-600">
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-sm text-gray-600 mb-1">Action Type</label>
                    <select className="w-full px-3 py-2 border border-gray-300 rounded-lg">
                      <option>Select action...</option>
                      <option>Assign Agent</option>
                      <option>Send Email</option>
                      <option>Update Status</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm text-gray-600 mb-1">Value</label>
                    <input
                      type="text"
                      placeholder="Enter value..."
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg"
                    />
                  </div>
                </div>
              </div>

              {/* Action 2 */}
              <div>
                <div className="flex items-center justify-between mb-3">
                  <p className="font-medium text-gray-900">Action 2</p>
                  <button className="text-red-500 hover:text-red-600">
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <input
                      type="text"
                      value="Assign Agent"
                      readOnly
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg bg-gray-50"
                    />
                  </div>
                  <div>
                    <input
                      type="text"
                      value="Senior Support Agent"
                      readOnly
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg bg-gray-50"
                    />
                  </div>
                </div>
              </div>

              {/* Action 3 */}
              <div>
                <div className="flex items-center justify-between mb-3">
                  <p className="font-medium text-gray-900">Action 3</p>
                  <button className="text-red-500 hover:text-red-600">
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <input
                      type="text"
                      value="Send Email"
                      readOnly
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg bg-gray-50"
                    />
                  </div>
                  <div>
                    <input
                      type="text"
                      value="VIP Customer Notification"
                      readOnly
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg bg-gray-50"
                    />
                  </div>
                </div>
              </div>

              <button className="w-full px-4 py-3 border-2 border-dashed border-gray-300 rounded-lg text-gray-600 hover:border-blue-500 hover:text-blue-600 flex items-center justify-center gap-2">
                <Plus className="w-4 h-4" />
                Add Another Action
              </button>
            </div>
          </div>

          {/* Action Preview */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 mt-6">
            <h3 className="font-bold text-gray-900 mb-4">Action Preview</h3>
            <div className="bg-gray-50 rounded-lg p-4 border border-gray-200">
              <p className="text-sm text-gray-600 mb-3 font-medium">THEN perform these actions:</p>
              <div className="space-y-2">
                <div className="flex items-start gap-2">
                  <span className="text-blue-600">→</span>
                  <p className="text-sm">
                    <span className="font-medium">Assign Agent</span> to Senior Support Agent
                  </p>
                </div>
                <div className="flex items-start gap-2">
                  <span className="text-blue-600">→</span>
                  <p className="text-sm">
                    <span className="font-medium">Send Email</span> to VIP Customer Notification
                  </p>
                </div>
              </div>
              <p className="text-xs text-gray-500 mt-4 italic">
                Add actions above to see what will happen when the rule triggers
              </p>
            </div>
          </div>
        </div>

        {/* Sidebar */}
        <div>
          {/* Quick Templates */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <h3 className="font-bold text-gray-900 mb-4">Quick Action Templates</h3>
            <div className="space-y-3">
              {quickTemplates.map((template) => (
                <div
                  key={template.title}
                  className={`${template.color} border rounded-lg p-4 cursor-pointer hover:shadow-md transition-shadow`}
                >
                  <div className="flex items-start gap-3">
                    <span className="text-2xl">{template.icon}</span>
                    <div>
                      <p className="font-medium text-gray-900 text-sm mb-1">{template.title}</p>
                      <p className="text-xs text-gray-600">{template.description}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Navigation */}
      <div className="flex items-center justify-between mt-8">
        <button className="px-6 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 flex items-center gap-2">
          <ArrowLeft className="w-4 h-4" />
          Back to Conditions
        </button>
        <div className="flex gap-3">
          <button className="px-6 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 flex items-center gap-2">
            <Save className="w-4 h-4" />
            Save Draft
          </button>
          <button className="px-6 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 flex items-center gap-2">
            Continue to Preview
            <span>→</span>
          </button>
        </div>
      </div>
    </div>
  );
}
