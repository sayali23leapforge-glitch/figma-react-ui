import { AlertCircle, Briefcase, DollarSign, MapPin, Clock, Users, CheckCircle, X, AlertTriangle } from "lucide-react";

export function JobRequisitionApproval() {
  return (
    <div className="p-6">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Job Requisition Approval</h1>
          <nav className="flex items-center gap-2 text-sm text-gray-500 mt-2">
            <span>Home</span>
            <span>/</span>
            <span>Recruitment</span>
            <span>/</span>
            <span className="text-gray-900">Approval</span>
          </nav>
        </div>
        <span className="px-3 py-1 bg-yellow-100 text-yellow-700 rounded-full text-sm font-medium flex items-center gap-2">
          <AlertCircle className="w-4 h-4" />
          Pending Review
        </span>
      </div>

      {/* Alert Banner */}
      <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4 mb-6 flex items-start gap-3">
        <AlertCircle className="w-5 h-5 text-yellow-600 flex-shrink-0 mt-0.5" />
        <div>
          <h3 className="font-bold text-gray-900 mb-1">Approval Required</h3>
          <p className="text-sm text-gray-700">
            This job requisition has been submitted for approval and requires your review.
          </p>
          <div className="flex items-center gap-4 text-sm mt-2">
            <span className="text-gray-600">📝 Submitted by: Michael Chen</span>
            <span className="text-gray-600">📅 Date: January 18, 2024</span>
            <span className="text-gray-600">🆔 REQ-2024-001</span>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Main Content */}
        <div className="lg:col-span-2 space-y-6">
          {/* Approval Summary */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <h2 className="text-lg font-bold text-gray-900 mb-6">Approval Summary</h2>
            
            <div className="grid grid-cols-3 gap-6">
              <div>
                <div className="flex items-center gap-2 mb-2">
                  <Briefcase className="w-5 h-5 text-blue-600" />
                  <span className="text-sm font-medium text-gray-700">Position</span>
                </div>
                <p className="text-lg font-bold text-gray-900">Senior Frontend Developer</p>
                <p className="text-sm text-gray-600">Engineering Department</p>
              </div>

              <div>
                <div className="flex items-center gap-2 mb-2">
                  <DollarSign className="w-5 h-5 text-green-600" />
                  <span className="text-sm font-medium text-gray-700">Salary Range</span>
                </div>
                <p className="text-lg font-bold text-gray-900">$85,000 - $115,000</p>
                <p className="text-sm text-gray-600">Annual (USD)</p>
              </div>

              <div>
                <div className="flex items-center gap-2 mb-2">
                  <AlertTriangle className="w-5 h-5 text-purple-600" />
                  <span className="text-sm font-medium text-gray-700">Priority</span>
                </div>
                <p className="text-lg font-bold text-gray-900">High Priority</p>
                <p className="text-sm text-gray-600">Immediate hiring needed</p>
              </div>
            </div>
          </div>

          {/* Job Details */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <h2 className="text-lg font-bold text-gray-900 mb-6">Job Details</h2>
            
            <div className="grid grid-cols-2 gap-6 mb-6">
              <div>
                <p className="text-sm font-medium text-gray-700 mb-2">Job Title</p>
                <p className="text-gray-900">Senior Frontend Developer</p>
              </div>
              <div>
                <p className="text-sm font-medium text-gray-700 mb-2">Department</p>
                <p className="text-gray-900">Engineering</p>
              </div>
              <div>
                <p className="text-sm font-medium text-gray-700 mb-2">Employment Type</p>
                <p className="text-gray-900">Full-time</p>
              </div>
              <div>
                <p className="text-sm font-medium text-gray-700 mb-2">Location</p>
                <p className="text-gray-900">Remote</p>
              </div>
              <div>
                <p className="text-sm font-medium text-gray-700 mb-2">Experience Level</p>
                <p className="text-gray-900">Senior Level (6-8 years)</p>
              </div>
              <div>
                <p className="text-sm font-medium text-gray-700 mb-2">Reporting Manager</p>
                <p className="text-gray-900">John Smith - Engineering Director</p>
              </div>
            </div>

            <div className="border-t border-gray-200 pt-6">
              <p className="text-sm font-medium text-gray-700 mb-3">Job Summary</p>
              <p className="text-sm text-gray-700 leading-relaxed">
                We are seeking a highly skilled Senior Frontend Developer to join our engineering team. The ideal candidate will have extensive experience with modern JavaScript frameworks and a passion for creating exceptional user experiences.
              </p>
            </div>

            <div className="border-t border-gray-200 pt-6 mt-6">
              <p className="text-sm font-medium text-gray-700 mb-3">Key Responsibilities</p>
              <ul className="space-y-2 text-sm text-gray-700">
                <li className="flex items-start gap-2">
                  <span className="text-blue-600 mt-1">•</span>
                  <span>Lead frontend development initiatives and mentor junior developers</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-blue-600 mt-1">•</span>
                  <span>Architect scalable and maintainable frontend solutions</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-blue-600 mt-1">•</span>
                  <span>Collaborate with design and backend teams to deliver seamless user experiences</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-blue-600 mt-1">•</span>
                  <span>Optimize application performance and ensure cross-browser compatibility</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-blue-600 mt-1">•</span>
                  <span>Participate in code reviews and maintain high coding standards</span>
                </li>
              </ul>
            </div>
          </div>

          {/* Budget Impact Analysis */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <h2 className="text-lg font-bold text-gray-900 mb-6">Budget Impact Analysis</h2>
            
            <div className="space-y-4">
              <div className="flex items-center justify-between pb-3 border-b border-gray-100">
                <span className="text-sm text-gray-700">Base Salary (Annual)</span>
                <span className="font-medium text-gray-900">$100,000</span>
              </div>
              <div className="flex items-center justify-between pb-3 border-b border-gray-100">
                <span className="text-sm text-gray-700">Benefits & Insurance</span>
                <span className="font-medium text-gray-900">$18,000</span>
              </div>
              <div className="flex items-center justify-between pb-3 border-b border-gray-100">
                <span className="text-sm text-gray-700">Equipment & Setup</span>
                <span className="font-medium text-gray-900">$3,500</span>
              </div>
              <div className="flex items-center justify-between pb-3 border-b border-gray-100">
                <span className="text-sm text-gray-700">Training & Development</span>
                <span className="font-medium text-gray-900">$2,500</span>
              </div>
              <div className="flex items-center justify-between pt-2">
                <span className="text-base font-bold text-gray-900">Total Annual Cost</span>
                <span className="text-xl font-bold text-blue-600">$123,500</span>
              </div>
            </div>

            <div className="mt-6 bg-blue-50 border border-blue-200 rounded-lg p-4">
              <p className="text-sm font-medium text-gray-900 mb-2">Budget Allocation</p>
              <div className="space-y-2 text-sm">
                <div className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-green-500"></span>
                  <span className="text-gray-700">Engineering Department Budget</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-blue-500"></span>
                  <span className="text-gray-700">Available: $650,000</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-purple-500"></span>
                  <span className="text-gray-700">After hire: $526,500</span>
                </div>
              </div>
              <p className="text-xs text-green-700 mt-3 font-medium">✓ Budget approved for this position</p>
            </div>
          </div>

          {/* Approval Comments */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <h2 className="text-lg font-bold text-gray-900 mb-4">Approval Comments</h2>
            <p className="text-sm text-gray-500 mb-3">Comments (Optional)</p>
            <textarea
              rows={4}
              placeholder="Add any comments or feedback about the job requisition..."
              className="w-full px-4 py-2 border border-gray-300 rounded-lg resize-none"
            />
            
            <div className="mt-4 bg-blue-50 border border-blue-200 rounded-lg p-4">
              <p className="text-sm font-medium text-gray-900 mb-2">Approval Guidelines</p>
              <ul className="space-y-1 text-xs text-gray-700">
                <li>• Verify budget allocation and department headcount</li>
                <li>• Ensure role alignment with company compensation structure</li>
                <li>• Ensure compliance with company hiring policies</li>
                <li>• Consider current team size and capacity</li>
              </ul>
            </div>
          </div>

          {/* Approval Decision */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <h2 className="text-lg font-bold text-gray-900 mb-4">Approval Decision</h2>
            <div className="grid grid-cols-3 gap-4">
              <button className="px-6 py-3 bg-red-500 text-white rounded-lg hover:bg-red-600 flex items-center justify-center gap-2 font-medium">
                <X className="w-5 h-5" />
                Reject Requisition
              </button>
              <button className="px-6 py-3 border-2 border-orange-500 text-orange-700 rounded-lg hover:bg-orange-50 flex items-center justify-center gap-2 font-medium">
                <AlertCircle className="w-5 h-5" />
                Request Changes
              </button>
              <button className="px-6 py-3 bg-green-500 text-white rounded-lg hover:bg-green-600 flex items-center justify-center gap-2 font-medium">
                <CheckCircle className="w-5 h-5" />
                Approve Requisition
              </button>
            </div>
          </div>
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          {/* Requisition Timeline */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <h3 className="font-bold text-gray-900 mb-4">Requisition Timeline</h3>
            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <div className="w-8 h-8 rounded-full bg-blue-100 flex items-center justify-center flex-shrink-0">
                  <CheckCircle className="w-4 h-4 text-blue-600" />
                </div>
                <div>
                  <p className="text-sm font-medium text-gray-900">Created</p>
                  <p className="text-xs text-gray-500">Jan 18, 2024 at 10:30 AM</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <div className="w-8 h-8 rounded-full bg-yellow-100 flex items-center justify-center flex-shrink-0">
                  <Clock className="w-4 h-4 text-yellow-600" />
                </div>
                <div>
                  <p className="text-sm font-medium text-gray-900">Pending Approval</p>
                  <p className="text-xs text-gray-500">Awaiting your decision</p>
                </div>
              </div>
            </div>
          </div>

          {/* Requester Info */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <h3 className="font-bold text-gray-900 mb-4">Requester Information</h3>
            <div className="flex items-center gap-3 mb-4">
              <div className="w-12 h-12 rounded-full bg-blue-500 flex items-center justify-center text-white font-bold">
                MC
              </div>
              <div>
                <p className="font-medium text-gray-900">Michael Chen</p>
                <p className="text-sm text-gray-600">HR Manager</p>
              </div>
            </div>
            <div className="space-y-2 text-sm">
              <div className="flex items-center gap-2">
                <span className="text-gray-500">Department:</span>
                <span className="text-gray-900">Human Resources</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-gray-500">Employee ID:</span>
                <span className="text-gray-900">EMP-2024</span>
              </div>
            </div>
          </div>

          {/* Related Documents */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <h3 className="font-bold text-gray-900 mb-4">Related Documents</h3>
            <div className="space-y-2">
              {[
                { name: "Job Description.pdf", size: "245 KB", icon: "📄" },
                { name: "Budget_Approval.xlsx", size: "89 KB", icon: "📊" },
                { name: "Team_Structure.png", size: "156 KB", icon: "🖼️" },
              ].map((doc) => (
                <button
                  key={doc.name}
                  className="w-full p-3 border border-gray-200 rounded-lg hover:bg-gray-50 flex items-center gap-3 text-left"
                >
                  <span className="text-2xl">{doc.icon}</span>
                  <div className="flex-1">
                    <p className="text-sm font-medium text-gray-900">{doc.name}</p>
                    <p className="text-xs text-gray-500">{doc.size}</p>
                  </div>
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
