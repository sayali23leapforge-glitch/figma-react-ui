import { CheckCircle, Calendar, DollarSign, FileText, AlertCircle } from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "../../components/ui/avatar";

export function FinanceApproval() {
  const financeChecklist = [
    { item: "Budget Allocation", status: "complete", detail: "Sufficient funds available" },
    { item: "Tax Calculations", status: "complete", detail: "All calculations verified" },
    { item: "Compliance Check", status: "complete", detail: "Regulatory requirements met" },
    { item: "Bank Account Validation", status: "complete", detail: "All accounts verified" },
    { item: "Manager Approval", status: "complete", detail: "Approved by Michael Chen" },
    { item: "Finance Review", status: "pending", detail: "Pending your approval" },
    { item: "Fund Transfer", status: "pending", detail: "Awaiting approval" },
  ];

  const financialBreakdown = [
    { label: "Gross Payroll", amount: "$1,240,000", color: "text-gray-900" },
    { label: "Federal Tax Withholding", amount: "-$186,000", color: "text-red-600" },
    { label: "State Tax Withholding", amount: "-$62,000", color: "text-red-600" },
    { label: "Social Security", amount: "-$24,800", color: "text-red-600" },
    { label: "Medicare", amount: "-$18,000", color: "text-red-600" },
    { label: "Benefits & 401(k)", amount: "-$7,200", color: "text-red-600" },
  ];

  return (
    <div className="p-6">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Finance Approval</h1>
          <nav className="flex items-center gap-2 text-sm text-gray-500 mt-2">
            <span>Home</span>
            <span>/</span>
            <span>Payroll</span>
            <span>/</span>
            <span className="text-gray-900">Finance Approval</span>
          </nav>
        </div>
      </div>

      {/* Alert Banner */}
      <div className="bg-blue-500 rounded-xl shadow-lg p-6 mb-8 text-white">
        <div className="flex items-start gap-4">
          <div className="w-12 h-12 bg-white rounded-lg flex items-center justify-center flex-shrink-0">
            <CheckCircle className="w-6 h-6 text-blue-500" />
          </div>
          <div className="flex-1">
            <h2 className="text-xl font-bold mb-1">Payroll Awaiting Finance Approval</h2>
            <p className="text-blue-100 mb-4">
              December 2024 payroll has been approved by management and requires final finance approval. 
              Balance: <span className="font-bold">APR-2024-12-002</span> · 
              Submitted: <span className="font-bold">Dec 20, 2024 10:48 AM</span>
            </p>
          </div>
        </div>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-4 gap-6 mb-8">
        <div className="bg-blue-50 rounded-xl p-6 border border-blue-200">
          <div className="flex items-center justify-between mb-3">
            <div className="w-12 h-12 bg-blue-500 rounded-lg flex items-center justify-center">
              <Users className="w-6 h-6 text-white" />
            </div>
            <span className="px-2 py-1 bg-blue-100 text-blue-700 rounded text-xs font-medium">YTD</span>
          </div>
          <p className="text-3xl font-bold text-gray-900 mb-1">247</p>
          <p className="text-sm text-gray-600">Employees</p>
        </div>

        <div className="bg-green-50 rounded-xl p-6 border border-green-200">
          <div className="flex items-center justify-between mb-3">
            <div className="w-12 h-12 bg-green-500 rounded-lg flex items-center justify-center">
              <DollarSign className="w-6 h-6 text-white" />
            </div>
            <span className="px-2 py-1 bg-green-100 text-green-700 rounded text-xs font-medium">Net Pay</span>
          </div>
          <p className="text-3xl font-bold text-gray-900 mb-1">$942K</p>
          <p className="text-sm text-gray-600">Total Gross Pay</p>
        </div>

        <div className="bg-orange-50 rounded-xl p-6 border border-orange-200">
          <div className="flex items-center justify-between mb-3">
            <div className="w-12 h-12 bg-orange-500 rounded-lg flex items-center justify-center">
              <DollarSign className="w-6 h-6 text-white" />
            </div>
            <span className="px-2 py-1 bg-orange-100 text-orange-700 rounded text-xs font-medium">Deductions</span>
          </div>
          <p className="text-3xl font-bold text-gray-900 mb-1">$285K</p>
          <p className="text-sm text-gray-600">Total Deductions</p>
        </div>

        <div className="bg-purple-50 rounded-xl p-6 border border-purple-200">
          <div className="flex items-center justify-between mb-3">
            <div className="w-12 h-12 bg-purple-500 rounded-lg flex items-center justify-center">
              <Calendar className="w-6 h-6 text-white" />
            </div>
            <span className="px-2 py-1 bg-purple-100 text-purple-700 rounded text-xs font-medium">Scheduled</span>
          </div>
          <p className="text-3xl font-bold text-gray-900 mb-1">Jan 2</p>
          <p className="text-sm text-gray-600">Payment Date</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
        {/* Finance Checklist */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200">
          <div className="p-6 border-b border-gray-200">
            <h2 className="text-lg font-bold text-gray-900">Finance Checklist</h2>
            <p className="text-sm text-gray-600">Pre-approval verification steps</p>
          </div>
          <div className="p-6">
            <div className="space-y-3">
              {financeChecklist.map((item) => (
                <div key={item.item} className="flex items-start gap-3">
                  <div
                    className={`w-6 h-6 rounded-full flex items-center justify-center flex-shrink-0 ${
                      item.status === "complete"
                        ? "bg-green-100"
                        : "bg-gray-100"
                    }`}
                  >
                    {item.status === "complete" ? (
                      <CheckCircle className="w-4 h-4 text-green-600" />
                    ) : (
                      <div className="w-3 h-3 bg-gray-400 rounded-full"></div>
                    )}
                  </div>
                  <div className="flex-1">
                    <p
                      className={`font-medium ${
                        item.status === "complete" ? "text-gray-900" : "text-gray-600"
                      }`}
                    >
                      {item.item}
                    </p>
                    <p className="text-sm text-gray-600">{item.detail}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Financial Review */}
        <div className="space-y-6">
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <h2 className="text-lg font-bold text-gray-900 mb-4">Financial Review</h2>
            <p className="text-sm text-gray-600 mb-6">Complete review of all calculations</p>

            <div className="space-y-4">
              <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                <p className="text-sm text-gray-600 mb-1">Approval Reference</p>
                <p className="font-bold text-gray-900">APR-2024-12-002</p>
              </div>

              <div className="bg-purple-50 border border-purple-200 rounded-lg p-4">
                <p className="text-sm text-gray-600 mb-1">Period</p>
                <p className="font-bold text-gray-900">December 2024 (Dec 1 - Dec 31)</p>
              </div>

              <div className="flex items-center gap-3">
                <Avatar>
                  <AvatarImage src="https://i.pravatar.cc/150?img=12" />
                  <AvatarFallback>MC</AvatarFallback>
                </Avatar>
                <div>
                  <p className="text-sm text-gray-600">Approved By</p>
                  <p className="font-bold text-gray-900">Michael Chen</p>
                  <p className="text-xs text-gray-600">HR Manager</p>
                </div>
              </div>

              <div className="bg-green-50 border border-green-200 rounded-lg p-4">
                <p className="text-sm text-gray-600 mb-1">Submitted On</p>
                <p className="font-bold text-gray-900">Dec 20, 2024 - 10:48 AM</p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <h3 className="font-bold text-gray-900 mb-4">Budget Analysis</h3>
            
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-blue-50 rounded-lg p-4">
                <p className="text-sm text-gray-600 mb-1">Monthly Budget</p>
                <p className="text-xl font-bold text-gray-900">$1,300,000</p>
                <p className="text-xs text-green-600 mt-1">✓ Within budget</p>
              </div>
              <div className="bg-green-50 rounded-lg p-4">
                <p className="text-sm text-gray-600 mb-1">Available Balance</p>
                <p className="text-xl font-bold text-gray-900">$358,000</p>
                <p className="text-xs text-gray-600 mt-1">After disbursement</p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <h3 className="font-bold text-gray-900 mb-4">Manager Comments</h3>
            <div className="bg-gray-50 border border-gray-200 rounded-lg p-4">
              <div className="flex items-start gap-3 mb-3">
                <Avatar className="w-8 h-8">
                  <AvatarImage src="https://i.pravatar.cc/150?img=12" />
                  <AvatarFallback>MC</AvatarFallback>
                </Avatar>
                <div>
                  <p className="font-medium text-gray-900">Michael Chen - HR Manager</p>
                  <p className="text-xs text-gray-600">Dec 20, 2024 10:48 AM</p>
                </div>
              </div>
              <p className="text-sm text-gray-700">
                All payroll calculations verified and approved. Overtime hours for Q4 reviewed and validated. 
                Ready for final processing and disbursement.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Financial Breakdown */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 mb-6">
        <div className="p-6 border-b border-gray-200">
          <h2 className="text-lg font-bold text-gray-900">Financial Breakdown</h2>
        </div>
        <div className="p-6">
          <div className="space-y-4">
            {financialBreakdown.map((item) => (
              <div key={item.label} className="flex items-center justify-between py-3 border-b border-gray-100">
                <span className="font-medium text-gray-700">{item.label}</span>
                <span className={`text-lg font-bold ${item.color}`}>{item.amount}</span>
              </div>
            ))}

            <div className="flex items-center justify-between py-4 bg-green-50 px-4 rounded-lg">
              <span className="text-lg font-bold text-gray-900">Net Payroll Amount</span>
              <span className="text-2xl font-bold text-green-600">$942,000</span>
            </div>
          </div>
        </div>
      </div>

      {/* Finance Approval Actions */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 mb-6">
        <h2 className="text-lg font-bold text-gray-900 mb-4">Finance Approval Actions</h2>
        
        <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4 mb-6">
          <div className="flex items-start gap-3">
            <AlertCircle className="w-5 h-5 text-yellow-600 flex-shrink-0 mt-0.5" />
            <div>
              <p className="font-medium text-gray-900 mb-1">Review Required</p>
              <p className="text-sm text-gray-700">
                Please review the financial details carefully before approving. This action will initiate the fund transfer process and cannot be undone.
              </p>
            </div>
          </div>
        </div>

        <div className="mb-6">
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Finance Review Comments (Optional)
          </label>
          <textarea
            rows={3}
            placeholder="Add any notes or comments regarding the payroll approval..."
            className="w-full px-4 py-3 border border-gray-300 rounded-lg resize-none"
          />
        </div>

        <div className="flex items-center gap-3">
          <button className="flex-1 px-6 py-3 bg-green-500 text-white rounded-lg hover:bg-green-600 flex items-center justify-center gap-2">
            <CheckCircle className="w-5 h-5" />
            Approve & Process Payment
          </button>
          <button className="flex-1 px-6 py-3 bg-red-500 text-white rounded-lg hover:bg-red-600 flex items-center justify-center gap-2">
            <AlertCircle className="w-5 h-5" />
            Reject Payroll
          </button>
          <button className="px-6 py-3 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50">
            Request Changes
          </button>
        </div>
      </div>

      {/* Supporting Documents */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
        <h2 className="text-lg font-bold text-gray-900 mb-4">Supporting Documents</h2>

        <div className="flex items-center gap-4 p-4 bg-gray-50 border border-gray-200 rounded-lg">
          <div className="w-12 h-12 bg-red-100 rounded-lg flex items-center justify-center">
            <FileText className="w-6 h-6 text-red-600" />
          </div>
          <div className="flex-1">
            <p className="font-medium text-gray-900">Payroll Report</p>
            <p className="text-sm text-gray-600">2.8 MB • PDF</p>
          </div>
          <button className="px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50">
            Download
          </button>
        </div>
      </div>
    </div>
  );
}
