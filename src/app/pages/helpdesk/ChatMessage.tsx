import { Send, Package, RefreshCw, UserPlus } from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "../../components/ui/avatar";

export function ChatMessage() {
  const quickActions = [
    { icon: "🔍", title: "Look up Order", subtitle: "Search order #ORD-78432", color: "bg-yellow-50 border-yellow-200" },
    { icon: "📦", title: "Track Package", subtitle: "View delivery details", color: "bg-green-50 border-green-200" },
    { icon: "💰", title: "Process Refund", subtitle: "Issue replacement/refund", color: "bg-red-50 border-red-200" },
    { icon: "👤", title: "Escalate", subtitle: "Transfer to supervisor", color: "bg-purple-50 border-purple-200" },
  ];

  const customerHistory = [
    { icon: "🛍️", title: "Last Order", subtitle: "Order #ORD-78432 · 2 days ago", color: "bg-green-100" },
    { icon: "💬", title: "Previous Chat", subtitle: "Account upgrade · 1 week ago", color: "bg-blue-100" },
    { icon: "👤", title: "Customer Since", subtitle: "March 2023 · Premium Member", color: "bg-yellow-100" },
  ];

  return (
    <div className="p-6">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Chat Message</h1>
          <p className="text-sm text-gray-600">Live chat processing and real-time support</p>
        </div>
        <button className="px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600">💬 Live Chat</button>
      </div>

      {/* Alert Banner */}
      <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-6">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-blue-500 rounded-full flex items-center justify-center text-white">
            <span className="text-lg">💬</span>
          </div>
          <div className="flex-1">
            <p className="font-bold text-gray-900">New Chat Message Received</p>
            <p className="text-sm text-gray-600">Live chat conversation in progress</p>
          </div>
          <span className="px-3 py-1 bg-green-100 text-green-700 rounded text-sm font-medium">● Active now</span>
        </div>
      </div>

      <div className="bg-blue-50 border border-blue-200 rounded-lg p-3 mb-6">
        <div className="flex items-center gap-2">
          <span className="text-blue-600 text-lg">ℹ️</span>
          <p className="text-sm text-blue-900"><strong>Chat Active:</strong> Customer is waiting for response • Auto-assigned to chat support</p>
        </div>
      </div>

      <div className="grid grid-cols-3 gap-6">
        {/* Chat Conversation */}
        <div className="col-span-2 bg-white rounded-xl shadow-sm border border-gray-200 flex flex-col" style={{ height: "600px" }}>
          <div className="p-4 border-b border-gray-200 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Avatar>
                <AvatarImage src="https://i.pravatar.cc/150?img=5" />
                <AvatarFallback>ET</AvatarFallback>
              </Avatar>
              <div>
                <h3 className="font-bold text-gray-900">Emma Thompson</h3>
                <p className="text-sm text-gray-600">Customer • Premium Plan</p>
              </div>
            </div>
            <span className="px-3 py-1 bg-green-100 text-green-700 rounded text-sm font-medium flex items-center gap-1">
              ● Online
            </span>
          </div>

          <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-gray-50">
            {/* Customer Message */}
            <div className="flex gap-3">
              <Avatar className="w-8 h-8">
                <AvatarImage src="https://i.pravatar.cc/150?img=5" />
                <AvatarFallback>ET</AvatarFallback>
              </Avatar>
              <div className="flex-1">
                <div className="bg-white rounded-lg p-3 shadow-sm max-w-md">
                  <p className="text-gray-900 text-sm">Hi! I need help with my recent order. The tracking shows it was delivered but I haven't received it.</p>
                </div>
                <p className="text-xs text-gray-500 mt-1">2:34 PM</p>
              </div>
            </div>

            {/* Customer Message */}
            <div className="flex gap-3">
              <Avatar className="w-8 h-8">
                <AvatarImage src="https://i.pravatar.cc/150?img=5" />
                <AvatarFallback>ET</AvatarFallback>
              </Avatar>
              <div className="flex-1">
                <div className="bg-white rounded-lg p-3 shadow-sm max-w-md">
                  <p className="text-gray-900 text-sm">Order number is #ORD-78432. Can you please check what happened?</p>
                </div>
                <p className="text-xs text-gray-500 mt-1">2:35 PM</p>
              </div>
            </div>

            {/* Agent Message */}
            <div className="flex gap-3 justify-end">
              <div className="flex-1 flex flex-col items-end">
                <div className="bg-blue-500 rounded-lg p-3 shadow-sm max-w-md">
                  <p className="text-white text-sm">Hello Emma! I'd be happy to help you with your order. Let me look that up for you right away.</p>
                </div>
                <p className="text-xs text-gray-500 mt-1">Just now</p>
              </div>
              <Avatar className="w-8 h-8">
                <AvatarImage src="https://i.pravatar.cc/150?img=7" />
                <AvatarFallback>AM</AvatarFallback>
              </Avatar>
            </div>
          </div>

          <div className="p-4 border-t border-gray-200">
            <div className="flex gap-2">
              <input
                type="text"
                placeholder="Type your message..."
                className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
              <button className="p-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600">
                <Send className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>

        {/* Customer Information & Quick Actions */}
        <div className="space-y-6">
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <h3 className="font-bold text-gray-900 mb-4">Customer Information</h3>

            <div className="flex items-center gap-3 mb-6">
              <Avatar className="w-16 h-16">
                <AvatarImage src="https://i.pravatar.cc/150?img=5" />
                <AvatarFallback>ET</AvatarFallback>
              </Avatar>
              <div>
                <h4 className="font-bold text-gray-900">Emma Thompson</h4>
                <p className="text-sm text-gray-600">emma.thompson@email.com</p>
                <p className="text-sm text-gray-600">Premium Customer • ID: CX-2821</p>
              </div>
            </div>

            <div className="space-y-3 text-sm">
              <div className="flex justify-between">
                <span className="text-gray-600">Chat Started:</span>
                <span className="font-medium text-gray-900">2:34 PM</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Duration:</span>
                <span className="font-medium text-gray-900">4 min</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Status:</span>
                <span className="px-2 py-0.5 bg-green-100 text-green-700 rounded text-xs font-medium">Active</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Priority:</span>
                <span className="px-2 py-0.5 bg-orange-100 text-orange-700 rounded text-xs font-medium">Medium</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Topic:</span>
                <span className="px-2 py-1 bg-blue-100 text-blue-700 rounded text-xs">Order Issue</span>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <h3 className="font-bold text-gray-900 mb-4">Quick Actions</h3>

            <div className="space-y-3">
              {quickActions.map((action, i) => (
                <button key={i} className={`w-full flex items-center gap-3 p-3 border rounded-lg hover:shadow-sm transition-shadow ${action.color}`}>
                  <span className="text-2xl">{action.icon}</span>
                  <div className="text-left">
                    <p className="font-medium text-gray-900 text-sm">{action.title}</p>
                    <p className="text-xs text-gray-600">{action.subtitle}</p>
                  </div>
                </button>
              ))}
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <h3 className="font-bold text-gray-900 mb-4">Customer History</h3>

            <div className="space-y-3">
              {customerHistory.map((item, i) => (
                <div key={i} className="flex items-center gap-3">
                  <div className={`w-10 h-10 ${item.color} rounded-full flex items-center justify-center text-lg`}>
                    {item.icon}
                  </div>
                  <div>
                    <p className="font-medium text-gray-900 text-sm">{item.title}</p>
                    <p className="text-xs text-gray-600">{item.subtitle}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Action Buttons */}
      <div className="flex gap-3 mt-6">
        <button className="px-6 py-2 bg-green-500 text-white rounded-lg hover:bg-green-600 flex items-center gap-2">
          ✓ Resolve Chat
        </button>
        <button className="px-6 py-2 bg-orange-500 text-white rounded-lg hover:bg-orange-600 flex items-center gap-2">
          <RefreshCw className="w-4 h-4" />
          Transfer
        </button>
        <button className="px-6 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 flex items-center gap-2">
          💾 Save Chat
        </button>
        <button className="px-6 py-2 bg-purple-500 text-white rounded-lg hover:bg-purple-600 flex items-center gap-2">
          🏷️ Add Tags
        </button>
        <button className="px-6 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 flex items-center gap-2">
          ⏰ Snooze
        </button>
      </div>
    </div>
  );
}
