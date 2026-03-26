import { Lock, Unlock, Download, Filter } from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "../../components/ui/avatar";

export function SalaryLockPage() {
  const periods = [
    { period: "December 2024", dateRange: "Dec 1 - Dec 31", lockStatus: "Unlocked", statusBadge: "bg-orange-100 text-orange-700", lockedBy: "-", lockDate: "-", employees: 247 },
    { period: "November 2024", dateRange: "Nov 1 - Nov 30", lockStatus: "Locked", statusBadge: "bg-green-100 text-green-700", lockedBy: "Michael Chen", lockDate: "Dec 5, 2024 10:30 AM", employees: 245 },
    { period: "October 2024", dateRange: "Oct 1 - Oct 31", lockStatus: "Locked", statusBadge: "bg-green-100 text-green-700", lockedBy: "Sarah Johnson", lockDate: "Nov 3, 2024 2:15 PM", employees: 243 },
    { period: "September 2024", dateRange: "Sep 1 - Sep 30", lockStatus: "Locked", statusBadge: "bg-green-100 text-green-700", lockedBy: "Michael Chen", lockDate: "Oct 4, 2024 9:45 AM", employees: 241 },
    { period: "August 2024", dateRange: "Aug 1 - Aug 31", lockStatus: "Locked", statusBadge: "bg-green-100 text-green-700", lockedBy: "David Martinez", lockDate: "Sep 2, 2024 11:20 AM", employees: 239 },
  ];

  const authorizedUsers = [
    { name: "Michael Chen", role: "HR Manager", status: "Admin", statusBadge: "bg-blue-100 text-blue-700", avatar: "https://i.pravatar.cc/150?img=7" },
    { name: "Sarah Johnson", role: "Finance Lead", status: "Active", statusBadge: "bg-green-100 text-green-700", avatar: "https://i.pravatar.cc/150?img=5" },
    { name: "David Martinez", role: "Payroll Admin", status: "Active", statusBadge: "bg-green-100 text-green-700", avatar: "https://i.pravatar.cc/150?img=11" },
    { name: "Emily Wilson", role: "Finance Manager", status: "Active", statusBadge: "bg-green-100 text-green-700", avatar: "https://i.pravatar.cc/150?img=9" },
    { name: "James Anderson", role: "System Admin", status: "Active", statusBadge: "bg-green-100 text-green-700", avatar: "https://i.pravatar.cc/150?img=12" },
  ];

  return (
    <div className="p-6">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Salary Lock</h1>
          <nav className="flex items-center gap-2 text-sm text-gray-500 mt-1">
            <span className="text-blue-600">Home</span> / <span className="text-blue-600">Payroll</span> / <span className="text-gray-900">Salary Lock</span>
          </nav>
        </div>
        <div className="flex gap-2">
          <button className="px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600">🔓 Unlock Period</button>
          <button className="px-4 py-2 bg-green-500 text-white rounded-lg hover:bg-green-600">🔒 Lock Period</button>
        </div>
      </div>

      <div className="bg-blue-500 rounded-xl p-6 mb-6 text-white">
        <div className="flex items-center gap-3 mb-4">
          <div className="w-12 h-12 bg-white/20 rounded-lg flex items-center justify-center"><Lock className="w-6 h-6" /></div>
          <div>
            <h2 className="text-xl font-bold">Salary Lock Management</h2>
            <p className="text-blue-100 text-sm">Secure and control salary data access for payroll processing periods</p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-4 gap-6 mb-6">
        <div className="bg-white rounded-xl shadow-sm border p-6">
          <div className="flex items-center justify-between mb-2">
            <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center text-green-600 text-2xl">🔒</div>
            <span className="px-2 py-1 bg-green-100 text-green-700 rounded text-xs">Active</span>
          </div>
          <p className="text-3xl font-bold text-gray-900">3</p>
          <p className="text-sm text-gray-600">Locked Periods</p>
        </div>
        <div className="bg-white rounded-xl shadow-sm border p-6">
          <div className="flex items-center justify-between mb-2">
            <div className="w-12 h-12 bg-orange-100 rounded-lg flex items-center justify-center text-orange-600 text-2xl">🔓</div>
            <span className="px-2 py-1 bg-orange-100 text-orange-700 rounded text-xs">Open</span>
          </div>
          <p className="text-3xl font-bold text-gray-900">1</p>
          <p className="text-sm text-gray-600">Unlocked Periods</p>
        </div>
        <div className="bg-white rounded-xl shadow-sm border p-6">
          <div className="flex items-center justify-between mb-2">
            <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center text-blue-600 text-2xl">📅</div>
            <span className="px-2 py-1 bg-blue-100 text-blue-700 rounded text-xs">Current</span>
          </div>
          <p className="text-3xl font-bold text-gray-900">Dec 2024</p>
          <p className="text-sm text-gray-600">Active Period</p>
        </div>
        <div className="bg-white rounded-xl shadow-sm border p-6">
          <div className="flex items-center justify-between mb-2">
            <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center text-purple-600 text-2xl">👥</div>
            <span className="px-2 py-1 bg-purple-100 text-purple-700 rounded text-xs">Admin</span>
          </div>
          <p className="text-3xl font-bold text-gray-900">5</p>
          <p className="text-sm text-gray-600">Authorized Users</p>
        </div>
      </div>

      <div className="grid grid-cols-3 gap-6">
        <div className="col-span-2 bg-white rounded-xl shadow-sm border">
          <div className="p-6 border-b flex items-center justify-between">
            <div>
              <h3 className="font-bold text-gray-900">Salary Lock Periods</h3>
              <p className="text-sm text-gray-600">Manage lock status for payroll periods</p>
            </div>
            <div className="flex gap-2">
              <button className="px-3 py-1 border rounded text-sm flex items-center gap-1"><Filter className="w-4 h-4" />Filter</button>
              <button className="px-3 py-1 border rounded text-sm flex items-center gap-1"><Download className="w-4 h-4" />Export</button>
            </div>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50 border-b">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Period</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Lock Status</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Locked By</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Lock Date</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Employees</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y">
                {periods.map((period, i) => (
                  <tr key={i} className="hover:bg-gray-50">
                    <td className="px-6 py-4"><div><p className="font-medium text-gray-900">{period.period}</p><p className="text-sm text-gray-500">{period.dateRange}</p></div></td>
                    <td className="px-6 py-4"><span className={`px-3 py-1 rounded text-xs font-medium ${period.statusBadge}`}>{period.lockStatus === "Locked" ? "🔒 " : "🔓 "}{period.lockStatus}</span></td>
                    <td className="px-6 py-4 text-gray-900">{period.lockedBy}</td>
                    <td className="px-6 py-4 text-gray-900">{period.lockDate}</td>
                    <td className="px-6 py-4 text-gray-900">{period.employees}</td>
                    <td className="px-6 py-4">
                      <button className="px-3 py-1 bg-blue-500 text-white rounded text-xs hover:bg-blue-600">
                        {period.lockStatus === "Locked" ? <><Unlock className="w-3 h-3 inline" /> Unlock</> : <><Lock className="w-3 h-3 inline" /> Lock</>}
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="p-4 border-t flex justify-between">
            <span className="text-sm text-gray-600">Showing 1 to 5 of 12 entries</span>
            <div className="flex gap-2">
              <button className="px-3 py-1 border rounded text-sm">Previous</button>
              <button className="px-3 py-1 bg-blue-500 text-white rounded text-sm">1</button>
              <button className="px-3 py-1 border rounded text-sm">2</button>
              <button className="px-3 py-1 border rounded text-sm">3</button>
              <button className="px-3 py-1 border rounded text-sm">Next</button>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm border p-6">
          <h3 className="font-bold text-gray-900 mb-4">Authorized Users</h3>
          <div className="space-y-3">
            {authorizedUsers.map((user, i) => (
              <div key={i} className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg">
                <Avatar><AvatarImage src={user.avatar} /><AvatarFallback>{user.name[0]}</AvatarFallback></Avatar>
                <div className="flex-1">
                  <p className="font-medium text-gray-900 text-sm">{user.name}</p>
                  <p className="text-xs text-gray-600">{user.role}</p>
                </div>
                <span className={`px-2 py-0.5 rounded text-xs font-medium ${user.statusBadge}`}>{user.status}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
