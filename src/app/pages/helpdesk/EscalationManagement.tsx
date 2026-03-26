import { AlertTriangle, Clock, TrendingUp, ArrowRight, CheckCircle, Users } from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "../../components/ui/avatar";

export function EscalationManagement() {
  const escalationFlow = [
    {
      icon: "⏱️",
      title: "SLA Timer",
      description: "Ticket creation starts SLA countdown based on priority",
      info: "Active: 28 tickets",
      color: "bg-blue-50 border-blue-200",
      badgeColor: "bg-blue-100 text-blue-700",
    },
    {
      icon: "⚠️",
      title: "Warning Threshold",
      description: "80% of SLA time elapsed triggers warning notifications",
      info: "Warning: 12 tickets",
      color: "bg-yellow-50 border-yellow-200",
      badgeColor: "bg-yellow-100 text-yellow-700",
    },
    {
      icon: "⏫",
      title: "Escalation Trigger",
      description: "SLA breach automatically triggers escalation process",
      info: "Triggered: 7 tickets",
      color: "bg-orange-50 border-orange-200",
      badgeColor: "bg-orange-100 text-orange-700",
    },
    {
      icon: "👨‍💼",
      title: "Supervisor Alert",
      description: "Immediate notification sent to supervisor and team lead",
      info: "Alerted: 5 supervisors",
      color: "bg-red-50 border-red-200",
      badgeColor: "bg-red-100 text-red-700",
    },
    {
      icon: "⏫",
      title: "Priority Upgrade",
      description: "Ticket priority automatically increased for faster resolution",
      info: "Upgraded: 3 tickets",
      color: "bg-purple-50 border-purple-200",
      badgeColor: "bg-purple-100 text-purple-700",
    },
  ];

  const criticalEscalations = [
    {
      title: "System Outage",
      ticket: "#TKT-1254",
      status: "Critical",
      statusBadge: "bg-red-100 text-red-700",
      sla: "SLA BREACHED",
      slaBadge: "bg-red-500 text-white",
      elapsed: "+48 min/1h",
      issue: "Major service outage affecting 500+ users",
      resolution: "Engineering team engaged",
      resolveStatus: "bg-red-500 text-white",
      avatar: "https://i.pravatar.cc/150?img=1",
    },
    {
      title: "Data Loss Issue",
      ticket: "#TKT-1243",
      status: "High",
      statusBadge: "bg-orange-100 text-orange-700",
      sla: "48%",
      slaBadge: "bg-orange-500 text-white",
      elapsed: "58m / 2h",
      issue: "Customer reported data synchronization failure",
      resolution: "Investigation pending",
      resolveStatus: "bg-orange-500 text-white",
      avatar: "https://i.pravatar.cc/150?img=5",
    },
    {
      title: "Payment Gateway Down",
      ticket: "#TKT-1238",
      status: "Critical",
      statusBadge: "bg-red-100 text-red-700",
      sla: "75% SLA left",
      slaBadge: "bg-yellow-500 text-white",
      elapsed: "35m / 2h",
      issue: "Payment processing unavailable for all customers",
      resolution: "Awaiting third-party response",
      resolveStatus: "bg-yellow-500 text-white",
      avatar: "https://i.pravatar.cc/150?img=9",
    },
  ];

  const recentActivity = [
    {
      icon: "🔴",
      text: "Ticket #TKT-1250 escalated to supervisor",
      subtext: "SLA breach identified. Assigned to: Sarah Johnson (Senior Agent)",
      time: "2 min ago",
      bgColor: "bg-red-50",
    },
    {
      icon: "⚠️",
      text: "Warning threshold reached for #TKT-1248",
      subtext: "80% of SLA time elapsed. Agent notified.",
      time: "18 min ago",
      bgColor: "bg-yellow-50",
    },
    {
      icon: "⏫",
      text: "Priority upgraded for #TKT-1245",
      subtext: "Escalated from Medium to High priority due to customer feedback",
      time: "18 min ago",
      bgColor: "bg-purple-50",
    },
    {
      icon: "✅",
      text: "Escalated ticket #TKT-1243 resolved",
      subtext: "Successfully resolved within escalated timeframe",
      time: "1 hour ago",
      bgColor: "bg-green-50",
    },
  ];

  return (
    <div className="p-6">
      {/* Alert Banner */}
      <div className="bg-red-50 border border-red-200 rounded-xl p-6 mb-6">
        <div className="flex items-start gap-4">
          <div className="w-12 h-12 bg-red-500 rounded-lg flex items-center justify-center flex-shrink-0">
            <AlertTriangle className="w-6 h-6 text-white" />
          </div>
          <div className="flex-1">
            <h2 className="text-lg font-bold text-gray-900 mb-1">7 Tickets Require Immediate Escalation</h2>
            <p className="text-sm text-gray-700 mb-4">Multiple tickets have exceeded their SLA thresholds and need supervisor attention</p>
            <div className="flex gap-3">
              <button className="px-4 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600 flex items-center gap-2">
                Review All Escalations
              </button>
              <button className="px-4 py-2 bg-white border border-red-300 text-gray-700 rounded-lg hover:bg-gray-50">
                Notify Supervisors
              </button>
            </div>
          </div>
          <button className="text-gray-400 hover:text-gray-600">✕</button>
        </div>
      </div>

      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Escalation Management</h1>
          <nav className="flex items-center gap-2 text-sm text-gray-500 mt-2">
            <span>Home</span>
            <span>/</span>
            <span>HelpDesk</span>
            <span>/</span>
            <span className="text-gray-900">Escalations</span>
          </nav>
        </div>
        <button className="px-4 py-2 bg-orange-500 text-white rounded-lg hover:bg-orange-600">
          + New Ticket
        </button>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-6 gap-4 mb-8">
        <div className="bg-blue-50 rounded-xl p-4 border border-blue-200">
          <div className="flex items-center justify-between mb-2">
            <div className="w-10 h-10 bg-blue-500 rounded-lg flex items-center justify-center">
              <Clock className="w-5 h-5 text-white" />
            </div>
            <span className="text-blue-700 text-xs font-medium">+35%</span>
          </div>
          <p className="text-2xl font-bold text-gray-900">28</p>
          <p className="text-sm text-gray-600">Active Timers</p>
        </div>

        <div className="bg-blue-50 rounded-xl p-4 border border-blue-200">
          <div className="flex items-center justify-between mb-2">
            <div className="w-10 h-10 bg-blue-500 rounded-lg flex items-center justify-center text-white font-bold">
              SLA
            </div>
            <span className="text-blue-700 text-xs font-medium">+8%</span>
          </div>
          <p className="text-2xl font-bold text-gray-900">12</p>
          <p className="text-sm text-gray-600">Nearing Threshold</p>
        </div>

        <div className="bg-yellow-50 rounded-xl p-4 border border-yellow-200">
          <div className="flex items-center justify-between mb-2">
            <div className="w-10 h-10 bg-yellow-500 rounded-lg flex items-center justify-center">
              <AlertTriangle className="w-5 h-5 text-white" />
            </div>
            <span className="text-yellow-700 text-xs font-medium">80%</span>
          </div>
          <p className="text-2xl font-bold text-gray-900">7</p>
          <p className="text-sm text-gray-600">Escalation Triggers</p>
        </div>

        <div className="bg-orange-50 rounded-xl p-4 border border-orange-200">
          <div className="flex items-center justify-between mb-2">
            <div className="w-10 h-10 bg-orange-500 rounded-lg flex items-center justify-center">
              <Users className="w-5 h-5 text-white" />
            </div>
            <span className="text-orange-700 text-xs font-medium">Alert</span>
          </div>
          <p className="text-2xl font-bold text-gray-900">5</p>
          <p className="text-sm text-gray-600">Supervisor Alerts</p>
        </div>

        <div className="bg-purple-50 rounded-xl p-4 border border-purple-200">
          <div className="flex items-center justify-between mb-2">
            <div className="w-10 h-10 bg-purple-500 rounded-lg flex items-center justify-center">
              <TrendingUp className="w-5 h-5 text-white" />
            </div>
            <span className="text-purple-700 text-xs font-medium">+2</span>
          </div>
          <p className="text-2xl font-bold text-gray-900">3</p>
          <p className="text-sm text-gray-600">Priority Upgrades</p>
        </div>

        <div className="bg-green-50 rounded-xl p-4 border border-green-200">
          <div className="flex items-center justify-between mb-2">
            <div className="w-10 h-10 bg-green-500 rounded-lg flex items-center justify-center">
              <CheckCircle className="w-5 h-5 text-white" />
            </div>
            <span className="text-green-700 text-xs font-medium">4.8</span>
          </div>
          <p className="text-2xl font-bold text-gray-900">96%</p>
          <p className="text-sm text-gray-600">On Time</p>
        </div>
      </div>

      {/* Escalation Flow Process */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 mb-8">
        <h2 className="text-lg font-bold text-gray-900 mb-6">Escalation Flow Process</h2>
        
        <div className="grid grid-cols-5 gap-4">
          {escalationFlow.map((step, index) => (
            <div key={step.title} className="relative">
              <div className={`${step.color} border rounded-xl p-4`}>
                <div className="text-4xl mb-3">{step.icon}</div>
                <h3 className="font-bold text-gray-900 mb-2 text-sm">{step.title}</h3>
                <p className="text-xs text-gray-700 mb-3">{step.description}</p>
                <span className={`px-2 py-1 rounded text-xs font-medium ${step.badgeColor}`}>
                  {step.info}
                </span>
              </div>
              {index < escalationFlow.length - 1 && (
                <div className="absolute top-1/2 -right-2 transform -translate-y-1/2 z-10">
                  <ArrowRight className="w-4 h-4 text-gray-400" />
                </div>
              )}
            </div>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Critical Escalations */}
        <div className="lg:col-span-2">
          <div className="bg-white rounded-xl shadow-sm border border-gray-200">
            <div className="p-6 border-b border-gray-200 flex items-center justify-between">
              <div>
                <h2 className="text-lg font-bold text-gray-900">Critical Escalations</h2>
                <p className="text-sm text-gray-600">Tickets requiring immediate attention</p>
              </div>
              <span className="px-3 py-1 bg-red-100 text-red-700 rounded-full text-sm font-medium">
                7 Active
              </span>
            </div>

            <div className="p-6 space-y-4">
              {criticalEscalations.map((escalation) => (
                <div key={escalation.ticket} className="bg-red-50 border border-red-200 rounded-lg p-4">
                  <div className="flex items-start gap-3 mb-3">
                    <Avatar>
                      <AvatarImage src={escalation.avatar} />
                      <AvatarFallback>U</AvatarFallback>
                    </Avatar>
                    <div className="flex-1">
                      <div className="flex items-start justify-between mb-2">
                        <div>
                          <h3 className="font-bold text-gray-900">{escalation.title}</h3>
                          <p className="text-sm text-gray-600">{escalation.ticket}</p>
                        </div>
                        <span className={`px-2 py-1 rounded text-xs font-medium ${escalation.statusBadge}`}>
                          {escalation.status}
                        </span>
                      </div>
                      <p className="text-sm text-gray-700 mb-2">{escalation.issue}</p>
                      <div className="flex items-center gap-3 text-sm">
                        <span className={`px-2 py-1 rounded text-xs font-medium ${escalation.slaBadge}`}>
                          {escalation.sla}
                        </span>
                        <span className="text-gray-600">{escalation.elapsed}</span>
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center justify-between">
                    <div className="text-sm">
                      <span className="text-gray-600">Resolution: </span>
                      <span className="font-medium text-gray-900">{escalation.resolution}</span>
                    </div>
                    <button className={`px-4 py-1 rounded text-xs font-medium ${escalation.resolveStatus}`}>
                      Review Details
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          {/* SLA Monitoring */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-bold text-gray-900">SLA Monitoring</h3>
              <button className="text-blue-600 text-sm font-medium hover:underline">View All</button>
            </div>

            <div className="space-y-4">
              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm font-medium text-gray-900">Critical Priority (1 hour SLA)</span>
                  <span className="text-sm font-bold text-red-600">65% avg completion</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div className="bg-red-500 h-2 rounded-full" style={{ width: "65%" }} />
                </div>
              </div>

              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm font-medium text-gray-900">High Priority (4 hours SLA)</span>
                  <span className="text-sm font-bold text-orange-600">82% avg completion</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div className="bg-orange-500 h-2 rounded-full" style={{ width: "82%" }} />
                </div>
              </div>

              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm font-medium text-gray-900">Medium Priority (8 hours SLA)</span>
                  <span className="text-sm font-bold text-yellow-600">91% avg completion</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div className="bg-yellow-500 h-2 rounded-full" style={{ width: "91%" }} />
                </div>
              </div>

              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm font-medium text-gray-900">Low Priority (24 hours SLA)</span>
                  <span className="text-sm font-bold text-green-600">95% avg completion</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div className="bg-green-500 h-2 rounded-full" style={{ width: "95%" }} />
                </div>
              </div>
            </div>

            <div className="mt-6 bg-blue-50 border border-blue-200 rounded-lg p-4">
              <div className="flex items-center gap-2 mb-2">
                <CheckCircle className="w-5 h-5 text-blue-600" />
                <span className="font-bold text-gray-900">Overall SLA Performance</span>
              </div>
              <p className="text-3xl font-bold text-blue-600">87.5%</p>
              <p className="text-sm text-gray-600">Meeting SLA this month</p>
            </div>
          </div>

          {/* Recent Activity */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <h3 className="font-bold text-gray-900 mb-4">Recent Escalation Activity</h3>
            
            <div className="space-y-3">
              {recentActivity.map((activity, i) => (
                <div key={i} className={`${activity.bgColor} border border-gray-200 rounded-lg p-3`}>
                  <div className="flex items-start gap-2">
                    <span className="text-lg">{activity.icon}</span>
                    <div className="flex-1">
                      <p className="text-sm font-medium text-gray-900">{activity.text}</p>
                      <p className="text-xs text-gray-600 mt-1">{activity.subtext}</p>
                      <p className="text-xs text-gray-500 mt-2">{activity.time}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
