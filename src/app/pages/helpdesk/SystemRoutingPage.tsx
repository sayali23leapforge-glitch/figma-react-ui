export function SystemRoutingPage() {
  const routingRules = [
    { icon: "🔺", title: "High Priority Technical Issues", desc: "Route urgent technical tickets to senior agents", conditions: "Priority: High • Category: Technical", routeTo: "Senior Tech Team", successRate: "96%", status: "Active", statusBadge: "bg-green-100 text-green-700" },
    { icon: "💳", title: "Billing Inquiries", desc: "Direct billing questions to finance team", conditions: "Category: Billing", routeTo: "Finance Team", successRate: "98%", status: "Active", statusBadge: "bg-green-100 text-green-700" },
    { icon: "⭐", title: "Premium Customer Support", desc: "Priority routing for premium customers", conditions: "Customer Tier: Premium", routeTo: "Premium Support", successRate: "92%", status: "Testing", statusBadge: "bg-yellow-100 text-yellow-700" },
    { icon: "🔒", title: "Account Security Issues", desc: "Security-related tickets to security team", conditions: "Keywords: Security, Account", routeTo: "Security Team", successRate: "89%", status: "Inactive", statusBadge: "bg-gray-100 text-gray-700" },
  ];

  const flowSteps = [
    { icon: "🎫", title: "Ticket Created", desc: "New ticket enters the system", color: "bg-blue-500" },
    { icon: "🔍", title: "Rule Evaluation", desc: "System checks against routing rules", color: "bg-purple-500" },
    { icon: "🤖", title: "Auto Assignment", desc: "Ticket routed to appropriate agent/team", color: "bg-orange-500" },
    { icon: "👤", title: "Agent Notification", desc: "Assigned agent receives notification", color: "bg-green-500" },
  ];

  const teamDist = [
    { team: "Technical Support", percentage: 42, color: "bg-blue-500" },
    { team: "General Support", percentage: 28, color: "bg-green-500" },
    { team: "Billing Team", percentage: 18, color: "bg-purple-500" },
    { team: "Premium Support", percentage: 12, color: "bg-orange-500" },
  ];

  const recentActivity = [
    { icon: "✅", label: "Rule activated", time: "2 minutes ago" },
    { icon: "➕", label: "New rule created", time: "14 minutes ago" },
    { icon: "🔄", label: "Rule modified", time: "1 hour ago" },
    { icon: "⏸️", label: "Rule deactivated", time: "3 hours ago" },
  ];

  return (
    <div className="p-6">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">System Routing</h1>
          <nav className="flex items-center gap-2 text-sm text-gray-500 mt-1">
            <span className="text-blue-600">Home</span> / <span className="text-blue-600">Support Tools</span> / <span className="text-gray-900">System Routing</span>
          </nav>
        </div>
        <div className="flex gap-2">
          <button className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50">📤 Export Rules</button>
          <button className="px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600">+ Add Rule</button>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-4 gap-6 mb-6">
        <div className="bg-white rounded-xl shadow-sm border p-6">
          <div className="flex items-center justify-between mb-2">
            <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center text-blue-600 text-2xl">⚙️</div>
            <span className="px-2 py-1 bg-green-100 text-green-700 rounded text-xs font-medium">+12%</span>
          </div>
          <p className="text-3xl font-bold text-gray-900">47</p>
          <p className="text-sm text-gray-600">Active Rules</p>
        </div>
        <div className="bg-white rounded-xl shadow-sm border p-6">
          <div className="flex items-center justify-between mb-2">
            <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center text-green-600 text-2xl">✅</div>
            <span className="px-2 py-1 bg-green-100 text-green-700 rounded text-xs font-medium">+8%</span>
          </div>
          <p className="text-3xl font-bold text-gray-900">94%</p>
          <p className="text-sm text-gray-600">Success Rate</p>
        </div>
        <div className="bg-white rounded-xl shadow-sm border p-6">
          <div className="flex items-center justify-between mb-2">
            <div className="w-12 h-12 bg-orange-100 rounded-lg flex items-center justify-center text-orange-600 text-2xl">⚡</div>
            <span className="px-2 py-1 bg-red-100 text-red-700 rounded text-xs font-medium">-3%</span>
          </div>
          <p className="text-3xl font-bold text-gray-900">2.3s</p>
          <p className="text-sm text-gray-600">Avg Response</p>
        </div>
        <div className="bg-white rounded-xl shadow-sm border p-6">
          <div className="flex items-center justify-between mb-2">
            <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center text-purple-600 text-2xl">👥</div>
            <span className="px-2 py-1 bg-green-100 text-green-700 rounded text-xs font-medium">+15%</span>
          </div>
          <p className="text-3xl font-bold text-gray-900">1,247</p>
          <p className="text-sm text-gray-600">Routed Today</p>
        </div>
      </div>

      <div className="grid grid-cols-3 gap-6 mb-6">
        {/* Routing Rules */}
        <div className="col-span-2 bg-white rounded-xl shadow-sm border">
          <div className="p-6 border-b flex items-center justify-between">
            <h2 className="font-bold text-gray-900">Routing Rules</h2>
            <div className="flex gap-2">
              <select className="px-3 py-1 border rounded text-sm">
                <option>All Rules</option>
                <option>Active</option>
                <option>Inactive</option>
              </select>
              <button className="px-3 py-1 bg-blue-500 text-white rounded text-sm">+ New Rule</button>
            </div>
          </div>

          <div className="divide-y">
            {routingRules.map((rule, i) => (
              <div key={i} className="p-6">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-gray-100 rounded-lg flex items-center justify-center text-2xl">{rule.icon}</div>
                  <div className="flex-1">
                    <div className="flex items-center justify-between mb-2">
                      <h3 className="font-bold text-gray-900">{rule.title}</h3>
                      <div className="flex items-center gap-2">
                        <span className={`px-2 py-1 rounded text-xs font-medium ${rule.statusBadge}`}>{rule.status}</span>
                        <button className="text-gray-400 hover:text-gray-600">•••</button>
                      </div>
                    </div>
                    <p className="text-sm text-gray-600 mb-3">{rule.desc}</p>
                    <div className="grid grid-cols-3 gap-4 text-sm">
                      <div>
                        <p className="text-gray-500 text-xs mb-1">Conditions:</p>
                        <p className="text-gray-900 font-medium">{rule.conditions}</p>
                      </div>
                      <div>
                        <p className="text-gray-500 text-xs mb-1">Route To:</p>
                        <p className="text-gray-900 font-medium">{rule.routeTo}</p>
                      </div>
                      <div>
                        <p className="text-gray-500 text-xs mb-1">Success Rate:</p>
                        <p className="text-gray-900 font-medium">{rule.successRate}</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Performance Metrics */}
        <div className="space-y-6">
          <div className="bg-white rounded-xl shadow-sm border p-6">
            <h3 className="font-bold text-gray-900 mb-4">Performance Metrics</h3>
            <div className="space-y-4">
              <div>
                <div className="flex justify-between mb-2">
                  <span className="text-sm text-gray-600">Routing Accuracy</span>
                  <span className="text-sm font-bold text-gray-900">94%</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div className="bg-green-500 h-2 rounded-full" style={{ width: "94%" }}></div>
                </div>
              </div>
              <div>
                <div className="flex justify-between mb-2">
                  <span className="text-sm text-gray-600">Response Time</span>
                  <span className="text-sm font-bold text-gray-900">2.3s</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div className="bg-blue-500 h-2 rounded-full" style={{ width: "85%" }}></div>
                </div>
              </div>
              <div>
                <div className="flex justify-between mb-2">
                  <span className="text-sm text-gray-600">Agent Satisfaction</span>
                  <span className="text-sm font-bold text-gray-900">87%</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div className="bg-purple-500 h-2 rounded-full" style={{ width: "87%" }}></div>
                </div>
              </div>
              <div>
                <div className="flex justify-between mb-2">
                  <span className="text-sm text-gray-600">Rule Coverage</span>
                  <span className="text-sm font-bold text-gray-900">91%</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div className="bg-orange-500 h-2 rounded-full" style={{ width: "91%" }}></div>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-sm border p-6">
            <h3 className="font-bold text-gray-900 mb-4">Team Distribution</h3>
            <div className="space-y-3">
              {teamDist.map((team, i) => (
                <div key={i}>
                  <div className="flex items-center justify-between mb-1">
                    <div className="flex items-center gap-2">
                      <div className={`w-3 h-3 rounded-full ${team.color}`}></div>
                      <span className="text-sm text-gray-700">{team.team}</span>
                    </div>
                    <span className="text-sm font-bold text-gray-900">{team.percentage}%</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-1.5">
                    <div className={`h-1.5 rounded-full ${team.color}`} style={{ width: `${team.percentage}%` }}></div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-sm border p-6">
            <h3 className="font-bold text-gray-900 mb-4">Quick Actions</h3>
            <div className="space-y-2">
              <button className="w-full px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 text-sm flex items-center justify-center gap-2">+ Create New Rule</button>
              <button className="w-full px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 text-sm flex items-center justify-center gap-2">📤 Export Configuration</button>
              <button className="w-full px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 text-sm flex items-center justify-center gap-2">📊 View Analytics</button>
              <button className="w-full px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 text-sm flex items-center justify-center gap-2">🔄 Routing History</button>
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-sm border p-6">
            <h3 className="font-bold text-gray-900 mb-4">Recent Activity</h3>
            <div className="space-y-3">
              {recentActivity.map((activity, i) => (
                <div key={i} className="flex items-start gap-2">
                  <span className="text-lg">{activity.icon}</span>
                  <div>
                    <p className="text-sm text-gray-900">{activity.label}</p>
                    <p className="text-xs text-gray-500">{activity.time}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Routing Flow Diagram */}
      <div className="bg-white rounded-xl shadow-sm border p-6">
        <h3 className="font-bold text-gray-900 mb-6">Routing Flow Diagram</h3>
        <div className="grid grid-cols-4 gap-4">
          {flowSteps.map((step, i) => (
            <div key={i}>
              <div className={`${step.color} text-white rounded-lg p-4 text-center`}>
                <div className="text-3xl mb-2">{step.icon}</div>
                <p className="font-bold text-sm mb-1">{step.title}</p>
                <p className="text-xs opacity-90">{step.desc}</p>
              </div>
              {i < flowSteps.length - 1 && (
                <div className="flex justify-center my-4">
                  <div className="text-gray-400 text-2xl">→</div>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
