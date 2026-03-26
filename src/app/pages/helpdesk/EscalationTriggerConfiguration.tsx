export function EscalationTriggerConfiguration() {
  const triggerConditions = [
    { label: "SLA Breach Trigger", desc: "Automatically escalate when SLA expires (100%)", enabled: true, badge: "ACTIVE", badgeColor: "bg-red-100 text-red-700", details: "Time Remaining Check: 0 minutes (Escalate every 2x interval)" },
    { label: "Manual Escalation", desc: "Allow agents to manually trigger escalation", enabled: true, badge: "24 manual daily", badgeColor: "bg-orange-100 text-orange-700", details: "Require ticket resolution: 2.1m Average breach" },
    { label: "Customer Escalation", desc: "Customer requests supervisor or manager", enabled: true, badge: "", badgeColor: "", details: "Trigger Keywords: Words: \"escalate\", \"manager\", \"complaint\"" },
    { label: "Multiple Contact Attempts", desc: "Escalate after multiple failed contact attempts", enabled: false, badge: "", badgeColor: "", details: "Attempts before escalation: 3 attempts" },
  ];

  const escalationFlow = [
    { level: 1, role: "Team Lead", icon: "👤", name: "Sarah Johnson", status: "Available", statusBadge: "bg-green-100 text-green-700", sla: "First level escalation", time: "Respond in SLA: 45 minutes", color: "bg-blue-100", iconColor: "text-blue-600" },
    { level: 2, role: "Department Manager", icon: "👤", name: "Michael Chen", status: "Busy", statusBadge: "bg-orange-100 text-orange-700", sla: "Second level escalation", time: "Respond in SLA: 30 minutes", color: "bg-orange-100", iconColor: "text-orange-600" },
    { level: 3, role: "Director", icon: "👤", name: "David Rodriguez", status: "Available", statusBadge: "bg-green-100 text-green-700", sla: "Final escalation level", time: "Respond in SLA: 1 hour", color: "bg-red-100", iconColor: "text-red-600" },
  ];

  const activeEscalations = [
    { id: "Firewall Processing Error", level: "Level 2", progress: "Not escalating", timeLeft: "Not escalating", progressBar: 100, color: "bg-red-500" },
    { id: "Login Issues", level: "Level 1", progress: "Response in next level", timeLeft: "SLA: 45m", progressBar: 95, color: "bg-orange-500" },
    { id: "Account Access Request", level: "Level 1", progress: "Progress to next level", timeLeft: "Account", progressBar: 75, color: "bg-yellow-500" },
  ];

  const recentActivity = [
    { icon: "🔺", title: "Ticket #203 escalated to Level 2", desc: "SLA breach - Auto escalation triggered", time: "1hr ago" },
    { icon: "⚠️", title: "Ticket #456 escalated to Level 1", desc: "Manual escalation by agent Ann Morgan", time: "5hr ago" },
    { icon: "🔻", title: "Ticket #078 escalated to Level 1", desc: "Customer requested higher level", time: "9hr ago" },
    { icon: "⚠️", title: "Ticket #012 resolved at Level 1", desc: "Team Lead - John Hamilton", time: "16hr ago" },
    { icon: "⚠️", title: "Ticket #089 escalated to Level 2", desc: "Level 1 SLA breach - John Hamilton", time: "18hr ago" },
  ];

  return (
    <div className="p-6">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Escalation Trigger Configuration</h1>
          <nav className="flex items-center gap-2 text-sm text-gray-500 mt-1">
            <span className="text-blue-600">Home</span>
            <span>/</span>
            <span className="text-blue-600">SLA Management</span>
            <span>/</span>
            <span className="text-gray-900">Escalation Trigger</span>
          </nav>
        </div>
        <button className="px-4 py-2 bg-orange-500 text-white rounded-lg hover:bg-orange-600">+ New Trigger</button>
      </div>

      {/* Top Stats */}
      <div className="grid grid-cols-3 gap-6 mb-6">
        <div className="bg-red-50 rounded-xl p-6 border-2 border-red-200">
          <div className="flex items-center justify-between mb-3">
            <div className="w-12 h-12 bg-red-500 rounded-lg flex items-center justify-center text-white text-xl">⚠️</div>
            <span className="px-3 py-1 bg-red-500 text-white rounded font-medium text-sm">CRITICAL</span>
          </div>
          <p className="text-4xl font-bold text-gray-900 mb-1">100%</p>
          <p className="text-sm font-medium text-gray-900 mb-1">SLA Breach Threshold</p>
          <p className="text-xs text-gray-600">Automatic escalation when SLA expires</p>
        </div>

        <div className="bg-orange-50 rounded-xl p-6 border border-gray-200">
          <div className="flex items-center justify-between mb-3">
            <div className="w-12 h-12 bg-orange-100 rounded-lg flex items-center justify-center text-orange-600 text-xl">⚡</div>
          </div>
          <p className="text-4xl font-bold text-gray-900 mb-1">3</p>
          <p className="text-sm font-medium text-gray-900 mb-1">Active Escalations</p>
          <p className="text-xs text-gray-600">Tickets currently being escalated</p>
        </div>

        <div className="bg-blue-50 rounded-xl p-6 border border-gray-200">
          <div className="flex items-center justify-between mb-3">
            <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center text-blue-600 text-xl">📊</div>
          </div>
          <p className="text-4xl font-bold text-gray-900 mb-1">4.2m</p>
          <p className="text-sm font-medium text-gray-900 mb-1">Avg Response Time</p>
          <p className="text-xs text-gray-600">Average time to escalation</p>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-6 mb-6">
        {/* Trigger Conditions */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-12 h-12 bg-red-100 rounded-lg flex items-center justify-center text-red-600 text-xl">⚠️</div>
            <div>
              <h2 className="text-lg font-bold text-gray-900">Trigger Conditions</h2>
              <p className="text-sm text-gray-600">Configure escalation criteria</p>
            </div>
          </div>

          <div className="space-y-4">
            {triggerConditions.map((condition, i) => (
              <div key={i} className={`p-4 rounded-lg border ${condition.enabled ? "bg-red-50 border-red-200" : "bg-gray-50 border-gray-200"}`}>
                <div className="flex items-start justify-between mb-2">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <span className="font-bold text-gray-900">{condition.label}</span>
                      {condition.badge && (
                        <span className={`px-2 py-0.5 rounded text-xs font-medium ${condition.badgeColor}`}>
                          {condition.badge}
                        </span>
                      )}
                    </div>
                    <p className="text-sm text-gray-600 mb-2">{condition.desc}</p>
                    <p className="text-xs text-gray-500">{condition.details}</p>
                  </div>
                  <label className="relative inline-flex items-center cursor-pointer ml-4">
                    <input type="checkbox" className="sr-only peer" defaultChecked={condition.enabled} />
                    <div className="w-11 h-6 bg-gray-200 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-orange-500"></div>
                  </label>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Escalation Flow */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center text-purple-600 text-xl">🔄</div>
            <div>
              <h2 className="text-lg font-bold text-gray-900">Escalation Flow</h2>
              <p className="text-sm text-gray-600">Define escalation hierarchy</p>
            </div>
          </div>

          <div className="space-y-3">
            {escalationFlow.map((level, i) => (
              <div key={i}>
                <div className={`${level.color} rounded-lg p-4`}>
                  <div className="flex items-center gap-3 mb-3">
                    <div className={`w-10 h-10 ${level.color} rounded-full flex items-center justify-center font-bold ${level.iconColor} border-2 border-white`}>
                      {level.level}
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-1">
                        <span className="font-bold text-gray-900">{level.role}</span>
                        <span className="text-gray-600 text-sm">({level.sla})</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <span className="text-sm text-gray-900">👤 {level.name}</span>
                        <span className={`px-2 py-0.5 rounded text-xs font-medium ${level.statusBadge}`}>
                          {level.status}
                        </span>
                      </div>
                    </div>
                  </div>
                  <p className="text-sm text-gray-600">⏱️ {level.time}</p>
                </div>
                {i < escalationFlow.length - 1 && (
                  <div className="flex justify-center my-2">
                    <div className="text-gray-400 text-xl">↓</div>
                  </div>
                )}
              </div>
            ))}
          </div>

          <button className="w-full mt-4 px-4 py-3 bg-purple-500 text-white rounded-lg hover:bg-purple-600 font-medium">
            🔧 Modify Escalation Chain
          </button>
        </div>
      </div>

      <div className="grid grid-cols-3 gap-6">
        {/* Active Escalations */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-10 h-10 bg-red-100 rounded-lg flex items-center justify-center text-red-600 text-xl">🔥</div>
            <div>
              <h3 className="font-bold text-gray-900">Active Escalations</h3>
              <p className="text-xs text-gray-600">Currently escalated tickets</p>
            </div>
          </div>

          <div className="space-y-4">
            {activeEscalations.map((escalation, i) => (
              <div key={i} className="border border-gray-200 rounded-lg p-3">
                <div className="flex items-center gap-2 mb-2">
                  <div className={`w-8 h-8 ${i === 0 ? "bg-red-100" : i === 1 ? "bg-orange-100" : "bg-yellow-100"} rounded-full flex items-center justify-center font-bold text-sm`}>
                    {i === 0 ? "🔥" : i === 1 ? "⚠️" : "⚡"}
                  </div>
                  <div className="flex-1">
                    <p className="font-medium text-gray-900 text-sm">{escalation.id}</p>
                    <p className="text-xs text-gray-600">{escalation.level}</p>
                  </div>
                  <span className={`px-2 py-0.5 ${i === 0 ? "bg-red-100 text-red-700" : i === 1 ? "bg-orange-100 text-orange-700" : "bg-yellow-100 text-yellow-700"} rounded text-xs font-medium`}>
                    {i === 0 ? "Level 2" : i === 1 ? "Level 1" : "Level 1"}
                  </span>
                </div>
                <p className="text-xs text-gray-600 mb-2">{escalation.progress}</p>
                <p className="text-xs text-gray-500 mb-2">{escalation.timeLeft}</p>
                <div className="w-full bg-gray-200 rounded-full h-1.5">
                  <div className={`h-1.5 rounded-full ${escalation.color}`} style={{ width: `${escalation.progressBar}%` }}></div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Escalation Statistics */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-10 h-10 bg-purple-100 rounded-lg flex items-center justify-center text-purple-600 text-xl">📊</div>
            <div>
              <h3 className="font-bold text-gray-900">Escalation Statistics</h3>
              <p className="text-xs text-gray-600">Last 30 days</p>
            </div>
          </div>

          <div className="space-y-4">
            <div>
              <div className="flex justify-between mb-2">
                <span className="text-sm font-medium text-gray-900">Total Escalations</span>
                <span className="text-sm font-bold text-gray-900">127</span>
              </div>
              <p className="text-xs text-green-600 mb-2">↑ 12% from last month</p>
              <div className="w-full bg-blue-100 rounded-full h-2">
                <div className="bg-blue-500 h-2 rounded-full" style={{ width: "85%" }}></div>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="bg-green-50 rounded-lg p-3">
                <p className="text-3xl font-bold text-gray-900 mb-1">89%</p>
                <p className="text-xs text-gray-600">Resolved</p>
              </div>
              <div className="bg-red-50 rounded-lg p-3">
                <p className="text-3xl font-bold text-gray-900 mb-1">11%</p>
                <p className="text-xs text-gray-600">Pending</p>
              </div>
            </div>

            <div className="space-y-2">
              <div>
                <div className="flex justify-between mb-1">
                  <span className="text-xs text-gray-600">Auto Escalations</span>
                  <span className="text-xs font-bold text-gray-900">66%</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div className="bg-blue-500 h-2 rounded-full" style={{ width: "66%" }}></div>
                </div>
              </div>

              <div>
                <div className="flex justify-between mb-1">
                  <span className="text-xs text-gray-600">Manual Escalations</span>
                  <span className="text-xs font-bold text-gray-900">24%</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div className="bg-orange-500 h-2 rounded-full" style={{ width: "24%" }}></div>
                </div>
              </div>

              <div>
                <div className="flex justify-between mb-1">
                  <span className="text-xs text-gray-600">Customer Requests</span>
                  <span className="text-xs font-bold text-gray-900">10%</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div className="bg-purple-500 h-2 rounded-full" style={{ width: "10%" }}></div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Recent Escalation Activity */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center text-green-600 text-xl">🔄</div>
            <div>
              <h3 className="font-bold text-gray-900">Recent Escalation Activity</h3>
              <p className="text-xs text-gray-600">Latest trigger events</p>
            </div>
          </div>

          <div className="space-y-3">
            {recentActivity.map((activity, i) => (
              <div key={i} className={`p-3 rounded-lg ${i === 0 ? "bg-red-50 border border-red-100" : i === 1 ? "bg-yellow-50 border border-yellow-100" : "bg-gray-50 border border-gray-100"}`}>
                <div className="flex items-start gap-2">
                  <span className="text-lg">{activity.icon}</span>
                  <div className="flex-1">
                    <p className="font-medium text-gray-900 text-sm">{activity.title}</p>
                    <p className="text-xs text-gray-600">{activity.desc}</p>
                    <p className="text-xs text-gray-500 mt-1">{activity.time}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
