import { useState } from "react";
import { AlertCircle, Download, X, FileText, Users, Shield, User, Chrome, MapPin, Clock } from "lucide-react";
import { Badge } from "../../components/ui/badge";
import { Button } from "../../components/ui/button";
import { Link } from "react-router";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
} from "../../components/ui/sheet";

export function AuditLogsWithDetails() {
  const [selectedEvent, setSelectedEvent] = useState<any>(null);

  const filterSummary = {
    user: "sarah.johnson@company.com",
    event: "Authentication Failed",
    ipRange: "192.168.1.100",
    timeRange: "Last 24 hours",
  };

  const stats = [
    { icon: FileText, label: "Total Events", value: "127", color: "text-blue-600", bg: "bg-blue-100" },
    { icon: X, label: "Failed Attempts", value: "5", color: "text-red-600", bg: "bg-red-100" },
    { icon: Shield, label: "Unique IPs", value: "3", color: "text-purple-600", bg: "bg-purple-100" },
    { icon: Clock, label: "Time Span", value: "2m", color: "text-orange-600", bg: "bg-orange-100" },
  ];

  const events = [
    {
      id: 1,
      type: "Authentication Failed",
      description: "Login attempt failed due to incorrect password",
      user: "sarah.johnson@company.com",
      userId: "USR-8472",
      role: "Administrator",
      ipAddress: "192.168.1.100",
      location: "Unknown",
      userAgent: "Chrome 129.0",
      device: "Windows 11",
      timestamp: "2 minutes ago",
      timestampFull: "2024-01-15 14:23:45 UTC",
      status: "FAILED",
      statusColor: "bg-red-100 text-red-700",
      failureReason: "Invalid credentials provided. Password does not match user's data.",
      sessionId: "sess_6f4a3b2c1d",
      attemptNumber: 3,
    },
    {
      id: 2,
      type: "Authentication Failed",
      description: "Login attempt failed due to incorrect password",
      user: "sarah.johnson@company.com",
      userId: "USR-8472",
      role: "Administrator",
      ipAddress: "192.168.1.100",
      location: "Unknown",
      userAgent: "Chrome 129.0",
      device: "Windows 11",
      timestamp: "3 minutes ago",
      timestampFull: "2024-01-15 14:22:30 UTC",
      status: "FAILED",
      statusColor: "bg-red-100 text-red-700",
      failureReason: "Invalid credentials provided. Password does not match user's data.",
      sessionId: "sess_5e3b2c1a9f",
      attemptNumber: 2,
    },
    {
      id: 3,
      type: "Authentication Failed",
      description: "Login attempt failed due to incorrect password",
      user: "sarah.johnson@company.com",
      userId: "USR-8472",
      role: "Administrator",
      ipAddress: "192.168.1.100",
      location: "Unknown",
      userAgent: "Chrome 129.0",
      device: "Windows 11",
      timestamp: "3 minutes ago",
      timestampFull: "2024-01-15 14:21:15 UTC",
      status: "FAILED",
      statusColor: "bg-red-100 text-red-700",
      failureReason: "Invalid credentials provided. Password does not match user's data.",
      sessionId: "sess_4d2a1b0c8e",
      attemptNumber: 1,
    },
    {
      id: 4,
      type: "Authentication Failed",
      description: "Login attempt failed due to incorrect password",
      user: "sarah.johnson@company.com",
      userId: "USR-8472",
      role: "Administrator",
      ipAddress: "192.168.1.100",
      location: "Unknown",
      userAgent: "Chrome 129.0",
      device: "Windows 11",
      timestamp: "4 minutes ago",
      timestampFull: "2024-01-15 14:20:00 UTC",
      status: "FAILED",
      statusColor: "bg-red-100 text-red-700",
      failureReason: "Invalid credentials provided. Password does not match user's data.",
      sessionId: "sess_3c1a0b9d7f",
      attemptNumber: 4,
    },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b border-gray-200 px-8 py-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Audit Logs</h1>
            <nav className="flex items-center gap-2 text-sm text-gray-500 mt-2">
              <Link to="/karnovate" className="hover:text-gray-700">Home</Link>
              <span>/</span>
              <Link to="/karnovate/iam" className="hover:text-gray-700">IAM</Link>
              <span>/</span>
              <span className="text-gray-900">Audit Logs</span>
            </nav>
          </div>
          <Button className="bg-orange-500 hover:bg-orange-600 text-white">
            <Download className="w-4 h-4 mr-2" />
            Export Logs
          </Button>
        </div>
      </div>

      <div className="p-8">
        {/* Filter Alert */}
        <div className="bg-red-50 border border-red-200 rounded-xl p-4 mb-6">
          <div className="flex items-start gap-3">
            <div className="bg-red-100 p-2 rounded-lg">
              <AlertCircle className="w-5 h-5 text-red-600" />
            </div>
            <div className="flex-1">
              <h3 className="font-semibold text-gray-900 mb-1">Filtered by Alert - CRITICAL</h3>
              <p className="text-sm text-gray-700">
                Showing audit logs related to: <strong>Multiple Failed Login Attempts</strong> - sarah.johnson@company.com
              </p>
              <Link to="/karnovate/audit-logs" className="text-sm text-blue-600 hover:text-blue-700 inline-flex items-center gap-1 mt-2">
                ← Back to All Logs
              </Link>
            </div>
          </div>
        </div>

        {/* Active Filters */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-4 mb-6">
          <div className="flex items-center justify-between mb-3">
            <h3 className="font-semibold text-gray-900">Active Filters</h3>
            <Button variant="link" className="text-blue-600 hover:text-blue-700 text-sm">
              Clear All
            </Button>
          </div>
          <div className="flex flex-wrap gap-2">
            <Badge className="bg-blue-100 text-blue-700 px-3 py-1">
              User: {filterSummary.user}
              <X className="w-3 h-3 ml-2" />
            </Badge>
            <Badge className="bg-purple-100 text-purple-700 px-3 py-1">
              Event: {filterSummary.event}
              <X className="w-3 h-3 ml-2" />
            </Badge>
            <Badge className="bg-green-100 text-green-700 px-3 py-1">
              IP: {filterSummary.ipRange}
              <X className="w-3 h-3 ml-2" />
            </Badge>
            <Badge className="bg-orange-100 text-orange-700 px-3 py-1">
              Time: {filterSummary.timeRange}
              <X className="w-3 h-3 ml-2" />
            </Badge>
            <Button variant="outline" size="sm" className="h-7">
              + Add Filter
            </Button>
          </div>
        </div>

        {/* Stats Row */}
        <div className="grid grid-cols-4 gap-6 mb-6">
          {stats.map((stat, index) => {
            const Icon = stat.icon;
            return (
              <div key={index} className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
                <div className="flex items-center gap-3 mb-2">
                  <div className={`${stat.bg} p-2 rounded-lg`}>
                    <Icon className={`w-5 h-5 ${stat.color}`} />
                  </div>
                  <div>
                    <p className="text-2xl font-bold text-gray-900">{stat.value}</p>
                    <p className="text-sm text-gray-600">{stat.label}</p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Export Options */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-4 mb-6">
          <div className="flex items-center gap-3">
            <span className="text-sm font-medium text-gray-700">Export Options</span>
            <div className="flex gap-2">
              <Button variant="outline" size="sm">CSV</Button>
              <Button variant="outline" size="sm">JSON</Button>
              <Button variant="outline" size="sm">PDF</Button>
            </div>
          </div>
        </div>

        {/* Event Timeline */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200">
          <div className="px-6 py-4 border-b border-gray-200 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <FileText className="w-5 h-5 text-gray-600" />
              <h2 className="text-lg font-semibold text-gray-900">Event Timeline</h2>
            </div>
            <Button variant="ghost" size="sm">
              <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6V4m0 2a2 2 0 100 4m0-4a2 2 0 110 4m-6 8a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4m6 6v10m6-2a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4" />
              </svg>
              Settings
            </Button>
          </div>

          <div className="divide-y divide-gray-200">
            {events.map((event) => (
              <div 
                key={event.id} 
                className="p-6 hover:bg-gray-50 cursor-pointer transition-colors"
                onClick={() => setSelectedEvent(event)}
              >
                <div className="flex items-start gap-4">
                  <div className="bg-red-100 p-2 rounded-lg">
                    <AlertCircle className="w-5 h-5 text-red-600" />
                  </div>
                  <div className="flex-1">
                    <div className="flex items-start justify-between mb-2">
                      <div>
                        <h3 className="font-medium text-gray-900">{event.type}</h3>
                        <p className="text-sm text-gray-600">{event.description}</p>
                      </div>
                      <Badge className={event.statusColor}>{event.status}</Badge>
                    </div>
                    <div className="grid grid-cols-4 gap-4 text-sm mt-3">
                      <div>
                        <span className="text-gray-600">User</span>
                        <p className="font-medium text-gray-900">{event.user}</p>
                      </div>
                      <div>
                        <span className="text-gray-600">IP Address</span>
                        <p className="font-medium text-gray-900">{event.ipAddress}</p>
                      </div>
                      <div>
                        <span className="text-gray-600">Location</span>
                        <p className="font-medium text-gray-900">{event.location}</p>
                      </div>
                      <div>
                        <span className="text-gray-600">Timestamp</span>
                        <p className="font-medium text-gray-900">{event.timestamp}</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Event Details Sheet */}
      <Sheet open={!!selectedEvent} onOpenChange={() => setSelectedEvent(null)}>
        <SheetContent className="w-[480px] overflow-y-auto">
          {selectedEvent && (
            <>
              <SheetHeader className="mb-6">
                <div className="flex items-start gap-3">
                  <div className="bg-red-100 p-3 rounded-lg">
                    <AlertCircle className="w-6 h-6 text-red-600" />
                  </div>
                  <div>
                    <SheetTitle className="text-xl">Event Details</SheetTitle>
                    <p className="text-sm text-gray-600 mt-1">{selectedEvent.type}</p>
                    <Badge className={`${selectedEvent.statusColor} mt-2`}>{selectedEvent.status}</Badge>
                  </div>
                </div>
              </SheetHeader>

              <div className="space-y-6">
                {/* User Information */}
                <div className="bg-gray-50 rounded-lg p-4">
                  <h3 className="font-semibold text-gray-900 mb-3 flex items-center gap-2">
                    <User className="w-4 h-4" />
                    User Information
                  </h3>
                  <div className="space-y-2 text-sm">
                    <div>
                      <span className="text-gray-600">Email</span>
                      <p className="font-medium text-gray-900">{selectedEvent.user}</p>
                    </div>
                    <div>
                      <span className="text-gray-600">User ID</span>
                      <p className="font-medium text-gray-900">{selectedEvent.userId}</p>
                    </div>
                    <div>
                      <span className="text-gray-600">Role</span>
                      <p className="font-medium text-gray-900">{selectedEvent.role}</p>
                    </div>
                  </div>
                </div>

                {/* Session Details */}
                <div className="bg-gray-50 rounded-lg p-4">
                  <h3 className="font-semibold text-gray-900 mb-3 flex items-center gap-2">
                    <Shield className="w-4 h-4" />
                    Session Details
                  </h3>
                  <div className="space-y-2 text-sm">
                    <div>
                      <span className="text-gray-600">IP Address</span>
                      <p className="font-medium text-gray-900">{selectedEvent.ipAddress}</p>
                    </div>
                    <div>
                      <span className="text-gray-600">Location</span>
                      <p className="font-medium text-gray-900">{selectedEvent.location}</p>
                    </div>
                    <div>
                      <span className="text-gray-600">User Agent</span>
                      <p className="font-medium text-gray-900">{selectedEvent.userAgent}</p>
                    </div>
                    <div>
                      <span className="text-gray-600">Device</span>
                      <p className="font-medium text-gray-900">{selectedEvent.device}</p>
                    </div>
                  </div>
                </div>

                {/* Timestamp */}
                <div className="bg-gray-50 rounded-lg p-4">
                  <h3 className="font-semibold text-gray-900 mb-3 flex items-center gap-2">
                    <Clock className="w-4 h-4" />
                    Timestamp
                  </h3>
                  <div className="space-y-2 text-sm">
                    <div>
                      <span className="text-gray-600">Occurred</span>
                      <p className="font-medium text-gray-900">{selectedEvent.timestampFull}</p>
                    </div>
                    <div>
                      <span className="text-gray-600">Exact Time</span>
                      <p className="font-medium text-gray-900">{selectedEvent.timestamp}</p>
                    </div>
                  </div>
                </div>

                {/* Failure Reason */}
                <div className="bg-red-50 border border-red-200 rounded-lg p-4">
                  <h3 className="font-semibold text-gray-900 mb-2">Failure Reason</h3>
                  <p className="text-sm text-gray-700">{selectedEvent.failureReason}</p>
                </div>

                {/* Actions */}
                <div className="space-y-2">
                  <Button className="w-full bg-orange-500 hover:bg-orange-600 text-white">
                    View User Profile
                  </Button>
                  <Button variant="outline" className="w-full">
                    🚩 Report Issue
                  </Button>
                </div>
              </div>
            </>
          )}
        </SheetContent>
      </Sheet>
    </div>
  );
}
