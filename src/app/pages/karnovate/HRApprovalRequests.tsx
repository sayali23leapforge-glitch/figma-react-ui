import { CheckCircle, X, Eye, Filter, Search } from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "../../components/ui/avatar";

export function HRApprovalRequests() {
  const requests = [
    {
      name: "Robert Davis",
      role: "Sales Manager",
      type: "Disciplinary Action",
      category: "Misconduct",
      date: "Dec 17",
      details: "Harassment complaint filed",
      severity: "High",
      severityColor: "bg-red-100 text-red-700",
      avatar: "https://i.pravatar.cc/150?img=3",
    },
    {
      name: "Emma Thompson",
      role: "HR Specialist",
      type: "Policy Exemption",
      category: "Remote Work",
      date: "Dec 18",
      details: "Extended remote work request",
      severity: "Medium",
      severityColor: "bg-yellow-100 text-yellow-700",
      avatar: "https://i.pravatar.cc/150?img=5",
    },
    {
      name: "Alex Martinez",
      role: "Finance Analyst",
      type: "Benefits Change",
      category: "Health Insurance",
      date: "Dec 16",
      details: "Family coverage addition",
      severity: "Low",
      severityColor: "bg-green-100 text-green-700",
      avatar: "https://i.pravatar.cc/150?img=7",
    },
    {
      name: "Sophie Wilson",
      role: "UX Designer",
      type: "Grievance",
      category: "Workplace Issue",
      date: "Dec 15",
      details: "Team conflict resolution",
      severity: "High",
      severityColor: "bg-red-100 text-red-700",
      avatar: "https://i.pravatar.cc/150?img=9",
    },
    {
      name: "Kevin Lee",
      role: "DevOps Engineer",
      type: "Accommodation",
      category: "Disability",
      date: "Dec 14",
      details: "Ergonomic equipment request",
      severity: "Medium",
      severityColor: "bg-yellow-100 text-yellow-700",
      avatar: "https://i.pravatar.cc/150?img=11",
    },
  ];

  return (
    <div className="p-6">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">HR Approval</h1>
          <nav className="flex items-center gap-2 text-sm text-gray-500 mt-2">
            <span>Home</span>
            <span>/</span>
            <span>HRM</span>
            <span>/</span>
            <span className="text-gray-900">HR Approval</span>
          </nav>
        </div>
        <button className="px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600">
          Export Report
        </button>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-4 gap-6 mb-8">
        <div className="bg-orange-50 rounded-xl p-6 border border-orange-200">
          <div className="flex items-center justify-between mb-3">
            <div className="w-12 h-12 bg-orange-500 rounded-lg flex items-center justify-center text-white text-xl">
              ⚠️
            </div>
            <span className="px-2 py-1 bg-orange-100 text-orange-700 rounded text-xs font-medium">Urgent</span>
          </div>
          <p className="text-3xl font-bold text-gray-900 mb-1">18</p>
          <p className="text-sm text-gray-600">Pending HR Reviews</p>
        </div>

        <div className="bg-green-50 rounded-xl p-6 border border-green-200">
          <div className="flex items-center justify-between mb-3">
            <div className="w-12 h-12 bg-green-500 rounded-lg flex items-center justify-center text-white text-xl">
              ✓
            </div>
            <span className="px-2 py-1 bg-green-100 text-green-700 rounded text-xs font-medium">+15%</span>
          </div>
          <p className="text-3xl font-bold text-gray-900 mb-1">67</p>
          <p className="text-sm text-gray-600">Approved Today</p>
        </div>

        <div className="bg-orange-50 rounded-xl p-6 border border-orange-200">
          <div className="flex items-center justify-between mb-3">
            <div className="w-12 h-12 bg-orange-500 rounded-lg flex items-center justify-center text-white text-xl">
              👥
            </div>
            <span className="px-2 py-1 bg-orange-100 text-orange-700 rounded text-xs font-medium">Policy</span>
          </div>
          <p className="text-3xl font-bold text-gray-900 mb-1">5</p>
          <p className="text-sm text-gray-600">Policy Violations</p>
        </div>

        <div className="bg-blue-50 rounded-xl p-6 border border-blue-200">
          <div className="flex items-center justify-between mb-3">
            <div className="w-12 h-12 bg-blue-500 rounded-lg flex items-center justify-center text-white text-xl">
              ⏱️
            </div>
            <span className="px-2 py-1 bg-blue-100 text-blue-700 rounded text-xs font-medium">Avg</span>
          </div>
          <p className="text-3xl font-bold text-gray-900 mb-1">1.8h</p>
          <p className="text-sm text-gray-600">Avg. Review Time</p>
        </div>
      </div>

      {/* Filters and Search */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-4 mb-6">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <span className="text-sm font-medium text-gray-700">📅 December 18, 2024</span>
            <button className="px-3 py-1 bg-blue-500 text-white rounded text-sm">All</button>
            <button className="px-3 py-1 text-gray-700 hover:bg-gray-100 rounded text-sm">Disciplinary</button>
            <button className="px-3 py-1 text-gray-700 hover:bg-gray-100 rounded text-sm">Policy</button>
            <button className="px-3 py-1 text-gray-700 hover:bg-gray-100 rounded text-sm">Benefits</button>
          </div>
          <div className="flex items-center gap-2">
            <button className="px-3 py-1 border border-gray-300 rounded text-sm flex items-center gap-1 hover:bg-gray-50">
              <Filter className="w-4 h-4" />
              Filter
            </button>
            <button className="px-3 py-1 border border-gray-300 rounded text-sm flex items-center gap-1 hover:bg-gray-50">
              <Search className="w-4 h-4" />
              Search
            </button>
          </div>
        </div>
      </div>

      {/* Pending HR Approval Requests */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200">
        <div className="p-6 border-b border-gray-200">
          <h2 className="text-lg font-bold text-gray-900">Pending HR Approval Requests</h2>
        </div>

        <table className="w-full">
          <thead className="bg-gray-50 border-b border-gray-200">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Employee</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Request Type</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Category</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Date Submitted</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Details</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Severity</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200">
            {requests.map((request) => (
              <tr key={request.name} className="hover:bg-gray-50">
                <td className="px-6 py-4">
                  <div className="flex items-center gap-3">
                    <Avatar>
                      <AvatarImage src={request.avatar} />
                      <AvatarFallback>{request.name[0]}</AvatarFallback>
                    </Avatar>
                    <div>
                      <p className="font-medium text-gray-900">{request.name}</p>
                      <p className="text-sm text-gray-600">{request.role}</p>
                    </div>
                  </div>
                </td>
                <td className="px-6 py-4">
                  <span className={`px-2 py-1 rounded text-xs font-medium ${
                    request.type === "Disciplinary Action" ? "bg-red-100 text-red-700" :
                    request.type === "Grievance" ? "bg-orange-100 text-orange-700" :
                    "bg-blue-100 text-blue-700"
                  }`}>
                    {request.type}
                  </span>
                </td>
                <td className="px-6 py-4 text-gray-900">{request.category}</td>
                <td className="px-6 py-4 text-gray-600">{request.date}</td>
                <td className="px-6 py-4 text-gray-900">{request.details}</td>
                <td className="px-6 py-4">
                  <span className={`px-2 py-1 rounded text-xs font-medium ${request.severityColor}`}>
                    {request.severity}
                  </span>
                </td>
                <td className="px-6 py-4">
                  <div className="flex gap-2">
                    <button className="p-2 bg-green-500 text-white rounded hover:bg-green-600">
                      <CheckCircle className="w-4 h-4" />
                    </button>
                    <button className="p-2 bg-red-500 text-white rounded hover:bg-red-600">
                      <X className="w-4 h-4" />
                    </button>
                    <button className="p-2 bg-gray-200 text-gray-700 rounded hover:bg-gray-300">
                      <Eye className="w-4 h-4" />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        <div className="p-4 border-t border-gray-200 flex items-center justify-between">
          <span className="text-sm text-gray-600">Showing 5 of 18 requests</span>
          <div className="flex gap-1">
            <button className="px-3 py-1 bg-blue-500 text-white rounded text-sm">1</button>
            <button className="px-3 py-1 bg-gray-100 text-gray-700 rounded text-sm hover:bg-gray-200">2</button>
            <button className="px-3 py-1 bg-gray-100 text-gray-700 rounded text-sm hover:bg-gray-200">3</button>
          </div>
        </div>
      </div>

      {/* Bottom Stats */}
      <div className="grid grid-cols-2 gap-6 mt-6">
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <h3 className="font-bold text-gray-900 mb-4">Approval Rate This Month</h3>
          <div className="flex items-center gap-4">
            <div className="w-32 h-32 bg-green-100 rounded-full flex items-center justify-center">
              <div className="text-center">
                <p className="text-3xl font-bold text-green-600">94.2%</p>
              </div>
            </div>
            <div className="flex-1">
              <p className="text-sm text-gray-600 mb-2">158 of 168 approved</p>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div className="bg-green-500 h-2 rounded-full" style={{ width: "94.2%" }} />
              </div>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <h3 className="font-bold text-gray-900 mb-4">Average Processing Time</h3>
          <div className="space-y-3">
            <div>
              <div className="flex items-center justify-between mb-1">
                <span className="text-sm text-gray-700">Disciplinary Actions</span>
                <span className="text-sm font-bold text-gray-900">2.4h</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div className="bg-red-500 h-2 rounded-full" style={{ width: "80%" }} />
              </div>
            </div>
            <div>
              <div className="flex items-center justify-between mb-1">
                <span className="text-sm text-gray-700">Policy Exemptions</span>
                <span className="text-sm font-bold text-gray-900">1.2h</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div className="bg-blue-500 h-2 rounded-full" style={{ width: "40%" }} />
              </div>
            </div>
            <div>
              <div className="flex items-center justify-between mb-1">
                <span className="text-sm text-gray-700">Benefits Changes</span>
                <span className="text-sm font-bold text-gray-900">0.8h</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div className="bg-green-500 h-2 rounded-full" style={{ width: "27%" }} />
              </div>
            </div>
            <div>
              <div className="flex items-center justify-between mb-1">
                <span className="text-sm text-gray-700">Accommodations</span>
                <span className="text-sm font-bold text-gray-900">3.1h</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div className="bg-yellow-500 h-2 rounded-full" style={{ width: "100%" }} />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
