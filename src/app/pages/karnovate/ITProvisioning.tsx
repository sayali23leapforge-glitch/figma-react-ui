import { Laptop, CheckCircle, Clock, Package } from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "../../components/ui/avatar";

export function ITProvisioning() {
  const provisioningRequests = [
    {
      name: "Sarah Johnson",
      role: "Senior Developer",
      department: "Engineering",
      startDate: "Dec 15, 2024",
      package: "Developer Pro",
      items: [
        { icon: "💻", name: "Macbook Pro 16\" M3" },
        { icon: "⌨️", name: "Mechanical Keyboard" },
        { icon: "🖥️", name: "Dell 27\" 4K Monitor" },
        { icon: "🖱️", name: "Wireless Mouse" },
      ],
      status: "Urgent",
      statusBadge: "bg-orange-100 text-orange-700",
      avatar: "https://i.pravatar.cc/150?img=5",
    },
    {
      name: "Mark Wilson",
      role: "Product Manager",
      department: "Product",
      startDate: "Dec 18, 2024",
      package: "Business Standard",
      items: [
        { icon: "💻", name: "MacBook Air M2" },
        { icon: "📱", name: "iPhone 15 Pro" },
        { icon: "🎧", name: "Noise Cancelling Headset" },
        { icon: "🔌", name: "USB-C Adapter Kit" },
      ],
      status: "In Progress",
      statusBadge: "bg-blue-100 text-blue-700",
      eta: "Dec 16",
      avatar: "https://i.pravatar.cc/150?img=12",
    },
    {
      name: "Emily Davis",
      role: "UX Designer",
      department: "Design",
      startDate: "Dec 20, 2024",
      package: "Creative Suite",
      items: [
        { icon: "💻", name: "MacBook Pro 14\" M3" },
        { icon: "📱", name: "iPad Pro 12.9\"" },
        { icon: "✏️", name: "Apple Pencil Pro" },
        { icon: "🖥️", name: "LG 27\" 5K Display" },
      ],
      status: "Completed",
      statusBadge: "bg-green-100 text-green-700",
      avatar: "https://i.pravatar.cc/150?img=9",
    },
  ];

  return (
    <div className="p-6">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">IT Provisioning</h1>
          <nav className="flex items-center gap-2 text-sm text-gray-500 mt-2">
            <span>Home</span>
            <span>/</span>
            <span>HRM</span>
            <span>/</span>
            <span className="text-gray-900">IT Provisioning</span>
          </nav>
        </div>
        <button className="px-4 py-2 bg-orange-500 text-white rounded-lg hover:bg-orange-600 flex items-center gap-2">
          + New Request
        </button>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-4 gap-6 mb-8">
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <div className="flex items-center justify-between mb-3">
            <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
              <Laptop className="w-6 h-6 text-blue-600" />
            </div>
            <span className="px-2 py-1 bg-blue-100 text-blue-700 rounded text-xs font-medium">Active</span>
          </div>
          <p className="text-3xl font-bold text-gray-900 mb-1">12</p>
          <p className="text-sm text-gray-600">Pending Requests</p>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <div className="flex items-center justify-between mb-3">
            <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
              <CheckCircle className="w-6 h-6 text-green-600" />
            </div>
            <span className="px-2 py-1 bg-green-100 text-green-700 rounded text-xs font-medium">+18%</span>
          </div>
          <p className="text-3xl font-bold text-gray-900 mb-1">38</p>
          <p className="text-sm text-gray-600">Completed This Month</p>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <div className="flex items-center justify-between mb-3">
            <div className="w-12 h-12 bg-orange-100 rounded-lg flex items-center justify-center">
              <Clock className="w-6 h-6 text-orange-600" />
            </div>
            <span className="px-2 py-1 bg-orange-100 text-orange-700 rounded text-xs font-medium">1.5d</span>
          </div>
          <p className="text-3xl font-bold text-gray-900 mb-1">1.5d</p>
          <p className="text-sm text-gray-600">Avg. Setup Time</p>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <div className="flex items-center justify-between mb-3">
            <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center">
              <Package className="w-6 h-6 text-purple-600" />
            </div>
            <span className="px-2 py-1 bg-purple-100 text-purple-700 rounded text-xs font-medium">Low</span>
          </div>
          <p className="text-3xl font-bold text-gray-900 mb-1">247</p>
          <p className="text-sm text-gray-600">Total Assets</p>
        </div>
      </div>

      {/* Provisioning Requests */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200">
        <div className="p-6 border-b border-gray-200 flex items-center justify-between">
          <div>
            <h2 className="text-lg font-bold text-gray-900">Provisioning Requests</h2>
            <div className="flex items-center gap-3 mt-2">
              <button className="px-3 py-1 bg-blue-500 text-white rounded text-sm">All Status</button>
              <button className="text-blue-600 text-sm font-medium hover:underline">View All</button>
            </div>
          </div>
        </div>

        <div className="p-6">
          <div className="space-y-6">
            {provisioningRequests.map((request, i) => (
              <div key={i} className="border border-gray-200 rounded-xl p-6">
                <div className="flex items-start gap-4 mb-4">
                  <Avatar className="w-12 h-12">
                    <AvatarImage src={request.avatar} />
                    <AvatarFallback>{request.name[0]}</AvatarFallback>
                  </Avatar>
                  <div className="flex-1">
                    <div className="flex items-center justify-between mb-1">
                      <div>
                        <h3 className="font-bold text-gray-900">{request.name}</h3>
                        <p className="text-sm text-gray-600">
                          {request.role} • {request.department}
                        </p>
                      </div>
                      <span className={`px-3 py-1 rounded text-xs font-medium ${request.statusBadge}`}>
                        {request.status}
                      </span>
                    </div>
                    <p className="text-sm text-gray-600">Start Date: {request.startDate}</p>
                  </div>
                </div>

                <div className="bg-gray-50 rounded-lg p-4 mb-4">
                  <h4 className="font-bold text-gray-900 mb-3">Equipment Package: {request.package}</h4>
                  <div className="grid grid-cols-2 gap-3">
                    {request.items.map((item, j) => (
                      <div key={j} className="flex items-center gap-2 text-sm text-gray-700">
                        <span className="text-lg">{item.icon}</span>
                        <span>{item.name}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {request.status === "In Progress" && (
                  <div className="bg-blue-50 border border-blue-200 rounded-lg p-3 mb-4 flex items-center gap-2">
                    <Clock className="w-4 h-4 text-blue-600" />
                    <span className="text-sm text-blue-900">
                      Equipment ordered - ETA: {request.eta}
                    </span>
                  </div>
                )}

                {request.status === "Completed" && (
                  <div className="bg-green-50 border border-green-200 rounded-lg p-3 mb-4 flex items-center gap-2">
                    <CheckCircle className="w-4 h-4 text-green-600" />
                    <span className="text-sm text-green-900">
                      All equipment delivered & configured
                    </span>
                  </div>
                )}

                <div className="flex gap-2">
                  {request.status === "Urgent" && (
                    <>
                      <button className="px-4 py-2 bg-green-500 text-white rounded-lg hover:bg-green-600 flex items-center gap-2">
                        <CheckCircle className="w-4 h-4" />
                        Approve
                      </button>
                      <button className="px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600">
                        Order
                      </button>
                    </>
                  )}
                  {request.status === "In Progress" && (
                    <button className="px-4 py-2 bg-orange-500 text-white rounded-lg hover:bg-orange-600">
                      Track Order
                    </button>
                  )}
                  <button className="px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50">
                    Details
                  </button>
                  {request.status !== "Completed" && (
                    <button className="px-4 py-2 text-gray-600 hover:bg-gray-100 rounded-lg">
                      View Details
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Quick Actions Sidebar */}
      <div className="fixed right-6 top-32 w-64 bg-white rounded-xl shadow-lg border border-gray-200 p-6 space-y-4">
        <h3 className="font-bold text-gray-900 mb-4">Quick Actions</h3>
        
        <button className="w-full flex items-center gap-3 p-3 bg-blue-50 border border-blue-200 rounded-lg hover:bg-blue-100 transition-colors">
          <div className="w-10 h-10 bg-blue-500 rounded-lg flex items-center justify-center text-white">
            🛒
          </div>
          <div className="text-left">
            <p className="font-medium text-gray-900 text-sm">Bulk Order</p>
            <p className="text-xs text-gray-600">Order multiple items</p>
          </div>
        </button>

        <button className="w-full flex items-center gap-3 p-3 bg-purple-50 border border-purple-200 rounded-lg hover:bg-purple-100 transition-colors">
          <div className="w-10 h-10 bg-purple-500 rounded-lg flex items-center justify-center text-white">
            📦
          </div>
          <div className="text-left">
            <p className="font-medium text-gray-900 text-sm">View Inventory</p>
            <p className="text-xs text-gray-600">Check stock levels</p>
          </div>
        </button>

        <button className="w-full flex items-center gap-3 p-3 bg-orange-50 border border-orange-200 rounded-lg hover:bg-orange-100 transition-colors">
          <div className="w-10 h-10 bg-orange-500 rounded-lg flex items-center justify-center text-white">
            📊
          </div>
          <div className="text-left">
            <p className="font-medium text-gray-900 text-sm">Generate Report</p>
            <p className="text-xs text-gray-600">Asset allocation report</p>
          </div>
        </button>

        <button className="w-full flex items-center gap-3 p-3 bg-green-50 border border-green-200 rounded-lg hover:bg-green-100 transition-colors">
          <div className="w-10 h-10 bg-green-500 rounded-lg flex items-center justify-center text-white">
            ♻️
          </div>
          <div className="text-left">
            <p className="font-medium text-gray-900 text-sm">Asset Return</p>
            <p className="text-xs text-gray-600">Process equipment return</p>
          </div>
        </button>

        <div className="pt-4 border-t border-gray-200">
          <h4 className="font-bold text-gray-900 text-sm mb-3">Recent Activity</h4>
          <div className="space-y-3">
            <div className="flex items-start gap-2">
              <CheckCircle className="w-4 h-4 text-green-600 mt-0.5" />
              <div>
                <p className="text-xs text-gray-900">Equipment delivered</p>
                <p className="text-xs text-gray-500">Emily Davis • 2 hours ago</p>
              </div>
            </div>
            <div className="flex items-start gap-2">
              <Package className="w-4 h-4 text-blue-600 mt-0.5" />
              <div>
                <p className="text-xs text-gray-900">Order shipped</p>
                <p className="text-xs text-gray-500">Mark Wilson • 5 hours ago</p>
              </div>
            </div>
            <div className="flex items-start gap-2">
              <div className="w-4 h-4 text-orange-600 mt-0.5">+</div>
              <div>
                <p className="text-xs text-gray-900">New request created</p>
                <p className="text-xs text-gray-500">Sarah Johnson • 1 day ago</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
