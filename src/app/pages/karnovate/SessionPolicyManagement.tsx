import { Shield, Users, Monitor, Chrome, X, RefreshCw } from "lucide-react";
import { Badge } from "../../components/ui/badge";
import { Button } from "../../components/ui/button";
import { Switch } from "../../components/ui/switch";
import { Avatar, AvatarFallback, AvatarImage } from "../../components/ui/avatar";
import { Link } from "react-router";
import { useState } from "react";

export function SessionPolicyManagement() {
  const [activeTab, setActiveTab] = useState("session-policy");
  const [showSuccessBanner, setShowSuccessBanner] = useState(true);
  const [sessionName, setSessionName] = useState("Sarah Johnson");

  const [settings, setSettings] = useState({
    idleTimeout: true,
    absoluteTimeout: true,
    concurrentSessionLimit: true,
    requireReauth: true,
    ipValidation: false,
    rememberDevice: true,
  });

  const activeSessions = [
    {
      user: {
        name: "Michael Chen",
        email: "m.chen@company.com",
        avatar: "https://i.pravatar.cc/150?img=1",
      },
      device: "Chrome 119",
      location: "New York, US",
      started: "2h 15m ago",
    },
    {
      user: {
        name: "David Wilson",
        email: "d.wilson@company.com",
        avatar: "https://i.pravatar.cc/150?img=2",
      },
      device: "Firefox 118",
      location: "London, UK",
      started: "45m ago",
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
          <div className="flex items-center justify-between mb-2">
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
            <p className="text-xs text-slate-500 uppercase px-3 mb-2">Core Management</p>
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
              className="flex items-center gap-3 px-3 py-2 rounded-lg text-slate-300 hover:bg-slate-800"
            >
              <Users className="w-4 h-4" />
              <span className="text-sm">Users</span>
              <Badge className="ml-auto bg-slate-700 text-white">247</Badge>
            </Link>
            <Link
              to="/karnovate/products"
              className="flex items-center gap-3 px-3 py-2 rounded-lg bg-blue-600 text-white"
            >
              <Shield className="w-4 h-4" />
              <span className="text-sm">Products & Apps</span>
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
        <div className="bg-white border-b border-gray-200 px-8 py-4">
          <div className="flex items-center justify-between mb-3">
            <div>
              <h1 className="text-2xl font-bold text-gray-900">Session Policy Management</h1>
              <nav className="flex items-center gap-2 text-sm text-gray-500 mt-1">
                <Link to="/karnovate" className="text-blue-600 hover:text-blue-700">Home</Link>
                <span>/</span>
                <Link to="/karnovate/products" className="text-blue-600 hover:text-blue-700">Products</Link>
                <span>/</span>
                <span className="text-gray-900">Session Policy</span>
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
                + New Policy
              </Button>
            </div>
          </div>
        </div>

        <div className="flex-1 overflow-auto p-8">
          {/* Product Header */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 mb-6">
            <div className="flex items-start justify-between">
              <div className="flex items-center gap-4">
                <div className="bg-blue-600 p-4 rounded-xl">
                  <Shield className="w-8 h-8 text-white" />
                </div>
                <div>
                  <h2 className="text-xl font-bold text-gray-900">IAM Security Suite</h2>
                  <p className="text-gray-600">Identity and Access Management Platform</p>
                  <div className="flex items-center gap-3 mt-2">
                    <div className="flex items-center gap-1">
                      <div className="w-2 h-2 bg-green-500 rounded-full" />
                      <span className="text-sm text-gray-600">Active</span>
                    </div>
                    <span className="text-sm text-gray-400">• Version 2.1.0</span>
                    <span className="text-sm text-gray-400">• 246 Users</span>
                  </div>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <Button variant="outline">
                  <span className="mr-2">⚙️</span>
                  Configure
                </Button>
                <Button className="bg-blue-600 hover:bg-blue-700 text-white">
                  <span className="mr-2">💾</span>
                  Save Changes
                </Button>
              </div>
            </div>
          </div>

          {/* Tabs */}
          <div className="bg-white rounded-t-xl shadow-sm border border-gray-200 border-b-0">
            <div className="flex items-center gap-8 px-6">
              <button
                onClick={() => setActiveTab("overview")}
                className={`flex items-center gap-2 py-4 border-b-2 transition-colors ${
                  activeTab === "overview"
                    ? "border-blue-600 text-blue-600"
                    : "border-transparent text-gray-600 hover:text-gray-900"
                }`}
              >
                <span className="text-lg">ℹ️</span>
                <span className="font-medium">Overview</span>
              </button>
              <button
                onClick={() => setActiveTab("users")}
                className={`flex items-center gap-2 py-4 border-b-2 transition-colors ${
                  activeTab === "users"
                    ? "border-blue-600 text-blue-600"
                    : "border-transparent text-gray-600 hover:text-gray-900"
                }`}
              >
                <Users className="w-4 h-4" />
                <span className="font-medium">Users</span>
              </button>
              <button
                onClick={() => setActiveTab("roles")}
                className={`flex items-center gap-2 py-4 border-b-2 transition-colors ${
                  activeTab === "roles"
                    ? "border-blue-600 text-blue-600"
                    : "border-transparent text-gray-600 hover:text-gray-900"
                }`}
              >
                <Shield className="w-4 h-4" />
                <span className="font-medium">Roles</span>
              </button>
              <button
                onClick={() => setActiveTab("features")}
                className={`flex items-center gap-2 py-4 border-b-2 transition-colors ${
                  activeTab === "features"
                    ? "border-blue-600 text-blue-600"
                    : "border-transparent text-gray-600 hover:text-gray-900"
                }`}
              >
                <span className="text-lg">⭐</span>
                <span className="font-medium">Features</span>
              </button>
              <button
                onClick={() => setActiveTab("session-policy")}
                className={`flex items-center gap-2 py-4 border-b-2 transition-colors ${
                  activeTab === "session-policy"
                    ? "border-blue-600 text-blue-600"
                    : "border-transparent text-gray-600 hover:text-gray-900"
                }`}
              >
                <div className="w-2 h-2 bg-blue-600 rounded-full" />
                <span className="font-medium">Session Policy</span>
              </button>
            </div>
          </div>

          {/* Success Banner */}
          {showSuccessBanner && (
            <div className="bg-green-50 border-x border-green-200 p-4 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="bg-green-600 p-2 rounded-lg">
                  <span className="text-white text-xl">✓</span>
                </div>
                <div>
                  <p className="font-semibold text-green-900">Session Terminated Successfully</p>
                  <p className="text-sm text-green-700">
                    User session for {sessionName} has been revoked and terminated immediately.
                  </p>
                </div>
              </div>
              <button onClick={() => setShowSuccessBanner(false)} className="text-green-600 hover:text-green-700">
                <X className="w-5 h-5" />
              </button>
            </div>
          )}

          {/* Content */}
          <div className="bg-white rounded-b-xl shadow-sm border border-gray-200 p-8">
            {/* Session Timeout Settings */}
            <div className="mb-8">
              <h3 className="text-lg font-bold text-gray-900 mb-1">Session Timeout Settings</h3>
              <p className="text-sm text-gray-600 mb-6">Configure automatic session expiration and idle timeout policies</p>

              <div className="space-y-6">
                {/* Idle Timeout */}
                <div className="border border-gray-200 rounded-lg p-6">
                  <div className="flex items-start justify-between mb-4">
                    <div>
                      <h4 className="font-semibold text-gray-900">Idle Timeout Duration</h4>
                      <p className="text-sm text-gray-600">Automatically log out users after period of inactivity</p>
                    </div>
                    <Switch
                      checked={settings.idleTimeout}
                      onCheckedChange={(checked) => setSettings({ ...settings, idleTimeout: checked })}
                      className="data-[state=checked]:bg-blue-600"
                    />
                  </div>

                  <div className="grid grid-cols-3 gap-4">
                    <div>
                      <label className="text-sm text-gray-600 mb-2 block">Minutes</label>
                      <input
                        type="text"
                        defaultValue="30"
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      />
                    </div>
                    <div>
                      <label className="text-sm text-gray-600 mb-2 block">Warning Before (minutes)</label>
                      <input
                        type="text"
                        defaultValue="5"
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      />
                    </div>
                    <div>
                      <label className="text-sm text-gray-600 mb-2 block">Apply To</label>
                      <input
                        type="text"
                        defaultValue="All Users"
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      />
                    </div>
                  </div>
                </div>

                {/* Absolute Timeout */}
                <div className="border border-gray-200 rounded-lg p-6">
                  <div className="flex items-start justify-between mb-4">
                    <div>
                      <h4 className="font-semibold text-gray-900">Absolute Session Timeout</h4>
                      <p className="text-sm text-gray-600">Maximum session duration regardless of activity</p>
                    </div>
                    <Switch
                      checked={settings.absoluteTimeout}
                      onCheckedChange={(checked) => setSettings({ ...settings, absoluteTimeout: checked })}
                      className="data-[state=checked]:bg-blue-600"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="text-sm text-gray-600 mb-2 block">Hours</label>
                      <input
                        type="text"
                        defaultValue="8"
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      />
                    </div>
                    <div>
                      <label className="text-sm text-gray-600 mb-2 block">Extend on Activity</label>
                      <input
                        type="text"
                        defaultValue="No"
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      />
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Security Policies */}
            <div className="mb-8">
              <h3 className="text-lg font-bold text-gray-900 mb-1">Security Policies</h3>
              <p className="text-sm text-gray-600 mb-6">Additional security measures for session management</p>

              <div className="space-y-4">
                <div className="flex items-center justify-between py-4 border-b border-gray-200">
                  <div>
                    <h4 className="font-medium text-gray-900">Concurrent Session Limit</h4>
                    <p className="text-sm text-gray-600">Maximum number of active sessions per user</p>
                  </div>
                  <div className="flex items-center gap-3">
                    <input
                      type="text"
                      defaultValue="3"
                      className="w-16 px-3 py-2 border border-gray-300 rounded-lg text-center focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    />
                    <Switch
                      checked={settings.concurrentSessionLimit}
                      onCheckedChange={(checked) => setSettings({ ...settings, concurrentSessionLimit: checked })}
                      className="data-[state=checked]:bg-blue-600"
                    />
                  </div>
                </div>

                <div className="flex items-center justify-between py-4 border-b border-gray-200">
                  <div>
                    <h4 className="font-medium text-gray-900">Require Re-authentication</h4>
                    <p className="text-sm text-gray-600">Prompt for password after extended inactivity</p>
                  </div>
                  <Switch
                    checked={settings.requireReauth}
                    onCheckedChange={(checked) => setSettings({ ...settings, requireReauth: checked })}
                    className="data-[state=checked]:bg-blue-600"
                  />
                </div>

                <div className="flex items-center justify-between py-4 border-b border-gray-200">
                  <div>
                    <h4 className="font-medium text-gray-900">IP Address Validation</h4>
                    <p className="text-sm text-gray-600">Verify session IP matches login IP address</p>
                  </div>
                  <Switch
                    checked={settings.ipValidation}
                    onCheckedChange={(checked) => setSettings({ ...settings, ipValidation: checked })}
                    className="data-[state=checked]:bg-gray-300"
                  />
                </div>

                <div className="flex items-center justify-between py-4">
                  <div>
                    <h4 className="font-medium text-gray-900">Remember Device</h4>
                    <p className="text-sm text-gray-600">Allow users to save trusted devices for faster login</p>
                  </div>
                  <Switch
                    checked={settings.rememberDevice}
                    onCheckedChange={(checked) => setSettings({ ...settings, rememberDevice: checked })}
                    className="data-[state=checked]:bg-blue-600"
                  />
                </div>
              </div>
            </div>

            {/* Active Sessions Monitor */}
            <div>
              <div className="flex items-center justify-between mb-4">
                <div>
                  <h3 className="text-lg font-bold text-gray-900">Active Sessions Monitor</h3>
                  <p className="text-sm text-gray-600">Real-time view of current user sessions</p>
                </div>
                <Button variant="outline" size="sm">
                  <RefreshCw className="w-4 h-4 mr-2" />
                  Refresh
                </Button>
              </div>

              <div className="border border-gray-200 rounded-lg overflow-hidden">
                <table className="w-full">
                  <thead className="bg-gray-50">
                    <tr>
                      <th className="text-left py-3 px-4 text-sm font-medium text-gray-700">USER</th>
                      <th className="text-left py-3 px-4 text-sm font-medium text-gray-700">DEVICE</th>
                      <th className="text-left py-3 px-4 text-sm font-medium text-gray-700">LOCATION</th>
                      <th className="text-left py-3 px-4 text-sm font-medium text-gray-700">STARTED</th>
                      <th className="text-left py-3 px-4 text-sm font-medium text-gray-700">ACTIONS</th>
                    </tr>
                  </thead>
                  <tbody>
                    {activeSessions.map((session, index) => (
                      <tr key={index} className="border-t border-gray-200 hover:bg-gray-50">
                        <td className="py-3 px-4">
                          <div className="flex items-center gap-3">
                            <Avatar className="w-10 h-10">
                              <AvatarImage src={session.user.avatar} />
                              <AvatarFallback>{session.user.name.charAt(0)}</AvatarFallback>
                            </Avatar>
                            <div>
                              <p className="font-medium text-gray-900">{session.user.name}</p>
                              <p className="text-sm text-gray-600">{session.user.email}</p>
                            </div>
                          </div>
                        </td>
                        <td className="py-3 px-4">
                          <div className="flex items-center gap-2">
                            <Chrome className="w-4 h-4 text-gray-400" />
                            <span className="text-sm text-gray-900">{session.device}</span>
                          </div>
                        </td>
                        <td className="py-3 px-4">
                          <span className="text-sm text-gray-900">{session.location}</span>
                        </td>
                        <td className="py-3 px-4">
                          <span className="text-sm text-gray-900">{session.started}</span>
                        </td>
                        <td className="py-3 px-4">
                          <Button
                            variant="ghost"
                            size="sm"
                            className="text-red-600 hover:text-red-700 hover:bg-red-50"
                            onClick={() => setSessionName(session.user.name.split(" ")[0] + " " + session.user.name.split(" ")[1])}
                          >
                            <X className="w-4 h-4 mr-1" />
                            End
                          </Button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
