import { Shield, Key, Lock, AlertTriangle, Clock, Users, Globe, CheckCircle2, Filter } from "lucide-react";
import { Badge } from "../../components/ui/badge";
import { Button } from "../../components/ui/button";
import { Progress } from "../../components/ui/progress";
import { Link } from "react-router";

export function SecurityPoliciesOverview() {
  const complianceStats = [
    { icon: CheckCircle2, iconBg: "bg-green-500", label: "94%", sublabel: "Compliance Score" },
    { icon: Shield, iconBg: "bg-blue-500", label: "12", sublabel: "Active Policies" },
    { icon: AlertTriangle, iconBg: "bg-orange-500", label: "3", sublabel: "Violations" },
    { icon: Clock, iconBg: "bg-purple-500", label: "2h", sublabel: "Last Updated" },
  ];

  const policies = [
    {
      icon: Key,
      iconBg: "bg-purple-100",
      iconColor: "text-purple-600",
      name: "Password Policy",
      description: "Enforce strong password requirements and rotation schedules",
      status: "COMPLIANT",
      statusColor: "bg-green-100 text-green-700",
      details: [
        { label: "Minimum Length", value: "12 characters" },
        { label: "Rotation Period", value: "90 days" },
        { label: "History Check", value: "Last 5" },
        { label: "Complexity", value: "High" },
      ],
      complianceRate: 98,
      complianceColor: "bg-purple-600",
    },
    {
      icon: Lock,
      iconBg: "bg-blue-100",
      iconColor: "text-blue-600",
      name: "Multi-Factor Authentication",
      description: "Require additional verification for secure access",
      status: "PARTIAL",
      statusColor: "bg-yellow-100 text-yellow-700",
      details: [
        { label: "Enforcement", value: "Required" },
        { label: "Enrolled Users", value: "189 / 247" },
        { label: "Allowed Methods", value: "4 types" },
        { label: "Grace Period", value: "7 days" },
      ],
      complianceRate: 76,
      complianceColor: "bg-blue-600",
    },
    {
      icon: Clock,
      iconBg: "bg-green-100",
      iconColor: "text-green-600",
      name: "Session Management",
      description: "Control session timeout and concurrent login policies",
      status: "COMPLIANT",
      statusColor: "bg-green-100 text-green-700",
      details: [
        { label: "Idle Timeout", value: "30 minutes" },
        { label: "Max Duration", value: "8 hours" },
        { label: "Concurrent Sessions", value: "3 devices" },
        { label: "Auto Logout", value: "Enabled" },
      ],
      complianceRate: 100,
      complianceColor: "bg-green-600",
    },
  ];

  const additionalPolicies = [
    {
      icon: Globe,
      iconBg: "bg-red-100",
      iconColor: "text-red-600",
      name: "IP Allowlist Policy",
      status: "ACTIVE",
      statusColor: "bg-green-100 text-green-700",
      description: "Restrict access to approved IP addresses and ranges",
      stats: [
        { label: "Allowed IPs", value: "24 ranges" },
        { label: "Blocked Today", value: "7 attempts" },
      ],
    },
    {
      icon: Users,
      iconBg: "bg-orange-100",
      iconColor: "text-orange-600",
      name: "Account Lockout Policy",
      status: "ACTIVE",
      statusColor: "bg-green-100 text-green-700",
      description: "Automatically lock accounts after failed login attempts",
      stats: [
        { label: "Failed Attempts", value: "5 tries" },
        { label: "Lockout Duration", value: "15 minutes" },
      ],
    },
  ];

  const recentChanges = [
    {
      icon: Key,
      iconBg: "bg-purple-100",
      iconColor: "text-purple-600",
      title: "Password complexity updated",
      description: "Minimum length increased to 12 characters",
      time: "2 hours ago",
    },
    {
      icon: Lock,
      iconBg: "bg-blue-100",
      iconColor: "text-blue-600",
      title: "MFA grace period reduced",
      description: "Changed from 14 days to 7 days",
      time: "1 day ago",
    },
    {
      icon: Clock,
      iconBg: "bg-green-100",
      iconColor: "text-green-600",
      title: "Session timeout adjusted",
      description: "Idle timeout set to 30 minutes",
      time: "3 days ago",
    },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b border-gray-200 px-8 py-6">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Security Policies</h1>
            <nav className="flex items-center gap-2 text-sm text-gray-500 mt-2">
              <Link to="/karnovate" className="text-blue-600 hover:text-blue-700">Home</Link>
              <span>/</span>
              <Link to="/karnovate/iam" className="text-blue-600 hover:text-blue-700">IAM</Link>
              <span>/</span>
              <span className="text-gray-900">Security Policies</span>
            </nav>
          </div>
          <div className="flex items-center gap-3">
            <div className="relative">
              <div className="absolute -top-1 -right-1 w-5 h-5 bg-red-500 rounded-full flex items-center justify-center">
                <span className="text-white text-xs font-semibold">12</span>
              </div>
              <Button variant="outline" size="icon" className="w-10 h-10">
                <span className="text-xl">🔔</span>
              </Button>
            </div>
            <Button className="bg-orange-500 hover:bg-orange-600 text-white">
              + New Policy
            </Button>
          </div>
        </div>
      </div>

      <div className="p-8">
        {/* Compliance Overview Banner */}
        <div className="bg-gradient-to-r from-blue-600 to-blue-700 rounded-xl shadow-lg p-8 mb-6 text-white">
          <div className="flex items-start justify-between mb-6">
            <div>
              <h2 className="text-2xl font-bold mb-2">Security Compliance Overview</h2>
              <p className="text-blue-100">Monitor and manage your organization's security policy compliance</p>
            </div>
            <div className="bg-white p-4 rounded-xl">
              <Shield className="w-10 h-10 text-blue-600" />
            </div>
          </div>

          <div className="grid grid-cols-4 gap-6">
            {complianceStats.map((stat, index) => {
              const Icon = stat.icon;
              return (
                <div key={index} className="bg-blue-500/30 backdrop-blur rounded-xl p-4">
                  <div className={`${stat.iconBg} w-10 h-10 rounded-lg flex items-center justify-center mb-3`}>
                    <Icon className="w-6 h-6 text-white" />
                  </div>
                  <h3 className="text-3xl font-bold mb-1">{stat.label}</h3>
                  <p className="text-sm text-blue-100">{stat.sublabel}</p>
                </div>
              );
            })}
          </div>
        </div>

        {/* Filters */}
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-bold text-gray-900">Policy Categories</h2>
          <div className="flex items-center gap-3">
            <Button variant="outline" size="sm">
              <Filter className="w-4 h-4 mr-2" />
              Filter
            </Button>
            <Button variant="outline" size="sm">
              Export Report
            </Button>
          </div>
        </div>

        {/* Main Policies */}
        <div className="grid grid-cols-3 gap-6 mb-6">
          {policies.map((policy, index) => {
            const Icon = policy.icon;
            return (
              <div key={index} className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 hover:shadow-md transition-shadow">
                <div className="flex items-start justify-between mb-4">
                  <div className={`${policy.iconBg} p-3 rounded-xl`}>
                    <Icon className={`w-6 h-6 ${policy.iconColor}`} />
                  </div>
                  <Badge className={policy.statusColor}>{policy.status}</Badge>
                </div>

                <h3 className="font-bold text-gray-900 mb-2">{policy.name}</h3>
                <p className="text-sm text-gray-600 mb-4">{policy.description}</p>

                <div className="space-y-2 mb-4">
                  {policy.details.map((detail, idx) => (
                    <div key={idx} className="flex items-center justify-between text-xs">
                      <span className="text-gray-600 flex items-center gap-1">
                        <span className={`${policy.iconColor}`}>●</span>
                        {detail.label}
                      </span>
                      <span className="font-medium text-gray-900">{detail.value}</span>
                    </div>
                  ))}
                </div>

                <div className="mb-3">
                  <div className="flex items-center justify-between text-xs mb-1">
                    <span className="text-gray-600">Compliance Rate</span>
                    <span className="font-semibold text-gray-900">{policy.complianceRate}%</span>
                  </div>
                  <Progress value={policy.complianceRate} className={`h-2 ${policy.complianceColor}`} />
                </div>

                <Button className={`w-full ${policy.iconColor} bg-transparent border-2 hover:bg-gray-50`}>
                  Configure
                </Button>
              </div>
            );
          })}
        </div>

        {/* Additional Policies */}
        <div className="grid grid-cols-2 gap-6 mb-6">
          {additionalPolicies.map((policy, index) => {
            const Icon = policy.icon;
            return (
              <div key={index} className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 hover:shadow-md transition-shadow">
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-center gap-3">
                    <div className={`${policy.iconBg} p-3 rounded-xl`}>
                      <Icon className={`w-6 h-6 ${policy.iconColor}`} />
                    </div>
                    <div>
                      <h3 className="font-bold text-gray-900">{policy.name}</h3>
                      <Badge className={policy.statusColor}>{policy.status}</Badge>
                    </div>
                  </div>
                  <Button variant="ghost" size="icon">
                    <span className="text-gray-400">→</span>
                  </Button>
                </div>

                <p className="text-sm text-gray-600 mb-4">{policy.description}</p>

                <div className="grid grid-cols-2 gap-4">
                  {policy.stats.map((stat, idx) => (
                    <div key={idx} className="bg-gray-50 p-3 rounded-lg">
                      <p className="text-xs text-gray-600 mb-1">{stat.label}</p>
                      <p className="font-semibold text-gray-900">{stat.value}</p>
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>

        {/* Recent Changes */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-gray-900">Recent Policy Changes</h3>
            <Link to="/karnovate/audit-logs" className="text-sm text-blue-600 hover:text-blue-700">
              View All
            </Link>
          </div>

          <div className="space-y-3">
            {recentChanges.map((change, index) => {
              const Icon = change.icon;
              return (
                <div key={index} className="flex items-start gap-3 p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors">
                  <div className={`${change.iconBg} p-2 rounded-lg flex-shrink-0`}>
                    <Icon className={`w-4 h-4 ${change.iconColor}`} />
                  </div>
                  <div className="flex-1">
                    <p className="font-medium text-gray-900">{change.title}</p>
                    <p className="text-sm text-gray-600">{change.description}</p>
                  </div>
                  <span className="text-xs text-gray-500 whitespace-nowrap">{change.time}</span>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
