export function AutomationFlowBuilder() {
  const flowSteps = [
    { type: "trigger", icon: "⚡", title: "Trigger", desc: "User Registration", color: "bg-blue-500" },
    { type: "condition", icon: "❓", title: "Condition", desc: "Department = Engineering", color: "bg-purple-500" },
    { type: "action", icon: "✉️", title: "Action", desc: "Send Welcome Email", color: "bg-green-500" },
    { type: "action", icon: "👥", title: "Action", desc: "Assign to Team", color: "bg-green-500" },
  ];

  return (
    <div className="p-6">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Automation Flow Builder</h1>
          <nav className="flex items-center gap-2 text-sm text-gray-500 mt-1">
            <span className="text-blue-600">Home</span> / <span className="text-blue-600">Automation</span> / <span className="text-gray-900">Flow Builder</span>
          </nav>
        </div>
        <div className="flex gap-2">
          <button className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50">Cancel</button>
          <button className="px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600">Save Flow</button>
        </div>
      </div>

      <div className="grid grid-cols-4 gap-6">
        {/* Flow Canvas */}
        <div className="col-span-3 bg-white rounded-xl shadow-sm border p-6">
          <div className="flex items-center justify-between mb-6">
            <h2 className="font-bold text-gray-900">Automation Flow</h2>
            <div className="flex gap-2">
              <button className="px-3 py-1 border rounded text-sm">↻ Reset</button>
              <button className="px-3 py-1 border rounded text-sm">👁️ Preview</button>
            </div>
          </div>

          <div className="space-y-4">
            {flowSteps.map((step, i) => (
              <div key={i}>
                <div className="flex items-center gap-4">
                  <div className={`${step.color} text-white rounded-xl p-4 flex-1`}>
                    <div className="flex items-center gap-3">
                      <span className="text-3xl">{step.icon}</span>
                      <div>
                        <p className="font-bold text-sm">{step.type.toUpperCase()}</p>
                        <p className="text-lg font-bold">{step.title}</p>
                        <p className="text-sm opacity-90">{step.desc}</p>
                      </div>
                    </div>
                  </div>
                  <button className="text-gray-400 hover:text-gray-600">⋯</button>
                </div>
                {i < flowSteps.length - 1 && (
                  <div className="flex justify-center my-3">
                    <div className="text-gray-400 text-2xl">↓</div>
                  </div>
                )}
              </div>
            ))}
          </div>

          <button className="w-full mt-6 px-4 py-3 border-2 border-dashed border-gray-300 rounded-lg text-gray-600 hover:bg-gray-50">
            + Add Step
          </button>
        </div>

        {/* Toolbox */}
        <div className="bg-white rounded-xl shadow-sm border p-6">
          <h3 className="font-bold text-gray-900 mb-4">Toolbox</h3>
          <div className="space-y-2">
            {[
              { icon: "⚡", label: "Trigger", color: "bg-blue-100" },
              { icon: "❓", label: "Condition", color: "bg-purple-100" },
              { icon: "✉️", label: "Send Email", color: "bg-green-100" },
              { icon: "👥", label: "Assign Role", color: "bg-orange-100" },
            ].map((tool, i) => (
              <button key={i} className={`w-full ${tool.color} rounded-lg p-3 text-left hover:shadow-md transition-shadow`}>
                <div className="flex items-center gap-2">
                  <span className="text-xl">{tool.icon}</span>
                  <span className="font-medium text-gray-900">{tool.label}</span>
                </div>
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
