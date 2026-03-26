import { Filter, Download } from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "../../components/ui/avatar";

export function RegularizationRequest() {
  const requests = [
    {
      name: "Sarah Johnson",
      dept: "Engineering",
      date: "Dec 18, 2024",
      type: "Late Arrival",
      typeBadge: "bg-orange-100 text-orange-700",
      reason: "Medical appointment",
      status: "Pending",
      statusBadge: "bg-yellow-100 text-yellow-700",
      avatar: "https://i.pravatar.cc/150?img=5",
    },
    {
      name: "David Kim",
      dept: "Marketing",
      date: "Dec 17, 2024",
      type: "Missed Punch",
      typeBadge: "bg-red-100 text-red-700",
      reason: "Forgot to punch out",
      status: "Approved",
      statusBadge: "bg-green-100 text-green-700",
      avatar: "https://i.pravatar.cc/150?img=7",
    },
    {
      name: "Emily Davis",
      dept: "Sales",
      date: "Dec 16, 2024",
      type: "Early Exit",
      typeBadge: "bg-blue-100 text-blue-700",
      reason: "Family emergency",
      status: "Pending",
      statusBadge: "bg-yellow-100 text-yellow-700",
      avatar: "https://i.pravatar.cc/150?img=9",
    },
    {
      name: "Alex Rodriguez",
      dept: "Operations",
      date: "Dec 15, 2024",
      type: "Work From Home",
      typeBadge: "bg-purple-100 text-purple-700",
      reason: "Internet issues at office",
      status: "Approved",
      statusBadge: "bg-green-100 text-green-700",
      avatar: "https://i.pravatar.cc/150?img=11",
    },
    {
      name: "Lisa Wang",
      dept: "HR",
      date: "Dec 14, 2024",
      type: "Late Arrival",
      typeBadge: "bg-orange-100 text-orange-700",
      reason: "Traffic jam due to accident",
      status: "Rejected",
      statusBadge: "bg-red-100 text-red-700",
      avatar: "https://i.pravatar.cc/150?img=13",
    },
  ];

  return (
    <div className="p-6">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Regularization Request</h1>
          <nav className="flex items-center gap-2 text-sm text-gray-500 mt-1">
            <span className="text-blue-600">Home</span>
            <span>/</span>
            <span className="text-blue-600">Attendance</span>
            <span>/</span>
            <span className="text-gray-900">Regularization Request</span>
          </nav>
        </div>
        <button className="px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600">+ New Request</button>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-4 gap-6 mb-6">
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <div className="flex items-center justify-between mb-3">
            <div className="w-12 h-12 bg-orange-100 rounded-full flex items-center justify-center">
              <span className="text-orange-600 text-xl">⏰</span>
            </div>
            <span className="px-2 py-1 bg-orange-100 text-orange-700 rounded text-xs font-medium">Pending</span>
          </div>
          <p className="text-3xl font-bold text-gray-900 mb-1">12</p>
          <p className="text-sm text-gray-600">Pending Requests</p>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <div className="flex items-center justify-between mb-3">
            <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center">
              <span className="text-green-600 text-xl">✓</span>
            </div>
            <span className="px-2 py-1 bg-green-100 text-green-700 rounded text-xs font-medium">Approved</span>
          </div>
          <p className="text-3xl font-bold text-gray-900 mb-1">48</p>
          <p className="text-sm text-gray-600">Approved This Month</p>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <div className="flex items-center justify-between mb-3">
            <div className="w-12 h-12 bg-red-100 rounded-full flex items-center justify-center">
              <span className="text-red-600 text-xl">✗</span>
            </div>
            <span className="px-2 py-1 bg-red-100 text-red-700 rounded text-xs font-medium">Rejected</span>
          </div>
          <p className="text-3xl font-bold text-gray-900 mb-1">3</p>
          <p className="text-sm text-gray-600">Rejected This Month</p>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <div className="flex items-center justify-between mb-3">
            <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center">
              <span className="text-blue-600 text-xl">📅</span>
            </div>
            <span className="px-2 py-1 bg-blue-100 text-blue-700 rounded text-xs font-medium">Today</span>
          </div>
          <p className="text-3xl font-bold text-gray-900 mb-1">5</p>
          <p className="text-sm text-gray-600">Requests Today</p>
        </div>
      </div>

      {/* Filters */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-4 mb-6">
        <div className="flex items-center gap-4">
          <button className="px-4 py-2 bg-blue-500 text-white rounded-lg text-sm font-medium">All Requests</button>
          <button className="px-4 py-2 text-gray-700 hover:bg-gray-100 rounded-lg text-sm">Pending</button>
          <button className="px-4 py-2 text-gray-700 hover:bg-gray-100 rounded-lg text-sm">Approved</button>
          <button className="px-4 py-2 text-gray-700 hover:bg-gray-100 rounded-lg text-sm">Rejected</button>
          <select className="ml-auto px-4 py-2 border border-gray-300 rounded-lg text-sm">
            <option>All Departments</option>
            <option>Engineering</option>
            <option>Sales</option>
            <option>Marketing</option>
          </select>
          <button className="px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 flex items-center gap-2">
            <Filter className="w-4 h-4" />
            Filter
          </button>
          <button className="px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 flex items-center gap-2">
            <Download className="w-4 h-4" />
            Export
          </button>
        </div>
      </div>

      {/* Regularization Requests Table */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200">
        <div className="p-6 border-b border-gray-200">
          <h2 className="text-lg font-bold text-gray-900">Regularization Requests</h2>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50 border-b border-gray-200">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Employee</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Date</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Type</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Reason</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Status</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {requests.map((request, i) => (
                <tr key={i} className="hover:bg-gray-50">
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <Avatar>
                        <AvatarImage src={request.avatar} />
                        <AvatarFallback>{request.name[0]}</AvatarFallback>
                      </Avatar>
                      <div>
                        <p className="font-medium text-gray-900">{request.name}</p>
                        <p className="text-sm text-gray-500">{request.dept}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-gray-900">{request.date}</td>
                  <td className="px-6 py-4">
                    <span className={`px-2 py-1 rounded text-xs font-medium ${request.typeBadge}`}>
                      {request.type}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-gray-900">{request.reason}</td>
                  <td className="px-6 py-4">
                    <span className={`px-3 py-1 rounded text-xs font-medium ${request.statusBadge}`}>
                      {request.status}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    {request.status === "Pending" ? (
                      <div className="flex gap-2">
                        <button className="text-green-600 hover:underline text-sm">Approve</button>
                        <button className="text-red-600 hover:underline text-sm">Reject</button>
                      </div>
                    ) : (
                      <button className="text-blue-600 hover:underline text-sm">View</button>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="p-4 border-t border-gray-200 flex items-center justify-between">
          <span className="text-sm text-gray-600">Showing 1 to 5 of 63 results</span>
          <div className="flex gap-2">
            <button className="px-3 py-1 border border-gray-300 rounded text-sm hover:bg-gray-50">Previous</button>
            <button className="px-3 py-1 bg-blue-500 text-white rounded text-sm">1</button>
            <button className="px-3 py-1 border border-gray-300 rounded text-sm hover:bg-gray-50">2</button>
            <button className="px-3 py-1 border border-gray-300 rounded text-sm hover:bg-gray-50">3</button>
            <button className="px-3 py-1 border border-gray-300 rounded text-sm hover:bg-gray-50">Next</button>
          </div>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 mt-6">
        <h3 className="font-bold text-gray-900 mb-2">Quick Actions</h3>
        <p className="text-sm text-gray-600 mb-4">Manage attendance regularization requests efficiently</p>

        <div className="flex gap-3">
          <button className="px-6 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 flex items-center gap-2">
            + New Request
          </button>
          <button className="px-6 py-2 bg-green-500 text-white rounded-lg hover:bg-green-600 flex items-center gap-2">
            📋 Bulk Approve
          </button>
        </div>
      </div>
    </div>
  );
}
