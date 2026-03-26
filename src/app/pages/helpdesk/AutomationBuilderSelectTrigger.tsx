export function AutomationBuilderSelectTrigger() {
  const triggerCategories = [
    { icon: "🎫", title: "Ticket Events", triggers: ["Ticket Created", "Ticket Updated", "Status Changed", "Priority Changed"] },
    { icon: "⏰", title: "Time-Based Events", triggers: ["SLA Approaching", "SLA Breached", "No Response Time", "Scheduled Time"] },
    { icon: "👥", title: "Customer Events", triggers: ["Customer Reply", "VIP Customer Ticket", "Customer Satisfaction", "Customer Escalation"] },
    { icon: "🧑‍💼", title: "Agent Events", triggers: ["Agent Assigned", "Agent Reply", "Agent Workload", "Agent Goes Offline"] },
  ];

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold text-gray-900 mb-4">Automation Builder</h1>
      <nav className="flex items-center gap-2 text-sm text-gray-500 mb-6">
        <span className="text-blue-600">Home</span> / <span className="text-blue-600">Automation</span> / <span className="text-gray-900">Builder</span>
      </nav>

      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-8 mb-6">
        <div className="flex items-center gap-3 mb-6">
          <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">⚡</div>
          <div>
            <h2 className="text-xl font-bold text-gray-900">Select Trigger Event</h2>
            <p className="text-sm text-gray-600">Choose what event will start this automation rule</p>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-6">
          {triggerCategories.map((category, i) => (
            <div key={i} className="border border-gray-200 rounded-lg p-6">
              <div className="flex items-center gap-3 mb-4">
                <span className="text-3xl">{category.icon}</span>
                <h3 className="font-bold text-gray-900">{category.title}</h3>
              </div>
              <div className="space-y-2">
                {category.triggers.map((trigger, j) => (
                  <label key={j} className="flex items-center gap-3 p-3 border border-gray-200 rounded-lg hover:bg-gray-50 cursor-pointer">
                    <input type="radio" name="trigger" className="w-4 h-4 text-blue-600" />
                    <div>
                      <p className="font-medium text-gray-900 text-sm">{trigger}</p>
                      <p className="text-xs text-gray-500">When {trigger.toLowerCase()}</p>
                    </div>
                  </label>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="flex items-center justify-between">
        <button className="px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50">← Back to Rule Details</button>
        <button className="px-6 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600">Continue to Conditions →</button>
      </div>
    </div>
  );
}
