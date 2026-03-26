import { ArrowRight, UserPlus, Mail, ShieldCheck, CheckCircle } from "lucide-react";

export function UserManagementFlowDiagram() {
  const steps = [
    { icon: UserPlus, label: "Create User", description: "Admin initiates user creation", color: "bg-blue-500" },
    { icon: Mail, label: "Send Invitation", description: "Email sent to user", color: "bg-purple-500" },
    { icon: ShieldCheck, label: "Set Permissions", description: "Assign roles & access", color: "bg-orange-500" },
    { icon: CheckCircle, label: "Activation", description: "User account activated", color: "bg-green-500" },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-blue-50 flex items-center justify-center p-8">
      <div className="max-w-6xl w-full">
        {/* Title */}
        <div className="text-center mb-16">
          <h1 className="text-6xl font-bold text-gray-900 mb-4 tracking-tight">USER</h1>
          <h1 className="text-6xl font-bold text-gray-900 mb-4 tracking-tight">MANAGEMENT</h1>
          <h1 className="text-6xl font-bold text-gray-900 tracking-tight">FLOW</h1>
        </div>

        {/* Flow Diagram */}
        <div className="bg-white rounded-2xl shadow-xl p-12">
          <div className="flex items-center justify-between">
            {steps.map((step, index) => (
              <div key={index} className="flex items-center">
                <div className="flex flex-col items-center">
                  <div className={`w-20 h-20 ${step.color} rounded-xl flex items-center justify-center mb-4 shadow-lg`}>
                    <step.icon className="w-10 h-10 text-white" />
                  </div>
                  <h3 className="font-semibold text-gray-900 mb-2">{step.label}</h3>
                  <p className="text-sm text-gray-600 text-center max-w-[150px]">{step.description}</p>
                </div>
                {index < steps.length - 1 && (
                  <ArrowRight className="w-8 h-8 text-gray-400 mx-8 flex-shrink-0" />
                )}
              </div>
            ))}
          </div>

          {/* Additional Info */}
          <div className="mt-12 pt-8 border-t border-gray-200">
            <div className="grid grid-cols-3 gap-8">
              <div>
                <h4 className="font-semibold text-gray-900 mb-2">User Creation</h4>
                <p className="text-sm text-gray-600">Admin creates new user account with basic information and initial role assignment.</p>
              </div>
              <div>
                <h4 className="font-semibold text-gray-900 mb-2">Permission Setup</h4>
                <p className="text-sm text-gray-600">Configure access levels, product permissions, and security policies for the user.</p>
              </div>
              <div>
                <h4 className="font-semibold text-gray-900 mb-2">Activation & Access</h4>
                <p className="text-sm text-gray-600">User receives credentials and gains access to assigned products and features.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
