import { ArrowLeft, Chrome, MapPin, Clock, Shield, AlertTriangle } from "lucide-react";
import { Badge } from "../../components/ui/badge";
import { Button } from "../../components/ui/button";
import { Checkbox } from "../../components/ui/checkbox";
import { Textarea } from "../../components/ui/textarea";
import { Avatar, AvatarFallback, AvatarImage } from "../../components/ui/avatar";
import { Link } from "react-router";

export function RevokeSessionPage() {
  const sessionDetails = {
    sessionId: "sess_7x9k2h4glqhr",
    user: {
      name: "Unknown User",
      email: "unknown@suspicious.com",
      avatar: "https://i.pravatar.cc/150?img=60",
      flagged: true,
    },
    started: "3 hours ago",
    duration: "3h 27m",
    browser: "Chrome 120",
    os: "Windows 11",
    location: "Moscow, Russia",
    ip: "185.220.101.43",
    riskLevel: "High Risk",
  };

  const securityAlerts = [
    {
      id: 1,
      icon: MapPin,
      title: "Unusual Geographic Location",
      description: "Login from Russia - outside normal user pattern",
      severity: "High",
      severityColor: "bg-red-100 text-red-700",
    },
    {
      id: 2,
      icon: Clock,
      title: "Unusual Login Time",
      description: "Session started at 3:42 AM - outside normal hours",
      severity: "Medium",
      severityColor: "bg-yellow-100 text-yellow-700",
    },
    {
      id: 3,
      icon: Shield,
      title: "Anonymous Network",
      description: "Connection through VPN/Tor network detected",
      severity: "High",
      severityColor: "bg-red-100 text-red-700",
    },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b border-gray-200 px-8 py-6">
        <div className="flex items-center justify-between mb-4">
          <Link to="/karnovate/sessions" className="flex items-center gap-2 text-blue-600 hover:text-blue-700">
            <ArrowLeft className="w-4 h-4" />
            Back to Sessions
          </Link>
          <div className="relative">
            <div className="absolute -top-1 -right-1 w-5 h-5 bg-red-500 rounded-full flex items-center justify-center">
              <span className="text-white text-xs font-semibold">3</span>
            </div>
            <Button variant="outline" size="icon" className="w-10 h-10">
              <span className="text-xl">🔔</span>
            </Button>
          </div>
        </div>

        <div>
          <h1 className="text-3xl font-bold text-gray-900">Revoke Session</h1>
          <nav className="flex items-center gap-2 text-sm text-gray-500 mt-2">
            <Link to="/karnovate" className="hover:text-gray-700">Home</Link>
            <span>/</span>
            <Link to="/karnovate/security" className="hover:text-gray-700">Security</Link>
            <span>/</span>
            <span className="text-gray-900">Revoke Session</span>
          </nav>
        </div>
      </div>

      <div className="max-w-3xl mx-auto p-8">
        {/* Alert Banner */}
        <div className="bg-red-50 border border-red-200 rounded-xl p-4 mb-6">
          <div className="flex items-start gap-3">
            <AlertTriangle className="w-5 h-5 text-red-600 flex-shrink-0 mt-0.5" />
            <div>
              <h3 className="font-semibold text-red-900 mb-1">Session Revocation Confirmation</h3>
              <p className="text-sm text-red-700">
                You are about to revoke an active user session. This action cannot be undone.
              </p>
            </div>
          </div>
        </div>

        {/* Session Details */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 mb-6">
          <h2 className="font-semibold text-gray-900 mb-4">Session Details</h2>

          <div className="flex items-start gap-4 mb-6 pb-6 border-b border-gray-200">
            <Avatar className="w-16 h-16">
              <AvatarImage src={sessionDetails.user.avatar} />
              <AvatarFallback>{sessionDetails.user.name.charAt(0)}</AvatarFallback>
            </Avatar>
            <div className="flex-1">
              <h3 className="font-semibold text-gray-900">{sessionDetails.user.name}</h3>
              <p className="text-sm text-gray-600">{sessionDetails.user.email}</p>
              {sessionDetails.user.flagged && (
                <Badge className="bg-red-100 text-red-700 mt-2">Flagged Account</Badge>
              )}
            </div>
            <div className="text-right">
              <p className="text-sm text-gray-600 mb-1">Session ID:</p>
              <p className="font-mono text-xs text-gray-900">{sessionDetails.sessionId}</p>
              <p className="text-sm text-gray-600 mt-2">Started:</p>
              <p className="text-sm font-medium text-gray-900">{sessionDetails.started}</p>
              <p className="text-sm text-gray-600 mt-2">Duration:</p>
              <p className="text-sm font-medium text-gray-900">{sessionDetails.duration}</p>
            </div>
          </div>

          <div className="grid grid-cols-3 gap-4">
            <div className="bg-blue-50 p-4 rounded-lg">
              <div className="flex items-center gap-2 mb-2">
                <Chrome className="w-5 h-5 text-blue-600" />
                <span className="text-sm font-medium text-gray-900">{sessionDetails.browser}</span>
              </div>
              <p className="text-xs text-gray-600">{sessionDetails.os}</p>
            </div>
            <div className="bg-red-50 p-4 rounded-lg">
              <div className="flex items-center gap-2 mb-2">
                <MapPin className="w-5 h-5 text-red-600" />
                <span className="text-sm font-medium text-gray-900">{sessionDetails.location}</span>
              </div>
              <p className="text-xs text-gray-600">{sessionDetails.ip}</p>
            </div>
            <div className="bg-orange-50 p-4 rounded-lg">
              <div className="flex items-center gap-2 mb-2">
                <Shield className="w-5 h-5 text-orange-600" />
                <span className="text-sm font-medium text-gray-900">{sessionDetails.riskLevel}</span>
              </div>
              <p className="text-xs text-gray-600">Multiple alerts</p>
            </div>
          </div>
        </div>

        {/* Security Alerts */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 mb-6">
          <div className="flex items-center gap-2 mb-4">
            <AlertTriangle className="w-5 h-5 text-red-600" />
            <h2 className="font-semibold text-gray-900">Security Alerts</h2>
          </div>

          <div className="space-y-3">
            {securityAlerts.map((alert) => {
              const Icon = alert.icon;
              return (
                <div key={alert.id} className="bg-red-50 border border-red-200 rounded-lg p-4">
                  <div className="flex items-start justify-between">
                    <div className="flex items-start gap-3">
                      <div className="bg-white p-2 rounded-lg">
                        <Icon className="w-4 h-4 text-red-600" />
                      </div>
                      <div>
                        <h3 className="font-medium text-gray-900">{alert.title}</h3>
                        <p className="text-sm text-gray-600">{alert.description}</p>
                      </div>
                    </div>
                    <Badge className={alert.severityColor}>{alert.severity}</Badge>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Revocation Options */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 mb-6">
          <h2 className="font-semibold text-gray-900 mb-4">Revocation Options</h2>

          <div className="space-y-4">
            <label className="flex items-start gap-3 p-4 bg-blue-50 border-2 border-blue-600 rounded-lg cursor-pointer">
              <input type="radio" name="revocation" defaultChecked className="mt-1" />
              <div>
                <h3 className="font-medium text-gray-900">Revoke This Session Only</h3>
                <p className="text-sm text-gray-600">Terminate only this specific session. User can log in again.</p>
              </div>
            </label>

            <label className="flex items-start gap-3 p-4 border-2 border-gray-200 rounded-lg cursor-pointer hover:border-gray-300">
              <input type="radio" name="revocation" className="mt-1" />
              <div>
                <h3 className="font-medium text-gray-900">Revoke All User Sessions</h3>
                <p className="text-sm text-gray-600">Terminate all active sessions for this user account.</p>
              </div>
            </label>

            <label className="flex items-start gap-3 p-4 bg-red-50 border-2 border-red-200 rounded-lg cursor-pointer">
              <input type="radio" name="revocation" className="mt-1" />
              <div>
                <h3 className="font-medium text-gray-900 text-red-900">Block User Account</h3>
                <p className="text-sm text-red-700">Revoke all sessions and prevent future logins.</p>
              </div>
            </label>
          </div>
        </div>

        {/* Reason */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 mb-6">
          <h2 className="font-semibold text-gray-900 mb-4">Reason for Revocation</h2>
          <input
            type="text"
            defaultValue="Security breach suspected"
            className="w-full px-4 py-2 border border-gray-300 rounded-lg mb-4 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          />

          <h3 className="font-medium text-gray-900 mb-2">Additional Notes (Optional)</h3>
          <Textarea
            placeholder="Add any additional context or notes about this revocation..."
            rows={4}
            className="resize-none"
          />
        </div>

        {/* Confirmation */}
        <div className="bg-yellow-50 border border-yellow-200 rounded-xl p-6 mb-6">
          <div className="flex items-start gap-3 mb-4">
            <AlertTriangle className="w-5 h-5 text-yellow-600 flex-shrink-0 mt-0.5" />
            <div>
              <h3 className="font-semibold text-yellow-900 mb-2">Please Confirm</h3>
              <p className="text-sm text-yellow-800 mb-4">
                This action will immediately terminate the selected session(s). The user will be logged out and may lose any unsaved work.
              </p>
              <label className="flex items-center gap-2 cursor-pointer">
                <Checkbox />
                <span className="text-sm text-yellow-900">I understand the consequences and want to proceed</span>
              </label>
            </div>
          </div>
        </div>

        {/* Actions */}
        <div className="flex items-center gap-3">
          <Button variant="outline" className="flex-1">
            ← Cancel & Go Back
          </Button>
          <Button className="flex-1 bg-red-600 hover:bg-red-700 text-white">
            <Shield className="w-4 h-4 mr-2" />
            Revoke Session
          </Button>
        </div>
      </div>
    </div>
  );
}
