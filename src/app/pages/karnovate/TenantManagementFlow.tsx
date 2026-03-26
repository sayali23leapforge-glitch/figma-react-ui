import { Shield, Users, Building2, ArrowRight, CheckCircle, Settings, XCircle } from "lucide-react";
import { Badge } from "../../components/ui/badge";
import { Button } from "../../components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "../../components/ui/avatar";
import { Link } from "react-router";

export function TenantManagementFlow() {
  const flowSteps = [
    {
      number: "1",
      title: "Create Tenant",
      description: "Initialize new tenant with basic information",
      status: "complete",
      icon: Building2,
    },
    {
      number: "2",
      title: "Configure Settings",
      description: "Set up tenant preferences and configurations",
      status: "complete",
      icon: Settings,
    },
    {
      number: "3",
      title: "Assign Users",
      description: "Add users and assign roles",
      status: "current",
      icon: Users,
    },
    {
      number: "4",
      title: "Activate Tenant",
      description: "Enable tenant and grant access",
      status: "pending",
      icon: CheckCircle,
    },
  ];

  const suspensionFlow = [
    {
      step: "Pre-Suspension",
      actions: ["Review tenant activity", "Notify stakeholders", "Document reason"],
      color: "bg-blue-50 border-blue-200",
    },
    {
      step: "Suspension",
      actions: ["Terminate active sessions", "Revoke API access", "Block user logins"],
      color: "bg-orange-50 border-orange-200",
    },
    {
      step: "Post-Suspension",
      actions: ["Create audit log", "Monitor suspension", "Plan reactivation"],
      color: "bg-red-50 border-red-200",
    },
  ];

  return (
    <div className="flex h-screen bg-gray-50">
      {/* Sidebar */}
      <div className="w-64 bg-slate-900 text-white flex flex-col">
        <div className="p-4 border-b border-slate-800">
          <div className="flex items-center gap-3">
            <div className="bg-orange-500 p-2 rounded-lg">
              <Shield className="w-5 h-5" />
            </div>
            <div>
              <h1 className="font-bold">Karnovate</h1>
              <p className="text-xs text-slate-400">Enterprise Suite</p>
            </div>
          </div>
          <div className="flex items-center gap-2 mt-3">
            <div className="w-2 h-2 bg-green-500 rounded-full" />
            <span className="text-xs text-green-400">Production</span>
          </div>
        </div>

        <div className="p-4 border-b border-slate-800">
          <div className="flex items-center gap-2">
            <div className="bg-blue-600 p-2 rounded-full">
              <Users className="w-4 h-4" />
            </div>
            <div>
              <p className="text-sm font-semibold">IAM Admin</p>
              <p className="text-xs text-slate-400">Identity & Access</p>
            </div>
          </div>
        </div>

        <nav className="flex-1 p-4 space-y-1">
          <Link
            to="/karnovate"
            className="flex items-center gap-3 px-3 py-2 rounded-lg text-slate-300 hover:bg-slate-800"
          >
            <span className="text-lg">📊</span>
            <span className="text-sm">Dashboard</span>
          </Link>

          <div className="pt-4">
            <p className="text-xs text-slate-500 uppercase px-3 mb-2">Core Management</p>
            <Link
              to="/karnovate/tenants"
              className="flex items-center gap-3 px-3 py-2 rounded-lg bg-orange-500 text-white"
            >
              <Building2 className="w-4 h-4" />
              <span className="text-sm">Tenants</span>
            </Link>
          </div>
        </nav>

        <div className="p-4 border-t border-slate-800">
          <div className="flex items-center gap-3">
            <Avatar className="w-10 h-10">
              <AvatarImage src="https://i.pravatar.cc/150?img=33" />
              <AvatarFallback>MC</AvatarFallback>
            </Avatar>
            <div>
              <p className="text-sm font-semibold">Michael Chen</p>
              <p className="text-xs text-slate-400">Super Admin</p>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Header */}
        <div className="bg-white border-b border-gray-200 px-8 py-6">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">TENANT MANAGEMENT FLOW (SUPER ADMIN)</h1>
            <p className="text-gray-600 mt-2">Complete workflow for tenant lifecycle management</p>
          </div>
        </div>

        <div className="flex-1 overflow-auto p-8">
          {/* Tenant Creation Flow */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-8 mb-6">
            <h2 className="text-xl font-bold text-gray-900 mb-6">Tenant Creation Workflow</h2>

            <div className="relative">
              {/* Connection Line */}
              <div className="absolute top-8 left-8 right-8 h-0.5 bg-gray-300" style={{ width: 'calc(100% - 64px)' }} />

              <div className="grid grid-cols-4 gap-6 relative">
                {flowSteps.map((step, index) => {
                  const Icon = step.icon;
                  const isComplete = step.status === "complete";
                  const isCurrent = step.status === "current";

                  return (
                    <div key={index} className="flex flex-col items-center">
                      <div
                        className={`w-16 h-16 rounded-full flex items-center justify-center mb-4 relative z-10 ${
                          isComplete
                            ? "bg-green-600"
                            : isCurrent
                            ? "bg-blue-600"
                            : "bg-gray-300"
                        }`}
                      >
                        {isComplete ? (
                          <CheckCircle className="w-8 h-8 text-white" />
                        ) : (
                          <Icon className="w-8 h-8 text-white" />
                        )}
                      </div>
                      <div className="text-center">
                        <p className="font-bold text-gray-900 mb-1">{step.title}</p>
                        <p className="text-sm text-gray-600">{step.description}</p>
                        <Badge
                          className={`mt-2 ${
                            isComplete
                              ? "bg-green-100 text-green-700"
                              : isCurrent
                              ? "bg-blue-100 text-blue-700"
                              : "bg-gray-100 text-gray-700"
                          }`}
                        >
                          {step.status === "complete"
                            ? "Complete"
                            : step.status === "current"
                            ? "In Progress"
                            : "Pending"}
                        </Badge>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Suspension Workflow */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-8 mb-6">
            <h2 className="text-xl font-bold text-gray-900 mb-6">Tenant Suspension Workflow</h2>

            <div className="grid grid-cols-3 gap-6">
              {suspensionFlow.map((phase, index) => (
                <div key={index}>
                  <div className={`${phase.color} border rounded-xl p-6`}>
                    <h3 className="font-bold text-gray-900 mb-4">{phase.step}</h3>
                    <ul className="space-y-2">
                      {phase.actions.map((action, idx) => (
                        <li key={idx} className="flex items-start gap-2 text-sm text-gray-700">
                          <CheckCircle className="w-4 h-4 mt-0.5 flex-shrink-0 text-gray-600" />
                          <span>{action}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  {index < suspensionFlow.length - 1 && (
                    <div className="flex justify-center my-4">
                      <ArrowRight className="w-6 h-6 text-gray-400" />
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Quick Actions */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-8">
            <h2 className="text-xl font-bold text-gray-900 mb-6">Tenant Management Actions</h2>

            <div className="grid grid-cols-3 gap-6">
              <Link
                to="/karnovate/tenants/create"
                className="border border-gray-200 rounded-xl p-6 hover:border-blue-300 transition-colors group"
              >
                <div className="bg-blue-100 w-12 h-12 rounded-lg flex items-center justify-center mb-4 group-hover:bg-blue-200">
                  <Building2 className="w-6 h-6 text-blue-600" />
                </div>
                <h3 className="font-bold text-gray-900 mb-2">Create New Tenant</h3>
                <p className="text-sm text-gray-600">Add a new organization to the platform</p>
              </Link>

              <Link
                to="/karnovate/tenants/list"
                className="border border-gray-200 rounded-xl p-6 hover:border-blue-300 transition-colors group"
              >
                <div className="bg-purple-100 w-12 h-12 rounded-lg flex items-center justify-center mb-4 group-hover:bg-purple-200">
                  <Users className="w-6 h-6 text-purple-600" />
                </div>
                <h3 className="font-bold text-gray-900 mb-2">View All Tenants</h3>
                <p className="text-sm text-gray-600">Browse and manage existing tenants</p>
              </Link>

              <Link
                to="/karnovate/tenants/suspended"
                className="border border-gray-200 rounded-xl p-6 hover:border-blue-300 transition-colors group"
              >
                <div className="bg-red-100 w-12 h-12 rounded-lg flex items-center justify-center mb-4 group-hover:bg-red-200">
                  <XCircle className="w-6 h-6 text-red-600" />
                </div>
                <h3 className="font-bold text-gray-900 mb-2">Suspended Tenants</h3>
                <p className="text-sm text-gray-600">Review and manage suspended accounts</p>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
