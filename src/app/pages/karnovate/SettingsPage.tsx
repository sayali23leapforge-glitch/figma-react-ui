export function SettingsPage() {
  return (
    <div className="p-6">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Settings</h1>
          <nav className="flex items-center gap-2 text-sm text-gray-500 mt-1">
            <span className="text-blue-600">Home</span> / <span className="text-blue-600">HRM</span> / <span className="text-gray-900">Settings</span>
          </nav>
        </div>
        <button className="px-4 py-2 bg-orange-500 text-white rounded-lg hover:bg-orange-600">💾 Save Changes</button>
      </div>

      <div className="grid grid-cols-4 gap-6">
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-4">
          <h3 className="font-bold text-gray-900 mb-4">Settings Menu</h3>
          <nav className="space-y-1">
            {[
              { icon: "👤", label: "Profile", active: true },
              { icon: "🔒", label: "Account Security", active: false },
              { icon: "🔔", label: "Notifications", active: false },
              { icon: "🎨", label: "Privacy", active: false },
              { icon: "⚙️", label: "Preferences", active: false },
              { icon: "🔗", label: "Integrations", active: false },
              { icon: "💳", label: "Billing", active: false },
            ].map((item) => (
              <button key={item.label} className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg text-left ${item.active ? "bg-blue-50 text-blue-600" : "text-gray-700 hover:bg-gray-50"}`}>
                <span className="text-lg">{item.icon}</span>
                <span className="font-medium">{item.label}</span>
              </button>
            ))}
          </nav>
        </div>

        <div className="col-span-3 bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <div className="mb-6">
            <div className="flex items-center gap-2 mb-2">
              <span className="px-2 py-1 bg-green-100 text-green-700 rounded text-xs font-medium">Verified</span>
            </div>
            <h2 className="text-xl font-bold text-gray-900 mb-4">Profile Information</h2>

            <div className="flex items-center gap-4 mb-6">
              <div className="w-20 h-20 bg-gray-200 rounded-lg overflow-hidden">
                <img src="https://i.pravatar.cc/150?img=7" alt="Michael Chen" className="w-full h-full object-cover" />
              </div>
              <div>
                <h3 className="font-bold text-gray-900">Michael Chen</h3>
                <p className="text-sm text-gray-600">HR Manager • Human Resources Department</p>
                <div className="flex gap-2 mt-2">
                  <span className="px-2 py-1 bg-blue-100 text-blue-700 rounded text-xs">Admin</span>
                  <span className="px-2 py-1 bg-green-100 text-green-700 rounded text-xs">Full Access</span>
                  <span className="px-2 py-1 bg-purple-100 text-purple-700 rounded text-xs">Active</span>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-6 mb-6">
              <div><label className="block text-sm font-medium text-gray-700 mb-2">First Name</label><input type="text" defaultValue="Michael" className="w-full px-4 py-2 border border-gray-300 rounded-lg" /></div>
              <div><label className="block text-sm font-medium text-gray-700 mb-2">Last Name</label><input type="text" defaultValue="Chen" className="w-full px-4 py-2 border border-gray-300 rounded-lg" /></div>
              <div><label className="block text-sm font-medium text-gray-700 mb-2">Email Address</label><input type="email" defaultValue="michael.chen@karnovate.com" className="w-full px-4 py-2 border border-gray-300 rounded-lg" /></div>
              <div><label className="block text-sm font-medium text-gray-700 mb-2">Phone Number</label><input type="tel" defaultValue="+1 (555) 123-4567" className="w-full px-4 py-2 border border-gray-300 rounded-lg" /></div>
              <div><label className="block text-sm font-medium text-gray-700 mb-2">Job Title</label><input type="text" defaultValue="HR Manager" className="w-full px-4 py-2 border border-gray-300 rounded-lg" /></div>
              <div><label className="block text-sm font-medium text-gray-700 mb-2">Department</label><input type="text" defaultValue="Human Resources" className="w-full px-4 py-2 border border-gray-300 rounded-lg" /></div>
            </div>

            <div className="mb-6"><label className="block text-sm font-medium text-gray-700 mb-2">Bio</label><textarea rows={3} defaultValue="Experienced HR professional with 10+ years in talent management and organizational development." className="w-full px-4 py-2 border border-gray-300 rounded-lg" /></div>

            <h3 className="font-bold text-gray-900 mb-4">Account Security</h3>
            <div className="space-y-4 mb-6">
              <div className="flex items-center justify-between p-4 bg-green-50 border border-green-200 rounded-lg">
                <div className="flex items-center gap-3"><div className="w-10 h-10 bg-green-500 rounded-full flex items-center justify-center text-white">✓</div><div><p className="font-medium text-gray-900">Two-Factor Authentication</p><p className="text-sm text-gray-600">Enabled via SMS</p></div></div>
                <button className="text-blue-600 hover:underline text-sm">Manage</button>
              </div>
              <div className="flex items-center justify-between p-4 bg-gray-50 border border-gray-200 rounded-lg">
                <div className="flex items-center gap-3"><div className="w-10 h-10 bg-gray-300 rounded-full flex items-center justify-center text-gray-600">🔑</div><div><p className="font-medium text-gray-900">Password</p><p className="text-sm text-gray-600">Last changed 45 days ago</p></div></div>
                <button className="text-blue-600 hover:underline text-sm">Change</button>
              </div>
            </div>

            <h3 className="font-bold text-gray-900 mb-4">Notification Preferences</h3>
            <div className="space-y-3">
              {[
                { label: "Email Notifications", desc: "Receive updates via email", checked: true },
                { label: "Push Notifications", desc: "Receive push notifications on your devices", checked: true },
                { label: "SMS Notifications", desc: "Receive text messages for important updates", checked: false },
                { label: "Weekly Reports", desc: "Get weekly summary reports", checked: true },
              ].map((item) => (
                <div key={item.label} className="flex items-center justify-between p-3 border border-gray-200 rounded-lg">
                  <div><p className="font-medium text-gray-900">{item.label}</p><p className="text-sm text-gray-600">{item.desc}</p></div>
                  <label className="relative inline-flex items-center cursor-pointer">
                    <input type="checkbox" className="sr-only peer" defaultChecked={item.checked} />
                    <div className="w-11 h-6 bg-gray-200 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
                  </label>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
