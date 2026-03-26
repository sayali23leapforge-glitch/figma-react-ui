import { CheckCircle, Circle, Clock, DollarSign, Users, FileText, Send, AlertCircle } from "lucide-react";
import { Badge } from "../../components/ui/badge";
import { Button } from "../../components/ui/button";
import { Progress } from "../../components/ui/progress";
import { Link } from "react-router";

export function PayrollProcessingFlow() {
  const flowSteps = [
    {
      id: 1,
      title: "Generate Draft Payroll",
      description: "Calculate gross pay, deductions, and net pay for all employees",
      status: "completed",
      icon: DollarSign,
      date: "Completed: Jan 22, 2024",
      details: "247 employees processed",
    },
    {
      id: 2,
      title: "Finance Review",
      description: "Finance team validates calculations and budgets",
      status: "completed",
      icon: FileText,
      date: "Completed: Jan 23, 2024",
      details: "Reviewed by Sarah Chen",
    },
    {
      id: 3,
      title: "HR Approval",
      description: "HR approves final payroll before submission",
      status: "in-progress",
      icon: Users,
      date: "In Progress",
      details: "Pending approval from Michael Rodriguez",
    },
    {
      id: 4,
      title: "Final Approval",
      description: "Executive approval for payroll disbursement",
      status: "pending",
      icon: CheckCircle,
      date: "Not Started",
      details: "Requires CFO approval",
    },
    {
      id: 5,
      title: "Disbursement",
      description: "Process payments to employee accounts",
      status: "pending",
      icon: Send,
      date: "Scheduled: Jan 31, 2024",
      details: "Automatic transfer",
    },
  ];

  const payrollSummary = {
    period: "January 2024",
    totalEmployees: 247,
    totalGrossPay: "$1,847,250.00",
    totalDeductions: "$387,320.50",
    totalNetPay: "$1,459,929.50",
    status: "Pending HR Approval",
  };

  const getStepIcon = (status: string, Icon: any) => {
    if (status === "completed") {
      return (
        <div className="bg-green-100 p-3 rounded-full">
          <CheckCircle className="w-6 h-6 text-green-600" />
        </div>
      );
    } else if (status === "in-progress") {
      return (
        <div className="bg-blue-100 p-3 rounded-full">
          <Clock className="w-6 h-6 text-blue-600 animate-pulse" />
        </div>
      );
    } else {
      return (
        <div className="bg-gray-100 p-3 rounded-full">
          <Circle className="w-6 h-6 text-gray-400" />
        </div>
      );
    }
  };

  const currentStep = flowSteps.find(step => step.status === "in-progress");
  const completedSteps = flowSteps.filter(step => step.status === "completed").length;
  const progressPercentage = (completedSteps / flowSteps.length) * 100;

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b border-gray-200 px-8 py-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Payroll Processing Flow</h1>
            <nav className="flex items-center gap-2 text-sm text-gray-500 mt-2">
              <Link to="/karnovate" className="hover:text-gray-700">Home</Link>
              <span>/</span>
              <Link to="/karnovate/hrm" className="hover:text-gray-700">HRM</Link>
              <span>/</span>
              <Link to="/karnovate/hrm/payroll" className="hover:text-gray-700">Payroll</Link>
              <span>/</span>
              <span className="text-gray-900">Processing Flow</span>
            </nav>
          </div>
          <Badge className="bg-yellow-100 text-yellow-700 text-base px-4 py-2">
            {payrollSummary.status}
          </Badge>
        </div>
      </div>

      <div className="max-w-6xl mx-auto p-8">
        {/* Payroll Summary Card */}
        <div className="bg-gradient-to-r from-orange-500 to-orange-600 rounded-xl shadow-lg text-white p-8 mb-8">
          <div className="flex items-start justify-between mb-6">
            <div>
              <h2 className="text-2xl font-bold mb-2">Payroll Period: {payrollSummary.period}</h2>
              <p className="text-orange-100">Processing payroll for {payrollSummary.totalEmployees} employees</p>
            </div>
            <div className="bg-white/20 backdrop-blur-sm rounded-lg p-4">
              <p className="text-sm text-orange-100 mb-1">Net Pay Total</p>
              <p className="text-3xl font-bold">{payrollSummary.totalNetPay}</p>
            </div>
          </div>
          <div className="grid grid-cols-3 gap-6">
            <div className="bg-white/10 backdrop-blur-sm rounded-lg p-4">
              <p className="text-sm text-orange-100 mb-1">Gross Pay</p>
              <p className="text-2xl font-bold">{payrollSummary.totalGrossPay}</p>
            </div>
            <div className="bg-white/10 backdrop-blur-sm rounded-lg p-4">
              <p className="text-sm text-orange-100 mb-1">Total Deductions</p>
              <p className="text-2xl font-bold">{payrollSummary.totalDeductions}</p>
            </div>
            <div className="bg-white/10 backdrop-blur-sm rounded-lg p-4">
              <p className="text-sm text-orange-100 mb-1">Employees</p>
              <p className="text-2xl font-bold">{payrollSummary.totalEmployees}</p>
            </div>
          </div>
        </div>

        {/* Overall Progress */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 mb-8">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-semibold text-gray-900">Overall Progress</h3>
            <span className="text-sm font-medium text-gray-600">
              Step {completedSteps + 1} of {flowSteps.length}
            </span>
          </div>
          <Progress value={progressPercentage} className="h-3 mb-2" />
          <p className="text-sm text-gray-600">
            {completedSteps} of {flowSteps.length} steps completed ({Math.round(progressPercentage)}%)
          </p>
        </div>

        {/* Current Step Highlight */}
        {currentStep && (
          <div className="bg-blue-50 border-2 border-blue-200 rounded-xl p-6 mb-8">
            <div className="flex items-start gap-4">
              <div className="bg-blue-100 p-3 rounded-lg">
                <Clock className="w-6 h-6 text-blue-600 animate-pulse" />
              </div>
              <div className="flex-1">
                <h3 className="text-lg font-semibold text-gray-900 mb-1">Current Step: {currentStep.title}</h3>
                <p className="text-gray-700 mb-3">{currentStep.description}</p>
                <div className="flex items-center gap-4 text-sm text-gray-600">
                  <span>{currentStep.details}</span>
                  <span>•</span>
                  <span>{currentStep.date}</span>
                </div>
              </div>
              <Button className="bg-blue-600 hover:bg-blue-700 text-white">
                Take Action
              </Button>
            </div>
          </div>
        )}

        {/* Process Flow Steps */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-8">
          <h2 className="text-xl font-semibold text-gray-900 mb-8">Payroll Processing Steps</h2>
          <div className="space-y-0">
            {flowSteps.map((step, index) => {
              const Icon = step.icon;
              const isLast = index === flowSteps.length - 1;
              
              return (
                <div key={step.id} className="relative">
                  <div className="flex items-start gap-6">
                    {/* Icon and Connector */}
                    <div className="flex flex-col items-center">
                      {getStepIcon(step.status, Icon)}
                      {!isLast && (
                        <div className={`w-0.5 h-24 mt-2 ${
                          step.status === "completed" ? "bg-green-300" : "bg-gray-200"
                        }`} />
                      )}
                    </div>

                    {/* Content */}
                    <div className={`flex-1 pb-${isLast ? '0' : '12'}`}>
                      <div className="bg-gray-50 rounded-lg p-6 border-2 border-gray-200 hover:border-orange-300 transition-colors">
                        <div className="flex items-start justify-between mb-3">
                          <div>
                            <h3 className="text-lg font-semibold text-gray-900 mb-1">
                              {step.title}
                            </h3>
                            <p className="text-gray-600 mb-2">{step.description}</p>
                          </div>
                          {step.status === "completed" && (
                            <Badge className="bg-green-100 text-green-700">Completed</Badge>
                          )}
                          {step.status === "in-progress" && (
                            <Badge className="bg-blue-100 text-blue-700">In Progress</Badge>
                          )}
                          {step.status === "pending" && (
                            <Badge className="bg-gray-100 text-gray-700">Pending</Badge>
                          )}
                        </div>
                        <div className="flex items-center gap-4 text-sm">
                          <span className="text-gray-600">{step.date}</span>
                          {step.details && (
                            <>
                              <span className="text-gray-300">•</span>
                              <span className="text-gray-600">{step.details}</span>
                            </>
                          )}
                        </div>
                        {step.status === "in-progress" && (
                          <div className="mt-4 pt-4 border-t border-gray-200">
                            <Button className="bg-orange-500 hover:bg-orange-600 text-white">
                              Continue Processing
                            </Button>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Important Notes */}
        <div className="bg-yellow-50 border border-yellow-200 rounded-xl p-6 mt-8">
          <div className="flex items-start gap-3">
            <AlertCircle className="w-5 h-5 text-yellow-600 flex-shrink-0 mt-0.5" />
            <div>
              <h3 className="font-semibold text-gray-900 mb-2">Important Notes</h3>
              <ul className="space-y-1 text-sm text-gray-700">
                <li>• All approvals must be completed before the scheduled disbursement date</li>
                <li>• Once disbursement begins, the process cannot be reversed</li>
                <li>• Payroll processing typically takes 2-3 business days for completion</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
