import { CheckCircle, Database, Bell, Shield, Link as LinkIcon, Upload, Building2, Clock, FileText } from "lucide-react";
import { Badge } from "../../components/ui/badge";
import { Button } from "../../components/ui/button";
import { Link } from "react-router";
import { Progress } from "../../components/ui/progress";

export function ProductActivatedSuccess() {
  const completedTasks = [
    {
      icon: Database,
      title: "Database Setup",
      description: "15 tables created successfully",
      iconBg: "bg-green-100",
      iconColor: "text-green-600",
    },
    {
      icon: Bell,
      title: "User Notifications",
      description: "247 users notified via email",
      iconBg: "bg-green-100",
      iconColor: "text-green-600",
    },
    {
      icon: Shield,
      title: "Permissions Setup",
      description: "HR roles and permissions configured",
      iconBg: "bg-green-100",
      iconColor: "text-green-600",
    },
    {
      icon: LinkIcon,
      title: "Integration Setup",
      description: "IAM and tenant management connected",
      iconBg: "bg-green-100",
      iconColor: "text-green-600",
    },
  ];

  const systemMetrics = [
    { label: "Setup Time", value: "2m 34s", color: "text-blue-600" },
    { label: "Storage Used", value: "52MB", color: "text-purple-600" },
    { label: "Success Rate", value: "100%", color: "text-green-600" },
    { label: "Errors", value: "0", color: "text-orange-600" },
  ];

  const nextSteps = [
    {
      icon: Upload,
      title: "Import Employee Data",
      description: "Upload existing employee records to populate your HRM system",
      action: "Start Import Process",
      actionColor: "text-blue-600",
      iconBg: "bg-blue-50",
      iconColor: "text-blue-600",
    },
    {
      icon: Building2,
      title: "Configure Departments",
      description: "Set up your organizational structure and department hierarchy",
      action: "Configure Departments",
      actionColor: "text-purple-600",
      iconBg: "bg-purple-50",
      iconColor: "text-purple-600",
    },
    {
      icon: Clock,
      title: "Setup Attendance Policies",
      description: "Define working hours, leave policies, and attendance rules",
      action: "Setup Policies",
      actionColor: "text-green-600",
      iconBg: "bg-green-50",
      iconColor: "text-green-600",
    },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b border-gray-200 px-8 py-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Product Activated Successfully</h1>
            <nav className="flex items-center gap-2 text-sm text-gray-500 mt-2">
              <Link to="/karnovate" className="hover:text-gray-700">Home</Link>
              <span>/</span>
              <Link to="/karnovate/products" className="hover:text-gray-700">Products & Apps</Link>
              <span>/</span>
              <span className="text-gray-900">Product Active</span>
            </nav>
          </div>
          <Badge className="bg-red-100 text-red-700">
            <div className="w-2 h-2 bg-red-600 rounded-full mr-2" />
            1
          </Badge>
        </div>
      </div>

      <div className="max-w-4xl mx-auto p-8">
        {/* Success Card */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-8 mb-6 text-center">
          <div className="flex justify-center mb-4">
            <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center">
              <CheckCircle className="w-12 h-12 text-green-600" />
            </div>
          </div>
          <h2 className="text-3xl font-bold text-gray-900 mb-3">Human Resource Management</h2>
          <p className="text-gray-600 mb-4">Product has been successfully activated and is now available for use.</p>
          <Badge className="bg-green-100 text-green-700 text-base px-4 py-2">
            Active & Running
          </Badge>
        </div>

        {/* Activation Summary */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 mb-6">
          <h3 className="font-semibold text-gray-900 mb-6">Activation Summary</h3>
          <p className="text-sm text-gray-600 mb-6">All system changes have been applied successfully</p>

          <div className="grid grid-cols-2 gap-6 mb-6">
            {/* Completed Tasks */}
            <div>
              <div className="flex items-center gap-2 mb-4">
                <CheckCircle className="w-5 h-5 text-green-600" />
                <h4 className="font-semibold text-gray-900">Completed Tasks</h4>
              </div>
              <div className="space-y-3">
                {completedTasks.map((task, index) => {
                  const Icon = task.icon;
                  return (
                    <div key={index} className="flex items-start gap-3 p-3 bg-gray-50 rounded-lg">
                      <div className={`${task.iconBg} p-2 rounded-lg flex-shrink-0`}>
                        <Icon className={`w-4 h-4 ${task.iconColor}`} />
                      </div>
                      <div>
                        <p className="font-medium text-gray-900 text-sm">{task.title}</p>
                        <p className="text-xs text-gray-600">{task.description}</p>
                      </div>
                      <CheckCircle className="w-4 h-4 text-green-600 flex-shrink-0 ml-auto" />
                    </div>
                  );
                })}
              </div>
            </div>

            {/* System Metrics */}
            <div>
              <div className="flex items-center gap-2 mb-4">
                <FileText className="w-5 h-5 text-blue-600" />
                <h4 className="font-semibold text-gray-900">System Metrics</h4>
              </div>
              <div className="space-y-4">
                {systemMetrics.map((metric, index) => (
                  <div key={index} className="flex items-center justify-between p-3 bg-blue-50 rounded-lg">
                    <span className="text-sm text-gray-700">{metric.label}</span>
                    <span className={`text-2xl font-bold ${metric.color}`}>{metric.value}</span>
                  </div>
                ))}
              </div>
              <div className="mt-4 p-3 bg-green-50 rounded-lg border border-green-200">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm font-medium text-gray-700">System Health</span>
                  <span className="text-sm font-semibold text-green-700">Excellent</span>
                </div>
                <Progress value={100} className="h-2 bg-green-200" />
              </div>
            </div>
          </div>
        </div>

        {/* Next Steps */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 mb-6">
          <h3 className="font-semibold text-gray-900 mb-2">Next Steps</h3>
          <p className="text-sm text-gray-600 mb-6">Complete your HRM setup with these recommended actions</p>

          <div className="space-y-4">
            {nextSteps.map((step, index) => {
              const Icon = step.icon;
              return (
                <div key={index} className="flex items-start gap-4 p-4 border border-gray-200 rounded-lg hover:border-blue-300 transition-colors">
                  <div className={`${step.iconBg} p-3 rounded-lg flex-shrink-0`}>
                    <Icon className={`w-6 h-6 ${step.iconColor}`} />
                  </div>
                  <div className="flex-1">
                    <h4 className="font-medium text-gray-900 mb-1">{step.title}</h4>
                    <p className="text-sm text-gray-600">{step.description}</p>
                  </div>
                  <Button variant="link" className={`${step.actionColor} flex-shrink-0`}>
                    {step.action} →
                  </Button>
                </div>
              );
            })}
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex items-center gap-3">
          <Button variant="outline" className="flex-1">
            <FileText className="w-4 h-4 mr-2" />
            View All Products
          </Button>
          <Button className="flex-1 bg-blue-600 hover:bg-blue-700 text-white">
            <Building2 className="w-4 h-4 mr-2" />
            Configure HRM Settings
          </Button>
        </div>
      </div>
    </div>
  );
}
