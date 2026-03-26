import { useState } from "react";
import { Link } from "react-router";
import { ArrowLeft, Edit2, MoreVertical, ShieldCheck, Key, Clock, AlertCircle, CheckCircle, XCircle, Download, BarChart } from "lucide-react";

export function UserProfileDetail() {
  const [activeTab, setActiveTab] = useState("overview");

  const recentActivities = [
    {
      icon: CheckCircle,
      iconColor: "text-green-600",
      title: "Logged in successfully",
      description: "From 192.168.1.100 • 2 hours ago",
    },
    {
      icon: Edit2,
      iconColor: "text-blue-600",
      title: "Updated user profile in CRM Suite",
      description: "Modified contact information • 1 day ago",
    },
    {
      icon: Download,
      iconColor: "text-purple-600",
      title: "Downloaded quarterly report",
      description: "Analytics Pro • 2 days ago",
    },
    {
      icon: ShieldCheck,
      iconColor: "text-orange-600",
      title: "MFA verification completed",
      description: "Security Settings • 3 days ago",
    },
  ];

  const productAccess = [
    { name: "Analytics Pro", access: "Full Access", status: "Active", icon: BarChart, color: "bg-blue-500" },
    { name: "CRM Suite", access: "Manager Access", status: "Active", icon: Users, color: "bg-purple-500" },
    { name: "Document Manager", access: "Read Only", status: "Limited", icon: FileText, color: "bg-orange-500" },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b border-gray-200 px-8 py-6">
        <div className="flex items-center justify-between mb-2">
          <div className="flex items-center gap-4">
            <Link to="/karnovate/users" className="p-2 hover:bg-gray-100 rounded-lg">
              <ArrowLeft className="w-5 h-5 text-gray-600" />
            </Link>
            <div>
              <h1 className="text-2xl font-semibold text-gray-900">User Profile</h1>
              <div className="flex items-center gap-2 mt-1 text-sm text-gray-500">
                <Link to="/karnovate" className="hover:text-blue-600">Home</Link>
                <span>/</span>
                <span>IAM</span>
                <span>/</span>
                <Link to="/karnovate/users" className="hover:text-blue-600">Users</Link>
                <span>/</span>
                <span className="text-gray-900">Sarah Johnson</span>
              </div>
            </div>
          </div>
          <button className="p-2 hover:bg-gray-100 rounded-lg">
            <Bell className="w-5 h-5 text-gray-600" />
            <span className="absolute -mt-2 ml-3 flex h-5 w-5">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-5 w-5 bg-red-500 text-white text-xs items-center justify-center">2</span>
            </span>
          </button>
        </div>
      </div>

      <div className="px-8 py-6">
        {/* User Header Card */}
        <div className="bg-white rounded-lg border border-gray-200 p-6 mb-6">
          <div className="flex items-start justify-between">
            <div className="flex items-center gap-4">
              <img
                src="https://i.pravatar.cc/150?img=1"
                alt="Sarah Johnson"
                className="w-20 h-20 rounded-lg"
              />
              <div>
                <h2 className="text-2xl font-semibold text-gray-900 mb-1">Sarah Johnson</h2>
                <p className="text-gray-600 mb-3">sarah.johnson@company.com</p>
                <div className="flex items-center gap-2">
                  <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-700">
                    Active
                  </span>
                  <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-purple-100 text-purple-700">
                    Manager
                  </span>
                  <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-700">
                    MFA Enabled
                  </span>
                </div>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <button className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700">
                <Edit2 className="w-4 h-4" />
                Edit Profile
              </button>
              <button className="p-2 hover:bg-gray-100 rounded-lg">
                <MoreVertical className="w-5 h-5 text-gray-600" />
              </button>
            </div>
          </div>

          {/* Quick Stats */}
          <div className="grid grid-cols-3 gap-6 mt-6 pt-6 border-t border-gray-200">
            <div>
              <span className="text-sm text-gray-600">Department</span>
              <p className="text-lg font-semibold text-gray-900 mt-1">Product Development</p>
            </div>
            <div>
              <span className="text-sm text-gray-600">Last Login</span>
              <p className="text-lg font-semibold text-gray-900 mt-1">2 hours ago</p>
            </div>
            <div>
              <span className="text-sm text-gray-600">Member Since</span>
              <p className="text-lg font-semibold text-gray-900 mt-1">Jan 15, 2023</p>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-3 gap-6">
          {/* Left Column - Personal Information & Security Settings */}
          <div className="col-span-2 space-y-6">
            {/* Personal Information */}
            <div className="bg-white rounded-lg border border-gray-200 p-6">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-semibold text-gray-900">Personal Information</h3>
                <button className="text-blue-600 hover:text-blue-700 text-sm font-medium flex items-center gap-1">
                  <Edit2 className="w-4 h-4" />
                  Edit
                </button>
              </div>
              <div className="grid grid-cols-2 gap-6">
                <div>
                  <label className="text-sm text-gray-600">First Name</label>
                  <p className="text-gray-900 font-medium mt-1">Sarah</p>
                </div>
                <div>
                  <label className="text-sm text-gray-600">Last Name</label>
                  <p className="text-gray-900 font-medium mt-1">Johnson</p>
                </div>
                <div className="col-span-2">
                  <label className="text-sm text-gray-600">Email Address</label>
                  <p className="text-gray-900 font-medium mt-1">sarah.johnson@company.com</p>
                </div>
                <div>
                  <label className="text-sm text-gray-600">Phone Number</label>
                  <p className="text-gray-900 font-medium mt-1">+1 (555) 123-4567</p>
                </div>
                <div>
                  <label className="text-sm text-gray-600">Employee ID</label>
                  <p className="text-gray-900 font-medium mt-1">EMP-2023-0156</p>
                </div>
                <div className="col-span-2">
                  <label className="text-sm text-gray-600">Office Location</label>
                  <p className="text-gray-900 font-medium mt-1">San Francisco, CA</p>
                </div>
              </div>
            </div>

            {/* Security Settings */}
            <div className="bg-white rounded-lg border border-gray-200 p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Security Settings</h3>
              <div className="space-y-4">
                <div className="flex items-center justify-between p-4 bg-green-50 border border-green-200 rounded-lg">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center">
                      <ShieldCheck className="w-5 h-5 text-green-600" />
                    </div>
                    <div>
                      <h4 className="font-medium text-gray-900">Multi-Factor Authentication</h4>
                      <p className="text-sm text-gray-600">Enabled via Authenticator App</p>
                    </div>
                  </div>
                  <span className="text-green-600 font-medium text-sm">Active</span>
                </div>

                <div className="flex items-center justify-between p-4 bg-gray-50 border border-gray-200 rounded-lg">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
                      <Key className="w-5 h-5 text-blue-600" />
                    </div>
                    <div>
                      <h4 className="font-medium text-gray-900">Password</h4>
                      <p className="text-sm text-gray-600">Last changed 45 days ago</p>
                    </div>
                  </div>
                  <button className="text-blue-600 hover:text-blue-700 text-sm font-medium">Reset</button>
                </div>

                <div className="flex items-center justify-between p-4 bg-gray-50 border border-gray-200 rounded-lg">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-orange-100 rounded-lg flex items-center justify-center">
                      <Clock className="w-5 h-5 text-orange-600" />
                    </div>
                    <div>
                      <h4 className="font-medium text-gray-900">Session Timeout</h4>
                      <p className="text-sm text-gray-600">8 hours</p>
                    </div>
                  </div>
                  <button className="text-blue-600 hover:text-blue-700 text-sm font-medium">Configure</button>
                </div>

                <div className="flex items-center justify-between p-4 bg-gray-50 border border-gray-200 rounded-lg">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-red-100 rounded-lg flex items-center justify-center">
                      <AlertCircle className="w-5 h-5 text-red-600" />
                    </div>
                    <div>
                      <h4 className="font-medium text-gray-900">Account Status</h4>
                      <p className="text-sm text-gray-600">Active since Jan 2023</p>
                    </div>
                  </div>
                  <button className="text-red-600 hover:text-red-700 text-sm font-medium">Suspend</button>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column - Role & Permissions, Product Access, Recent Activity */}
          <div className="space-y-6">
            {/* Role & Permissions */}
            <div className="bg-white rounded-lg border border-gray-200 p-6">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-semibold text-gray-900">Role & Permissions</h3>
                <button className="text-blue-600 hover:text-blue-700 text-sm font-medium flex items-center gap-1">
                  <Edit2 className="w-4 h-4" />
                  Modify
                </button>
              </div>
              <div className="mb-4">
                <span className="text-sm text-gray-600">Current Role</span>
                <div className="flex items-center gap-2 mt-2">
                  <span className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-purple-100 text-purple-700">
                    Manager
                  </span>
                  <span className="text-sm text-gray-600">Product Development</span>
                </div>
              </div>
              <div>
                <span className="text-sm text-gray-600 mb-3 block">Permissions</span>
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-900">User Management</span>
                    <CheckCircle className="w-4 h-4 text-green-600" />
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-900">Product Access</span>
                    <CheckCircle className="w-4 h-4 text-green-600" />
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-900">Reports & Analytics</span>
                    <CheckCircle className="w-4 h-4 text-green-600" />
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-900">System Administration</span>
                    <XCircle className="w-4 h-4 text-gray-400" />
                  </div>
                </div>
              </div>
            </div>

            {/* Product Access */}
            <div className="bg-white rounded-lg border border-gray-200 p-6">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-semibold text-gray-900">Product Access</h3>
                <button className="text-blue-600 hover:text-blue-700 text-sm font-medium">+ Add Product</button>
              </div>
              <div className="space-y-3">
                {productAccess.map((product, index) => (
                  <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                    <div className="flex items-center gap-3">
                      <div className={`w-8 h-8 ${product.color} rounded flex items-center justify-center`}>
                        <product.icon className="w-4 h-4 text-white" />
                      </div>
                      <div>
                        <p className="font-medium text-gray-900 text-sm">{product.name}</p>
                        <p className="text-xs text-gray-600">{product.access}</p>
                      </div>
                    </div>
                    <span className={`text-xs font-medium ${product.status === "Active" ? "text-green-600" : "text-yellow-600"}`}>
                      {product.status}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Recent Activity */}
            <div className="bg-white rounded-lg border border-gray-200 p-6">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-semibold text-gray-900">Recent Activity</h3>
                <button className="text-blue-600 hover:text-blue-700 text-sm font-medium">View All</button>
              </div>
              <div className="space-y-4">
                {recentActivities.map((activity, index) => (
                  <div key={index} className="flex items-start gap-3">
                    <div className={`w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center flex-shrink-0`}>
                      <activity.icon className={`w-4 h-4 ${activity.iconColor}`} />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium text-gray-900">{activity.title}</p>
                      <p className="text-xs text-gray-600 mt-0.5">{activity.description}</p>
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

// Import missing icons
import { Bell, Users, FileText } from "lucide-react";
