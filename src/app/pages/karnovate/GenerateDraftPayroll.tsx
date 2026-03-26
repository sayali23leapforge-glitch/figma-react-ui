import { Play, History, CheckCircle, Clock, FileText } from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "../../components/ui/avatar";

export function GenerateDraftPayroll() {
  const draftPreview = [
    {
      name: "Sarah Johnson",
      role: "Software Engineer",
      amount: "$6,500",
      avatar: "https://i.pravatar.cc/150?img=5",
    },
    {
      name: "James Anderson",
      role: "Product Manager",
      amount: "$9,200",
      avatar: "https://i.pravatar.cc/150?img=7",
    },
    {
      name: "David Martinez",
      role: "Marketing Lead",
      amount: "$7,800",
      avatar: "https://i.pravatar.cc/150?img=9",
    },
    {
      name: "Emily Wilson",
      role: "UX Designer",
      amount: "$6,900",
      avatar: "https://i.pravatar.cc/150?img=10",
    },
    {
      name: "Robert Chen",
      role: "Sales Manager",
      amount: "$8,100",
      avatar: "https://i.pravatar.cc/150?img=12",
    },
  ];

  const recentDrafts = [
    {
      id: "DRF-2024-12-001",
      period: "Dec 2024",
      generated: "Dec 28, 2024",
      status: "Approved",
      amount: "$915,450",
      statusColor: "bg-green-100 text-green-700",
    },
    {
      id: "DRF-2024-11-001",
      period: "Nov 2024",
      generated: "Nov 27, 2024",
      status: "Processed",
      amount: "$904,200",
      statusColor: "bg-blue-100 text-blue-700",
    },
    {
      id: "DRF-2024-10-001",
      period: "Oct 2024",
      generated: "Oct 28, 2024",
      status: "Processed",
      amount: "$902,850",
      statusColor: "bg-blue-100 text-blue-700",
    },
  ];

  return (
    <div className="p-6">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Generate Draft Payroll</h1>
          <nav className="flex items-center gap-2 text-sm text-gray-500 mt-2">
            <span>Home</span>
            <span>/</span>
            <span>Payroll</span>
            <span>/</span>
            <span className="text-gray-900">Generate Draft</span>
          </nav>
        </div>
      </div>

      {/* Header Banner */}
      <div className="bg-green-50 border border-green-200 rounded-xl p-6 mb-8">
        <div className="flex items-start gap-4">
          <div className="w-12 h-12 bg-green-500 rounded-lg flex items-center justify-center flex-shrink-0">
            <FileText className="w-6 h-6 text-white" />
          </div>
          <div className="flex-1">
            <h2 className="text-lg font-bold text-gray-900 mb-1">Generate Draft Payroll</h2>
            <p className="text-sm text-gray-700">Create and review payroll calculations before final processing</p>
          </div>
          <div className="flex gap-2">
            <button className="px-4 py-2 bg-green-500 text-white rounded-lg hover:bg-green-600 flex items-center gap-2">
              <Play className="w-4 h-4" />
              Generate Draft
            </button>
            <button className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 flex items-center gap-2">
              <History className="w-4 h-4" />
              View History
            </button>
          </div>
        </div>
      </div>

      {/* Payroll Configuration */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 mb-8">
        <h2 className="text-lg font-bold text-gray-900 mb-6">Payroll Configuration</h2>
        <p className="text-sm text-gray-600 mb-6">Configure parameters for payroll generation</p>

        <div className="grid grid-cols-2 gap-6 mb-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Pay Period</label>
            <select className="w-full px-4 py-2 border border-gray-300 rounded-lg">
              <option>December 2024 (Dec 1 - Dec 31)</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Payroll Type</label>
            <select className="w-full px-4 py-2 border border-gray-300 rounded-lg">
              <option>Monthly Salary</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Department Filter</label>
            <select className="w-full px-4 py-2 border border-gray-300 rounded-lg">
              <option>All Departments</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Employee Status</label>
            <select className="w-full px-4 py-2 border border-gray-300 rounded-lg">
              <option>Active Employees Only</option>
            </select>
          </div>
        </div>

        <div className="border-t border-gray-200 pt-6">
          <h3 className="font-medium text-gray-900 mb-4">Calculation Options</h3>
          <div className="grid grid-cols-2 gap-4">
            <label className="flex items-center gap-2">
              <input type="checkbox" defaultChecked className="rounded" />
              <span className="text-sm">Include Overtime</span>
            </label>
            <label className="flex items-center gap-2">
              <input type="checkbox" defaultChecked className="rounded" />
              <span className="text-sm">Apply Deductions</span>
            </label>
            <label className="flex items-center gap-2">
              <input type="checkbox" defaultChecked className="rounded" />
              <span className="text-sm">Tax Calculations</span>
            </label>
            <label className="flex items-center gap-2">
              <input type="checkbox" defaultChecked className="rounded" />
              <span className="text-sm">Benefits Deduction</span>
            </label>
            <label className="flex items-center gap-2">
              <input type="checkbox" className="rounded" />
              <span className="text-sm">Include Bonuses</span>
            </label>
            <label className="flex items-center gap-2">
              <input type="checkbox" className="rounded" />
              <span className="text-sm">Include Commissions</span>
            </label>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
        {/* Summary Cards */}
        <div className="bg-blue-50 rounded-xl p-6 border border-blue-200">
          <div className="flex items-center gap-3 mb-3">
            <div className="w-12 h-12 bg-blue-500 rounded-lg flex items-center justify-center text-white text-xl">
              👥
            </div>
            <span className="px-2 py-1 bg-blue-100 text-blue-700 rounded text-xs font-medium">Active</span>
          </div>
          <p className="text-3xl font-bold text-gray-900 mb-1">247</p>
          <p className="text-sm text-gray-600">Eligible Employees</p>
        </div>

        <div className="bg-green-50 rounded-xl p-6 border border-green-200">
          <div className="flex items-center gap-3 mb-3">
            <div className="w-12 h-12 bg-green-500 rounded-lg flex items-center justify-center text-white text-xl">
              💰
            </div>
            <span className="px-2 py-1 bg-green-100 text-green-700 rounded text-xs font-medium">Estimated</span>
          </div>
          <p className="text-3xl font-bold text-gray-900 mb-1">$1.2M</p>
          <p className="text-sm text-gray-600">Total Gross Pay</p>
        </div>

        <div className="bg-orange-50 rounded-xl p-6 border border-orange-200">
          <div className="flex items-center gap-3 mb-3">
            <div className="w-12 h-12 bg-orange-500 rounded-lg flex items-center justify-center text-white text-xl">
              📊
            </div>
            <span className="px-2 py-1 bg-orange-100 text-orange-700 rounded text-xs font-medium">Deductions</span>
          </div>
          <p className="text-3xl font-bold text-gray-900 mb-1">$285K</p>
          <p className="text-sm text-gray-600">Total Deductions</p>
        </div>

        <div className="bg-purple-50 rounded-xl p-6 border border-purple-200">
          <div className="flex items-center gap-3 mb-3">
            <div className="w-12 h-12 bg-purple-500 rounded-lg flex items-center justify-center text-white text-xl">
              💵
            </div>
            <span className="px-2 py-1 bg-purple-100 text-purple-700 rounded text-xs font-medium">Net</span>
          </div>
          <p className="text-3xl font-bold text-gray-900 mb-1">$915K</p>
          <p className="text-sm text-gray-600">Net Payroll</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Draft Preview */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200">
          <div className="p-6 border-b border-gray-200 flex items-center justify-between">
            <div>
              <h2 className="text-lg font-bold text-gray-900">Draft Preview</h2>
              <p className="text-sm text-gray-600">Sample payroll calculations</p>
            </div>
            <button className="px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 flex items-center gap-2">
              <FileText className="w-4 h-4" />
              View Full Preview
            </button>
          </div>

          <div className="p-6">
            <div className="space-y-3">
              {draftPreview.map((employee) => (
                <div key={employee.name} className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg">
                  <Avatar>
                    <AvatarImage src={employee.avatar} />
                    <AvatarFallback>{employee.name[0]}</AvatarFallback>
                  </Avatar>
                  <div className="flex-1">
                    <p className="font-medium text-gray-900">{employee.name}</p>
                    <p className="text-sm text-gray-600">{employee.role}</p>
                  </div>
                  <p className="font-bold text-gray-900">{employee.amount}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Generation Status & Recent History */}
        <div className="space-y-6">
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <h2 className="text-lg font-bold text-gray-900 mb-6">Generation Status</h2>
            <p className="text-sm text-gray-600 mb-6">Current processing status</p>

            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center">
                  <CheckCircle className="w-5 h-5 text-green-600" />
                </div>
                <div className="flex-1">
                  <p className="font-medium text-gray-900">Employee Data Validation</p>
                  <p className="text-sm text-gray-600">Completed</p>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center">
                  <CheckCircle className="w-5 h-5 text-green-600" />
                </div>
                <div className="flex-1">
                  <p className="font-medium text-gray-900">Attendance Processing</p>
                  <p className="text-sm text-gray-600">Completed</p>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center">
                  <Clock className="w-5 h-5 text-blue-600 animate-spin" />
                </div>
                <div className="flex-1">
                  <p className="font-medium text-gray-900">Salary Calculations</p>
                  <p className="text-sm text-blue-600">In Progress</p>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <div className="w-8 h-8 bg-gray-100 rounded-full flex items-center justify-center">
                  <Clock className="w-5 h-5 text-gray-400" />
                </div>
                <div className="flex-1">
                  <p className="font-medium text-gray-600">Tax Calculations</p>
                  <p className="text-sm text-gray-600">Pending</p>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <div className="w-8 h-8 bg-gray-100 rounded-full flex items-center justify-center">
                  <Clock className="w-5 h-5 text-gray-400" />
                </div>
                <div className="flex-1">
                  <p className="font-medium text-gray-600">Final Review</p>
                  <p className="text-sm text-gray-600">Pending</p>
                </div>
              </div>
            </div>

            <div className="mt-6 bg-blue-50 border border-blue-200 rounded-lg p-4">
              <div className="flex items-center gap-2 mb-2">
                <Clock className="w-5 h-5 text-blue-600" />
                <span className="font-medium text-gray-900">Processing Time</span>
              </div>
              <p className="text-sm text-blue-900">Estimated completion: 5-10 minutes</p>
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-sm border border-gray-200">
            <div className="p-6 border-b border-gray-200 flex items-center justify-between">
              <div>
                <h3 className="font-bold text-gray-900">Recent Draft History</h3>
                <p className="text-sm text-gray-600">Previously generated payroll drafts</p>
              </div>
              <button className="text-blue-600 text-sm font-medium hover:underline flex items-center gap-1">
                <History className="w-4 h-4" />
                View All
              </button>
            </div>

            <div className="p-6">
              <div className="space-y-4">
                {recentDrafts.map((draft) => (
                  <div key={draft.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                    <div className="flex-1">
                      <p className="font-medium text-gray-900 text-sm">{draft.id}</p>
                      <p className="text-xs text-gray-600">{draft.period}</p>
                      <p className="text-xs text-gray-500">{draft.generated}</p>
                    </div>
                    <div className="text-right">
                      <span className={`px-2 py-1 rounded text-xs font-medium ${draft.statusColor}`}>
                        {draft.status}
                      </span>
                      <p className="text-sm font-bold text-gray-900 mt-1">{draft.amount}</p>
                    </div>
                    <div className="flex gap-1 ml-3">
                      <button className="p-2 text-blue-600 hover:bg-blue-50 rounded">
                        👁️
                      </button>
                      <button className="p-2 text-green-600 hover:bg-green-50 rounded">
                        📥
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
