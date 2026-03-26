import { Download, Send, DollarSign, TrendingUp, TrendingDown, Clock, CheckCircle, AlertCircle } from "lucide-react";
import { Badge } from "../../components/ui/badge";
import { Button } from "../../components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "../../components/ui/avatar";
import { Link } from "react-router";
import { Progress } from "../../components/ui/progress";

export function PayrollSummaryDetail() {
  const payrollCycle = {
    id: "PAY-2026-03",
    period: "March 2026",
    payDate: "March 31, 2026",
    status: "pending-approval",
    totalEmployees: 247,
    processedEmployees: 247,
    totalGrossPay: "$1,847,250.00",
    totalDeductions: "$387,320.50",
    totalNetPay: "$1,459,929.50",
    lastUpdated: "March 23, 2026, 10:30 AM",
  };

  const stats = [
    { 
      label: "Total Gross Pay", 
      value: "$1.84M", 
      change: "+3.2%", 
      trend: "up",
      icon: DollarSign, 
      color: "text-blue-600", 
      bg: "bg-blue-50",
      iconBg: "bg-blue-100"
    },
    { 
      label: "Total Deductions", 
      value: "$387K", 
      change: "+1.5%", 
      trend: "up",
      icon: TrendingDown, 
      color: "text-red-600", 
      bg: "bg-red-50",
      iconBg: "bg-red-100"
    },
    { 
      label: "Total Net Pay", 
      value: "$1.46M", 
      change: "+3.8%", 
      trend: "up",
      icon: TrendingUp, 
      color: "text-green-600", 
      bg: "bg-green-50",
      iconBg: "bg-green-100"
    },
    { 
      label: "Processing Time", 
      value: "18 mins", 
      change: "-12%", 
      trend: "down",
      icon: Clock, 
      color: "text-purple-600", 
      bg: "bg-purple-50",
      iconBg: "bg-purple-100"
    },
  ];

  const departmentBreakdown = [
    { department: "Engineering", employees: 82, gross: "$652,400", net: "$489,300", color: "bg-blue-500" },
    { department: "Sales", employees: 45, gross: "$387,250", net: "$290,437", color: "bg-green-500" },
    { department: "Marketing", employees: 35, gross: "$298,500", net: "$223,875", color: "bg-yellow-500" },
    { department: "Design", employees: 28, gross: "$224,000", net: "$168,000", color: "bg-pink-500" },
    { department: "Product", employees: 32, gross: "$185,100", net: "$138,825", color: "bg-purple-500" },
    { department: "HR & Admin", expenses: 25, gross: "$100,000", net: "$75,000", color: "bg-cyan-500" },
  ];

  const deductionBreakdown = [
    { type: "Federal Tax", amount: "$184,725", percentage: "10%" },
    { type: "State Tax", amount: "$92,362", percentage: "5%" },
    { type: "Social Security", amount: "$114,803", percentage: "6.2%" },
    { type: "Medicare", amount: "$26,833", percentage: "1.45%" },
    { type: "Health Insurance", amount: "$49,420", percentage: "2.7%" },
    { type: "401(k) Contributions", amount: "$73,863", percentage: "4%" },
    { type: "Other Deductions", amount: "$18,472", percentage: "1%" },
  ];

  const recentPayments = [
    {
      name: "Sarah Johnson",
      position: "Senior Developer",
      department: "Engineering",
      gross: "$8,500.00",
      deductions: "$1,912.50",
      net: "$6,587.50",
      status: "processed",
      avatar: "https://i.pravatar.cc/150?img=1",
    },
    {
      name: "Mark Wilson",
      position: "Product Manager",
      department: "Product",
      gross: "$9,200.00",
      deductions: "$2,070.00",
      net: "$7,130.00",
      status: "processed",
      avatar: "https://i.pravatar.cc/150?img=2",
    },
    {
      name: "Emily Davis",
      position: "UX Designer",
      department: "Design",
      gross: "$7,800.00",
      deductions: "$1,755.00",
      net: "$6,045.00",
      status: "processed",
      avatar: "https://i.pravatar.cc/150?img=3",
    },
    {
      name: "David Rodriguez",
      position: "Marketing Director",
      department: "Marketing",
      gross: "$10,500.00",
      deductions: "$2,362.50",
      net: "$8,137.50",
      status: "processed",
      avatar: "https://i.pravatar.cc/150?img=4",
    },
    {
      name: "Lisa Chen",
      position: "Sales Manager",
      department: "Sales",
      gross: "$8,900.00",
      deductions: "$2,002.50",
      net: "$6,897.50",
      status: "processed",
      avatar: "https://i.pravatar.cc/150?img=5",
    },
  ];

  const approvalSteps = [
    { step: "Generated", status: "completed", date: "Mar 22, 2026" },
    { step: "Finance Review", status: "completed", date: "Mar 22, 2026" },
    { step: "HR Approval", status: "pending", date: null },
    { step: "Final Approval", status: "pending", date: null },
    { step: "Disbursement", status: "pending", date: null },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b border-gray-200 px-8 py-6">
        <div className="flex items-center justify-between">
          <div>
            <div className="flex items-center gap-3 mb-2">
              <h1 className="text-3xl font-bold text-gray-900">Payroll Summary</h1>
              <Badge className="bg-yellow-100 text-yellow-700">Pending Approval</Badge>
            </div>
            <nav className="flex items-center gap-2 text-sm text-gray-500 mt-2">
              <Link to="/karnovate" className="hover:text-gray-700">Home</Link>
              <span>/</span>
              <Link to="/karnovate/hrm/payroll" className="hover:text-gray-700">Payroll</Link>
              <span>/</span>
              <span className="text-gray-900">{payrollCycle.id}</span>
            </nav>
          </div>
          <div className="flex gap-3">
            <Button variant="outline">
              <Download className="w-4 h-4 mr-2" />
              Export Report
            </Button>
            <Link to="/karnovate/hrm/payroll/approval-success">
              <Button className="bg-orange-500 hover:bg-orange-600 text-white">
                <CheckCircle className="w-4 h-4 mr-2" />
                Approve & Submit
              </Button>
            </Link>
          </div>
        </div>
      </div>

      <div className="p-8">
        {/* Stats Cards */}
        <div className="grid grid-cols-4 gap-6 mb-6">
          {stats.map((stat, index) => {
            const Icon = stat.icon;
            return (
              <div key={index} className={`${stat.bg} rounded-xl shadow-sm border border-gray-200 p-6`}>
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <p className="text-sm text-gray-600 mb-1">{stat.label}</p>
                    <div className="flex items-baseline gap-2">
                      <h3 className="text-3xl font-bold text-gray-900">{stat.value}</h3>
                      <span className={`text-sm font-medium ${stat.trend === "up" ? "text-green-600" : "text-red-600"}`}>
                        {stat.change}
                      </span>
                    </div>
                  </div>
                  <div className={`${stat.iconBg} p-3 rounded-lg`}>
                    <Icon className={`w-6 h-6 ${stat.color}`} />
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Payroll Details */}
        <div className="grid grid-cols-3 gap-6 mb-6">
          <div className="col-span-2 bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <h2 className="text-lg font-semibold text-gray-900 mb-4">Payroll Period Details</h2>
            <div className="grid grid-cols-3 gap-6">
              <div>
                <label className="text-sm text-gray-600 block mb-1">Period</label>
                <p className="font-semibold text-gray-900">{payrollCycle.period}</p>
              </div>
              <div>
                <label className="text-sm text-gray-600 block mb-1">Pay Date</label>
                <p className="font-semibold text-gray-900">{payrollCycle.payDate}</p>
              </div>
              <div>
                <label className="text-sm text-gray-600 block mb-1">Employees</label>
                <p className="font-semibold text-gray-900">{payrollCycle.totalEmployees}</p>
              </div>
              <div>
                <label className="text-sm text-gray-600 block mb-1">Total Gross Pay</label>
                <p className="font-semibold text-gray-900">{payrollCycle.totalGrossPay}</p>
              </div>
              <div>
                <label className="text-sm text-gray-600 block mb-1">Total Deductions</label>
                <p className="font-semibold text-gray-900">{payrollCycle.totalDeductions}</p>
              </div>
              <div>
                <label className="text-sm text-gray-600 block mb-1">Total Net Pay</label>
                <p className="font-semibold text-green-600 text-xl">{payrollCycle.totalNetPay}</p>
              </div>
            </div>

            {/* Progress */}
            <div className="mt-6 pt-6 border-t border-gray-200">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm text-gray-600">Processing Progress</span>
                <span className="text-sm font-medium text-gray-900">
                  {payrollCycle.processedEmployees}/{payrollCycle.totalEmployees} employees
                </span>
              </div>
              <Progress value={100} className="h-2" />
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Approval Status</h3>
            <div className="space-y-3">
              {approvalSteps.map((step, index) => (
                <div key={index} className="flex items-center gap-3">
                  {step.status === "completed" && (
                    <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0" />
                  )}
                  {step.status === "pending" && (
                    <Clock className="w-5 h-5 text-gray-400 flex-shrink-0" />
                  )}
                  <div className="flex-1">
                    <p className="text-sm font-medium text-gray-900">{step.step}</p>
                    {step.date && <p className="text-xs text-gray-500">{step.date}</p>}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Department Breakdown */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 mb-6">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">Department Breakdown</h2>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="border-b border-gray-200">
                <tr>
                  <th className="text-left py-3 px-4 text-sm font-medium text-gray-600">Department</th>
                  <th className="text-right py-3 px-4 text-sm font-medium text-gray-600">Employees</th>
                  <th className="text-right py-3 px-4 text-sm font-medium text-gray-600">Gross Pay</th>
                  <th className="text-right py-3 px-4 text-sm font-medium text-gray-600">Net Pay</th>
                  <th className="text-right py-3 px-4 text-sm font-medium text-gray-600">% of Total</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {departmentBreakdown.map((dept, index) => (
                  <tr key={index} className="hover:bg-gray-50">
                    <td className="py-3 px-4">
                      <div className="flex items-center gap-2">
                        <div className={`w-3 h-3 rounded-full ${dept.color}`} />
                        <span className="font-medium text-gray-900">{dept.department}</span>
                      </div>
                    </td>
                    <td className="py-3 px-4 text-right text-gray-900">{dept.employees}</td>
                    <td className="py-3 px-4 text-right text-gray-900">{dept.gross}</td>
                    <td className="py-3 px-4 text-right font-medium text-gray-900">{dept.net}</td>
                    <td className="py-3 px-4 text-right text-gray-600">
                      {((dept.employees / payrollCycle.totalEmployees) * 100).toFixed(1)}%
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Deduction Breakdown */}
        <div className="grid grid-cols-2 gap-6 mb-6">
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <h2 className="text-lg font-semibold text-gray-900 mb-4">Deduction Breakdown</h2>
            <div className="space-y-3">
              {deductionBreakdown.map((deduction, index) => (
                <div key={index} className="flex items-center justify-between py-2 border-b border-gray-100 last:border-0">
                  <span className="text-sm text-gray-700">{deduction.type}</span>
                  <div className="text-right">
                    <p className="font-semibold text-gray-900">{deduction.amount}</p>
                    <p className="text-xs text-gray-500">{deduction.percentage}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <h2 className="text-lg font-semibold text-gray-900 mb-4">Recent Payments</h2>
            <div className="space-y-3 max-h-[400px] overflow-y-auto">
              {recentPayments.map((payment, index) => (
                <div key={index} className="flex items-center gap-3 pb-3 border-b border-gray-100 last:border-0">
                  <Avatar className="w-10 h-10">
                    <AvatarImage src={payment.avatar} />
                    <AvatarFallback>{payment.name.charAt(0)}</AvatarFallback>
                  </Avatar>
                  <div className="flex-1">
                    <h4 className="font-medium text-gray-900 text-sm">{payment.name}</h4>
                    <p className="text-xs text-gray-600">{payment.position}</p>
                  </div>
                  <div className="text-right">
                    <p className="font-semibold text-gray-900 text-sm">{payment.net}</p>
                    <Badge className="bg-green-100 text-green-700 text-xs">Processed</Badge>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Alert */}
        <div className="bg-blue-50 border border-blue-200 rounded-xl p-4 mb-6">
          <div className="flex items-start gap-3">
            <AlertCircle className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
            <div>
              <h4 className="font-medium text-gray-900 mb-1">Important Notice</h4>
              <p className="text-sm text-gray-700">
                This payroll requires HR approval before it can be submitted for disbursement. 
                Please review all details carefully before approving.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
