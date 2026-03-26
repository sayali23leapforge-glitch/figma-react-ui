import { Shield, Users, Monitor, XCircle, RefreshCw, Edit } from "lucide-react";
import { Badge } from "../../components/ui/badge";
import { Button } from "../../components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "../../components/ui/avatar";
import { Link } from "react-router";

export function UserDeactivatedDetail() {
  const userData = {
    name: "Sarah Johnson",
    email: "sarah.johnson@company.com",
    avatar: "https://i.pravatar.cc/150?img=5",
    employeeId: "EMP-2024-0156",
    department: "Marketing",
    tenant: "Acme Corp",
    userId: "usr_2024_0156",
    accountCreated: "January 15, 2024",
    lastLogin: "March 14, 2024 at 4:45 PM",
    status: "Deactivated",
    fullName: "Sarah Johnson",
    phoneNumber: "+1 (555) 123-4567",
    jobTitle: "Marketing Manager",
  };

  const assignedRoles = [
    {
      icon: Users,
      iconBg: "bg-gray-100",
      name: "Marketing Manager",
      description: "Standard access level",
    },
    {
      icon: Edit,
      iconBg: "bg-gray-100",
      name: "Campaign Editor",
      description: "Marketing tools access",
    },
  ];

  return (
    <div className="flex h-screen bg-gray-50">
      {/* Sidebar */}
      <div className="w-64 bg-slate-900 text-white flex flex-col">
        <div className="p-4 border-b border-slate-800">
          <div className="flex items-center gap-3">
            <div className="bg-orange-500 p-2 rounded-lg">
              <Shield className="w-5 h-5" />
            </div>
            <div>
              <h1 className="font-bold">Karnovate</h1>
              <p className="text-xs text-slate-400">Enterprise Suit</p>
            </div>
          </div>
          <div className="flex items-center gap-2 mt-3">
            <div className="w-2 h-2 bg-green-500 rounded-full" />
            <span className="text-xs text-green-400">Production</span>
          </div>
        </div>

        <div className="p-4 border-b border-slate-800">
          <div className="flex items-center gap-2">
            <div className="bg-blue-600 p-2 rounded-full">
              <Users className="w-4 h-4" />
            </div>
            <div>
              <p className="text-sm font-semibold">IAM Admin</p>
              <p className="text-xs text-slate-400">Identity & Access</p>
            </div>
          </div>
        </div>

        <nav className="flex-1 p-4 space-y-1">
          <Link
            to="/karnovate"
            className="flex items-center gap-3 px-3 py-2 rounded-lg text-slate-300 hover:bg-slate-800"
          >
            <Monitor className="w-4 h-4" />
            <span className="text-sm">Dashboard</span>
            <Badge className="ml-auto bg-orange-500 text-white">12</Badge>
          </Link>

          <div className="pt-4">
            <p className="text-xs text-slate-500 uppercase px-3 mb-2">Core Managemen</p>
            <Link
              to="/karnovate/tenants"
              className="flex items-center gap-3 px-3 py-2 rounded-lg text-slate-300 hover:bg-slate-800"
            >
              <Shield className="w-4 h-4" />
              <span className="text-sm">Tenants</span>
              <Badge className="ml-auto bg-slate-700 text-white">8</Badge>
            </Link>
            <Link
              to="/karnovate/users"
              className="flex items-center gap-3 px-3 py-2 rounded-lg bg-slate-800 text-white"
            >
              <Users className="w-4 h-4" />
              <span className="text-sm">Users</span>
              <Badge className="ml-auto bg-blue-600 text-white">247</Badge>
            </Link>
          </div>
        </nav>

        <div className="p-4 border-t border-slate-800">
          <div className="flex items-center gap-3">
            <Avatar className="w-10 h-10">
              <AvatarImage src="https://i.pravatar.cc/150?img=33" />
              <AvatarFallback>MC</AvatarFallback>
            </Avatar>
            <div>
              <p className="text-sm font-semibold">Michael Chen</p>
              <p className="text-xs text-slate-400">Super Admin</p>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Header */}
        <div className="bg-white border-b border-gray-200 px-8 py-6">
          <div className="flex items-center justify-between mb-3">
            <div>
              <h1 className="text-2xl font-bold text-gray-900">User Management</h1>
              <nav className="flex items-center gap-2 text-sm text-gray-500 mt-1">
                <Link to="/karnovate" className="text-blue-600 hover:text-blue-700">Home</Link>
                <span>/</span>
                <Link to="/karnovate/users" className="text-blue-600 hover:text-blue-700">Users</Link>
                <span>/</span>
                <span className="text-gray-900">Sarah Johnson</span>
              </nav>
            </div>
            <div className="flex items-center gap-3">
              <div className="relative">
                <div className="absolute -top-1 -right-1 w-5 h-5 bg-red-500 rounded-full flex items-center justify-center">
                  <span className="text-white text-xs font-semibold">3</span>
                </div>
                <Button variant="outline" size="icon" className="w-10 h-10">
                  <span className="text-xl">🔔</span>
                </Button>
              </div>
              <Button className="bg-orange-500 hover:bg-orange-600 text-white">
                + New User
              </Button>
            </div>
          </div>
        </div>

        <div className="flex-1 overflow-auto p-8">
          {/* User Header */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 mb-6">
            <div className="flex items-start justify-between">
              <div className="flex items-center gap-4">
                <div className="relative">
                  <Avatar className="w-20 h-20">
                    <AvatarImage src={userData.avatar} />
                    <AvatarFallback>{userData.name.charAt(0)}</AvatarFallback>
                  </Avatar>
                  <div className="absolute -bottom-1 -right-1 bg-red-500 p-1 rounded-full">
                    <XCircle className="w-4 h-4 text-white" />
                  </div>
                </div>
                <div>
                  <div className="flex items-center gap-3 mb-1">
                    <h2 className="text-2xl font-bold text-gray-900">{userData.name}</h2>
                    <Badge className="bg-red-100 text-red-700">
                      <XCircle className="w-3 h-3 mr-1" />
                      {userData.status}
                    </Badge>
                  </div>
                  <p className="text-gray-600">{userData.email}</p>
                  <div className="flex items-center gap-4 mt-2 text-sm text-gray-600">
                    <span>Employee ID: {userData.employeeId}</span>
                    <span>•</span>
                    <span>Department: {userData.department}</span>
                    <span>•</span>
                    <span>Tenant: {userData.tenant}</span>
                  </div>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <Button className="bg-green-600 hover:bg-green-700 text-white">
                  <RefreshCw className="w-4 h-4 mr-2" />
                  Reactivate User
                </Button>
                <Button variant="outline">
                  <Edit className="w-4 h-4 mr-2" />
                  Edit Profile
                </Button>
              </div>
            </div>
          </div>

          {/* Tabs */}
          <div className="bg-white rounded-t-xl shadow-sm border border-gray-200 border-b-0">
            <div className="flex items-center gap-8 px-6">
              <button className="flex items-center gap-2 py-4 border-b-2 border-blue-600 text-blue-600">
                <span className="font-medium">Account Details</span>
              </button>
              <button className="flex items-center gap-2 py-4 border-b-2 border-transparent text-gray-600 hover:text-gray-900">
                <span className="font-medium">Roles & Permissions</span>
              </button>
              <button className="flex items-center gap-2 py-4 border-b-2 border-transparent text-gray-600 hover:text-gray-900">
                <span className="font-medium">Activity History</span>
              </button>
              <button className="flex items-center gap-2 py-4 border-b-2 border-transparent text-gray-600 hover:text-gray-900">
                <span className="font-medium">Security Settings</span>
              </button>
            </div>
          </div>

          {/* Content */}
          <div className="bg-white rounded-b-xl shadow-sm border border-gray-200 p-8">
            <div className="grid grid-cols-2 gap-8">
              {/* Personal Information */}
              <div>
                <h3 className="text-lg font-bold text-gray-900 mb-4">Personal Information</h3>
                <div className="space-y-4">
                  <div>
                    <label className="text-sm text-gray-600 mb-2 block">Full Name</label>
                    <input
                      type="text"
                      defaultValue={userData.fullName}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg bg-gray-50"
                      disabled
                    />
                  </div>
                  <div>
                    <label className="text-sm text-gray-600 mb-2 block">Email Address</label>
                    <input
                      type="text"
                      defaultValue={userData.email}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg bg-gray-50"
                      disabled
                    />
                  </div>
                  <div>
                    <label className="text-sm text-gray-600 mb-2 block">Phone Number</label>
                    <input
                      type="text"
                      defaultValue={userData.phoneNumber}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg bg-gray-50"
                      disabled
                    />
                  </div>
                  <div>
                    <label className="text-sm text-gray-600 mb-2 block">Job Title</label>
                    <input
                      type="text"
                      defaultValue={userData.jobTitle}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg bg-gray-50"
                      disabled
                    />
                  </div>
                </div>
              </div>

              {/* Account Information */}
              <div>
                <h3 className="text-lg font-bold text-gray-900 mb-4">Account Information</h3>
                <div className="space-y-4">
                  <div>
                    <label className="text-sm text-gray-600 mb-2 block">User ID</label>
                    <input
                      type="text"
                      defaultValue={userData.userId}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg bg-gray-50"
                      disabled
                    />
                  </div>
                  <div>
                    <label className="text-sm text-gray-600 mb-2 block">Account Created</label>
                    <input
                      type="text"
                      defaultValue={userData.accountCreated}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg bg-gray-50"
                      disabled
                    />
                  </div>
                  <div>
                    <label className="text-sm text-gray-600 mb-2 block">Last Login</label>
                    <input
                      type="text"
                      defaultValue={userData.lastLogin}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg bg-gray-50"
                      disabled
                    />
                  </div>
                  <div>
                    <label className="text-sm text-gray-600 mb-2 block">Account Status</label>
                    <div className="flex items-center gap-2">
                      <Badge className="bg-red-100 text-red-700">
                        <XCircle className="w-3 h-3 mr-1" />
                        {userData.status}
                      </Badge>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Assigned Roles */}
            <div className="mt-8">
              <h3 className="text-lg font-bold text-gray-900 mb-4">Assigned Roles (Suspended)</h3>
              <div className="grid grid-cols-2 gap-4">
                {assignedRoles.map((role, index) => {
                  const Icon = role.icon;
                  return (
                    <div
                      key={index}
                      className="border border-gray-200 rounded-lg p-4 bg-gray-50 opacity-50"
                    >
                      <div className="flex items-center gap-3">
                        <div className={`${role.iconBg} p-2 rounded-lg`}>
                          <Icon className="w-5 h-5 text-gray-400" />
                        </div>
                        <div>
                          <p className="font-medium text-gray-700">{role.name}</p>
                          <p className="text-sm text-gray-500">{role.description}</p>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
