import { useState } from "react";
import { Link } from "react-router";
import { Download, Settings, Users, UserCheck, Shield, Calendar, ShieldCheck, Key, Clock, AlertCircle, UserPlus } from "lucide-react";

export function TenantDetailsPage() {
  const [mfaEnabled, setMfaEnabled] = useState(true);
  const [ipRestrictions, setIpRestrictions] = useState(false);

  const recentActivities = [
    {
      icon: UserPlus,
      iconColor: "text-green-600",
      title: "New user added",
      description: "john.doe@acme.com",
      time: "2 hours ago",
    },
    {
      icon: Shield,
      iconColor: "text-blue-600",
      title: "Role updated",
      description: "Manager role permissions",
      time: "1 days ago",
    },
    {
      icon: Settings,
      iconColor: "text-orange-600",
      title: "Settings changed",
      description: "MFA requirements updated",
      time: "1 days ago",
    },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b border-gray-200 px-8 py-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-semibold text-gray-900">Tenant Details</h1>
            <div className="flex items-center gap-2 mt-1 text-sm text-gray-500">
              <Link to="/karnovate" className="hover:text-blue-600">Home</Link>
              <span>/</span>
              <span>IAM</span>
              <span>/</span>
              <Link to="/karnovate/tenants-list-view" className="hover:text-blue-600">Tenants</Link>
              <span>/</span>
              <span className="text-gray-900">Acme Corporation</span>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <button className="flex items-center gap-2 px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50">
              <Download className="w-4 h-4" />
              Export
            </button>
            <button className="flex items-center gap-2 px-4 py-2 border border-red-300 text-red-600 rounded-lg hover:bg-red-50">
              <AlertCircle className="w-4 h-4" />
              Suspend
            </button>
            <button className="flex items-center gap-2 px-4 py-2 bg-orange-500 text-white rounded-lg hover:bg-orange-600">
              <Settings className="w-4 h-4" />
              Edit Tenant
            </button>
          </div>
        </div>
      </div>

      <div className="px-8 py-6">
        {/* Tenant Header Card */}
        <div className="bg-white rounded-lg border border-gray-200 p-6 mb-6">
          <div className="flex items-start justify-between mb-6">
            <div className="flex items-center gap-4">
              <div className="w-16 h-16 bg-blue-500 rounded-xl flex items-center justify-center text-white text-2xl font-bold">
                AC
              </div>
              <div>
                <h2 className="text-2xl font-semibold text-gray-900">Acme Corporation</h2>
                <p className="text-gray-600 mt-1">ID: TNT-001</p>
                <div className="flex items-center gap-2 mt-2">
                  <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-700">
                    ● Active
                  </span>
                  <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-purple-100 text-purple-700">
                    Enterprise
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-4 gap-6">
            <div className="bg-blue-50 rounded-lg p-4">
              <div className="flex items-center gap-3 mb-2">
                <Users className="w-5 h-5 text-blue-600" />
                <span className="text-sm text-gray-600">Total Users</span>
              </div>
              <div className="text-3xl font-bold text-gray-900">47</div>
              <div className="text-sm text-green-600 mt-1">+3 this month</div>
            </div>
            <div className="bg-green-50 rounded-lg p-4">
              <div className="flex items-center gap-3 mb-2">
                <UserCheck className="w-5 h-5 text-green-600" />
                <span className="text-sm text-gray-600">Active Users</span>
              </div>
              <div className="text-3xl font-bold text-gray-900">42</div>
              <div className="text-sm text-gray-600 mt-1">89% active rate</div>
            </div>
            <div className="bg-purple-50 rounded-lg p-4">
              <div className="flex items-center gap-3 mb-2">
                <Shield className="w-5 h-5 text-purple-600" />
                <span className="text-sm text-gray-600">Roles</span>
              </div>
              <div className="text-3xl font-bold text-gray-900">8</div>
              <div className="text-sm text-gray-600 mt-1">Custom roles</div>
            </div>
            <div className="bg-orange-50 rounded-lg p-4">
              <div className="flex items-center gap-3 mb-2">
                <Calendar className="w-5 h-5 text-orange-600" />
                <span className="text-sm text-gray-600">Created</span>
              </div>
              <div className="text-3xl font-bold text-gray-900">Jan 15, 2024</div>
              <div className="text-sm text-gray-600 mt-1">41 days ago</div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-3 gap-6">
          {/* Left Column - Basic Information & Security Settings */}
          <div className="col-span-2 space-y-6">
            {/* Basic Information */}
            <div className="bg-white rounded-lg border border-gray-200 p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Basic Information</h3>
              <div className="grid grid-cols-2 gap-6">
                <div>
                  <label className="text-sm text-gray-600">Tenant Name</label>
                  <p className="text-gray-900 font-medium mt-1">Acme Corporation</p>
                </div>
                <div>
                  <label className="text-sm text-gray-600">Domain</label>
                  <p className="text-gray-900 font-medium mt-1">acme.example.com</p>
                </div>
                <div>
                  <label className="text-sm text-gray-600">Subscription Plan</label>
                  <p className="text-gray-900 font-medium mt-1">Enterprise</p>
                </div>
                <div>
                  <label className="text-sm text-gray-600">Status</label>
                  <p className="text-gray-900 font-medium mt-1">Active</p>
                </div>
                <div>
                  <label className="text-sm text-gray-600">Contact Email</label>
                  <p className="text-gray-900 font-medium mt-1">admin@acme.example.com</p>
                </div>
                <div>
                  <label className="text-sm text-gray-600">Phone</label>
                  <p className="text-gray-900 font-medium mt-1">+1 (555) 123-4567</p>
                </div>
              </div>
            </div>

            {/* Security Settings */}
            <div className="bg-white rounded-lg border border-gray-200 p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Security Settings</h3>
              <div className="space-y-4">
                <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center">
                      <ShieldCheck className="w-5 h-5 text-green-600" />
                    </div>
                    <div>
                      <h4 className="font-medium text-gray-900">Multi-Factor Authentication</h4>
                      <p className="text-sm text-gray-600">Require MFA for all users</p>
                    </div>
                  </div>
                  <label className="relative inline-flex items-center cursor-pointer">
                    <input
                      type="checkbox"
                      checked={mfaEnabled}
                      onChange={(e) => setMfaEnabled(e.target.checked)}
                      className="sr-only peer"
                    />
                    <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-green-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-green-600"></div>
                  </label>
                </div>

                <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-orange-100 rounded-lg flex items-center justify-center">
                      <Clock className="w-5 h-5 text-orange-600" />
                    </div>
                    <div>
                      <h4 className="font-medium text-gray-900">Session Timeout</h4>
                      <p className="text-sm text-gray-600">Auto logout after 30 minutes</p>
                    </div>
                  </div>
                  <span className="text-sm font-medium text-gray-900">30 min</span>
                </div>

                <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
                      <Key className="w-5 h-5 text-blue-600" />
                    </div>
                    <div>
                      <h4 className="font-medium text-gray-900">Password Policy</h4>
                      <p className="text-sm text-gray-600">Strong password requirements</p>
                    </div>
                  </div>
                  <span className="text-sm font-medium text-green-600">Enabled</span>
                </div>

                <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-gray-100 rounded-lg flex items-center justify-center">
                      <Shield className="w-5 h-5 text-gray-600" />
                    </div>
                    <div>
                      <h4 className="font-medium text-gray-900">IP Restrictions</h4>
                      <p className="text-sm text-gray-600">Allow specific IP ranges only</p>
                    </div>
                  </div>
                  <label className="relative inline-flex items-center cursor-pointer">
                    <input
                      type="checkbox"
                      checked={ipRestrictions}
                      onChange={(e) => setIpRestrictions(e.target.checked)}
                      className="sr-only peer"
                    />
                    <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
                  </label>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column - Quick Actions, Recent Activity, Billing */}
          <div className="space-y-6">
            {/* Quick Actions */}
            <div className="bg-white rounded-lg border border-gray-200 p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Quick Actions</h3>
              <div className="space-y-3">
                <button className="w-full flex items-center gap-3 px-4 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700">
                  <UserPlus className="w-5 h-5" />
                  Add User
                </button>
                <button className="w-full flex items-center gap-3 px-4 py-3 border border-gray-300 rounded-lg hover:bg-gray-50">
                  <Shield className="w-5 h-5" />
                  Manage Roles
                </button>
                <button className="w-full flex items-center gap-3 px-4 py-3 border border-gray-300 rounded-lg hover:bg-gray-50">
                  <BarChart className="w-5 h-5" />
                  View Analytics
                </button>
                <button className="w-full flex items-center gap-3 px-4 py-3 border border-gray-300 rounded-lg hover:bg-gray-50">
                  <Download className="w-5 h-5" />
                  Export Data
                </button>
              </div>
            </div>

            {/* Recent Activity */}
            <div className="bg-white rounded-lg border border-gray-200 p-6">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-semibold text-gray-900">Recent Activity</h3>
                <button className="text-blue-600 hover:text-blue-700 text-sm font-medium">
                  View All Activity
                </button>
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
                      <p className="text-xs text-gray-500 mt-1">{activity.time}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Billing */}
            <div className="bg-white rounded-lg border border-gray-200 p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Billing</h3>
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-600">Plan</span>
                  <span className="text-sm font-medium text-gray-900">Enterprise</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-600">Monthly Cost</span>
                  <span className="text-sm font-medium text-gray-900">$299.00</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-600">Next Billing</span>
                  <span className="text-sm font-medium text-gray-900">Mar 15, 2024</span>
                </div>
                <div className="flex items-center justify-between pt-3 border-t border-gray-200">
                  <span className="text-sm text-gray-600">Status</span>
                  <span className="text-sm font-medium text-green-600">Paid</span>
                </div>
              </div>
              <button className="w-full mt-4 px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 text-sm">
                Billing Details
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// Import missing icon
import { BarChart } from "lucide-react";
