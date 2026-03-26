import { Phone, Video, MoreVertical, Paperclip, Send, Smile, Mic, Search } from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "../../components/ui/avatar";

export function OmniChannelInbox() {
  const conversations = [
    {
      name: "Sarah Johnson",
      avatar: "https://i.pravatar.cc/150?img=5",
      message: "Hi, I need help with my recent order...",
      time: "2m",
      status: "Urgent",
      statusBadge: "bg-red-100 text-red-700",
      unread: true,
      online: true,
    },
    {
      name: "Michael Chen",
      avatar: "https://i.pravatar.cc/150?img=7",
      message: "Thank you for the quick response!",
      time: "15m",
      status: "Resolved",
      statusBadge: "bg-green-100 text-green-700",
      unread: false,
      online: false,
    },
    {
      name: "Emma Wilson",
      avatar: "https://i.pravatar.cc/150?img=9",
      message: "Can I get a refund for my purchase?",
      time: "1h",
      status: "Pending",
      statusBadge: "bg-yellow-100 text-yellow-700",
      unread: true,
      online: true,
    },
    {
      name: "David Martinez",
      avatar: "https://i.pravatar.cc/150?img=11",
      message: "Is a discount available?",
      time: "2h",
      status: "Open",
      statusBadge: "bg-blue-100 text-blue-700",
      unread: false,
      online: false,
    },
    {
      name: "Lisa Anderson",
      avatar: "https://i.pravatar.cc/150?img=13",
      message: "When will my order be delivered?",
      time: "3h",
      status: "Open",
      statusBadge: "bg-blue-100 text-blue-700",
      unread: false,
      online: false,
    },
    {
      name: "James Taylor",
      avatar: "https://i.pravatar.cc/150?img=15",
      message: "Product inquiry about specifications",
      time: "5h",
      status: "Resolved",
      statusBadge: "bg-green-100 text-green-700",
      unread: false,
      online: false,
    },
  ];

  const messages = [
    {
      isCustomer: true,
      text: "Hi, I need help with my recent order. I placed it 3 days ago but haven't received any updates yet.",
      time: "10:45 AM",
    },
    {
      isCustomer: false,
      text: "Hello Sarah! I'd be happy to help you with that. Can you please provide me with your order number so I can look into this for you?",
      time: "10:46 AM",
    },
    {
      isCustomer: true,
      text: "Sure! My order number is ORD-45678. I ordered a laptop and some accessories.",
      time: "10:47 AM",
    },
    {
      isCustomer: false,
      text: "Thank you! Let me check that for you right away. Please give me a moment.",
      time: "10:48 AM",
      typing: false,
    },
  ];

  return (
    <div className="flex h-screen bg-gray-50">
      {/* Conversations List */}
      <div className="w-96 bg-white border-r border-gray-200 flex flex-col">
        <div className="p-4 border-b border-gray-200">
          <h2 className="font-bold text-gray-900 text-lg mb-4">Omnichannel Inbox</h2>
          
          <div className="relative mb-4">
            <input
              type="text"
              placeholder="Search conversations..."
              className="w-full px-4 py-2 pl-10 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
            <Search className="w-4 h-4 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
          </div>

          <div className="flex gap-2">
            <button className="px-3 py-1 bg-blue-500 text-white rounded text-sm">All (68)</button>
            <button className="px-3 py-1 text-gray-700 hover:bg-gray-100 rounded text-sm flex items-center gap-1">
              💬 WhatsApp (12)
            </button>
            <button className="px-3 py-1 text-gray-700 hover:bg-gray-100 rounded text-sm flex items-center gap-1">
              ✉️ Email (18)
            </button>
            <button className="px-3 py-1 text-gray-700 hover:bg-gray-100 rounded text-sm">
              💬 (5)
            </button>
          </div>
        </div>

        <div className="flex-1 overflow-auto">
          {conversations.map((conv, i) => (
            <div
              key={i}
              className={`p-4 border-b border-gray-200 hover:bg-gray-50 cursor-pointer ${
                i === 0 ? "bg-blue-50" : ""
              }`}
            >
              <div className="flex items-start gap-3">
                <div className="relative">
                  <Avatar>
                    <AvatarImage src={conv.avatar} />
                    <AvatarFallback>{conv.name[0]}</AvatarFallback>
                  </Avatar>
                  {conv.online && (
                    <div className="absolute bottom-0 right-0 w-3 h-3 bg-green-500 rounded-full border-2 border-white"></div>
                  )}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between mb-1">
                    <h3 className="font-medium text-gray-900 truncate">{conv.name}</h3>
                    <span className="text-xs text-gray-500">{conv.time}</span>
                  </div>
                  <p className="text-sm text-gray-600 truncate mb-2">{conv.message}</p>
                  <div className="flex items-center gap-2">
                    <span className={`px-2 py-0.5 rounded text-xs font-medium ${conv.statusBadge}`}>
                      {conv.status}
                    </span>
                    {conv.unread && <div className="w-2 h-2 bg-red-500 rounded-full"></div>}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Chat Area */}
      <div className="flex-1 flex flex-col">
        {/* Chat Header */}
        <div className="bg-white border-b border-gray-200 p-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="relative">
                <Avatar className="w-12 h-12">
                  <AvatarImage src="https://i.pravatar.cc/150?img=5" />
                  <AvatarFallback>SJ</AvatarFallback>
                </Avatar>
                <div className="absolute bottom-0 right-0 w-3 h-3 bg-green-500 rounded-full border-2 border-white"></div>
              </div>
              <div>
                <h3 className="font-bold text-gray-900">Sarah Johnson</h3>
                <div className="flex items-center gap-2">
                  <span className="text-sm text-green-600">● Online</span>
                  <span className="text-sm text-gray-500">• Customer ID: #CUS-1234</span>
                </div>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <button className="p-2 hover:bg-gray-100 rounded-lg">
                <Phone className="w-5 h-5 text-gray-600" />
              </button>
              <button className="p-2 hover:bg-gray-100 rounded-lg">
                <Video className="w-5 h-5 text-gray-600" />
              </button>
              <button className="p-2 hover:bg-gray-100 rounded-lg">
                <MoreVertical className="w-5 h-5 text-gray-600" />
              </button>
            </div>
          </div>
        </div>

        <div className="bg-gray-100 px-4 py-2">
          <p className="text-sm text-gray-600 text-center">Today, 10:45 AM</p>
        </div>

        {/* Messages */}
        <div className="flex-1 overflow-auto p-6 space-y-4">
          {messages.map((msg, i) => (
            <div key={i} className={`flex ${msg.isCustomer ? "justify-start" : "justify-end"}`}>
              {msg.isCustomer && (
                <Avatar className="w-8 h-8 mr-2">
                  <AvatarImage src="https://i.pravatar.cc/150?img=5" />
                  <AvatarFallback>SJ</AvatarFallback>
                </Avatar>
              )}
              <div className={`max-w-md ${msg.isCustomer ? "" : "flex flex-col items-end"}`}>
                <div
                  className={`rounded-lg p-3 ${
                    msg.isCustomer ? "bg-white border border-gray-200" : "bg-blue-500 text-white"
                  }`}
                >
                  <p className="text-sm">{msg.text}</p>
                </div>
                <span className="text-xs text-gray-500 mt-1">{msg.time}</span>
              </div>
              {!msg.isCustomer && (
                <Avatar className="w-8 h-8 ml-2">
                  <AvatarImage src="https://i.pravatar.cc/150?img=7" />
                  <AvatarFallback>AG</AvatarFallback>
                </Avatar>
              )}
            </div>
          ))}

          <div className="flex justify-start">
            <Avatar className="w-8 h-8 mr-2">
              <AvatarImage src="https://i.pravatar.cc/150?img=5" />
              <AvatarFallback>SJ</AvatarFallback>
            </Avatar>
            <div className="flex items-center gap-1 bg-white border border-gray-200 rounded-lg px-3 py-2">
              <span className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"></span>
              <span className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: "0.2s" }}></span>
              <span className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: "0.4s" }}></span>
              <span className="text-xs text-gray-500 ml-2">Sarah is typing...</span>
            </div>
          </div>
        </div>

        {/* Message Input */}
        <div className="bg-white border-t border-gray-200 p-4">
          <div className="flex items-center gap-2 mb-2 text-xs text-gray-600">
            <button className="flex items-center gap-1 hover:text-blue-600">
              🤖 AI Suggestions
            </button>
            <button className="flex items-center gap-1 hover:text-blue-600">
              📄 Templates
            </button>
            <button className="flex items-center gap-1 hover:text-blue-600">
              🌐 Translate
            </button>
          </div>
          <div className="flex items-center gap-2">
            <button className="p-2 hover:bg-gray-100 rounded-lg">
              <Paperclip className="w-5 h-5 text-gray-600" />
            </button>
            <button className="p-2 hover:bg-gray-100 rounded-lg">
              <Smile className="w-5 h-5 text-gray-600" />
            </button>
            <input
              type="text"
              placeholder="Type your message..."
              className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
            <button className="p-2 hover:bg-gray-100 rounded-lg">
              <Mic className="w-5 h-5 text-gray-600" />
            </button>
            <button className="px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 flex items-center gap-2">
              <Send className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Customer Profile Sidebar */}
      <div className="w-80 bg-white border-l border-gray-200 p-6">
        <div className="text-center mb-6">
          <Avatar className="w-24 h-24 mx-auto mb-4">
            <AvatarImage src="https://i.pravatar.cc/150?img=5" />
            <AvatarFallback>SJ</AvatarFallback>
          </Avatar>
          <h3 className="font-bold text-gray-900 text-lg mb-1">Sarah Johnson</h3>
          <p className="text-sm text-gray-600 mb-3">Premium Customer</p>
          <div className="flex items-center justify-center gap-2">
            <span className="px-2 py-1 bg-green-100 text-green-700 rounded text-xs font-medium">Active</span>
            <span className="px-2 py-1 bg-purple-100 text-purple-700 rounded text-xs font-medium">VIP</span>
          </div>
        </div>

        <div className="space-y-6">
          <div>
            <h4 className="font-bold text-gray-900 mb-3">CONTACT INFORMATION</h4>
            <div className="space-y-2 text-sm">
              <div className="flex items-center gap-2">
                <span className="text-gray-500">✉️</span>
                <span className="text-gray-700">sarah.j@email.com</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-gray-500">📱</span>
                <span className="text-gray-700">+1 (555) 123-4567</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-gray-500">📍</span>
                <span className="text-gray-700">New York, USA</span>
              </div>
            </div>
          </div>

          <div>
            <h4 className="font-bold text-gray-900 mb-3">CUSTOMER STATS</h4>
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-600">Total Orders</span>
                <span className="font-bold text-gray-900">24</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-600">Total Spent</span>
                <span className="font-bold text-gray-900">$3,450</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-600">Member Since</span>
                <span className="font-bold text-gray-900">Jan 2023</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-600">Satisfaction</span>
                <span className="font-bold text-green-600">98%</span>
              </div>
            </div>
          </div>

          <div>
            <h4 className="font-bold text-gray-900 mb-3">RECENT ORDERS</h4>
            <div className="space-y-3">
              <div className="bg-gray-50 rounded-lg p-3">
                <div className="flex items-center justify-between mb-1">
                  <span className="font-medium text-gray-900 text-sm">ORD-45678</span>
                  <span className="px-2 py-0.5 bg-yellow-100 text-yellow-700 rounded text-xs">Processing</span>
                </div>
                <p className="text-xs text-gray-600 mb-1">Laptop + Accessories</p>
                <div className="flex items-center justify-between text-xs">
                  <span className="text-gray-500">3 days ago</span>
                  <span className="font-medium text-gray-900">$1,299</span>
                </div>
              </div>

              <div className="bg-gray-50 rounded-lg p-3">
                <div className="flex items-center justify-between mb-1">
                  <span className="font-medium text-gray-900 text-sm">ORD-45123</span>
                  <span className="px-2 py-0.5 bg-green-100 text-green-700 rounded text-xs">Delivered</span>
                </div>
                <p className="text-xs text-gray-600 mb-1">Wireless Mouse</p>
                <div className="flex items-center justify-between text-xs">
                  <span className="text-gray-500">1 week ago</span>
                  <span className="font-medium text-gray-900">$49</span>
                </div>
              </div>
            </div>
          </div>

          <div>
            <h4 className="font-bold text-gray-900 mb-3">QUICK ACTIONS</h4>
            <div className="space-y-2">
              <button className="w-full px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 text-sm">
                View Full Profile
              </button>
              <button className="w-full px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 text-sm">
                Order History
              </button>
              <button className="w-full px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 text-sm">
                Add Note
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
