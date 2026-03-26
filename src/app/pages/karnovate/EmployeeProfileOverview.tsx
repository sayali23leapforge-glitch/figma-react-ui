export function EmployeeProfileOverview() {
  return (
    <div className="p-6">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Employee Profile</h1>
          <nav className="flex items-center gap-2 text-sm text-gray-500 mt-1">
            <span className="text-blue-600">Home</span> / <span className="text-blue-600">Employee Directory</span> / <span className="text-gray-900">John Smith</span>
          </nav>
        </div>
        <button className="px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600">✏️ Edit Profile</button>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
        <div className="flex items-center gap-4 mb-6">
          <div className="w-20 h-20 bg-gray-200 rounded-lg overflow-hidden">
            <img src="https://i.pravatar.cc/150?img=7" alt="John Smith" className="w-full h-full object-cover" />
          </div>
          <div>
            <h2 className="text-xl font-bold text-gray-900">John Smith</h2>
            <p className="text-gray-600">Senior Software Engineer</p>
            <p className="text-sm text-gray-500">Engineering Department</p>
            <div className="flex items-center gap-4 mt-2 text-sm text-gray-600">
              <span>✉️ john.smith@karnovate.com</span>
              <span>📱 +1 (555) 123-4567</span>
              <span>📍 San Francisco, CA</span>
              <span>Joined: Jan 15, 2022</span>
            </div>
          </div>
          <div className="ml-auto">
            <span className="px-3 py-1 bg-green-100 text-green-700 rounded font-medium">Active</span>
          </div>
        </div>

        <div className="border-b border-gray-200 mb-6">
          <nav className="flex gap-6">
            {["Overview", "Personal Info", "Employment", "Performance", "Documents", "Activity Log"].map((tab) => (
              <button key={tab} className={`pb-3 text-sm font-medium border-b-2 ${tab === "Overview" ? "border-blue-500 text-blue-600" : "border-transparent text-gray-500 hover:text-gray-700"}`}>
                {tab}
              </button>
            ))}
          </nav>
        </div>

        <div className="grid grid-cols-4 gap-6 mb-6">
          <div className="bg-blue-50 rounded-lg p-4 text-center">
            <p className="text-3xl font-bold text-blue-600">2.5</p>
            <p className="text-sm text-gray-600">Years</p>
          </div>
          <div className="bg-green-50 rounded-lg p-4 text-center">
            <p className="text-3xl font-bold text-green-600">15</p>
            <p className="text-sm text-gray-600">Projects</p>
          </div>
          <div className="bg-purple-50 rounded-lg p-4 text-center">
            <p className="text-3xl font-bold text-purple-600">4.8</p>
            <p className="text-sm text-gray-600">Rating</p>
          </div>
          <div className="bg-orange-50 rounded-lg p-4 text-center">
            <p className="text-3xl font-bold text-orange-600">5</p>
            <p className="text-sm text-gray-600">Team Size</p>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-6">
          <div>
            <h3 className="font-bold text-gray-900 mb-4">Recent Activity</h3>
            <div className="space-y-3">
              <div className="flex items-center gap-3"><span className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center">✓</span><div><p className="text-sm font-medium text-gray-900">Completed quarterly review</p><p className="text-xs text-gray-500">2 hours ago</p></div></div>
              <div className="flex items-center gap-3"><span className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center">📄</span><div><p className="text-sm font-medium text-gray-900">Submitted expense report</p><p className="text-xs text-gray-500">1 day ago</p></div></div>
              <div className="flex items-center gap-3"><span className="w-8 h-8 bg-purple-100 rounded-full flex items-center justify-center">🏖️</span><div><p className="text-sm font-medium text-gray-900">Requested time off for vacation</p><p className="text-xs text-gray-500">3 days ago</p></div></div>
            </div>
          </div>

          <div>
            <h3 className="font-bold text-gray-900 mb-4">Skills</h3>
            <div className="flex flex-wrap gap-2">
              {["JavaScript", "React", "Node.js", "Python", "AWS", "Docker"].map((skill) => (
                <span key={skill} className="px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-xs font-medium">{skill}</span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
