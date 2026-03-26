import { CheckCircle, Calendar, DollarSign, Clock, Download, Bell, BarChart3 } from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "../../components/ui/avatar";

export function PayrollApprovalSuccess() {
  const financialBreakdown = [
    { label: "Gross Payroll", amount: "$1,240,000" },
    { label: "Federal Tax Withholding", amount: "-$186,000" },
    { label: "State Tax Withholding", amount: "-$62,000" },
    { label: "Social Security", amount: "-$24,800" },
    { label: "Medicare", amount: "-$18,000" },
    { label: "Benefits & 401(k)", amount: "-$7,200" },
  ];

  return (
    <div className="p-6">
      <div className="mb-6">
        <h1 className="text-3xl font-bold text-gray-900">Manager Approval</h1>
        <nav className="flex items-center gap-2 text-sm text-gray-500 mt-2">
          <span className="text-blue-600">Home</span>
          <span>/</span>
          <span className="text-blue-600">Payroll</span>
          <span>/</span>
          <span className="text-gray-900">Manager Approval</span>
        </nav>
      </div>

      {/* Success Banner */}
      <div className="bg-green-500 rounded-xl p-6 mb-8 flex items-center justify-between text-white">
        <div className="flex items-center gap-4">
          <div className="w-14 h-14 bg-white/20 rounded-full flex items-center justify-center">
            <CheckCircle className="w-8 h-8" />
          </div>
          <div>
            <h2 className="text-xl font-bold mb-1">Payroll Approved Successfully</h2>
            <p className="text-green-100">
              December 2024 payroll has been approved and sent for final processing
            </p>
            <p className="text-sm text-green-100 mt-1">
              Approved By: <span className="font-medium">Michael Chen</span> • Date:{" "}
              <span className="font-medium">Dec 30, 2024 10:45 AM</span>
            </p>
          </div>
        </div>
        <button className="px-6 py-3 bg-white text-green-600 rounded-lg font-medium hover:bg-green-50 flex items-center gap-2">
          <Download className="w-5 h-5" />
          Download Report
        </button>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-4 gap-6 mb-8">
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <div className="flex items-center gap-3 mb-3">
            <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center">
              <CheckCircle className="w-5 h-5 text-green-600" />
            </div>
            <span className="px-2 py-1 bg-green-100 text-green-700 rounded text-xs font-medium">
              Approved
            </span>
          </div>
          <p className="text-3xl font-bold text-gray-900 mb-1">247</p>
          <p className="text-sm text-gray-600">Employees Processed</p>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <div className="flex items-center gap-3 mb-3">
            <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
              <DollarSign className="w-5 h-5 text-blue-600" />
            </div>
            <span className="px-2 py-1 bg-blue-100 text-blue-700 rounded text-xs font-medium">
              Final
            </span>
          </div>
          <p className="text-3xl font-bold text-gray-900 mb-1">$942K</p>
          <p className="text-sm text-gray-600">Total Disbursement</p>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <div className="flex items-center gap-3 mb-3">
            <div className="w-10 h-10 bg-purple-100 rounded-lg flex items-center justify-center">
              <Calendar className="w-5 h-5 text-purple-600" />
            </div>
            <span className="px-2 py-1 bg-purple-100 text-purple-700 rounded text-xs font-medium">
              Scheduled
            </span>
          </div>
          <p className="text-3xl font-bold text-gray-900 mb-1">Jan 2</p>
          <p className="text-sm text-gray-600">Payment Date</p>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <div className="flex items-center gap-3 mb-3">
            <div className="w-10 h-10 bg-orange-100 rounded-lg flex items-center justify-center">
              <Clock className="w-5 h-5 text-orange-600" />
            </div>
            <span className="px-2 py-1 bg-orange-100 text-orange-700 rounded text-xs font-medium">
              Processing
            </span>
          </div>
          <p className="text-3xl font-bold text-gray-900 mb-1">2 Days</p>
          <p className="text-sm text-gray-600">Until Disbursement</p>
        </div>
      </div>

      <div className="grid grid-cols-3 gap-6">
        {/* Approval Timeline */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <h2 className="font-bold text-gray-900 mb-4">Approval Timeline</h2>
          <p className="text-sm text-gray-600 mb-6">Process tracking</p>

          <div className="space-y-6">
            <div className="flex items-start gap-3">
              <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center flex-shrink-0">
                <CheckCircle className="w-5 h-5 text-green-600" />
              </div>
              <div className="flex-1">
                <h3 className="font-medium text-gray-900">Payroll Generated</h3>
                <p className="text-sm text-gray-600">Draft created and validated</p>
                <p className="text-xs text-gray-500 mt-1">Dec 28, 2024 • 3:20 PM</p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center flex-shrink-0">
                <CheckCircle className="w-5 h-5 text-green-600" />
              </div>
              <div className="flex-1">
                <h3 className="font-medium text-gray-900">Review Completed</h3>
                <p className="text-sm text-gray-600">All checks passed successfully</p>
                <p className="text-xs text-gray-500 mt-1">Dec 29, 2024 • 4:15 PM</p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center flex-shrink-0">
                <CheckCircle className="w-5 h-5 text-green-600" />
              </div>
              <div className="flex-1">
                <h3 className="font-medium text-gray-900">Manager Approved</h3>
                <p className="text-sm text-green-600">Approved by Michael Chen</p>
                <p className="text-xs text-gray-500 mt-1">Dec 30, 2024 • 10:45 AM</p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center flex-shrink-0">
                <Clock className="w-5 h-5 text-blue-600" />
              </div>
              <div className="flex-1">
                <h3 className="font-medium text-gray-900">Finance Processing</h3>
                <p className="text-sm text-blue-600">Currently in progress</p>
                <p className="text-xs text-gray-500 mt-1">Expected: Dec 30, 2024</p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <div className="w-10 h-10 bg-gray-100 rounded-full flex items-center justify-center flex-shrink-0">
                <DollarSign className="w-5 h-5 text-gray-400" />
              </div>
              <div className="flex-1">
                <h3 className="font-medium text-gray-900">Bank Transfer</h3>
                <p className="text-sm text-gray-600">Pending</p>
                <p className="text-xs text-gray-500 mt-1">Estimated: Jan 2, 2025</p>
              </div>
            </div>
          </div>
        </div>

        {/* Approval Details */}
        <div className="col-span-2 bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <h2 className="font-bold text-gray-900 mb-4">Approval Details</h2>
          <p className="text-sm text-gray-600 mb-6">Complete breakdown of approved payroll</p>

          <div className="grid grid-cols-2 gap-6 mb-8">
            <div>
              <p className="text-sm text-gray-600 mb-2">Approval Reference</p>
              <p className="font-bold text-gray-900 text-lg">APR-2024-12-002</p>
            </div>

            <div>
              <p className="text-sm text-gray-600 mb-2">Payroll Period</p>
              <p className="font-bold text-gray-900 text-lg">December 2024</p>
            </div>

            <div>
              <p className="text-sm text-gray-600 mb-2">Approved By</p>
              <div className="flex items-center gap-2">
                <Avatar className="w-8 h-8">
                  <AvatarImage src="https://i.pravatar.cc/150?img=7" />
                  <AvatarFallback>MC</AvatarFallback>
                </Avatar>
                <span className="font-medium text-gray-900">Michael Chen</span>
              </div>
            </div>

            <div>
              <p className="text-sm text-gray-600 mb-2">Payment Method</p>
              <p className="font-bold text-gray-900 text-lg">Direct Bank Transfer</p>
            </div>

            <div>
              <p className="text-sm text-gray-600 mb-2">Approval Date & Time</p>
              <p className="font-bold text-gray-900 text-lg">Dec 30, 2024 • 10:45 AM</p>
            </div>

            <div>
              <p className="text-sm text-gray-600 mb-2">Scheduled Payment</p>
              <p className="font-bold text-gray-900 text-lg">January 2, 2025</p>
            </div>
          </div>

          {/* Financial Breakdown */}
          <div className="border-t border-gray-200 pt-6">
            <h3 className="font-bold text-gray-900 mb-4">Financial Breakdown</h3>

            <div className="space-y-3 mb-4">
              {financialBreakdown.map((item, i) => (
                <div key={i} className="flex items-center justify-between">
                  <span className="text-sm text-gray-700">{item.label}</span>
                  <span className={`font-medium ${i === 0 ? "text-gray-900" : "text-gray-700"}`}>
                    {item.amount}
                  </span>
                </div>
              ))}
            </div>

            <div className="border-t-2 border-gray-900 pt-4">
              <div className="flex items-center justify-between">
                <span className="font-bold text-gray-900 text-lg">Net Payroll Amount</span>
                <span className="font-bold text-green-600 text-2xl">$942,000</span>
              </div>
            </div>
          </div>

          {/* Approval Notes */}
          <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mt-6">
            <div className="flex items-start gap-3">
              <div className="w-8 h-8 bg-blue-500 rounded-full flex items-center justify-center flex-shrink-0">
                💬
              </div>
              <div className="flex-1">
                <p className="font-medium text-gray-900 mb-1">Manager Comment</p>
                <p className="text-sm text-gray-700">
                  All payroll calculations verified and approved. Overtime hours for Q4 reviewed and validated. Ready
                  for final processing and disbursement.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Next Steps */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 mt-6">
        <h2 className="font-bold text-gray-900 mb-6">Next Steps</h2>

        <div className="grid grid-cols-3 gap-6">
          <div className="bg-blue-50 border border-blue-200 rounded-xl p-6">
            <div className="w-12 h-12 bg-blue-500 rounded-lg flex items-center justify-center mb-4">
              <Download className="w-6 h-6 text-white" />
            </div>
            <h3 className="font-bold text-gray-900 mb-2">View Payroll Report</h3>
            <p className="text-sm text-gray-600 mb-4">
              Download detailed payroll report with all calculations
            </p>
            <button className="w-full px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 font-medium">
              Download Report
            </button>
          </div>

          <div className="bg-green-50 border border-green-200 rounded-xl p-6">
            <div className="w-12 h-12 bg-green-500 rounded-lg flex items-center justify-center mb-4">
              <Bell className="w-6 h-6 text-white" />
            </div>
            <h3 className="font-bold text-gray-900 mb-2">Notify Employees</h3>
            <p className="text-sm text-gray-600 mb-4">
              Send payment confirmation to all employees
            </p>
            <button className="w-full px-4 py-2 bg-green-500 text-white rounded-lg hover:bg-green-600 font-medium">
              Send Notifications
            </button>
          </div>

          <div className="bg-purple-50 border border-purple-200 rounded-xl p-6">
            <div className="w-12 h-12 bg-purple-500 rounded-lg flex items-center justify-center mb-4">
              <BarChart3 className="w-6 h-6 text-white" />
            </div>
            <h3 className="font-bold text-gray-900 mb-2">View Analytics</h3>
            <p className="text-sm text-gray-600 mb-4">
              Review payroll trends and insights
            </p>
            <button className="w-full px-4 py-2 bg-purple-500 text-white rounded-lg hover:bg-purple-600 font-medium">
              View Dashboard
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
