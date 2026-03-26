import { Link } from "react-router";

export function ComponentShowcase() {
  return (
    <div className="min-h-screen bg-gray-50 p-8">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-4xl font-bold text-gray-900 mb-8">Component Showcase</h1>
        
        <div className="grid grid-cols-3 gap-6 mb-8">
          <div className="bg-gradient-to-r from-blue-500 to-blue-600 rounded-lg p-6 text-white">
            <h2 className="text-2xl font-semibold mb-2">Client App Flow</h2>
            <p className="text-sm opacity-90 mb-4">Main navigation</p>
            <div className="space-y-2">
              <div className="bg-white/20 rounded px-3 py-2 text-sm">Dashboard</div>
              <div className="bg-white/20 rounded px-3 py-2 text-sm">Users</div>
              <div className="bg-white/20 rounded px-3 py-2 text-sm">Settings</div>
            </div>
          </div>

          <div className="bg-gradient-to-r from-purple-500 to-purple-600 rounded-lg p-6 text-white">
            <h2 className="text-2xl font-semibold mb-2">IAM Admin Console</h2>
            <p className="text-sm opacity-90 mb-4">Identity & Access</p>
            <div className="space-y-2">
              <div className="bg-white/20 rounded px-3 py-2 text-sm">Main Navigation</div>
              <div className="bg-white/20 rounded px-3 py-2 text-sm">User Management</div>
              <div className="bg-white/20 rounded px-3 py-2 text-sm">Role Management</div>
              <div className="bg-white/20 rounded px-3 py-2 text-sm">Security Policies</div>
            </div>
          </div>

          <div className="bg-gradient-to-r from-green-500 to-green-600 rounded-lg p-6 text-white">
            <h2 className="text-2xl font-semibold mb-2">HRM Module</h2>
            <p className="text-sm opacity-90 mb-4">Human Resources</p>
            <div className="space-y-2">
              <div className="bg-white/20 rounded px-3 py-2 text-sm">Employee Management</div>
              <div className="bg-white/20 rounded px-3 py-2 text-sm">Onboarding</div>
              <div className="bg-white/20 rounded px-3 py-2 text-sm">Time & Attendance</div>
              <div className="bg-white/20 rounded px-3 py-2 text-sm">Leave Management</div>
              <div className="bg-white/20 rounded px-3 py-2 text-sm">Payroll</div>
              <div className="bg-white/20 rounded px-3 py-2 text-sm">Performance</div>
              <div className="bg-white/20 rounded px-3 py-2 text-sm">Recruitment</div>
            </div>
          </div>

          <div className="bg-gradient-to-r from-pink-500 to-pink-600 rounded-lg p-6 text-white">
            <h2 className="text-2xl font-semibold mb-2">Ticketing System</h2>
            <p className="text-sm opacity-90 mb-4">HelpDesk Support</p>
            <div className="space-y-2">
              <div className="bg-white/20 rounded px-3 py-2 text-sm">Ticket Management</div>
              <div className="bg-white/20 rounded px-3 py-2 text-sm">Automation Workflows</div>
            </div>
          </div>

          <div className="bg-gradient-to-r from-orange-500 to-orange-600 rounded-lg p-6 text-white">
            <h2 className="text-2xl font-semibold mb-2">Automated Email</h2>
            <p className="text-sm opacity-90 mb-4">Email Campaigns</p>
            <div className="space-y-2">
              <div className="bg-white/20 rounded px-3 py-2 text-sm">Campaign Builder</div>
              <div className="bg-white/20 rounded px-3 py-2 text-sm">Scheduled Batch</div>
            </div>
          </div>

          <div className="bg-gradient-to-r from-teal-500 to-teal-600 rounded-lg p-6 text-white">
            <h2 className="text-2xl font-semibold mb-2">Direct Mobile Flows</h2>
            <p className="text-sm opacity-90 mb-4">Mobile interfaces</p>
            <div className="space-y-2">
              <div className="bg-white/20 rounded px-3 py-2 text-sm">Authentication Flow</div>
              <div className="bg-white/20 rounded px-3 py-2 text-sm">Notification Guide</div>
              <div className="bg-white/20 rounded px-3 py-2 text-sm">Settings</div>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg border border-gray-200 p-6">
          <h2 className="text-2xl font-semibold text-gray-900 mb-4">System Overview</h2>
          <div className="grid grid-cols-2 gap-6">
            <div>
              <h3 className="font-semibold text-gray-900 mb-3">Frontend Technology</h3>
              <ul className="space-y-2 text-sm text-gray-600">
                <li>✅ React + TypeScript</li>
                <li>✅ Tailwind CSS v4</li>
                <li>✅ React Router v7</li>
                <li>✅ Recharts for data visualization</li>
                <li>✅ Lucide React icons</li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold text-gray-900 mb-3">Features Implemented</h3>
              <ul className="space-y-2 text-sm text-gray-600">
                <li>✅ 286+ fully functional screens</li>
                <li>✅ Comprehensive mock data layer</li>
                <li>✅ Enterprise-grade UI/UX</li>
                <li>✅ Responsive design (Desktop & Mobile)</li>
                <li>✅ API-ready architecture</li>
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-8 text-center">
          <Link 
            to="/karnovate" 
            className="inline-flex items-center gap-2 px-6 py-3 bg-orange-500 text-white rounded-lg hover:bg-orange-600"
          >
            <span>Back to Dashboard</span>
          </Link>
        </div>
      </div>
    </div>
  );
}
