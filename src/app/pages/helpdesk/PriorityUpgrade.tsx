import { TrendingUp } from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "../../components/ui/avatar";

export function PriorityUpgrade() {
  const recentUpgrades = [
    {
      ticketId: "RTK-8472",
      customer: { name: "Sarah Chen", avatar: "https://i.pravatar.cc/150?img=5" },
      from: "⬇️ Low",
      fromBadge: "bg-blue-100 text-blue-700",
      to: "➡️ Medium",
      toBadge: "bg-orange-100 text-orange-700",
      reason: "Time Threshold",
      time: "2h 14m ago",
      status: "✓ Resolved",
      statusBadge: "bg-green-100 text-green-700",
    },
    {
      ticketId: "RTK-8461",
      customer: { name: "Marcus Rodriguez", avatar: "https://i.pravatar.cc/150?img=7" },
      from: "➡️ Medium",
      fromBadge: "bg-orange-100 text-orange-700",
      to: "⬆️ High",
      toBadge: "bg-red-100 text-red-700",
      reason: "SLA Threshold",
      time: "4h 32m ago",
      status: "⏳ In Progress",
      statusBadge: "bg-yellow-100 text-yellow-700",
    },
    {
      ticketId: "RTK-8445",
      customer: { name: "Emma Watson", avatar: "https://i.pravatar.cc/150?img=9" },
      from: "! High",
      fromBadge: "bg-red-100 text-red-700",
      to: "🔴 Critical",
      toBadge: "bg-red-600 text-white",
      reason: "VIP Customer",
      time: "6h 45m ago",
      status: "✓ Resolved",
      statusBadge: "bg-green-100 text-green-700",
    },
    {
      ticketId: "RTK-8423",
      customer: { name: "David Park", avatar: "https://i.pravatar.cc/150?img=11" },
      from: "➡️ Medium",
      fromBadge: "bg-orange-100 text-orange-700",
      to: "⬆️ High",
      toBadge: "bg-red-100 text-red-700",
      reason: "Follow-ups",
      time: "1d 3h ago",
      status: "✓ Resolved",
      statusBadge: "bg-green-100 text-green-700",
    },
  ];

  return (
    <div className="p-6">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Priority Upgrade</h1>
          <nav className="flex items-center gap-2 text-sm text-gray-500 mt-1">
            <span className="text-blue-600">Home</span>
            <span>/</span>
            <span className="text-blue-600">SLA Management</span>
            <span>/</span>
            <span className="text-gray-900">Priority Upgrade</span>
          </nav>
        </div>
        <button className="px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600">+ New Ticket</button>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-3 gap-6 mb-8">
        <div className="bg-gradient-to-br from-purple-500 to-purple-600 rounded-xl p-6 text-white">
          <div className="flex items-center justify-between mb-2">
            <div className="w-12 h-12 bg-white/20 rounded-lg flex items-center justify-center">
              <TrendingUp className="w-6 h-6" />
            </div>
            <span className="px-2 py-1 bg-purple-700 rounded text-xs font-medium">ACTIVE</span>
          </div>
          <p className="text-4xl font-bold mb-2">Auto</p>
          <p className="text-purple-100 mb-1">Priority Upgrade System</p>
          <p className="text-sm text-purple-200">Automatically escalates ticket priority</p>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <div className="flex items-center justify-between mb-3">
            <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center">
              <span className="text-2xl">ℹ️</span>
            </div>
          </div>
          <p className="text-4xl font-bold text-gray-900 mb-1">34</p>
          <p className="text-sm text-gray-600 mb-1">Upgraded This Month</p>
          <p className="text-xs text-gray-500">Automatic priority increases</p>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <div className="flex items-center justify-between mb-3">
            <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center">
              <span className="text-2xl">✓</span>
            </div>
          </div>
          <p className="text-4xl font-bold text-gray-900 mb-1">89%</p>
          <p className="text-sm text-gray-600 mb-1">Success Rate</p>
          <p className="text-xs text-gray-500">Resolved after upgrade</p>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-6">
        {/* Upgrade Rules */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-10 h-10 bg-purple-100 rounded-lg flex items-center justify-center">
              <span className="text-lg">⚙️</span>
            </div>
            <div>
              <h2 className="text-lg font-bold text-gray-900">Upgrade Rules</h2>
              <p className="text-sm text-gray-600">Configure automatic priority escalation</p>
            </div>
          </div>

          <div className="space-y-4">
            {/* Medium to High */}
            <div className="border border-orange-200 rounded-lg p-4 bg-orange-50">
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-2">
                  <span className="w-8 h-8 bg-orange-500 rounded flex items-center justify-center text-white font-bold text-sm">M</span>
                  <div>
                    <p className="font-bold text-gray-900">Medium → High</p>
                    <p className="text-xs text-gray-600">After 6 hours</p>
                  </div>
                </div>
                <label className="relative inline-flex items-center cursor-pointer">
                  <input type="checkbox" className="sr-only peer" defaultChecked />
                  <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
                </label>
              </div>

              <div className="mb-3">
                <label className="block text-sm font-medium text-gray-700 mb-2">Time Threshold</label>
                <div className="flex items-center gap-2 mb-1">
                  <input type="range" min="1" max="24" defaultValue="6" className="flex-1" />
                  <span className="text-sm font-medium text-orange-600">6 hours</span>
                </div>
                <div className="flex justify-between text-xs text-gray-500">
                  <span>1h</span>
                  <span>12h</span>
                  <span>24h</span>
                </div>
              </div>
            </div>

            {/* High to Critical */}
            <div className="border border-red-200 rounded-lg p-4 bg-red-50">
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-2">
                  <span className="w-8 h-8 bg-red-500 rounded flex items-center justify-center text-white font-bold text-sm">H</span>
                  <div>
                    <p className="font-bold text-gray-900">High → Critical</p>
                    <p className="text-xs text-gray-600">After 3 hours</p>
                  </div>
                </div>
                <label className="relative inline-flex items-center cursor-pointer">
                  <input type="checkbox" className="sr-only peer" defaultChecked />
                  <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
                </label>
              </div>

              <div className="mb-3">
                <label className="block text-sm font-medium text-gray-700 mb-2">Time Threshold</label>
                <div className="flex items-center gap-2 mb-1">
                  <input type="range" min="1" max="12" defaultValue="3" className="flex-1" />
                  <span className="text-sm font-medium text-red-600">3 hours</span>
                </div>
                <div className="flex justify-between text-xs text-gray-500">
                  <span>1h</span>
                  <span>6h</span>
                  <span>12h</span>
                </div>
              </div>
            </div>

            {/* Low to Medium */}
            <div className="border border-blue-200 rounded-lg p-4 bg-blue-50">
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-2">
                  <span className="w-8 h-8 bg-blue-500 rounded flex items-center justify-center text-white font-bold text-sm">L</span>
                  <div>
                    <p className="font-bold text-gray-900">Low → Medium</p>
                    <p className="text-xs text-gray-600">After 16 hours</p>
                  </div>
                </div>
                <label className="relative inline-flex items-center cursor-pointer">
                  <input type="checkbox" className="sr-only peer" />
                  <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
                </label>
              </div>

              <div className="mb-3">
                <label className="block text-sm font-medium text-gray-700 mb-2">Time Threshold</label>
                <div className="flex items-center gap-2 mb-1">
                  <input type="range" min="4" max="48" defaultValue="16" className="flex-1" />
                  <span className="text-sm font-medium text-blue-600">16 hours</span>
                </div>
                <div className="flex justify-between text-xs text-gray-500">
                  <span>4h</span>
                  <span>24h</span>
                  <span>48h</span>
                </div>
              </div>
            </div>
          </div>

          <div className="flex gap-3 mt-6">
            <button className="flex-1 px-4 py-2 bg-purple-500 text-white rounded-lg hover:bg-purple-600">💾 Save Configuration</button>
            <button className="px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50">🔄 Reset</button>
          </div>
        </div>

        {/* Upgrade Conditions */}
        <div className="space-y-6">
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
                <span className="text-lg">⚡</span>
              </div>
              <div>
                <h2 className="text-lg font-bold text-gray-900">Upgrade Conditions</h2>
                <p className="text-sm text-gray-600">Additional triggers for priority escalation</p>
              </div>
            </div>

            <div className="space-y-3">
              <div className="flex items-center justify-between p-3 bg-blue-50 border border-blue-200 rounded-lg">
                <div className="flex items-center gap-3">
                  <span className="text-2xl">💬</span>
                  <div>
                    <p className="font-medium text-gray-900">Customer Follow-ups</p>
                    <p className="text-xs text-gray-600">3+ messages without response</p>
                  </div>
                </div>
                <label className="relative inline-flex items-center cursor-pointer">
                  <input type="checkbox" className="sr-only peer" defaultChecked />
                  <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
                </label>
              </div>

              <div className="flex items-center justify-between p-3 bg-blue-50 border border-blue-200 rounded-lg">
                <div className="flex items-center gap-3">
                  <span className="text-2xl">⏱️</span>
                  <div>
                    <p className="font-medium text-gray-900">SLA Threshold</p>
                    <p className="text-xs text-gray-600">Upgrade at 80% SLA consumed</p>
                  </div>
                </div>
                <label className="relative inline-flex items-center cursor-pointer">
                  <input type="checkbox" className="sr-only peer" defaultChecked />
                  <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
                </label>
              </div>

              <div className="flex items-center justify-between p-3 bg-blue-50 border border-blue-200 rounded-lg">
                <div className="flex items-center gap-3">
                  <span className="text-2xl">👑</span>
                  <div>
                    <p className="font-medium text-gray-900">VIP Customer</p>
                    <p className="text-xs text-gray-600">Immediate priority boost</p>
                  </div>
                </div>
                <label className="relative inline-flex items-center cursor-pointer">
                  <input type="checkbox" className="sr-only peer" defaultChecked />
                  <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
                </label>
              </div>

              <div className="flex items-center justify-between p-3 bg-gray-50 border border-gray-200 rounded-lg">
                <div className="flex items-center gap-3">
                  <span className="text-2xl">😠</span>
                  <div>
                    <p className="font-medium text-gray-900">Negative Sentiment</p>
                    <p className="text-xs text-gray-600">Detected frustration in messages</p>
                  </div>
                </div>
                <label className="relative inline-flex items-center cursor-pointer">
                  <input type="checkbox" className="sr-only peer" />
                  <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
                </label>
              </div>

              <div className="flex items-center justify-between p-3 bg-blue-50 border border-blue-200 rounded-lg">
                <div className="flex items-center gap-3">
                  <span className="text-2xl">🔄</span>
                  <div>
                    <p className="font-medium text-gray-900">Reassignment</p>
                    <p className="text-xs text-gray-600">After 2+ agent transfers</p>
                  </div>
                </div>
                <label className="relative inline-flex items-center cursor-pointer">
                  <input type="checkbox" className="sr-only peer" defaultChecked />
                  <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
                </label>
              </div>

              <div className="flex items-center justify-between p-3 bg-blue-50 border border-blue-200 rounded-lg">
                <div className="flex items-center gap-3">
                  <span className="text-2xl">🎯</span>
                  <div>
                    <p className="font-medium text-gray-900">Smart Escalation</p>
                    <p className="text-xs text-gray-600">Multiple conditions can trigger simultaneously for faster response</p>
                  </div>
                </div>
                <label className="relative inline-flex items-center cursor-pointer">
                  <input type="checkbox" className="sr-only peer" defaultChecked />
                  <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
                </label>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Recent Priority Upgrades */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 mt-6">
        <div className="p-6 border-b border-gray-200">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center">
              <span className="text-lg">🔄</span>
            </div>
            <div>
              <h2 className="text-lg font-bold text-gray-900">Recent Priority Upgrades</h2>
              <p className="text-sm text-gray-600">Last 7 days activity</p>
            </div>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50 border-b border-gray-200">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Ticket ID</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Customer</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">From</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">To</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Reason</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Time</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {recentUpgrades.map((upgrade, i) => (
                <tr key={i} className="hover:bg-gray-50">
                  <td className="px-6 py-4">
                    <span className="font-medium text-blue-600">{upgrade.ticketId}</span>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-2">
                      <Avatar className="w-8 h-8">
                        <AvatarImage src={upgrade.customer.avatar} />
                        <AvatarFallback>{upgrade.customer.name[0]}</AvatarFallback>
                      </Avatar>
                      <span className="text-gray-900">{upgrade.customer.name}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <span className={`px-2 py-1 rounded text-xs font-medium ${upgrade.fromBadge}`}>
                      {upgrade.from}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <span className={`px-2 py-1 rounded text-xs font-medium ${upgrade.toBadge}`}>
                      {upgrade.to}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-gray-900">{upgrade.reason}</td>
                  <td className="px-6 py-4 text-gray-600">{upgrade.time}</td>
                  <td className="px-6 py-4">
                    <span className={`px-2 py-1 rounded text-xs font-medium ${upgrade.statusBadge}`}>
                      {upgrade.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
