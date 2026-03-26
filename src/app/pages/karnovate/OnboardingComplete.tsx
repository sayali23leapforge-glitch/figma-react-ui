import { CheckCircle, Laptop, Keyboard, Monitor, Mouse, ArrowLeft, Download, User } from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "../../components/ui/avatar";

export function OnboardingComplete() {
  const checklistItems = [
    {
      title: "Manager Approval",
      description: "Approved by David Martinez on Dec 10, 2024",
      completed: true,
    },
    {
      title: "IT Provisioning",
      description: "Equipment delivered and configured on Dec 14, 2024",
      completed: true,
    },
    {
      title: "Document Verification",
      description: "All documents verified and archived",
      completed: true,
    },
    {
      title: "Training & Orientation",
      description: "Completed orientation sessions and training modules",
      completed: true,
    },
    {
      title: "Access & Permissions",
      description: "All system access and permissions configured",
      completed: true,
    },
  ];

  const equipment = [
    { name: "MacBook Pro 16\" M3", serial: "MBP-3534-987", icon: Laptop },
    { name: "Dell 27\" 4K Monitor", serial: "DELL-9043-562", icon: Monitor },
    { name: "Mechanical Keyboard", serial: "Model: Keychron K8", icon: Keyboard },
    { name: "Wireless Mouse", serial: "Model: Logitech MX Master 3", icon: Mouse },
  ];

  return (
    <div className="p-6">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Onboarding Complete</h1>
          <nav className="flex items-center gap-2 text-sm text-gray-500 mt-2">
            <span>Home</span>
            <span>/</span>
            <span>HRM</span>
            <span>/</span>
            <span className="text-gray-900">Onboarding Complete</span>
          </nav>
        </div>
        <button className="px-4 py-2 bg-orange-500 text-white rounded-lg hover:bg-orange-600">
          + New Employee
        </button>
      </div>

      {/* Success Banner */}
      <div className="bg-green-50 border border-green-200 rounded-xl p-8 mb-8 text-center">
        <div className="inline-flex items-center justify-center w-16 h-16 bg-green-500 rounded-full mb-4">
          <CheckCircle className="w-8 h-8 text-white" />
        </div>
        <h2 className="text-2xl font-bold text-gray-900 mb-2">Onboarding Completed Successfully!</h2>
        <p className="text-gray-700 mb-6">Sarah Johnson is now fully onboarded and ready to start</p>
        
        <div className="flex items-center justify-center gap-8 text-sm">
          <div>
            <p className="text-gray-600 mb-1">Start Date</p>
            <p className="font-bold text-gray-900">Dec 15, 2024</p>
          </div>
          <div className="w-px h-12 bg-gray-300"></div>
          <div>
            <p className="text-gray-600 mb-1">Department</p>
            <p className="font-bold text-gray-900">Engineering</p>
          </div>
          <div className="w-px h-12 bg-gray-300"></div>
          <div>
            <p className="text-gray-600 mb-1">Role</p>
            <p className="font-bold text-gray-900">Senior Developer</p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Main Content */}
        <div className="lg:col-span-2 space-y-6">
          {/* Employee Info */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <h2 className="text-lg font-bold text-gray-900 mb-6">Sarah Johnson</h2>
            
            <div className="flex items-start gap-6 mb-6">
              <Avatar className="w-24 h-24">
                <AvatarImage src="https://i.pravatar.cc/150?img=5" />
                <AvatarFallback>SJ</AvatarFallback>
              </Avatar>
              <div className="flex-1">
                <p className="text-xl font-bold text-gray-900 mb-1">Sarah Johnson</p>
                <p className="text-gray-600 mb-3">Senior Developer • Engineering</p>
                <div className="flex gap-2">
                  <span className="px-3 py-1 bg-green-100 text-green-700 rounded-full text-sm font-medium">
                    Active
                  </span>
                  <span className="px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-sm font-medium">
                    Full-time
                  </span>
                  <span className="px-3 py-1 bg-purple-100 text-purple-700 rounded-full text-sm font-medium">
                    Remote
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Onboarding Checklist */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <h2 className="text-lg font-bold text-gray-900 mb-2">Onboarding Checklist</h2>
            <p className="text-sm text-gray-600 mb-6">All tasks completed successfully</p>
            
            <div className="space-y-4">
              {checklistItems.map((item, index) => (
                <div key={index} className="bg-green-50 border border-green-200 rounded-lg p-4 flex items-start gap-4">
                  <div className="w-8 h-8 bg-green-500 rounded-full flex items-center justify-center flex-shrink-0">
                    <CheckCircle className="w-5 h-5 text-white" />
                  </div>
                  <div className="flex-1">
                    <p className="font-medium text-gray-900 mb-1">{item.title}</p>
                    <p className="text-sm text-gray-600">{item.description}</p>
                  </div>
                  <span className="px-2 py-1 bg-green-100 text-green-700 rounded text-xs font-medium">
                    Completed
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Equipment Summary */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <h2 className="text-lg font-bold text-gray-900 mb-6">Equipment Summary</h2>
            
            <div className="grid grid-cols-2 gap-4">
              {equipment.map((item) => (
                <div key={item.name} className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                  <div className="flex items-center gap-3 mb-2">
                    <div className="w-10 h-10 bg-blue-500 rounded-lg flex items-center justify-center">
                      <item.icon className="w-5 h-5 text-white" />
                    </div>
                    <div className="flex-1">
                      <p className="font-medium text-gray-900 text-sm">{item.name}</p>
                      <p className="text-xs text-gray-600">{item.serial}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Next Steps */}
          <div className="bg-blue-50 border border-blue-200 rounded-xl p-6">
            <h2 className="text-lg font-bold text-gray-900 mb-4">Next Steps</h2>
            <div className="space-y-3">
              <div className="flex items-start gap-3">
                <span className="text-blue-600 text-lg">→</span>
                <p className="text-sm text-gray-700">Employee will receive welcome email with first-day instructions</p>
              </div>
              <div className="flex items-start gap-3">
                <span className="text-blue-600 text-lg">→</span>
                <p className="text-sm text-gray-700">Manager will be notified to schedule team introduction meeting</p>
              </div>
              <div className="flex items-start gap-3">
                <span className="text-blue-600 text-lg">→</span>
                <p className="text-sm text-gray-700">HR will conduct 30-day check-in on Jan 15, 2025</p>
              </div>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex gap-4">
            <button className="flex-1 px-6 py-3 bg-blue-500 text-white rounded-lg hover:bg-blue-600 flex items-center justify-center gap-2">
              <User className="w-5 h-5" />
              View Employee Profile
            </button>
            <button className="flex-1 px-6 py-3 border-2 border-orange-500 text-orange-700 rounded-lg hover:bg-orange-50 flex items-center justify-center gap-2">
              <Download className="w-5 h-5" />
              Download Summary
            </button>
            <button className="flex-1 px-6 py-3 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 flex items-center justify-center gap-2">
              <ArrowLeft className="w-5 h-5" />
              Back to Dashboard
            </button>
          </div>
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          {/* Timeline */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <h3 className="font-bold text-gray-900 mb-4">Onboarding Timeline</h3>
            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <div className="w-2 h-2 rounded-full bg-green-500 mt-2"></div>
                <div>
                  <p className="text-sm font-medium text-gray-900">Offer Accepted</p>
                  <p className="text-xs text-gray-500">Nov 20, 2024</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <div className="w-2 h-2 rounded-full bg-green-500 mt-2"></div>
                <div>
                  <p className="text-sm font-medium text-gray-900">Documents Submitted</p>
                  <p className="text-xs text-gray-500">Nov 28, 2024</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <div className="w-2 h-2 rounded-full bg-green-500 mt-2"></div>
                <div>
                  <p className="text-sm font-medium text-gray-900">Equipment Shipped</p>
                  <p className="text-xs text-gray-500">Dec 10, 2024</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <div className="w-2 h-2 rounded-full bg-green-500 mt-2"></div>
                <div>
                  <p className="text-sm font-medium text-gray-900">Onboarding Complete</p>
                  <p className="text-xs text-gray-500">Dec 15, 2024</p>
                </div>
              </div>
            </div>
          </div>

          {/* Quick Stats */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <h3 className="font-bold text-gray-900 mb-4">Onboarding Stats</h3>
            <div className="space-y-4">
              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm text-gray-700">Duration</span>
                  <span className="font-bold text-gray-900">25 days</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div className="bg-green-500 h-2 rounded-full" style={{ width: "100%" }} />
                </div>
              </div>
              <div>
                <div className="flex items-center justify-between mb-1">
                  <span className="text-sm text-gray-700">Tasks Completed</span>
                  <span className="font-bold text-gray-900">5/5</span>
                </div>
              </div>
              <div>
                <div className="flex items-center justify-between mb-1">
                  <span className="text-sm text-gray-700">Documents Verified</span>
                  <span className="font-bold text-gray-900">8/8</span>
                </div>
              </div>
            </div>
          </div>

          {/* Manager Info */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <h3 className="font-bold text-gray-900 mb-4">Reporting Manager</h3>
            <div className="flex items-center gap-3">
              <Avatar>
                <AvatarImage src="https://i.pravatar.cc/150?img=7" />
                <AvatarFallback>DM</AvatarFallback>
              </Avatar>
              <div>
                <p className="font-medium text-gray-900">David Martinez</p>
                <p className="text-sm text-gray-600">Engineering Manager</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}