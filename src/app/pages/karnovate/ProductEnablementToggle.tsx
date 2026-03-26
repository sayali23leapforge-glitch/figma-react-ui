import { BarChart3, Brain, Users, Shield, Smartphone, Check, AlertTriangle } from "lucide-react";
import { Badge } from "../../components/ui/badge";
import { Button } from "../../components/ui/button";
import { Switch } from "../../components/ui/switch";
import { Link } from "react-router";
import { Avatar, AvatarFallback, AvatarImage } from "../../components/ui/avatar";

export function ProductEnablementToggle() {
  const tenant = {
    name: "Acme Corporation",
    id: "TNT-001",
    domain: "acme.example.com",
    plan: "Enterprise Plan",
    status: "Active",
    users: 47,
  };

  const products = [
    {
      id: "analytics",
      icon: BarChart3,
      iconBg: "bg-blue-100",
      iconColor: "text-blue-600",
      name: "Analytics Suite",
      description: "Advanced data analytics and reporting",
      features: [
        "Real-time dashboards and visualizations",
        "Custom report builder",
        "Data export capabilities",
        "API access for integrations",
      ],
      currentStatus: {
        badge: "Active: 23 users actively using analytics features",
        usage: "Usage: 156 reports generated this month",
        badgeColor: "bg-green-100 text-green-700 border-green-200",
      },
      lastAccessed: "2 hours ago",
      enabled: true,
    },
    {
      id: "ai-assistant",
      icon: Brain,
      iconBg: "bg-purple-100",
      iconColor: "text-purple-600",
      name: "AI Assistant",
      description: "Intelligent automation and insights",
      features: [
        "Natural language query processing",
        "Automated workflow suggestions",
        "Predictive analytics",
        "Smart notifications",
      ],
      currentStatus: {
        badge: "Active: 31 users leveraging AI features",
        usage: "Usage: 89 AI queries processed today",
        badgeColor: "bg-green-100 text-green-700 border-green-200",
      },
      lastAccessed: "15 minutes ago",
      enabled: true,
    },
    {
      id: "collaboration",
      icon: Users,
      iconBg: "bg-green-100",
      iconColor: "text-green-600",
      name: "Collaboration Hub",
      description: "Team communication and project management",
      features: [
        "Real-time messaging and chat",
        "Project boards and task management",
        "File sharing and version control",
        "Video conferencing integration",
      ],
      currentStatus: {
        impact: "Impact Warning",
        warning: "Enabling this will affect all users. Consider notifying your team before activation.",
        warningColor: "bg-red-100 text-red-700 border-red-200",
      },
      status: "Not Activated",
      enabled: false,
    },
    {
      id: "security",
      icon: Shield,
      iconBg: "bg-red-100",
      iconColor: "text-red-600",
      name: "Advanced Security",
      description: "Enhanced security monitoring and controls",
      features: [
        "Multi-factor authentication enforcement",
        "Advanced threat detection",
        "Security audit trails",
        "Compliance reporting",
      ],
      currentStatus: {
        impact: "Critical Warning",
        warning: "High Impact: Disabling will remove MFA requirements and security monitoring for all 47 users.",
        warningColor: "bg-orange-100 text-orange-700 border-orange-200",
      },
      lastAccessed: "1 hour ago",
      enabled: true,
    },
    {
      id: "mobile",
      icon: Smartphone,
      iconBg: "bg-blue-100",
      iconColor: "text-blue-600",
      name: "Mobile Access",
      description: "Native mobile applications",
      features: [
        "iOS and Android applications",
        "Offline data synchronization",
        "Push notifications",
        "Biometric authentication",
      ],
      currentStatus: {
        badge: "Status: Not Activated",
        badgeColor: "bg-gray-100 text-gray-700 border-gray-200",
      },
      enabled: true,
    },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b border-gray-200 px-8 py-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Product Enablement</h1>
            <nav className="flex items-center gap-2 text-sm text-gray-500 mt-2">
              <Link to="/karnovate" className="hover:text-gray-700">Home</Link>
              <span>/</span>
              <Link to="/karnovate/iam" className="hover:text-gray-700">IAM</Link>
              <span>/</span>
              <Link to="/karnovate/tenants" className="hover:text-gray-700">Tenants</Link>
              <span>/</span>
              <span className="text-gray-900">Product Enablement</span>
            </nav>
          </div>
          <Button className="bg-orange-500 hover:bg-orange-600 text-white">
            Save Changes
          </Button>
        </div>
      </div>

      <div className="max-w-7xl mx-auto p-8">
        {/* Tenant Info */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 mb-6">
          <div className="flex items-center gap-4">
            <Avatar className="w-16 h-16 bg-blue-600 text-white text-2xl font-bold">
              <AvatarFallback className="bg-blue-600 text-white">AC</AvatarFallback>
            </Avatar>
            <div className="flex-1">
              <h2 className="text-2xl font-bold text-gray-900">{tenant.name}</h2>
              <div className="flex items-center gap-3 mt-2 text-sm text-gray-600">
                <span>Tenant ID: {tenant.id}</span>
                <span>•</span>
                <span>Domain: {tenant.domain}</span>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <Badge className="bg-purple-100 text-purple-700">{tenant.plan}</Badge>
              <Badge className="bg-green-100 text-green-700">{tenant.status}</Badge>
              <div className="text-right">
                <p className="text-2xl font-bold text-gray-900">{tenant.users}</p>
                <p className="text-sm text-gray-600">Users</p>
              </div>
            </div>
          </div>
        </div>

        {/* Important Notice */}
        <div className="bg-yellow-50 border border-yellow-200 rounded-xl p-4 mb-6">
          <div className="flex items-start gap-3">
            <AlertTriangle className="w-5 h-5 text-yellow-600 flex-shrink-0 mt-0.5" />
            <div>
              <h3 className="font-semibold text-gray-900 mb-1">Important Notice</h3>
              <p className="text-sm text-gray-700">
                Disabling products will immediately revoke access for all tenant users. This action cannot be undone and may affect ongoing operations.
              </p>
            </div>
          </div>
        </div>

        {/* Products */}
        <div className="grid grid-cols-2 gap-6">
          {products.map((product) => {
            const Icon = product.icon;
            return (
              <div key={product.id} className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-center gap-3">
                    <div className={`${product.iconBg} p-3 rounded-lg`}>
                      <Icon className={`w-6 h-6 ${product.iconColor}`} />
                    </div>
                    <div>
                      <h3 className="text-lg font-semibold text-gray-900">{product.name}</h3>
                      <p className="text-sm text-gray-600">{product.description}</p>
                    </div>
                  </div>
                  <Switch checked={product.enabled} className="data-[state=checked]:bg-blue-600" />
                </div>

                {/* Features */}
                <div className="space-y-2 mb-4">
                  {product.features.map((feature, index) => (
                    <div key={index} className="flex items-start gap-2 text-sm text-gray-700">
                      <Check className="w-4 h-4 text-green-600 flex-shrink-0 mt-0.5" />
                      <span>{feature}</span>
                    </div>
                  ))}
                </div>

                {/* Current Status */}
                {product.currentStatus.badge && (
                  <div className={`${product.currentStatus.badgeColor} rounded-lg p-4 border mb-3`}>
                    <div className="flex items-start gap-2">
                      {product.enabled ? (
                        <Check className="w-4 h-4 flex-shrink-0 mt-0.5" />
                      ) : (
                        <AlertTriangle className="w-4 h-4 flex-shrink-0 mt-0.5" />
                      )}
                      <div>
                        <p className="text-sm font-medium">{product.currentStatus.badge}</p>
                        {product.currentStatus.usage && (
                          <p className="text-sm mt-1">{product.currentStatus.usage}</p>
                        )}
                      </div>
                    </div>
                  </div>
                )}

                {product.currentStatus.impact && (
                  <div className={`${product.currentStatus.warningColor} rounded-lg p-4 border mb-3`}>
                    <div className="flex items-start gap-2">
                      <AlertTriangle className="w-4 h-4 flex-shrink-0 mt-0.5" />
                      <div>
                        <p className="text-sm font-medium">{product.currentStatus.impact}</p>
                        <p className="text-sm mt-1">{product.currentStatus.warning}</p>
                      </div>
                    </div>
                  </div>
                )}

                {/* Last Accessed */}
                {product.lastAccessed && (
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-gray-600">Last accessed:</span>
                    <span className="font-medium text-gray-900">{product.lastAccessed}</span>
                  </div>
                )}
                {product.status && (
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-gray-600">Status:</span>
                    <span className="font-medium text-gray-900">{product.status}</span>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
