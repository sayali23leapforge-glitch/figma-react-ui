import { Briefcase, Users, Calendar, Clipboard } from "lucide-react";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from "recharts";
import { Avatar, AvatarFallback, AvatarImage } from "../../components/ui/avatar";

export function RecruitmentDashboard() {
  const pipeline = [
    { stage: "Applications", count: 142, color: "#3b82f6" },
    { stage: "Screening", count: 89, color: "#8b5cf6" },
    { stage: "Interview", count: 34, color: "#f59e0b" },
    { stage: "Offer", count: 18, color: "#10b981" },
  ];

  const hiringByDept = [
    { name: "Design", value: 64.8, color: "#3b82f6" },
    { name: "Marketing", value: 19.7, color: "#f59e0b" },
    { name: "Engineering", value: 11.5, color: "#8b5cf6" },
    { name: "Sales", value: 3.8, color: "#10b981" },
  ];

  const recentApps = [
    { name: "Sarah Johnson", role: "Senior Software Engineer", time: "2 hours ago", status: "New", statusBadge: "bg-blue-100 text-blue-700", avatar: "https://i.pravatar.cc/150?img=5" },
    { name: "Michael Chen", role: "Product Manager", time: "6 hours ago", status: "Reviewing", statusBadge: "bg-yellow-100 text-yellow-700", avatar: "https://i.pravatar.cc/150?img=7" },
    { name: "Emily Davis", role: "UX Designer", time: "1 day ago", status: "Interview", statusBadge: "bg-green-100 text-green-700", avatar: "https://i.pravatar.cc/150?img=9" },
    { name: "David Wilson", role: "Sales Representative", time: "1 day ago", status: "New", statusBadge: "bg-blue-100 text-blue-700", avatar: "https://i.pravatar.cc/150?img=11" },
  ];

  return (
    <div className="p-6">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Recruitment Dashboard</h1>
          <nav className="flex items-center gap-2 text-sm text-gray-500 mt-1">
            <span className="text-blue-600">Home</span>
            <span>/</span>
            <span className="text-blue-600">HRM</span>
            <span>/</span>
            <span className="text-gray-900">Recruitment</span>
          </nav>
        </div>
        <button className="px-4 py-2 bg-orange-500 text-white rounded-lg hover:bg-orange-600">+ Post New Job</button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-4 gap-6 mb-8">
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <div className="flex items-center justify-between mb-2">
            <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center"><Briefcase className="w-6 h-6 text-blue-600" /></div>
            <span className="px-2 py-1 bg-green-100 text-green-700 rounded text-xs">+5</span>
          </div>
          <p className="text-3xl font-bold text-gray-900">18</p>
          <p className="text-sm text-gray-600">Open Positions</p>
        </div>
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <div className="flex items-center justify-between mb-2">
            <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center"><Users className="w-6 h-6 text-green-600" /></div>
            <span className="px-2 py-1 bg-green-100 text-green-700 rounded text-xs">+32</span>
          </div>
          <p className="text-3xl font-bold text-gray-900">142</p>
          <p className="text-sm text-gray-600">Total Applications</p>
        </div>
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <div className="flex items-center justify-between mb-2">
            <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center"><Calendar className="w-6 h-6 text-purple-600" /></div>
          </div>
          <p className="text-3xl font-bold text-gray-900">24</p>
          <p className="text-sm text-gray-600">Interviews Scheduled</p>
        </div>
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <div className="flex items-center justify-between mb-2">
            <div className="w-12 h-12 bg-orange-100 rounded-lg flex items-center justify-center"><Clipboard className="w-6 h-6 text-orange-600" /></div>
            <span className="px-2 py-1 bg-green-100 text-green-700 rounded text-xs">+3</span>
          </div>
          <p className="text-3xl font-bold text-gray-900">7</p>
          <p className="text-sm text-gray-600">Offers Extended</p>
        </div>
      </div>

      <div className="grid grid-cols-3 gap-6 mb-6">
        {/* Pipeline */}
        <div className="col-span-2 bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <h2 className="text-lg font-bold text-gray-900 mb-6">Application Pipeline</h2>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={pipeline}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
              <XAxis dataKey="stage" stroke="#666" style={{ fontSize: "12px" }} />
              <YAxis stroke="#666" style={{ fontSize: "12px" }} />
              <Tooltip />
              <Bar dataKey="count" fill="#6366f1" radius={[8, 8, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Hiring by Department */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <h2 className="text-lg font-bold text-gray-900 mb-6">Hiring by Department</h2>
          <ResponsiveContainer width="100%" height={250}>
            <PieChart>
              <Pie data={hiringByDept} cx="50%" cy="50%" labelLine={false} label={(entry) => `${entry.value}%`} outerRadius={90} dataKey="value">
                {hiringByDept.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="grid grid-cols-3 gap-6">
        {/* Open Positions */}
        <div className="col-span-2 bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-bold text-gray-900">Open Positions</h3>
            <button className="text-sm text-blue-600 hover:underline">View All</button>
          </div>
          <div className="space-y-3">
            {[
              { title: "Senior Software Engineer", dept: "Engineering • Full-time", apps: "10 applications", posted: "Posted 3 days ago", status: "Active", badge: "bg-green-100 text-green-700" },
              { title: "Product Manager", dept: "Product • Full-time", apps: "32 applications", posted: "Posted 1 week ago", status: "Active", badge: "bg-green-100 text-green-700" },
              { title: "UX Designer", dept: "Design • Full-time", apps: "31 applications", posted: "Posted 2 weeks ago", status: "Reviewing", badge: "bg-yellow-100 text-yellow-700" },
              { title: "Sales Representative", dept: "Sales • Full-time", apps: "16 applications", posted: "Posted 5 days ago", status: "Active", badge: "bg-green-100 text-green-700" },
            ].map((pos, i) => (
              <div key={i} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                <div className="flex-1">
                  <h4 className="font-bold text-gray-900">{pos.title}</h4>
                  <p className="text-sm text-gray-600">{pos.dept} • {pos.apps}</p>
                  <p className="text-xs text-gray-500">{pos.posted}</p>
                </div>
                <span className={`px-2 py-1 rounded text-xs font-medium ${pos.badge}`}>{pos.status}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Recent Applications */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-bold text-gray-900">Recent Applications</h3>
            <button className="text-sm text-blue-600 hover:underline">View All</button>
          </div>
          <div className="space-y-3">
            {recentApps.map((app, i) => (
              <div key={i} className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg">
                <Avatar>
                  <AvatarImage src={app.avatar} />
                  <AvatarFallback>{app.name[0]}</AvatarFallback>
                </Avatar>
                <div className="flex-1">
                  <p className="font-medium text-gray-900 text-sm">{app.name}</p>
                  <p className="text-xs text-gray-600">{app.role} • {app.time}</p>
                </div>
                <span className={`px-2 py-1 rounded text-xs font-medium ${app.statusBadge}`}>{app.status}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
