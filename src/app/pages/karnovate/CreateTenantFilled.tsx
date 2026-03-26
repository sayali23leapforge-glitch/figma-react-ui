import { Link } from "react-router";

export function CreateTenantFilled() {
  return (
    <div className="p-6">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Create Tenant</h1>
          <nav className="flex items-center gap-2 text-sm text-gray-500 mt-1">
            <Link to="/karnovate" className="text-blue-600 hover:underline">Home</Link>
            <span>/</span>
            <Link to="/karnovate" className="text-blue-600 hover:underline">IAM</Link>
            <span>/</span>
            <Link to="/karnovate/tenants" className="text-blue-600 hover:underline">Tenants</Link>
            <span>/</span>
            <span className="text-gray-900">Create</span>
          </nav>
        </div>
        <Link to="/karnovate/tenants" className="text-gray-600 hover:text-gray-900">← Back</Link>
      </div>

      <div className="max-w-4xl mx-auto">
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-8">
          <h2 className="text-xl font-bold text-gray-900 mb-2">Create New Tenant</h2>
          <p className="text-gray-600 mb-8">Set up a new tenant with basic information and configuration settings.</p>

          <div className="grid grid-cols-2 gap-x-12 gap-y-6">
            {/* Basic Information */}
            <div className="col-span-2">
              <h3 className="font-bold text-gray-900 mb-4">Basic Information</h3>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Tenant Name <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                defaultValue="Acme Corporation"
                className="w-full px-4 py-2 border border-gray-300 rounded-lg"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Subscription Plan <span className="text-red-500">*</span>
              </label>
              <select className="w-full px-4 py-2 border border-gray-300 rounded-lg" defaultValue="professional">
                <option>Select a plan</option>
                <option>Free - $0/month</option>
                <option>Starter - $99/month</option>
                <option value="professional">Professional - $1,290/month</option>
                <option>Enterprise - Custom</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Subdomain <span className="text-red-500">*</span>
              </label>
              <div className="flex items-center gap-2">
                <input
                  type="text"
                  defaultValue="acme-corp"
                  className="flex-1 px-4 py-2 border border-gray-300 rounded-lg"
                />
                <span className="text-gray-600">.karnovate.com</span>
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">User Limit</label>
              <input
                type="number"
                defaultValue="250"
                className="w-full px-4 py-2 border border-gray-300 rounded-lg"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Contact Email <span className="text-red-500">*</span>
              </label>
              <input
                type="email"
                defaultValue="admin@acmecorp.com"
                className="w-full px-4 py-2 border border-gray-300 rounded-lg"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Time Zone</label>
              <select className="w-full px-4 py-2 border border-gray-300 rounded-lg" defaultValue="est">
                <option>UTC (Coordinated Universal Time)</option>
                <option value="est">EST (Eastern Standard Time)</option>
                <option>PST (Pacific Standard Time)</option>
                <option>GMT (Greenwich Mean Time)</option>
              </select>
            </div>

            <div className="col-span-2">
              <label className="block text-sm font-medium text-gray-700 mb-2">Description</label>
              <textarea
                rows={3}
                defaultValue="Leading provider of enterprise solutions for global manufacturing and supply chain management."
                className="w-full px-4 py-2 border border-gray-300 rounded-lg"
              />
            </div>

            {/* Configuration */}
            <div className="col-span-2 pt-6 border-t border-gray-200">
              <h3 className="font-bold text-gray-900 mb-4">Configuration</h3>
            </div>

            <div className="col-span-2">
              <label className="block text-sm font-medium text-gray-700 mb-3">Features</label>
              <div className="space-y-3">
                <label className="flex items-center gap-3">
                  <input type="checkbox" defaultChecked className="w-5 h-5 text-blue-600 rounded" />
                  <div>
                    <p className="font-medium text-gray-900">Multi-factor Authentication</p>
                  </div>
                </label>
                <label className="flex items-center gap-3">
                  <input type="checkbox" defaultChecked className="w-5 h-5 text-blue-600 rounded" />
                  <div>
                    <p className="font-medium text-gray-900">Single Sign-On (SSO)</p>
                  </div>
                </label>
                <label className="flex items-center gap-3">
                  <input type="checkbox" defaultChecked className="w-5 h-5 text-blue-600 rounded" />
                  <div>
                    <p className="font-medium text-gray-900">Advanced Analytics</p>
                  </div>
                </label>
                <label className="flex items-center gap-3">
                  <input type="checkbox" defaultChecked className="w-5 h-5 text-blue-600 rounded" />
                  <div>
                    <p className="font-medium text-gray-900">Custom Branding</p>
                  </div>
                </label>
              </div>
            </div>

            {/* Admin User Setup */}
            <div className="col-span-2 pt-6 border-t border-gray-200">
              <h3 className="font-bold text-gray-900 mb-4">Admin User Setup</h3>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Admin First Name <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                defaultValue="Sarah"
                className="w-full px-4 py-2 border border-gray-300 rounded-lg"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Admin Last Name <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                defaultValue="Johnson"
                className="w-full px-4 py-2 border border-gray-300 rounded-lg"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Admin Email <span className="text-red-500">*</span>
              </label>
              <input
                type="email"
                defaultValue="sarah.johnson@acmecorp.com"
                className="w-full px-4 py-2 border border-gray-300 rounded-lg"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Admin Phone</label>
              <input
                type="tel"
                defaultValue="+1 (555) 987-6543"
                className="w-full px-4 py-2 border border-gray-300 rounded-lg"
              />
            </div>

            {/* Summary */}
            <div className="col-span-2 pt-6 border-t border-gray-200">
              <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                <div className="flex items-start gap-3 mb-4">
                  <div className="w-6 h-6 bg-blue-600 rounded-full flex items-center justify-center text-white flex-shrink-0">
                    ℹ️
                  </div>
                  <h3 className="font-bold text-blue-900">Summary</h3>
                </div>

                <div className="grid grid-cols-4 gap-4 mb-4">
                  <div>
                    <p className="text-sm text-blue-900">Setup Fee:</p>
                    <p className="text-xl font-bold text-gray-900">$0</p>
                  </div>
                  <div>
                    <p className="text-sm text-blue-900">User Limit:</p>
                    <p className="text-xl font-bold text-gray-900">250 users</p>
                  </div>
                  <div>
                    <p className="text-sm text-blue-900">Monthly Cost:</p>
                    <p className="text-xl font-bold text-blue-600">$1,290</p>
                  </div>
                  <div>
                    <p className="text-sm text-blue-900">Billing Cycle:</p>
                    <p className="text-xl font-bold text-gray-900">Monthly</p>
                  </div>
                </div>

                <div className="pt-4 border-t border-blue-200">
                  <div className="flex items-center justify-between">
                    <p className="font-bold text-blue-900">Total First Month:</p>
                    <p className="text-3xl font-bold text-blue-600">$1,290</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="flex justify-end gap-3 mt-8">
            <button className="px-6 py-3 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 font-medium">
              Save as Draft
            </button>
            <button className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 font-medium flex items-center gap-2">
              + Create Tenant
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
