import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";

export function WarningThresholdConfiguration() {
  const performanceData = [
    { threshold: 50, escalations: 180, false: 120, actual: 95 },
    { threshold: 60, escalations: 145, false: 78, actual: 80 },
    { threshold: 70, escalations: 110, false: 55, actual: 65 },
    { threshold: 80, escalations: 75, false: 42, actual: 50 },
    { threshold: 90, escalations: 50, false: 38, actual: 42 },
  ];

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold text-gray-900 mb-6">Warning Threshold Configuration</h1>

      <div className="grid grid-cols-3 gap-6 mb-6">
        <div className="bg-yellow-50 rounded-xl p-6 border-2 border-yellow-200">
          <div className="flex items-center justify-between mb-2">
            <div className="w-12 h-12 bg-yellow-500 rounded-lg flex items-center justify-center text-white text-xl">⚠️</div>
            <span className="px-3 py-1 bg-yellow-500 text-white rounded font-medium text-sm">ACTIVE</span>
          </div>
          <p className="text-4xl font-bold text-gray-900 mb-1">80%</p>
          <p className="text-sm font-medium text-gray-900">Current Warning Threshold</p>
          <p className="text-xs text-gray-600">Triggers when 80% of SLA time consumed</p>
        </div>

        <div className="bg-orange-50 rounded-xl p-6 border border-gray-200">
          <div className="w-12 h-12 bg-orange-100 rounded-lg flex items-center justify-center text-orange-600 text-xl mb-2">🔄</div>
          <p className="text-4xl font-bold text-gray-900 mb-1">8</p>
          <p className="text-sm font-medium text-gray-900">Tickets in Warning Zone</p>
          <p className="text-xs text-gray-600">Currently exceeding threshold</p>
        </div>

        <div className="bg-blue-50 rounded-xl p-6 border border-gray-200">
          <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center text-blue-600 text-xl mb-2">📊</div>
          <p className="text-4xl font-bold text-gray-900 mb-1">92%</p>
          <p className="text-sm font-medium text-gray-900">Threshold Accuracy</p>
          <p className="text-xs text-gray-600">Predictive escalations this month</p>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-6 mb-6">
        <div className="bg-white rounded-xl shadow-sm border p-6">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-12 h-12 bg-yellow-100 rounded-lg flex items-center justify-center text-yellow-600 text-xl">⚙️</div>
            <div>
              <h2 className="text-lg font-bold text-gray-900">Threshold Configuration</h2>
              <p className="text-sm text-gray-600">Adjust warning threshold percentage</p>
            </div>
          </div>

          <div className="mb-6">
            <label className="block text-sm font-medium text-gray-700 mb-4">Warning Threshold Level</label>
            <div className="relative">
              <input type="range" min="30" max="95" defaultValue="80" className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer" style={{ accentColor: "#f59e0b" }} />
              <div className="flex justify-between text-xs text-gray-600 mt-2">
                <span>30%</span>
                <span>50%</span>
                <span>70%</span>
                <span>80%</span>
                <span>90%</span>
                <span>95%</span>
              </div>
            </div>
            <div className="text-center mt-4">
              <span className="text-5xl font-bold text-yellow-600">80%</span>
              <p className="text-sm text-gray-600 mt-2">Standard</p>
            </div>
          </div>

          <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-4">
            <p className="font-medium text-blue-900 text-sm mb-2">💡 Recommended: 75-85%</p>
            <p className="text-sm text-gray-700">Optimal balance between early warning and alert fatigue</p>
          </div>

          <div className="grid grid-cols-2 gap-3 mb-4">
            <div className="bg-gray-50 rounded-lg p-3 text-center">
              <p className="text-2xl font-bold text-gray-900">70%</p>
              <p className="text-xs text-gray-600">Conservative</p>
            </div>
            <div className="bg-yellow-500 text-white rounded-lg p-3 text-center">
              <p className="text-2xl font-bold">80%</p>
              <p className="text-xs">Standard</p>
            </div>
            <div className="bg-gray-50 rounded-lg p-3 text-center">
              <p className="text-2xl font-bold text-gray-900">85%</p>
              <p className="text-xs text-gray-600">Moderate</p>
            </div>
            <div className="bg-gray-50 rounded-lg p-3 text-center">
              <p className="text-2xl font-bold text-gray-900">90%</p>
              <p className="text-xs text-gray-600">Aggressive</p>
            </div>
          </div>

          <div className="flex gap-2">
            <button className="flex-1 px-4 py-2 bg-yellow-500 text-white rounded-lg hover:bg-yellow-600 font-medium">💾 Apply Changes</button>
            <button className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50">🔄 Reset</button>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm border p-6">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center text-purple-600 text-xl">🎯</div>
            <div>
              <h2 className="text-lg font-bold text-gray-900">Priority-Based Thresholds</h2>
              <p className="text-sm text-gray-600">Custom thresholds per priority level</p>
            </div>
          </div>

          <div className="space-y-4">
            {[
              { priority: "Critical Priority", threshold: 70, color: "bg-red-500", label: "SLA at time" },
              { priority: "High Priority", threshold: 75, color: "bg-orange-500", label: "SLA at time" },
              { priority: "Medium Priority", threshold: 80, color: "bg-blue-500", label: "SLA at time" },
              { priority: "Low Priority", threshold: 85, color: "bg-green-500", label: "20% buffer" },
            ].map((item, i) => (
              <div key={i} className={`rounded-lg p-4 ${i === 0 ? "bg-red-50 border border-red-200" : i === 1 ? "bg-orange-50 border border-orange-200" : i === 2 ? "bg-blue-50 border border-blue-200" : "bg-green-50 border border-green-200"}`}>
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center gap-2">
                    <div className={`w-3 h-3 rounded-full ${item.color}`}></div>
                    <span className="font-medium text-gray-900 text-sm">{item.priority}</span>
                  </div>
                  <span className="text-2xl font-bold text-gray-900">{item.threshold}%</span>
                </div>
                <p className="text-xs text-gray-600 mb-2">{item.label}</p>
                <div className="relative">
                  <input type="range" min="50" max="90" defaultValue={item.threshold} className="w-full h-1.5 bg-gray-200 rounded-lg appearance-none cursor-pointer" />
                  <div className="flex justify-between text-xs text-gray-500 mt-1">
                    <span>50%</span>
                    <span>70%</span>
                    <span>90%</span>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <button className="w-full mt-4 px-4 py-2 bg-purple-500 text-white rounded-lg hover:bg-purple-600 font-medium">💾 Save Priority Thresholds</button>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-6">
        <div className="bg-white rounded-xl shadow-sm border p-6">
          <h3 className="font-bold text-gray-900 mb-4">Threshold Impact Analysis</h3>
          <p className="text-sm text-gray-600 mb-4">Historical performance by threshold level</p>
          <ResponsiveContainer width="100%" height={200}>
            <LineChart data={performanceData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
              <XAxis dataKey="threshold" stroke="#666" style={{ fontSize: "12px" }} />
              <YAxis stroke="#666" style={{ fontSize: "12px" }} />
              <Tooltip />
              <Line type="monotone" dataKey="escalations" stroke="#10b981" strokeWidth={2} name="Escalations Prevented" />
              <Line type="monotone" dataKey="false" stroke="#ef4444" strokeWidth={2} name="False Positives" />
              <Line type="monotone" dataKey="actual" stroke="#f59e0b" strokeWidth={2} name="Actual Escalations" />
            </LineChart>
          </ResponsiveContainer>
        </div>

        <div className="bg-white rounded-xl shadow-sm border p-6">
          <div className="grid grid-cols-2 gap-4 mb-4">
            <div className="bg-yellow-50 rounded-lg p-4">
              <p className="text-sm text-gray-600 mb-1">⚠️ Warnings Triggered</p>
              <p className="text-3xl font-bold text-gray-900">247</p>
            </div>
            <div className="bg-green-50 rounded-lg p-4">
              <p className="text-sm text-gray-600 mb-1">✅ Resolved Before Escalation</p>
              <p className="text-3xl font-bold text-gray-900">228</p>
            </div>
            <div className="bg-red-50 rounded-lg p-4">
              <p className="text-sm text-gray-600 mb-1">🔺 Escalated Anyway</p>
              <p className="text-3xl font-bold text-gray-900">19</p>
            </div>
            <div className="bg-green-500 rounded-lg p-4 text-white">
              <p className="text-sm mb-1">Success Rate</p>
              <p className="text-3xl font-bold">92.3%</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
