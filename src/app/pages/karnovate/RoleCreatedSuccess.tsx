import { CheckCircle2, Shield, Users, UserPlus, ArrowLeft } from "lucide-react";
import { Badge } from "../../components/ui/badge";
import { Button } from "../../components/ui/button";
import { Link, useNavigate } from "react-router";

export function RoleCreatedSuccess() {
  const navigate = useNavigate();

  const roleDetails = {
    name: "Senior Developer - Copy",
    department: "Engineering",
    permissionsAssigned: "11 permissions",
    status: "Active",
    createdBy: "Michael Chen",
    createdAt: "Dec 22, 2024 at 3:45 PM",
  };

  const auditLog = {
    id: "AUD-2024-12-001847",
    timestamp: "2024-12-22T15:45:32Z",
    user: "michael.chen@karnovate.com",
    ipAddress: "192.168.1.45",
    resource: "roles/senior-developer-copy",
    changes: "Created new role with 11 permissions (cloned from Senior Developer)",
  };

  const permissionSummary = [
    { category: "User Management", count: "3 permissions" },
    { category: "Repository Access", count: "4 permissions" },
    { category: "Deployment", count: "2 permissions" },
  ];

  const nextSteps = [
    "Assign users to this role",
    "Review permission settings",
    "Set up role-based notifications",
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b border-gray-200 px-8 py-6">
        <div className="flex items-center justify-between mb-4">
          <Link to="/karnovate/roles" className="flex items-center gap-2 text-gray-600 hover:text-gray-900">
            <ArrowLeft className="w-4 h-4" />
            Back to Roles
          </Link>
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
              + New Role
            </Button>
          </div>
        </div>

        <div>
          <h1 className="text-3xl font-bold text-gray-900">Role Management</h1>
          <nav className="flex items-center gap-2 text-sm text-gray-500 mt-2">
            <Link to="/karnovate" className="text-blue-600 hover:text-blue-700">Home</Link>
            <span>/</span>
            <Link to="/karnovate/iam" className="text-blue-600 hover:text-blue-700">IAM</Link>
            <span>/</span>
            <Link to="/karnovate/roles" className="text-blue-600 hover:text-blue-700">Roles</Link>
            <span>/</span>
            <span className="text-gray-900">Save Confirmation</span>
          </nav>
        </div>
      </div>

      <div className="max-w-4xl mx-auto p-8">
        {/* Success Banner */}
        <div className="bg-green-600 rounded-t-xl p-12 text-center text-white mb-0">
          <div className="flex justify-center mb-4">
            <div className="w-20 h-20 bg-white rounded-full flex items-center justify-center">
              <CheckCircle2 className="w-12 h-12 text-green-600" />
            </div>
          </div>
          <h2 className="text-3xl font-bold mb-2">Role Created Successfully!</h2>
          <p className="text-green-100">
            {roleDetails.name} has been added to the system
          </p>
        </div>

        {/* Role Details */}
        <div className="bg-white border border-gray-200 border-t-0 rounded-b-xl p-8">
          <div className="flex items-center gap-2 mb-6">
            <Shield className="w-5 h-5 text-blue-600" />
            <h3 className="text-lg font-semibold text-gray-900">Role Details</h3>
          </div>

          <div className="grid grid-cols-2 gap-x-12 gap-y-4 mb-8">
            <div className="flex justify-between py-2 border-b border-gray-100">
              <span className="text-gray-600">Role Name</span>
              <span className="font-semibold text-gray-900">{roleDetails.name}</span>
            </div>
            <div className="flex justify-between py-2 border-b border-gray-100">
              <span className="text-gray-600">Department</span>
              <span className="font-semibold text-gray-900">{roleDetails.department}</span>
            </div>
            <div className="flex justify-between py-2 border-b border-gray-100">
              <span className="text-gray-600">Permissions Assigned</span>
              <span className="font-semibold text-blue-600">{roleDetails.permissionsAssigned}</span>
            </div>
            <div className="flex justify-between py-2 border-b border-gray-100">
              <span className="text-gray-600">Status</span>
              <Badge className="bg-green-100 text-green-700">{roleDetails.status}</Badge>
            </div>
            <div className="flex justify-between py-2 border-b border-gray-100">
              <span className="text-gray-600">Created By</span>
              <span className="font-semibold text-gray-900">{roleDetails.createdBy}</span>
            </div>
            <div className="flex justify-between py-2 border-b border-gray-100">
              <span className="text-gray-600">Created At</span>
              <span className="font-semibold text-gray-900">{roleDetails.createdAt}</span>
            </div>
          </div>

          {/* Audit Log Info */}
          <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-8">
            <div className="flex items-center gap-2 mb-3">
              <span className="text-blue-600 text-lg">🔄</span>
              <h4 className="font-semibold text-blue-900">Audit Log Updated</h4>
            </div>
            <p className="text-sm text-blue-800">
              This action has been recorded in the system audit log with ID:{" "}
              <span className="font-mono font-semibold">{auditLog.id}</span>
            </p>
          </div>

          {/* Permission Summary */}
          <div className="mb-8">
            <h4 className="font-semibold text-gray-900 mb-4">Permission Summary</h4>
            <div className="space-y-3">
              {permissionSummary.map((item, index) => (
                <div key={index} className="flex items-center justify-between p-3 bg-green-50 rounded-lg">
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 bg-green-600 rounded-full" />
                    <span className="font-medium text-gray-900">{item.category}</span>
                  </div>
                  <span className="text-sm text-gray-600">{item.count}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Next Steps */}
          <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-6 mb-8">
            <div className="flex items-center gap-2 mb-3">
              <span className="text-yellow-600 text-lg">💡</span>
              <h4 className="font-semibold text-yellow-900">Next Steps</h4>
            </div>
            <ul className="space-y-2">
              {nextSteps.map((step, index) => (
                <li key={index} className="flex items-center gap-2 text-sm text-yellow-800">
                  <span className="text-yellow-600">›</span>
                  {step}
                </li>
              ))}
            </ul>
          </div>

          {/* Action Buttons */}
          <div className="flex items-center gap-3">
            <Button
              className="flex-1 bg-blue-600 hover:bg-blue-700 text-white"
              onClick={() => navigate(`/karnovate/roles/${roleDetails.name.toLowerCase().replace(/ /g, "-")}`)}
            >
              <Shield className="w-4 h-4 mr-2" />
              View Role Details
            </Button>
            <Button
              className="flex-1 bg-orange-500 hover:bg-orange-600 text-white"
              onClick={() => navigate("/karnovate/users")}
            >
              <UserPlus className="w-4 h-4 mr-2" />
              Assign Users
            </Button>
            <Button
              variant="outline"
              className="flex-1"
              onClick={() => navigate("/karnovate/roles")}
            >
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back to Roles
            </Button>
          </div>
        </div>

        {/* Audit Log Entry */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 mt-6">
          <div className="flex items-center gap-2 mb-4">
            <span className="text-lg">🔍</span>
            <h3 className="font-semibold text-gray-900">Recent Audit Log Entry</h3>
          </div>

          <div className="bg-gray-50 rounded-lg p-4 font-mono text-xs space-y-2">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <span className="text-gray-500">Timestamp:</span>
                <span className="ml-2 text-gray-900">{auditLog.timestamp}</span>
              </div>
              <div>
                <span className="text-gray-500">Action:</span>
                <Badge className="ml-2 bg-green-100 text-green-700">ROLE_CREATED</Badge>
              </div>
              <div>
                <span className="text-gray-500">User:</span>
                <span className="ml-2 text-gray-900">{auditLog.user}</span>
              </div>
              <div>
                <span className="text-gray-500">IP Address:</span>
                <span className="ml-2 text-gray-900">{auditLog.ipAddress}</span>
              </div>
            </div>
            <div className="pt-2 border-t border-gray-200">
              <span className="text-gray-500">Resource:</span>
              <span className="ml-2 text-gray-900">{auditLog.resource}</span>
            </div>
            <div className="pt-2 border-t border-gray-200">
              <span className="text-gray-500">Changes:</span>
              <p className="ml-2 text-gray-900 mt-1">{auditLog.changes}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
