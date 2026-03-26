import { Shield, Lock, Key, Users, Database, FileText, Eye, Settings } from "lucide-react";
import { Badge } from "../../components/ui/badge";
import { Button } from "../../components/ui/button";
import { Link } from "react-router";
import { useState } from "react";

export function SecurityPolicyConfig() {
  const [activeTab, setActiveTab] = useState("security-policies");

  const policies = [
    {
      icon: Key,
      iconBg: "bg-blue-100",
      iconColor: "text-blue-600",
      name: "Password Policy",
      status: "Active",
      statusColor: "bg-green-100 text-green-700",
      lastUpdated: "Last updated 2 days ago",
      description: "Configure password complexity requirements and expiration policies",
      config: [
        { label: "Min Length:", value: "8 characters" },
        { label: "Complexity:", value: "High" },
        { label: "Expiration:", value: "90 days" },
        { label: "Affected Users:", value: "247" },
      ],
      buttonText: "Edit Rules",
      buttonColor: "bg-blue-600 hover:bg-blue-700",
      buttonIcon: Settings,
    },
    {
      icon: Lock,
      iconBg: "bg-purple-100",
      iconColor: "text-purple-600",
      name: "MFA Policy",
      status: "Pending",
      statusColor: "bg-yellow-100 text-yellow-700",
      lastUpdated: "Changes pending",
      description: "Multi-factor authentication requirements for enhanced security",
      config: [
        { label: "Enforcement:", value: "Optional" },
        { label: "Methods:", value: "SMS, App" },
        { label: "Grace Period:", value: "7 days" },
        { label: "Enrolled Users:", value: "156/247" },
      ],
      buttonText: "Enable Enforcement",
      buttonColor: "bg-purple-600 hover:bg-purple-700",
      buttonIcon: Lock,
    },
    {
      icon: Shield,
      iconBg: "bg-green-100",
      iconColor: "text-green-600",
      name: "Session Policy",
      status: "Active",
      statusColor: "bg-green-100 text-green-700",
      lastUpdated: "Updated today",
      description: "Session timeout and concurrent login management settings",
      config: [
        { label: "Timeout:", value: "30 minutes" },
        { label: "Max Sessions:", value: "3 devices" },
        { label: "Remember Me:", value: "7 days" },
        { label: "Active Sessions:", value: "189" },
      ],
      buttonText: "Timeout Settings",
      buttonColor: "bg-green-600 hover:bg-green-700",
      buttonIcon: Settings,
    },
    {
      icon: Users,
      iconBg: "bg-red-100",
      iconColor: "text-red-600",
      name: "Access Control",
      status: "Active",
      statusColor: "bg-green-100 text-green-700",
      lastUpdated: "Last updated 1 week ago",
      description: "Role-based access control and permission management",
      config: [
        { label: "RBAC Model:", value: "Hierarchical" },
        { label: "Default Role:", value: "Standard User" },
        { label: "Admin Approval:", value: "Required" },
        { label: "Total Roles:", value: "12" },
      ],
      buttonText: "Configure",
      buttonColor: "bg-red-600 hover:bg-red-700",
      buttonIcon: Settings,
    },
    {
      icon: Database,
      iconBg: "bg-yellow-100",
      iconColor: "text-yellow-600",
      name: "Data Retention",
      status: "Review Needed",
      statusColor: "bg-orange-100 text-orange-700",
      lastUpdated: "Expires in 30 days",
      description: "Data lifecycle management and automatic cleanup policies",
      config: [
        { label: "Log Retention:", value: "1 year" },
        { label: "User Data:", value: "3 years" },
        { label: "Backups:", value: "7 years" },
        { label: "Auto Cleanup:", value: "Enabled" },
      ],
      buttonText: "Review Policy",
      buttonColor: "bg-yellow-600 hover:bg-yellow-700",
      buttonIcon: Eye,
    },
    {
      icon: FileText,
      iconBg: "bg-purple-100",
      iconColor: "text-purple-600",
      name: "Compliance",
      status: "Compliant",
      statusColor: "bg-green-100 text-green-700",
      lastUpdated: "SOC 2, GDPR",
      description: "Regulatory compliance and audit trail management",
      config: [
        { label: "Standards:", value: "SOC 2, GDPR" },
        { label: "Audit Logs:", value: "Enabled" },
        { label: "Last Audit:", value: "15 days ago" },
        { label: "Next Review:", value: "45 days" },
      ],
      buttonText: "View Report",
      buttonColor: "bg-purple-600 hover:bg-purple-700",
      buttonIcon: Eye,
    },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b border-gray-200 px-8 py-6">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Security Policy Management</h1>
            <nav className="flex items-center gap-2 text-sm text-gray-500 mt-2">
              <Link to="/karnovate" className="text-blue-600 hover:text-blue-700">Home</Link>
              <span>/</span>
              <Link to="/karnovate/security" className="text-blue-600 hover:text-blue-700">Security</Link>
              <span>/</span>
              <span className="text-gray-900">Policies</span>
            </nav>
          </div>
          <div className="flex items-center gap-3">
            <div className="relative">
              <div className="absolute -top-1 -right-1 w-5 h-5 bg-red-500 rounded-full flex items-center justify-center">
                <span className="text-white text-xs font-semibold">3</span>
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

      <div className="max-w-7xl mx-auto p-8">
        {/* Product Header */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 mb-6">
          <div className="flex items-start justify-between">
            <div className="flex items-center gap-4">
              <div className="bg-blue-600 p-4 rounded-xl">
                <Shield className="w-8 h-8 text-white" />
              </div>
              <div>
                <h2 className="text-2xl font-bold text-gray-900">IAM Security Suite</h2>
                <p className="text-gray-600">Identity and Access Management Platform</p>
                <div className="flex items-center gap-3 mt-2">
                  <div className="flex items-center gap-1">
                    <div className="w-2 h-2 bg-green-500 rounded-full" />
                    <span className="text-sm text-gray-600">Active</span>
                  </div>
                  <span className="text-sm text-gray-400">Version 2.1.0</span>
                  <span className="text-sm text-gray-400">247 Users</span>
                </div>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <Button variant="outline">
                <span className="mr-2">⚙️</span>
                Configure
              </Button>
              <Button className="bg-blue-600 hover:bg-blue-700 text-white">
                <span className="mr-2">💾</span>
                Save Changes
              </Button>
            </div>
          </div>
        </div>

        {/* Tabs */}
        <div className="bg-white rounded-t-xl shadow-sm border border-gray-200 border-b-0">
          <div className="flex items-center gap-8 px-6">
            <button
              onClick={() => setActiveTab("overview")}
              className={`flex items-center gap-2 py-4 border-b-2 transition-colors ${
                activeTab === "overview"
                  ? "border-blue-600 text-blue-600"
                  : "border-transparent text-gray-600 hover:text-gray-900"
              }`}
            >
              <span className="text-lg">ℹ️</span>
              <span className="font-medium">Overview</span>
            </button>
            <button
              onClick={() => setActiveTab("users")}
              className={`flex items-center gap-2 py-4 border-b-2 transition-colors ${
                activeTab === "users"
                  ? "border-blue-600 text-blue-600"
                  : "border-transparent text-gray-600 hover:text-gray-900"
              }`}
            >
              <Users className="w-4 h-4" />
              <span className="font-medium">Users</span>
            </button>
            <button
              onClick={() => setActiveTab("roles")}
              className={`flex items-center gap-2 py-4 border-b-2 transition-colors ${
                activeTab === "roles"
                  ? "border-blue-600 text-blue-600"
                  : "border-transparent text-gray-600 hover:text-gray-900"
              }`}
            >
              <Shield className="w-4 h-4" />
              <span className="font-medium">Roles</span>
            </button>
            <button
              onClick={() => setActiveTab("security-policies")}
              className={`flex items-center gap-2 py-4 border-b-2 transition-colors ${
                activeTab === "security-policies"
                  ? "border-blue-600 text-blue-600"
                  : "border-transparent text-gray-600 hover:text-gray-900"
              }`}
            >
              <Shield className="w-4 h-4" />
              <span className="font-medium">Security Policies</span>
            </button>
            <button
              onClick={() => setActiveTab("access")}
              className={`flex items-center gap-2 py-4 border-b-2 transition-colors ${
                activeTab === "access"
                  ? "border-blue-600 text-blue-600"
                  : "border-transparent text-gray-600 hover:text-gray-900"
              }`}
            >
              <span className="text-lg">🔐</span>
              <span className="font-medium">Access</span>
            </button>
          </div>
        </div>

        {/* Content */}
        <div className="bg-white rounded-b-xl shadow-sm border border-gray-200 p-8">
          <div className="mb-6">
            <h3 className="text-xl font-bold text-gray-900">Security Policy Configuration</h3>
            <p className="text-gray-600">Configure and manage security policies for your organization</p>
          </div>

          {/* Policy Grid */}
          <div className="grid grid-cols-2 gap-6">
            {policies.map((policy, index) => {
              const Icon = policy.icon;
              const ButtonIcon = policy.buttonIcon;
              return (
                <div key={index} className="border border-gray-200 rounded-xl p-6 hover:border-blue-300 hover:shadow-md transition-all">
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex items-center gap-3">
                      <div className={`${policy.iconBg} p-3 rounded-xl`}>
                        <Icon className={`w-6 h-6 ${policy.iconColor}`} />
                      </div>
                      <div>
                        <h4 className="font-bold text-gray-900">{policy.name}</h4>
                        <div className="flex items-center gap-2 mt-1">
                          <Badge className={policy.statusColor}>{policy.status}</Badge>
                          <span className="text-xs text-gray-500">{policy.lastUpdated}</span>
                        </div>
                      </div>
                    </div>
                  </div>

                  <p className="text-sm text-gray-600 mb-4">{policy.description}</p>

                  <div className="grid grid-cols-2 gap-3 mb-4">
                    {policy.config.map((item, idx) => (
                      <div key={idx} className="bg-gray-50 p-2 rounded">
                        <p className="text-xs text-gray-500">{item.label}</p>
                        <p className="text-sm font-semibold text-gray-900">{item.value}</p>
                      </div>
                    ))}
                  </div>

                  <div className="flex items-center gap-2">
                    <Button className={`flex-1 ${policy.buttonColor} text-white`}>
                      <ButtonIcon className="w-4 h-4 mr-2" />
                      {policy.buttonText}
                    </Button>
                    <Button variant="outline" size="icon">
                      <Eye className="w-4 h-4" />
                    </Button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
