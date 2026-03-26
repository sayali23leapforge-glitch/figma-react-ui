import { Mail, Phone, Calendar, Send, Eye, FileText, Heart, Building, CheckCircle } from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "../../components/ui/avatar";

export function EmployeePersonalDetails() {
  const quickActions = [
    { icon: Mail, label: "Send Email", color: "bg-blue-500" },
    { icon: Calendar, label: "Schedule Meeting", color: "bg-green-500" },
    { icon: FileText, label: "Generate Report", color: "bg-purple-500" },
  ];

  const directReports = [
    { name: "Emily Davis", role: "Junior Developer", avatar: "https://i.pravatar.cc/150?img=5" },
    { name: "Robert Martinez", role: "Junior Developer", avatar: "https://i.pravatar.cc/150?img=7" },
  ];

  return (
    <div className="p-6">
      <div className="flex items-center justify-between mb-6">
        <nav className="flex items-center gap-2 text-sm text-gray-500">
          <span>Home</span>
          <span>/</span>
          <span>Employee Directory</span>
          <span>/</span>
          <span className="text-gray-900">Personal Details</span>
        </nav>
        <div className="flex gap-2">
          <button className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 flex items-center gap-2">
            <Eye className="w-4 h-4" />
            Print Profile
          </button>
          <button className="px-4 py-2 bg-orange-500 text-white rounded-lg hover:bg-orange-600 flex items-center gap-2">
            <FileText className="w-4 h-4" />
            Edit Profile
          </button>
        </div>
      </div>

      {/* Profile Header */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-8 mb-6">
        <div className="flex items-start gap-6">
          <Avatar className="w-24 h-24">
            <AvatarImage src="https://i.pravatar.cc/150?img=3" />
            <AvatarFallback>JS</AvatarFallback>
          </Avatar>

          <div className="flex-1">
            <h1 className="text-3xl font-bold text-gray-900 mb-2">John Smith</h1>
            <p className="text-xl text-blue-600 font-medium mb-3">Senior Software Engineer</p>
            
            <div className="flex items-center gap-3 mb-4">
              <span className="px-3 py-1 bg-green-100 text-green-700 rounded-full text-sm font-medium flex items-center gap-1">
                <span className="w-2 h-2 bg-green-500 rounded-full"></span>
                Active
              </span>
              <span className="px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-sm font-medium">
                💼 Engineering
              </span>
              <span className="px-3 py-1 bg-purple-100 text-purple-700 rounded-full text-sm font-medium">
                🏠 San Francisco Office
              </span>
              <span className="text-sm text-gray-600">📅 Joined: Jan 15, 2020</span>
            </div>

            <div className="flex items-center gap-4 pt-4 border-t border-gray-200">
              <button className="px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600">
                Personal Details
              </button>
              <button className="px-4 py-2 text-gray-700 hover:bg-gray-100 rounded-lg">
                Employment Info
              </button>
              <button className="px-4 py-2 text-gray-700 hover:bg-gray-100 rounded-lg">
                Contact Details
              </button>
              <button className="px-4 py-2 text-gray-700 hover:bg-gray-100 rounded-lg">
                Emergency Contact
              </button>
              <button className="px-4 py-2 text-gray-700 hover:bg-gray-100 rounded-lg">
                Documents
              </button>
              <button className="px-4 py-2 text-gray-700 hover:bg-gray-100 rounded-lg">
                Performance
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Main Content */}
        <div className="lg:col-span-2 space-y-6">
          {/* Employee Information */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-200">
            <div className="p-6 border-b border-gray-200">
              <h2 className="text-lg font-bold text-gray-900">Employee Information</h2>
            </div>
            <div className="p-6">
              <div className="grid grid-cols-2 gap-6">
                <div>
                  <p className="text-sm text-gray-600 mb-1">Employee ID</p>
                  <p className="font-medium text-gray-900">EMP001</p>
                </div>
                <div>
                  <p className="text-sm text-gray-600 mb-1">Start Date</p>
                  <p className="font-medium text-gray-900">January 15, 2020</p>
                </div>
                <div>
                  <p className="text-sm text-gray-600 mb-1">Job Title</p>
                  <p className="font-medium text-gray-900">Senior Software Engineer</p>
                </div>
                <div>
                  <p className="text-sm text-gray-600 mb-1">Employment Status</p>
                  <span className="px-2 py-1 bg-green-100 text-green-700 rounded text-sm font-medium">
                    ✓ Active
                  </span>
                </div>
                <div>
                  <p className="text-sm text-gray-600 mb-1">Department</p>
                  <p className="font-medium text-gray-900">Engineering</p>
                </div>
                <div>
                  <p className="text-sm text-gray-600 mb-1">Office Location</p>
                  <p className="font-medium text-gray-900">San Francisco Office</p>
                </div>
                <div>
                  <p className="text-sm text-gray-600 mb-1">Team</p>
                  <p className="font-medium text-gray-900">Platform Engineering</p>
                </div>
                <div>
                  <p className="text-sm text-gray-600 mb-1">Work Schedule</p>
                  <p className="font-medium text-gray-900">Monday - Friday, 9:00 AM - 6:00 PM</p>
                </div>
                <div>
                  <p className="text-sm text-gray-600 mb-1">Employment Type</p>
                  <p className="font-medium text-gray-900">Full-time</p>
                </div>
                <div>
                  <p className="text-sm text-gray-600 mb-1">Probation Period</p>
                  <p className="font-medium text-gray-900">Completed (6 months)</p>
                </div>
                <div>
                  <p className="text-sm text-gray-600 mb-1">Work Location</p>
                  <p className="font-medium text-gray-900">Hybrid (Office + Remote)</p>
                </div>
              </div>
            </div>
          </div>

          {/* Employment Information */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-200">
            <div className="p-6 border-b border-gray-200">
              <h2 className="text-lg font-bold text-gray-900">Employment Information</h2>
            </div>
            <div className="p-6 space-y-6">
              <div className="grid grid-cols-2 gap-6">
                <div>
                  <p className="text-sm font-medium text-gray-700 mb-2">Direct Manager</p>
                  <div className="flex items-center gap-3">
                    <Avatar>
                      <AvatarImage src="https://i.pravatar.cc/150?img=7" />
                      <AvatarFallback>SJ</AvatarFallback>
                    </Avatar>
                    <div>
                      <p className="font-medium text-gray-900">Sarah Johnson</p>
                      <p className="text-sm text-gray-600">Engineering Manager</p>
                      <p className="text-xs text-gray-500">sarah.johnson@karnovate.com</p>
                    </div>
                  </div>
                </div>

                <div>
                  <p className="text-sm font-medium text-gray-700 mb-2">Direct Reports</p>
                  <div className="flex items-center gap-2">
                    {directReports.map((report) => (
                      <div key={report.name} className="group relative">
                        <Avatar className="w-8 h-8">
                          <AvatarImage src={report.avatar} />
                          <AvatarFallback>{report.name[0]}</AvatarFallback>
                        </Avatar>
                        <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 hidden group-hover:block bg-gray-900 text-white text-xs rounded px-2 py-1 whitespace-nowrap z-10">
                          {report.name} - {report.role}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Compensation & Benefits */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-200">
            <div className="p-6 border-b border-gray-200">
              <h2 className="text-lg font-bold text-gray-900">Compensation & Benefits</h2>
            </div>
            <div className="p-6">
              <div className="grid grid-cols-2 gap-6">
                <div>
                  <p className="text-sm font-medium text-gray-700 mb-2">Base Salary</p>
                  <p className="text-2xl font-bold text-gray-900">$125,000 / year</p>
                </div>
                <div>
                  <p className="text-sm font-medium text-gray-700 mb-2">Stock Options</p>
                  <p className="text-lg font-medium text-gray-900">2,500 shares vested over 4 years</p>
                </div>
                <div>
                  <p className="text-sm font-medium text-gray-700 mb-2">Benefits Structure</p>
                  <p className="font-medium text-gray-900">Performance-based (10-15%)</p>
                </div>
                <div>
                  <p className="text-sm font-medium text-gray-700 mb-2">Vacation Days</p>
                  <p className="font-medium text-gray-900">25 days / year • PTO accrual method</p>
                </div>
                <div>
                  <p className="text-sm font-medium text-gray-700 mb-2">Health Insurance</p>
                  <p className="font-medium text-gray-900">Premium Plan - Fully Covered</p>
                </div>
                <div>
                  <p className="text-sm font-medium text-gray-700 mb-2">Professional Development</p>
                  <p className="font-medium text-gray-900">$5,000 annual budget</p>
                </div>
                <div>
                  <p className="text-sm font-medium text-gray-700 mb-2">Retirement Plan</p>
                  <p className="font-medium text-gray-900">401(k) with 5% company match</p>
                </div>
                <div>
                  <p className="text-sm font-medium text-gray-700 mb-2">Remote Work Stipend</p>
                  <p className="font-medium text-gray-900">$1,000 / year</p>
                </div>
              </div>
            </div>
          </div>

          {/* Employment History */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-200">
            <div className="p-6 border-b border-gray-200">
              <h2 className="text-lg font-bold text-gray-900">Employment History</h2>
            </div>
            <div className="p-6">
              <div className="space-y-6">
                <div className="border-l-2 border-blue-500 pl-4">
                  <div className="flex items-start justify-between mb-2">
                    <div>
                      <p className="font-bold text-gray-900">Senior Software Engineer</p>
                      <p className="text-sm text-gray-600">At Karnovate / Since Present</p>
                    </div>
                    <span className="px-2 py-1 bg-blue-100 text-blue-700 rounded text-xs font-medium">
                      Current Position
                    </span>
                  </div>
                  <p className="text-sm text-gray-700">
                    March 2022 - Present
                  </p>
                  <p className="text-sm text-gray-600 mt-2">
                    Promoted to senior role with increased responsibilities in system architecture and team leadership.
                  </p>
                </div>

                <div className="border-l-2 border-gray-300 pl-4">
                  <div className="flex items-start justify-between mb-2">
                    <div>
                      <p className="font-bold text-gray-900">Software Engineer</p>
                      <p className="text-sm text-gray-600">Engineering Department</p>
                    </div>
                    <span className="px-2 py-1 bg-gray-100 text-gray-700 rounded text-xs font-medium">
                      Previous Position
                    </span>
                  </div>
                  <p className="text-sm text-gray-700">
                    January 2020 - March 2022
                  </p>
                  <p className="text-sm text-gray-600 mt-2">
                    First position. Focused on full-stack development and API design.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Reporting Structure */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-200">
            <div className="p-6 border-b border-gray-200">
              <h2 className="text-lg font-bold text-gray-900">Reporting Structure</h2>
            </div>
            <div className="p-6">
              <div className="grid grid-cols-2 gap-6">
                <div>
                  <p className="text-sm font-medium text-gray-700 mb-3">Reports To</p>
                  <div className="flex items-center gap-3">
                    <Avatar>
                      <AvatarImage src="https://i.pravatar.cc/150?img=7" />
                      <AvatarFallback>SJ</AvatarFallback>
                    </Avatar>
                    <div>
                      <p className="font-medium text-gray-900">Sarah Johnson</p>
                      <p className="text-sm text-gray-600">Engineering Manager</p>
                    </div>
                  </div>
                </div>

                <div>
                  <p className="text-sm font-medium text-gray-700 mb-3">Direct Reports (2)</p>
                  <div className="space-y-3">
                    {directReports.map((report) => (
                      <div key={report.name} className="flex items-center gap-3">
                        <Avatar className="w-8 h-8">
                          <AvatarImage src={report.avatar} />
                          <AvatarFallback>{report.name[0]}</AvatarFallback>
                        </Avatar>
                        <div>
                          <p className="text-sm font-medium text-gray-900">{report.name}</p>
                          <p className="text-xs text-gray-600">{report.role}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          {/* Quick Actions */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <h3 className="font-bold text-gray-900 mb-4">Quick Actions</h3>
            <div className="space-y-2">
              {quickActions.map((action) => (
                <button
                  key={action.label}
                  className={`w-full px-4 py-3 ${action.color} text-white rounded-lg hover:opacity-90 flex items-center gap-2`}
                >
                  <action.icon className="w-4 h-4" />
                  {action.label}
                </button>
              ))}
            </div>
          </div>

          {/* Status & Experience */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <h3 className="font-bold text-gray-900 mb-4">Status & Experience</h3>
            <div className="space-y-4">
              <div className="bg-green-50 rounded-lg p-4">
                <div className="flex items-center gap-2 mb-2">
                  <CheckCircle className="w-5 h-5 text-green-600" />
                  <span className="font-medium text-gray-900">Employment Status</span>
                </div>
                <p className="text-sm text-green-700">Active - Full Time</p>
              </div>

              <div className="bg-blue-50 rounded-lg p-4">
                <div className="flex items-center gap-2 mb-2">
                  <Calendar className="w-5 h-5 text-blue-600" />
                  <span className="font-medium text-gray-900">Experience</span>
                </div>
                <p className="text-sm text-blue-700">4 years, 11 months</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}