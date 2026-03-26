import { Mail, Phone, Calendar, MapPin, Edit, UserX, MoreVertical } from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "../../components/ui/avatar";

export function EmployeeProfile() {
  const directReports = [
    { name: "Emily Chen", role: "Software Engineer", avatar: "https://i.pravatar.cc/150?img=5" },
    { name: "Alex Johnson", role: "Junior Developer", avatar: "https://i.pravatar.cc/150?img=7" },
    { name: "Mike Wilson", role: "Junior Developer", avatar: "https://i.pravatar.cc/150?img=9" },
  ];

  return (
    <div className="p-6">
      <div className="flex items-center justify-between mb-6">
        <nav className="flex items-center gap-2 text-sm text-gray-500">
          <span>Home</span>
          <span>/</span>
          <span>Employee Directory</span>
          <span>/</span>
          <span className="text-gray-900">John Smith</span>
        </nav>
        <div className="flex gap-2">
          <button className="px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 flex items-center gap-2">
            <Edit className="w-4 h-4" />
            Edit Profile
          </button>
          <button className="px-4 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600 flex items-center gap-2">
            <UserX className="w-4 h-4" />
            Deactivate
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
            <div className="flex items-start justify-between mb-3">
              <div>
                <div className="flex items-center gap-3 mb-2">
                  <h1 className="text-3xl font-bold text-gray-900">John Smith</h1>
                  <span className="px-3 py-1 bg-green-100 text-green-700 rounded-full text-sm font-medium">
                    Active
                  </span>
                </div>
                <p className="text-xl text-blue-600 font-medium mb-2">Senior Software Engineer</p>
                <div className="flex items-center gap-4 text-sm text-gray-600">
                  <span>📋 Engineering Department</span>
                  <span>•</span>
                  <span>📅 Joined Jan 15, 2020</span>
                  <span>•</span>
                  <span>🆔 ID: EMP-2024-001</span>
                </div>
              </div>
              
              <div className="flex gap-2">
                <button className="p-2 border border-gray-300 rounded-lg hover:bg-gray-50">
                  <Mail className="w-5 h-5 text-gray-600" />
                </button>
                <button className="p-2 border border-gray-300 rounded-lg hover:bg-gray-50">
                  <Phone className="w-5 h-5 text-gray-600" />
                </button>
                <button className="p-2 border border-gray-300 rounded-lg hover:bg-gray-50">
                  <MoreVertical className="w-5 h-5 text-gray-600" />
                </button>
              </div>
            </div>

            {/* Tabs */}
            <div className="flex items-center gap-1 border-b border-gray-200 mt-6">
              <button className="px-4 py-2 border-b-2 border-blue-500 text-blue-600 font-medium">
                Overview
              </button>
              <button className="px-4 py-2 text-gray-600 hover:text-gray-900">
                Employment
              </button>
              <button className="px-4 py-2 text-gray-600 hover:text-gray-900">
                Attendance
              </button>
              <button className="px-4 py-2 text-gray-600 hover:text-gray-900">
                Leave
              </button>
              <button className="px-4 py-2 text-gray-600 hover:text-gray-900">
                Performance
              </button>
              <button className="px-4 py-2 text-gray-600 hover:text-gray-900">
                Documents
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Main Content */}
        <div className="lg:col-span-2 space-y-6">
          {/* Personal Information */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <h2 className="text-lg font-bold text-gray-900 mb-6">Personal Information</h2>
            
            <div className="grid grid-cols-2 gap-6">
              <div>
                <p className="text-sm text-gray-600 mb-1">Full Name</p>
                <p className="font-medium text-gray-900">John Michael Smith</p>
              </div>
              <div>
                <p className="text-sm text-gray-600 mb-1">Date of Birth</p>
                <p className="font-medium text-gray-900">March 15, 1990</p>
              </div>
              <div>
                <p className="text-sm text-gray-600 mb-1">Gender</p>
                <p className="font-medium text-gray-900">Male</p>
              </div>
              <div>
                <p className="text-sm text-gray-600 mb-1">Marital Status</p>
                <p className="font-medium text-gray-900">Married</p>
              </div>
              <div>
                <p className="text-sm text-gray-600 mb-1">Nationality</p>
                <p className="font-medium text-gray-900">United States</p>
              </div>
              <div>
                <p className="text-sm text-gray-600 mb-1">Blood Group</p>
                <p className="font-medium text-gray-900">O+</p>
              </div>
            </div>
          </div>

          {/* Contact Information */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <h2 className="text-lg font-bold text-gray-900 mb-6">Contact Information</h2>
            
            <div className="space-y-4">
              <div>
                <p className="text-sm text-gray-600 mb-1">Email Address</p>
                <p className="font-medium text-gray-900">john.smith@karnovate.com</p>
              </div>
              <div>
                <p className="text-sm text-gray-600 mb-1">Phone Number</p>
                <p className="font-medium text-gray-900">+1 (555) 123-4567</p>
              </div>
              <div>
                <p className="text-sm text-gray-600 mb-1">Mobile Number</p>
                <p className="font-medium text-gray-900">+1 (555) 987-6543</p>
              </div>
              <div>
                <p className="text-sm text-gray-600 mb-1">Address</p>
                <p className="font-medium text-gray-900">123 Main Street, Apt 4B</p>
                <p className="font-medium text-gray-900">San Francisco, CA 94102</p>
              </div>
            </div>
          </div>

          {/* Emergency Contact */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <h2 className="text-lg font-bold text-gray-900 mb-6">Emergency Contact</h2>
            
            <div className="grid grid-cols-2 gap-6">
              <div>
                <p className="text-sm text-gray-600 mb-1">Contact Name</p>
                <p className="font-medium text-gray-900">Jane Smith</p>
              </div>
              <div>
                <p className="text-sm text-gray-600 mb-1">Relationship</p>
                <p className="font-medium text-gray-900">Spouse</p>
              </div>
              <div>
                <p className="text-sm text-gray-600 mb-1">Phone Number</p>
                <p className="font-medium text-gray-900">+1 (555) 234-5678</p>
              </div>
              <div>
                <p className="text-sm text-gray-600 mb-1">Email</p>
                <p className="font-medium text-gray-900">jane.smith@email.com</p>
              </div>
            </div>
          </div>
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          {/* Quick Stats */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <h3 className="font-bold text-gray-900 mb-4">Quick Stats</h3>
            
            <div className="space-y-4">
              <div className="bg-blue-50 rounded-lg p-4">
                <div className="flex items-center gap-3 mb-2">
                  <Calendar className="w-5 h-5 text-blue-600" />
                  <span className="text-sm font-medium text-gray-700">Days Present</span>
                </div>
                <p className="text-2xl font-bold text-gray-900">245</p>
              </div>

              <div className="bg-green-50 rounded-lg p-4">
                <div className="flex items-center gap-3 mb-2">
                  <Calendar className="w-5 h-5 text-green-600" />
                  <span className="text-sm font-medium text-gray-700">Leave Balance</span>
                </div>
                <p className="text-2xl font-bold text-gray-900">12 days</p>
              </div>

              <div className="bg-purple-50 rounded-lg p-4">
                <div className="flex items-center gap-3 mb-2">
                  <Calendar className="w-5 h-5 text-purple-600" />
                  <span className="text-sm font-medium text-gray-700">Performance</span>
                </div>
                <p className="text-2xl font-bold text-gray-900">4.8/5.0</p>
              </div>
            </div>
          </div>

          {/* Reporting Structure */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <h3 className="font-bold text-gray-900 mb-4">Reporting Structure</h3>
            
            <div className="mb-6">
              <p className="text-sm text-gray-600 mb-3">Reports To</p>
              <div className="flex items-center gap-3">
                <Avatar>
                  <AvatarImage src="https://i.pravatar.cc/150?img=7" />
                  <AvatarFallback>DP</AvatarFallback>
                </Avatar>
                <div>
                  <p className="font-medium text-gray-900">David Park</p>
                  <p className="text-sm text-gray-600">Engineering Manager</p>
                </div>
              </div>
            </div>

            <div>
              <p className="text-sm text-gray-600 mb-3">Direct Reports (3)</p>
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
  );
}
