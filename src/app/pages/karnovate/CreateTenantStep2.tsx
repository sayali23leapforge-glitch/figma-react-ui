import { Link } from "react-router";

export function CreateTenantStep2() {
  return (
    <div className="p-6">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Create New Tenant</h1>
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
        <button className="text-gray-600 hover:text-gray-900">✕ Cancel</button>
      </div>

      {/* Setup Progress */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 mb-6">
        <div className="flex items-center justify-between mb-4">
          <h2 className="font-bold text-gray-900">Setup Progress</h2>
          <span className="text-sm text-gray-600">Step 2 of 4</span>
        </div>

        <div className="flex items-center gap-4">
          {[
            { step: 1, label: "Organization Details", active: false, complete: true },
            { step: 2, label: "Domain Setup", active: true, complete: false },
            { step: 3, label: "Subscription Plan", active: false, complete: false },
            { step: 4, label: "Review & Create", active: false, complete: false },
          ].map((item, i) => (
            <div key={i} className="flex items-center flex-1">
              <div className="flex items-center gap-2">
                <div className={`w-10 h-10 rounded-full flex items-center justify-center font-bold ${item.complete ? "bg-green-500 text-white" : item.active ? "bg-blue-600 text-white" : "bg-gray-200 text-gray-600"}`}>
                  {item.complete ? "✓" : item.step}
                </div>
                <span className={`text-sm font-medium ${item.active ? "text-blue-600" : item.complete ? "text-green-600" : "text-gray-600"}`}>
                  {item.label}
                </span>
              </div>
              {i < 3 && <div className={`flex-1 h-1 mx-4 ${item.complete ? "bg-green-500" : "bg-gray-200"}`}></div>}
            </div>
          ))}
        </div>
      </div>

      {/* Domain Setup Form */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
        <h2 className="text-xl font-bold text-gray-900 mb-2">Domain Setup</h2>
        <p className="text-gray-600 mb-6">Configure custom domain and branding for this tenant.</p>

        <div className="space-y-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Subdomain <span className="text-red-500">*</span>
            </label>
            <div className="flex items-center gap-2">
              <input
                type="text"
                placeholder="your-company"
                className="flex-1 px-4 py-2 border border-gray-300 rounded-lg"
              />
              <span className="text-gray-600">.karnovate.com</span>
              <button className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700">
                Check Availability
              </button>
            </div>
            <p className="text-xs text-gray-500 mt-1">
              This will be the tenant's access URL (e.g., https://your-company.karnovate.com)
            </p>
            <div className="mt-2 flex items-center gap-2 text-sm text-green-600">
              <span>✓</span>
              <span>Domain is available!</span>
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Custom Domain (Optional)
            </label>
            <input
              type="text"
              placeholder="tenant.yourcompany.com"
              className="w-full px-4 py-2 border border-gray-300 rounded-lg"
            />
            <p className="text-xs text-gray-500 mt-1">
              You can configure a custom domain for this tenant. DNS configuration required.
            </p>
          </div>

          <div className="pt-6 border-t border-gray-200">
            <h3 className="font-bold text-gray-900 mb-4">SSL/TLS Configuration</h3>

            <div className="space-y-3">
              <label className="flex items-start gap-3 p-4 border-2 border-blue-500 bg-blue-50 rounded-lg cursor-pointer">
                <input type="radio" name="ssl" defaultChecked className="mt-0.5" />
                <div>
                  <p className="font-medium text-gray-900">Automatic SSL (Recommended)</p>
                  <p className="text-sm text-gray-600">
                    Karnovate will automatically provision and renew SSL certificates
                  </p>
                </div>
              </label>

              <label className="flex items-start gap-3 p-4 border-2 border-gray-200 rounded-lg hover:bg-gray-50 cursor-pointer">
                <input type="radio" name="ssl" className="mt-0.5" />
                <div>
                  <p className="font-medium text-gray-900">Custom SSL Certificate</p>
                  <p className="text-sm text-gray-600">Upload your own SSL certificate and private key</p>
                </div>
              </label>
            </div>
          </div>

          <div className="pt-6 border-t border-gray-200">
            <h3 className="font-bold text-gray-900 mb-4">Tenant Logo & Branding</h3>

            <div className="flex items-start gap-6">
              <div>
                <div className="w-32 h-32 bg-gray-200 rounded-lg flex items-center justify-center text-gray-400 mb-3">
                  🏢
                </div>
                <button className="w-full px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 text-sm font-medium">
                  Upload Logo
                </button>
                <p className="text-xs text-gray-500 mt-2 text-center">PNG, SVG. Max 2MB</p>
              </div>

              <div className="flex-1 space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Brand Color</label>
                  <div className="flex items-center gap-2">
                    <input
                      type="color"
                      defaultValue="#3B82F6"
                      className="w-12 h-12 rounded-lg border border-gray-300"
                    />
                    <input
                      type="text"
                      defaultValue="#3B82F6"
                      className="flex-1 px-4 py-2 border border-gray-300 rounded-lg"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Favicon</label>
                  <input type="file" className="w-full px-4 py-2 border border-gray-300 rounded-lg" />
                  <p className="text-xs text-gray-500 mt-1">16x16 or 32x32 pixels. ICO or PNG</p>
                </div>
              </div>
            </div>
          </div>

          <div className="p-3 bg-gray-50 rounded-lg flex items-start gap-2">
            <span className="text-gray-600">ℹ️</span>
            <div className="text-sm text-gray-700">
              <p className="font-medium mb-1">Branding Configuration</p>
              <p>Logo and brand colors can be updated later in tenant settings</p>
            </div>
          </div>

          <div className="flex justify-between pt-6">
            <Link
              to="/karnovate/create-tenant-step1"
              className="px-6 py-3 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 font-medium flex items-center gap-2"
            >
              <span>←</span>
              Back
            </Link>
            <Link
              to="/karnovate/create-tenant-filled"
              className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 font-medium flex items-center gap-2"
            >
              Continue
              <span>→</span>
            </Link>
          </div>
        </div>
      </div>

      {/* Setup Tips */}
      <div className="mt-6 bg-blue-50 border border-blue-200 rounded-xl p-4">
        <div className="flex items-start gap-3">
          <div className="w-6 h-6 bg-blue-600 rounded-full flex items-center justify-center text-white flex-shrink-0">
            💡
          </div>
          <div>
            <h4 className="font-bold text-blue-900 mb-2">Domain Setup Tips</h4>
            <ul className="text-sm text-blue-900 space-y-1">
              <li>• Choose a short, memorable subdomain that represents your organization</li>
              <li>• For custom domains, you'll need to add DNS records (provided after creation)</li>
              <li>• Automatic SSL is recommended for most use cases - it's secure and maintenance-free</li>
              <li>• Logo and branding will appear in login pages, emails, and the tenant portal</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
