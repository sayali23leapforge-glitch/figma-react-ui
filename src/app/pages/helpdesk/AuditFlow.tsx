import { AlertTriangle, Clock, CheckCircle, Shield, ArrowRight, TrendingUp, FileText } from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "../../components/ui/avatar";

export function AuditFlow() {
  const stats = [
    {
      label: "Sensitive Actions",
      value: "42",
      change: "+8 today",
      color: "bg-red-500",
      icon: AlertTriangle,
    },
    {
      label: "Pending Approval",
      value: "12",
      change: "-3 today",
      color: "bg-orange-500",
      icon: Clock,
    },
    {
      label: "Completed",
      value: "187",
      change: "+74 today",
      color: "bg-green-500",
      icon: CheckCircle,
    },
    {
      label: "Compliance Score",
      value: "98%",
      change: "+2% avg",
      color: "bg-purple-500",
      icon: Shield,
    },
  ];

  const flowSteps = [
    {
      step: 1,
      title: "Sensitive Action",
      subtitle: "User initiates action",
      icon: AlertTriangle,
      color: "bg-red-500",
      items: ["User Deletion", "Permission Change", "Data Export"],
    },
    {
      step: 2,
      title: "Confirmation",
      subtitle: "Security verification",
      icon: Shield,
      color: "bg-orange-500",
      items: ["Identity Verified", "2FA Required", "Approval Needed"],
    },
    {
      step: 3,
      title: "Execute Action",
      subtitle: "Process & execute",
      icon: TrendingUp,
      color: "bg-blue-500",
      items: ["Action Processing", "Status Updated", "Notifications Sent"],
    },
    {
      step: 4,
      title: "Audit Entry",
      subtitle: "Record created",
      icon: FileText,
      color: "bg-green-500",
      items: ["Timestamped", "Digitally Signed", "Archived Securely"],
    },
  ];

  const recentAudits = [
    {
      action: "User Deletion",
      user: "Admin User",
      userAvatar: "https://i.pravatar.cc/150?img=1",
      riskLevel: "high",
      status: "completed",
      time: "2m ago",
    },
    {
      action: "Permission Change",
      user: "Sarah Wilson",
      userAvatar: "https://i.pravatar.cc/150?img=5",
      riskLevel: "medium",
      status: "pending",
      time: "15m ago",
    },
    {
      action: "Data Export",
      user: "Mike Chen",
      userAvatar: "https://i.pravatar.cc/150?img=7",
      riskLevel: "high",
      status: "completed",
      time: "1h ago",
    },
  ];

  const securityAlerts = [
    {
      title: "Multiple Failed Login Attempts",
      description: "User account locked after 5 failed attempts",
      severity: "high",
      time: "5 minutes ago",
    },
    {
      title: "Unusual Access Pattern",
      description: "Login from new location detected",
      severity: "medium",
      time: "33 minutes ago",
    },
    {
      title: "System Backup Completed",
      description: "Daily security backup finished successfully",
      severity: "low",
      time: "2 hours ago",
    },
    {
      title: "Security Patch Applied",
      description: "Critical security update installed",
      severity: "low",
      time: "4 hours ago",
    },
  ];

  return (
    <div className="p-6">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Audit Flow</h1>
          <p className="text-gray-500">Track sensitive actions and security events</p>
        </div>
        <button className="px-4 py-2 bg-blue-500 text-white rounded-lg font-medium hover:bg-blue-600 flex items-center gap-2">
          <TrendingUp className="w-4 h-4" />
          New Action
        </button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
        {stats.map((stat) => (
          <div key={stat.label} className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <div className="flex items-start justify-between mb-4">
              <div className={`${stat.color} w-12 h-12 rounded-lg flex items-center justify-center`}>
                <stat.icon className="w-6 h-6 text-white" />
              </div>
            </div>
            <p className="text-3xl font-bold text-gray-900">{stat.value}</p>
            <p className="text-sm font-medium text-gray-700 mt-1">{stat.label}</p>
            <p className="text-xs text-gray-500 mt-1">{stat.change}</p>
          </div>
        ))}
      </div>

      {/* Audit Flow Process */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-8 mb-8">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-bold text-gray-900">Audit Flow Process</h2>
          <div className="flex items-center gap-2">
            <span className="px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-xs font-medium">
              Real-time
            </span>
            <span className="px-3 py-1 bg-green-100 text-green-700 rounded-full text-xs font-medium">
              Secured
            </span>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          {flowSteps.map((step, index) => (
            <div key={step.step} className="relative">
              {/* Step Number Badge */}
              <div className="flex items-center mb-4">
                <div className={`${step.color} w-8 h-8 rounded-full flex items-center justify-center`}>
                  <span className="text-white text-sm font-bold">{step.step}</span>
                </div>
                {index < flowSteps.length - 1 && (
                  <div className="hidden md:block flex-1 h-0.5 bg-gray-200 ml-2">
                    <ArrowRight className="w-5 h-5 text-gray-400 -mt-2.5 ml-auto" />
                  </div>
                )}
              </div>

              {/* Step Card */}
              <div className="bg-gray-50 rounded-xl p-4">
                <div className={`${step.color} w-12 h-12 rounded-lg flex items-center justify-center mb-3`}>
                  <step.icon className="w-6 h-6 text-white" />
                </div>
                <h3 className="font-bold text-gray-900 mb-1">{step.title}</h3>
                <p className="text-sm text-gray-500 mb-4">{step.subtitle}</p>
                
                <ul className="space-y-2">
                  {step.items.map((item, i) => (
                    <li key={i} className="flex items-start gap-2 text-xs text-gray-600">
                      <CheckCircle className="w-3 h-3 text-green-500 mt-0.5 flex-shrink-0" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="mt-8 bg-purple-50 border border-purple-200 rounded-xl p-6 text-center">
          <Shield className="w-12 h-12 text-purple-500 mx-auto mb-3" />
          <h3 className="text-lg font-bold text-gray-900 mb-2">View in Audit Module</h3>
          <p className="text-sm text-gray-600 mb-4">Complete audit trail available for review</p>
          <button className="px-6 py-2 bg-purple-500 text-white rounded-lg font-medium hover:bg-purple-600">
            View Audit Log
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Recent Audit Entries */}
        <div className="lg:col-span-2 bg-white rounded-xl shadow-sm border border-gray-200">
          <div className="p-6 border-b border-gray-200 flex items-center justify-between">
            <h2 className="text-lg font-bold text-gray-900">Recent Audit Entries</h2>
            <select className="px-3 py-1 border border-gray-300 rounded text-sm">
              <option>All Actions</option>
            </select>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50 border-b border-gray-200">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Action</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">User</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Risk Level</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Status</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Time</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {recentAudits.map((audit, index) => (
                  <tr key={index} className="hover:bg-gray-50">
                    <td className="px-6 py-4 text-sm text-gray-900">{audit.action}</td>
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-2">
                        <Avatar className="w-6 h-6">
                          <AvatarImage src={audit.userAvatar} />
                          <AvatarFallback>{audit.user[0]}</AvatarFallback>
                        </Avatar>
                        <span className="text-sm text-gray-900">{audit.user}</span>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <span className={`px-2 py-1 rounded text-xs font-medium ${
                        audit.riskLevel === "high" ? "bg-red-100 text-red-700" :
                        "bg-yellow-100 text-yellow-700"
                      }`}>
                        {audit.riskLevel}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                        audit.status === "completed" ? "bg-green-100 text-green-700" :
                        "bg-orange-100 text-orange-700"
                      }`}>
                        {audit.status}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-sm text-gray-500">{audit.time}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Security Alerts */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200">
          <div className="p-6 border-b border-gray-200">
            <h2 className="text-lg font-bold text-gray-900">Security Alerts</h2>
          </div>
          <div className="p-4 space-y-3">
            {securityAlerts.map((alert, index) => (
              <div 
                key={index}
                className={`p-4 rounded-lg border-l-4 ${
                  alert.severity === "high" ? "border-red-500 bg-red-50" :
                  alert.severity === "medium" ? "border-yellow-500 bg-yellow-50" :
                  "border-blue-500 bg-blue-50"
                }`}
              >
                <div className="flex items-start gap-2">
                  <AlertTriangle className={`w-4 h-4 mt-0.5 ${
                    alert.severity === "high" ? "text-red-500" :
                    alert.severity === "medium" ? "text-yellow-500" :
                    "text-blue-500"
                  }`} />
                  <div className="flex-1">
                    <h4 className="font-medium text-sm text-gray-900">{alert.title}</h4>
                    <p className="text-xs text-gray-600 mt-1">{alert.description}</p>
                    <p className="text-xs text-gray-500 mt-2">{alert.time}</p>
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
