import { Avatar, AvatarFallback, AvatarImage } from "../../components/ui/avatar";

export function TicketCreatedSuccessfully() {
  return (
    <div className="p-6">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Ticket Created Successfully</h1>
          <nav className="flex items-center gap-2 text-sm text-gray-500 mt-1">
            <span className="text-blue-600">Home</span> / <span className="text-blue-600">Tickets</span> / <span className="text-gray-900">Ticket Created</span>
          </nav>
        </div>
        <div className="flex gap-2">
          <button className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50">View All Tickets</button>
          <button className="px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600">Create Another</button>
        </div>
      </div>

      {/* Success Banner */}
      <div className="bg-green-50 rounded-xl p-8 mb-6 text-center">
        <div className="w-20 h-20 bg-green-500 rounded-full flex items-center justify-center mx-auto mb-4">
          <span className="text-white text-4xl">✓</span>
        </div>
        <h2 className="text-2xl font-bold text-gray-900 mb-2">Ticket Created Successfully!</h2>
        <p className="text-gray-600 mb-4">Your support ticket has been created and assigned to our team.</p>
        <div className="flex items-center justify-center gap-2">
          <p className="text-sm text-gray-600">Ticket ID:</p>
          <span className="font-bold text-gray-900 text-lg">#TK-2024-001</span>
          <button className="text-blue-600 hover:underline text-sm">📋</button>
        </div>
      </div>

      <div className="grid grid-cols-3 gap-6">
        {/* Ticket Details */}
        <div className="col-span-2 bg-white rounded-xl shadow-sm border">
          <div className="p-6 border-b">
            <h3 className="font-bold text-gray-900">Ticket Details</h3>
          </div>

          <div className="p-6">
            <div className="grid grid-cols-2 gap-6 mb-6">
              <div>
                <label className="block text-sm text-gray-500 mb-2">Customer</label>
                <div className="flex items-center gap-3">
                  <Avatar>
                    <AvatarImage src="https://i.pravatar.cc/150?img=7" />
                    <AvatarFallback>JS</AvatarFallback>
                  </Avatar>
                  <div>
                    <p className="font-medium text-gray-900">John Smith</p>
                    <p className="text-sm text-gray-500">john.smith@company.com</p>
                  </div>
                </div>
              </div>

              <div>
                <label className="block text-sm text-gray-500 mb-2">Priority</label>
                <span className="px-3 py-1 bg-red-100 text-red-700 rounded font-medium inline-flex items-center gap-1">
                  🔺 High
                </span>
              </div>

              <div>
                <label className="block text-sm text-gray-500 mb-2">Category</label>
                <p className="text-gray-900">Technical Support</p>
              </div>

              <div>
                <label className="block text-sm text-gray-500 mb-2">Assigned To</label>
                <div className="flex items-center gap-2">
                  <Avatar className="w-6 h-6">
                    <AvatarImage src="https://i.pravatar.cc/150?img=5" />
                    <AvatarFallback>AM</AvatarFallback>
                  </Avatar>
                  <p className="text-gray-900">Alex Morgan</p>
                </div>
              </div>
            </div>

            <div className="mb-6">
              <label className="block text-sm text-gray-500 mb-2">Subject</label>
              <p className="text-gray-900 font-medium">Login issues with mobile application</p>
            </div>

            <div className="mb-6">
              <label className="block text-sm text-gray-500 mb-2">Description</label>
              <p className="text-gray-700 leading-relaxed">
                Customer is experiencing login issues with the mobile application. The app crashes when attempting to sign in with their credentials. This has been happening for the past 2 days across multiple devices.
              </p>
            </div>

            <div>
              <label className="block text-sm text-gray-500 mb-2">Tags</label>
              <div className="flex gap-2">
                {["mobile", "login", "crash"].map((tag) => (
                  <span key={tag} className="px-3 py-1 bg-blue-100 text-blue-700 rounded text-sm">{tag}</span>
                ))}
              </div>
            </div>
          </div>

          <div className="p-6 border-t bg-gray-50">
            <h4 className="font-bold text-gray-900 mb-4">What Happens Next?</h4>
            <div className="space-y-4">
              {[
                { step: 1, title: "Automatic Assignment", desc: "Your ticket has been assigned to Alex Morgan, our technical support specialist.", icon: "🤖", color: "bg-blue-500" },
                { step: 2, title: "Initial Response", desc: "You will receive an initial response within 2 hours during business hours.", icon: "💬", color: "bg-green-500" },
                { step: 3, title: "Investigation & Resolution", desc: "Our team will investigate and work towards resolving your issue.", icon: "🔍", color: "bg-purple-500" },
                { step: 4, title: "Closure & Feedback", desc: "Once resolved, we'll close the ticket and request your feedback.", icon: "✓", color: "bg-gray-500" },
              ].map((item) => (
                <div key={item.step} className="flex items-start gap-4">
                  <div className={`w-10 h-10 ${item.color} text-white rounded-full flex items-center justify-center font-bold flex-shrink-0`}>
                    {item.step}
                  </div>
                  <div className="flex-1">
                    <p className="font-medium text-gray-900 mb-1">{item.title}</p>
                    <p className="text-sm text-gray-600">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          {/* Current Status */}
          <div className="bg-white rounded-xl shadow-sm border p-6">
            <h3 className="font-bold text-gray-900 mb-4">Current Status</h3>
            <div className="space-y-3">
              <div>
                <label className="block text-sm text-gray-500 mb-1">Status</label>
                <span className="px-3 py-1 bg-blue-100 text-blue-700 rounded font-medium inline-flex items-center gap-1">
                  🔵 Open
                </span>
              </div>
              <div>
                <label className="block text-sm text-gray-500 mb-1">Created</label>
                <p className="text-gray-900">Today, 2:30 PM</p>
              </div>
              <div>
                <label className="block text-sm text-gray-500 mb-1">Last Updated</label>
                <p className="text-gray-900">Today, 2:30 PM</p>
              </div>
              <div>
                <label className="block text-sm text-gray-500 mb-1">Expected Resolution</label>
                <p className="text-gray-900">Tomorrow, 4:30 PM</p>
              </div>
            </div>
          </div>

          {/* Customer Information */}
          <div className="bg-white rounded-xl shadow-sm border p-6">
            <h3 className="font-bold text-gray-900 mb-4">Customer Information</h3>
            <div className="flex items-center gap-3 mb-4">
              <Avatar className="w-12 h-12">
                <AvatarImage src="https://i.pravatar.cc/150?img=7" />
                <AvatarFallback>JS</AvatarFallback>
              </Avatar>
              <div>
                <p className="font-medium text-gray-900">John Smith</p>
                <span className="px-2 py-0.5 bg-purple-100 text-purple-700 rounded text-xs font-medium">Premium Customer</span>
              </div>
            </div>
            <div className="space-y-2 text-sm">
              <div className="flex items-center gap-2 text-gray-600">
                <span>📧</span>
                <span>john.smith@company.com</span>
              </div>
              <div className="flex items-center gap-2 text-gray-600">
                <span>📱</span>
                <span>+1 (555) 123-4567</span>
              </div>
              <div className="flex items-center gap-2 text-gray-600">
                <span>🏢</span>
                <span>Acme Corporation</span>
              </div>
            </div>
          </div>

          {/* Ticket Actions */}
          <div className="bg-white rounded-xl shadow-sm border p-6">
            <h3 className="font-bold text-gray-900 mb-4">Ticket Actions</h3>
            <div className="space-y-2">
              <button className="w-full px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 text-sm flex items-center gap-2">
                <span>👁️</span>
                <span>View Ticket</span>
              </button>
              <button className="w-full px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 text-sm flex items-center gap-2">
                <span>✏️</span>
                <span>Edit Ticket</span>
              </button>
              <button className="w-full px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 text-sm flex items-center gap-2">
                <span>💬</span>
                <span>Add Comment</span>
              </button>
              <button className="w-full px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 text-sm flex items-center gap-2">
                <span>📤</span>
                <span>Share Ticket</span>
              </button>
            </div>
          </div>

          {/* Notifications */}
          <div className="bg-white rounded-xl shadow-sm border p-6">
            <h3 className="font-bold text-gray-900 mb-4">Notifications</h3>
            <div className="space-y-3">
              {[
                { label: "Email updates", checked: true },
                { label: "SMS notifications", checked: false },
                { label: "Push notifications", checked: true },
              ].map((item) => (
                <div key={item.label} className="flex items-center justify-between">
                  <span className="text-sm text-gray-700">{item.label}</span>
                  <label className="relative inline-flex items-center cursor-pointer">
                    <input type="checkbox" className="sr-only peer" defaultChecked={item.checked} />
                    <div className="w-11 h-6 bg-gray-200 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
                  </label>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
