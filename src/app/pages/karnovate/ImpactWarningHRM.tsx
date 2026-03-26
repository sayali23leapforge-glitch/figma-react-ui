import { AlertTriangle, Clock, Database, AlertCircle, Bell, Zap, CheckCircle, Server } from "lucide-react";
import { Button } from "../../components/ui/button";
import { Badge } from "../../components/ui/badge";
import { Link } from "react-router";

export function ImpactWarningHRM() {
  const databaseChanges = [
    {
      icon: Database,
      title: "New Tables",
      description: "15 tables will be created:",
      items: ["employees", "departments", "positions", "payroll", "attendance", "leaves", "benefits", "performance_reviews", "documents"],
    },
    {
      icon: Server,
      title: "Storage Impact",
      description: "Initial setup size:",
      items: ["50MB initial size", "Growth estimated at 10MB/month"],
    },
  ];

  const userNotifications = [
    {
      icon: Bell,
      title: "Email Notifications",
      items: ["247 users"],
    },
    {
      icon: Zap,
      title: "New Permissions",
      items: ["180 new roles created"],
    },
    {
      icon: AlertCircle,
      title: "System Alerts",
      items: ["Admin notifications"],
    },
  ];

  const performanceMetrics = [
    {
      icon: Clock,
      label: "Setup Time",
      value: "2-3 min",
      color: "text-blue-600",
      bg: "bg-blue-50",
    },
    {
      icon: Database,
      label: "Memory Usage",
      value: "+15MB",
      color: "text-purple-600",
      bg: "bg-purple-50",
    },
    {
      icon: Server,
      label: "CPU Impact",
      value: "Minimal",
      color: "text-green-600",
      bg: "bg-green-50",
    },
  ];

  const integrationDependencies = [
    {
      name: "IAM Integration",
      description: "User sync and authentication",
      status: "Ready",
      statusColor: "bg-green-100 text-green-700",
    },
    {
      name: "Email Service",
      description: "SMTP configuration required for notifications",
      status: "Setup Required",
      statusColor: "bg-yellow-100 text-yellow-700",
    },
    {
      name: "Tenant Management",
      description: "Multi-tenant user isolation",
      status: "Ready",
      statusColor: "bg-green-100 text-green-700",
    },
  ];

  const summaryStats = [
    { label: "New Tables", value: "15", color: "text-orange-600" },
    { label: "Records Notified", value: "247", color: "text-blue-600" },
    { label: "New Roles", value: "3", color: "text-purple-600" },
    { label: "Storage Used", value: "50MB", color: "text-green-600" },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b border-gray-200 px-8 py-6">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Impact Warning</h1>
          <nav className="flex items-center gap-2 text-sm text-gray-500 mt-2">
            <Link to="/karnovate" className="hover:text-gray-700">Home</Link>
            <span>/</span>
            <Link to="/karnovate/products-apps" className="hover:text-gray-700">Products & Apps</Link>
            <span>/</span>
            <Link to="/karnovate/products-apps/enable-product" className="hover:text-gray-700">Enable Product</Link>
            <span>/</span>
            <span className="text-gray-900">Impact Warning</span>
          </nav>
        </div>
      </div>

      <div className="max-w-7xl mx-auto p-8">
        {/* Main Alert */}
        <div className="bg-orange-50 border border-orange-200 rounded-xl p-6 mb-6">
          <div className="flex items-start gap-4">
            <div className="bg-orange-100 p-3 rounded-lg">
              <AlertTriangle className="w-6 h-6 text-orange-600" />
            </div>
            <div className="flex-1">
              <h2 className="text-lg font-semibold text-gray-900 mb-2">Impact Assessment Required</h2>
              <p className="text-gray-700 mb-4">
                Please review the following system impacts before enabling the Human Resource Management module:
              </p>
              <Badge className="bg-purple-100 text-purple-700">Human Resource Management</Badge>
            </div>
          </div>
        </div>

        {/* Database Schema Changes */}
        <div className="bg-red-50 border border-red-200 rounded-xl p-6 mb-6">
          <div className="flex items-start gap-4 mb-4">
            <div className="bg-red-100 p-2 rounded-lg">
              <Database className="w-5 h-5 text-red-600" />
            </div>
            <h3 className="font-semibold text-gray-900">Database Schema Changes</h3>
          </div>
          <p className="text-sm text-gray-600 mb-4">The following database modifications will be applied to your system:</p>
          
          <div className="grid grid-cols-2 gap-4">
            {databaseChanges.map((change, index) => {
              const Icon = change.icon;
              return (
                <div key={index} className="bg-white rounded-lg p-4 border border-red-100">
                  <div className="flex items-center gap-2 mb-3">
                    <Icon className="w-4 h-4 text-red-600" />
                    <h4 className="font-medium text-gray-900">{change.title}</h4>
                  </div>
                  <p className="text-sm text-gray-600 mb-2">{change.description}</p>
                  <ul className="space-y-1">
                    {change.items.map((item, idx) => (
                      <li key={idx} className="text-sm text-gray-700 flex items-center gap-2">
                        <span className="w-1 h-1 bg-red-400 rounded-full" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              );
            })}
          </div>

          <div className="mt-4 bg-red-100 border border-red-200 rounded-lg p-4">
            <div className="flex items-start gap-2">
              <AlertCircle className="w-5 h-5 text-red-600 flex-shrink-0 mt-0.5" />
              <div>
                <h4 className="font-medium text-gray-900 mb-1">Critical Warning</h4>
                <p className="text-sm text-gray-700">
                  Database changes cannot be easily reverted. Ensure you have a backup before proceeding.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* User Notifications & Access */}
        <div className="bg-yellow-50 border border-yellow-200 rounded-xl p-6 mb-6">
          <div className="flex items-start gap-4 mb-4">
            <div className="bg-yellow-100 p-2 rounded-lg">
              <Bell className="w-5 h-5 text-yellow-600" />
            </div>
            <h3 className="font-semibold text-gray-900">User Notifications & Access</h3>
          </div>
          <p className="text-sm text-gray-600 mb-4">All system users will be affected by this activation:</p>
          
          <div className="grid grid-cols-3 gap-4">
            {userNotifications.map((notification, index) => {
              const Icon = notification.icon;
              return (
                <div key={index} className="bg-white rounded-lg p-4 border border-yellow-100">
                  <div className="flex items-center gap-2 mb-2">
                    <Icon className="w-4 h-4 text-yellow-600" />
                    <h4 className="font-medium text-gray-900">{notification.title}</h4>
                  </div>
                  <ul className="space-y-1">
                    {notification.items.map((item, idx) => (
                      <li key={idx} className="text-sm text-gray-700">{item}</li>
                    ))}
                  </ul>
                </div>
              );
            })}
          </div>

          <div className="mt-4 bg-yellow-100 border border-yellow-200 rounded-lg p-4">
            <div className="flex items-start gap-2">
              <AlertCircle className="w-5 h-5 text-yellow-600 flex-shrink-0 mt-0.5" />
              <div>
                <h4 className="font-medium text-gray-900 mb-1">Notice</h4>
                <p className="text-sm text-gray-700">
                  Users will receive immediate notifications emails about the new HRM features and access changes.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* System Performance & Resources */}
        <div className="bg-blue-50 border border-blue-200 rounded-xl p-6 mb-6">
          <div className="flex items-start gap-4 mb-4">
            <div className="bg-blue-100 p-2 rounded-lg">
              <Server className="w-5 h-5 text-blue-600" />
            </div>
            <h3 className="font-semibold text-gray-900">System Performance & Resources</h3>
          </div>
          <p className="text-sm text-gray-600 mb-4">Expected system resource utilization changes:</p>
          
          <div className="grid grid-cols-3 gap-4">
            {performanceMetrics.map((metric, index) => {
              const Icon = metric.icon;
              return (
                <div key={index} className="bg-white rounded-lg p-4 border border-blue-100">
                  <div className="flex items-center gap-3 mb-2">
                    <div className={`${metric.bg} p-2 rounded-lg`}>
                      <Icon className={`w-5 h-5 ${metric.color}`} />
                    </div>
                    <div>
                      <div className="text-2xl font-bold text-gray-900">{metric.value}</div>
                      <div className="text-sm text-gray-600">{metric.label}</div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="mt-4 bg-blue-100 border border-blue-200 rounded-lg p-4">
            <div className="flex items-start gap-2">
              <CheckCircle className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
              <div>
                <h4 className="font-medium text-gray-900 mb-1">Performance Note</h4>
                <p className="text-sm text-gray-700">
                  System performance impact is expected to be minimal. No downtime required during activation.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Integration Dependencies */}
        <div className="bg-purple-50 border border-purple-200 rounded-xl p-6 mb-6">
          <div className="flex items-start gap-4 mb-4">
            <div className="bg-purple-100 p-2 rounded-lg">
              <Zap className="w-5 h-5 text-purple-600" />
            </div>
            <h3 className="font-semibold text-gray-900">Integration Dependencies</h3>
          </div>
          <p className="text-sm text-gray-600 mb-4">The following system integrations will be automatically configured:</p>
          
          <div className="space-y-3">
            {integrationDependencies.map((integration, index) => (
              <div key={index} className="bg-white rounded-lg p-4 border border-purple-100 flex items-start justify-between">
                <div className="flex items-start gap-3">
                  <div className="bg-purple-50 p-2 rounded-lg">
                    <CheckCircle className="w-4 h-4 text-purple-600" />
                  </div>
                  <div>
                    <h4 className="font-medium text-gray-900">{integration.name}</h4>
                    <p className="text-sm text-gray-600">{integration.description}</p>
                  </div>
                </div>
                <Badge className={integration.statusColor}>{integration.status}</Badge>
              </div>
            ))}
          </div>
        </div>

        {/* Summary of Changes */}
        <div className="bg-white border border-gray-200 rounded-xl p-6 mb-6">
          <h3 className="font-semibold text-gray-900 mb-6">Summary of Changes</h3>
          <div className="grid grid-cols-4 gap-6">
            {summaryStats.map((stat, index) => (
              <div key={index} className="text-center">
                <div className={`text-4xl font-bold ${stat.color} mb-1`}>{stat.value}</div>
                <div className="text-sm text-gray-600">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex items-center justify-between bg-white border border-gray-200 rounded-xl p-6">
          <Link to="/karnovate/products-apps/enable-product">
            <Button variant="outline" className="text-gray-700">
              Back to Product
            </Button>
          </Link>
          <Link to="/karnovate/products-apps/product-enabled-success">
            <Button className="bg-orange-500 hover:bg-orange-600 text-white">
              Acknowledge & Proceed
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );
}
