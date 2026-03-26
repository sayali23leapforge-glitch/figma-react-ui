import { Users, DollarSign, Download, Filter } from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "../../components/ui/avatar";

export function ReviewPayrollPage() {
  const checklist = [
    { label: "Employee Data", status: "verified", desc: "247 employees verified" },
    { label: "Attendance Records", status: "verified", desc: "All records validated" },
    { label: "Overtime Calculations", status: "verified", desc: "45 employees with OT" },
    { label: "Tax Calculations", status: "warning", desc: "3 discrepancies found" },
    { label: "Benefits Deductions", status: "verified", desc: "All deductions applied" },
    { label: "Compliance Check", status: "verified", desc: "All regulations met" },
  ];

  const employees = [
    { name: "Sarah Johnson", role: "Software Engineer", grossPay: "$10,500", ot: "+$1,005 OT", deductions: "$2,000", netPay: "$8,500", status: "Verified", statusBadge: "bg-green-100 text-green-700", avatar: "https://i.pravatar.cc/150?img=5" },
    { name: "James Anderson", role: "Product Manager", grossPay: "$11,800", ot: "+$300 OT", deductions: "$2,800", netPay: "$9,200", status: "Review", statusBadge: "bg-yellow-100 text-yellow-700", avatar: "https://i.pravatar.cc/150?img=7" },
    { name: "David Martinez", role: "Marketing Lead", grossPay: "$9,900", ot: "+$500 bonus", deductions: "$1,700", netPay: "$7,800", status: "Verified", statusBadge: "bg-green-100 text-green-700", avatar: "https://i.pravatar.cc/150?img=11" },
    { name: "Emily Wilson", role: "UX Designer", grossPay: "$8,500", ot: "", deductions: "$1,600", netPay: "$6,900", status: "Verified", statusBadge: "bg-green-100 text-green-700", avatar: "https://i.pravatar.cc/150?img=9" },
    { name: "Robert Chen", role: "Data Analyst", grossPay: "$7,800", ot: "+$300 OT", deductions: "$1,400", netPay: "$6,400", status: "Verified", statusBadge: "bg-green-100 text-green-700", avatar: "https://i.pravatar.cc/150?img=12" },
  ];

  return (
    <div className="p-6">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Review Payroll</h1>
          <nav className="flex items-center gap-2 text-sm text-gray-500 mt-1">
            <span className="text-blue-600">Home</span> / <span className="text-blue-600">Payroll</span> / <span className="text-gray-900">Review</span>
          </nav>
        </div>
        <div className="flex gap-2">
          <button className="px-4 py-2 bg-white border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50">✗ Reject Draft</button>
          <button className="px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600">✓ Approve Payroll</button>
        </div>
      </div>

      <div className="bg-blue-500 rounded-xl p-6 mb-6 text-white">
        <div className="flex items-center gap-3 mb-4">
          <div className="w-12 h-12 bg-white/20 rounded-lg flex items-center justify-center">✓</div>
          <div>
            <h2 className="text-xl font-bold">Review Draft Payroll</h2>
            <p className="text-blue-100 text-sm">Review and approve payroll calculations for December 2024</p>
          </div>
        </div>
        <div className="grid grid-cols-2 gap-4 text-sm">
          <div><span className="text-blue-100">Draft ID:</span> <span className="font-bold">DRF-2024-12-002</span></div>
          <div><span className="text-blue-100">Generated:</span> <span className="font-bold">Dec 29, 2024</span></div>
        </div>
      </div>

      <div className="grid grid-cols-4 gap-6 mb-6">
        <div className="bg-white rounded-xl shadow-sm border p-6">
          <div className="flex items-center justify-between mb-2">
            <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center"><Users className="w-6 h-6 text-blue-600" /></div>
            <span className="px-2 py-1 bg-green-100 text-green-700 rounded text-xs">Processed</span>
          </div>
          <p className="text-3xl font-bold text-gray-900">247</p>
          <p className="text-sm text-gray-600">Total Employees</p>
        </div>
        <div className="bg-white rounded-xl shadow-sm border p-6">
          <div className="flex items-center justify-between mb-2">
            <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center"><DollarSign className="w-6 h-6 text-green-600" /></div>
            <span className="px-2 py-1 bg-blue-100 text-blue-700 rounded text-xs">Calculated</span>
          </div>
          <p className="text-3xl font-bold text-gray-900">$1.24M</p>
          <p className="text-sm text-gray-600">Gross Pay Total</p>
        </div>
        <div className="bg-white rounded-xl shadow-sm border p-6">
          <div className="flex items-center justify-between mb-2">
            <div className="w-12 h-12 bg-orange-100 rounded-lg flex items-center justify-center text-orange-600 text-2xl">⊖</div>
            <span className="px-2 py-1 bg-orange-100 text-orange-700 rounded text-xs">Deducted</span>
          </div>
          <p className="text-3xl font-bold text-gray-900">$298K</p>
          <p className="text-sm text-gray-600">Total Deductions</p>
        </div>
        <div className="bg-white rounded-xl shadow-sm border p-6">
          <div className="flex items-center justify-between mb-2">
            <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center text-purple-600 text-2xl">💰</div>
            <span className="px-2 py-1 bg-purple-100 text-purple-700 rounded text-xs">Final</span>
          </div>
          <p className="text-3xl font-bold text-gray-900">$942K</p>
          <p className="text-sm text-gray-600">Net Payroll</p>
        </div>
      </div>

      <div className="grid grid-cols-3 gap-6 mb-6">
        <div className="bg-white rounded-xl shadow-sm border p-6">
          <h3 className="font-bold text-gray-900 mb-4">Review Checklist</h3>
          <p className="text-sm text-gray-600 mb-4">Validation steps completed</p>
          <div className="space-y-3">
            {checklist.map((item, i) => (
              <div key={i} className="flex items-start gap-3">
                <div className={`w-6 h-6 rounded-full flex items-center justify-center flex-shrink-0 ${item.status === "verified" ? "bg-green-500" : "bg-yellow-500"}`}>
                  <span className="text-white text-xs">{item.status === "verified" ? "✓" : "!"}</span>
                </div>
                <div>
                  <p className="font-medium text-gray-900 text-sm">{item.label}</p>
                  <p className="text-xs text-gray-600">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="col-span-2 bg-white rounded-xl shadow-sm border">
          <div className="p-6 border-b flex items-center justify-between">
            <div>
              <h3 className="font-bold text-gray-900">Employee Payroll Details</h3>
              <p className="text-sm text-gray-600">Detailed breakdown by employee</p>
            </div>
            <div className="flex gap-2">
              <button className="px-3 py-1 border rounded text-sm flex items-center gap-1"><Download className="w-4 h-4" />Export</button>
              <button className="px-3 py-1 border rounded text-sm flex items-center gap-1"><Filter className="w-4 h-4" />Filter</button>
            </div>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50 border-b">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Employee</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Gross Pay</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Deductions</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Net Pay</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Status</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y">
                {employees.map((emp, i) => (
                  <tr key={i} className="hover:bg-gray-50">
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        <Avatar><AvatarImage src={emp.avatar} /><AvatarFallback>{emp.name[0]}</AvatarFallback></Avatar>
                        <div><p className="font-medium text-gray-900">{emp.name}</p><p className="text-sm text-gray-500">{emp.role}</p></div>
                      </div>
                    </td>
                    <td className="px-6 py-4"><p className="font-medium text-gray-900">{emp.grossPay}</p><p className="text-xs text-gray-600">{emp.ot}</p></td>
                    <td className="px-6 py-4 text-gray-900">{emp.deductions}</td>
                    <td className="px-6 py-4 font-bold text-gray-900">{emp.netPay}</td>
                    <td className="px-6 py-4"><span className={`px-2 py-1 rounded text-xs font-medium ${emp.statusBadge}`}>{emp.status}</span></td>
                    <td className="px-6 py-4"><button className="text-blue-600 hover:underline text-sm">👁️</button></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="p-4 border-t flex justify-between">
            <span className="text-sm text-gray-600">Showing 5 of 247 employees</span>
            <div className="flex gap-2">
              <button className="px-3 py-1 border rounded text-sm">Previous</button>
              <button className="px-3 py-1 bg-blue-500 text-white rounded text-sm">1</button>
              <button className="px-3 py-1 border rounded text-sm">2</button>
              <button className="px-3 py-1 border rounded text-sm">3</button>
              <button className="px-3 py-1 border rounded text-sm">Next</button>
            </div>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-xl shadow-sm border p-6">
        <h3 className="font-bold text-gray-900 mb-4">Final Approval Actions</h3>
        <div className="flex gap-3">
          <button className="flex-1 px-6 py-3 bg-green-500 text-white rounded-lg hover:bg-green-600 font-medium flex items-center justify-center gap-2">✓ Approve & Process Payroll</button>
          <button className="flex-1 px-6 py-3 bg-orange-500 text-white rounded-lg hover:bg-orange-600 font-medium flex items-center justify-center gap-2">📝 Request Modifications</button>
          <button className="flex-1 px-6 py-3 bg-red-500 text-white rounded-lg hover:bg-red-600 font-medium flex items-center justify-center gap-2">🗑️ Reject Draft</button>
        </div>
      </div>
    </div>
  );
}
