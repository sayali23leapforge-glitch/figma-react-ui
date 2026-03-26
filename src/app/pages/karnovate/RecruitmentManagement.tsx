import { Users } from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "../../components/ui/avatar";

export function RecruitmentManagement() {
  const pipelineData = [
    { stage: "Applications", icon: "📋", count: 142, color: "bg-blue-100" },
    { stage: "Screening", icon: "✓", count: 89, color: "bg-green-100" },
    { stage: "Interview", icon: "💬", count: 34, color: "bg-purple-100" },
    { stage: "Offer", icon: "📄", count: 18, color: "bg-orange-100" },
  ];

  const recruiters = [
    { name: "Sarah Johnson", hires: 23, avatar: "https://i.pravatar.cc/150?img=5" },
    { name: "Mike Davis", hires: 19, avatar: "https://i.pravatar.cc/150?img=7" },
    { name: "Lisa Wang", hires: 17, avatar: "https://i.pravatar.cc/150?img=9" },
  ];

  const candidates = [
    { name: "Emily Carter", role: "UI/UX Designer", position: "Senior Designer", dept: "Design", applied: "2 days ago", status: "Interview", statusBadge: "bg-blue-100 text-blue-700", recruiter: "Sarah Johnson", action: "Review", avatar: "https://i.pravatar.cc/150?img=5" },
    { name: "James Wilson", role: "Full Stack Developer", position: "React Developer", dept: "Engineering", applied: "1 day ago", status: "Screening", statusBadge: "bg-green-100 text-green-700", recruiter: "Mike Davis", action: "Review", avatar: "https://i.pravatar.cc/150?img=7" },
    { name: "Maria Garcia", role: "Marketing Specialist", position: "Content Manager", dept: "Marketing", applied: "3 days ago", status: "Applied", statusBadge: "bg-yellow-100 text-yellow-700", recruiter: "Lisa Wang", action: "Review", avatar: "https://i.pravatar.cc/150?img=9" },
  ];

  return (
    <div className="p-6">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Recruitment Management</h1>
          <nav className="flex items-center gap-2 text-sm text-gray-500 mt-1">
            <span className="text-blue-600">Home</span>
            <span>/</span>
            <span className="text-blue-600">HRM</span>
            <span>/</span>
            <span className="text-gray-900">Recruitment</span>
          </nav>
        </div>
        <button className="px-4 py-2 bg-orange-500 text-white rounded-lg hover:bg-orange-600">+ New Job Post</button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-4 gap-6 mb-8">
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <div className="flex items-center justify-between mb-2">
            <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center text-2xl">📋</div>
            <span className="px-2 py-1 bg-blue-100 text-blue-700 rounded text-xs">Active</span>
          </div>
          <p className="text-3xl font-bold text-gray-900">24</p>
          <p className="text-sm text-gray-600">Open Positions</p>
        </div>
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <div className="flex items-center justify-between mb-2">
            <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center text-2xl">👥</div>
            <span className="px-2 py-1 bg-green-100 text-green-700 rounded text-xs">New</span>
          </div>
          <p className="text-3xl font-bold text-gray-900">142</p>
          <p className="text-sm text-gray-600">Applications</p>
        </div>
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <div className="flex items-center justify-between mb-2">
            <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center text-2xl">📅</div>
            <span className="px-2 py-1 bg-purple-100 text-purple-700 rounded text-xs">Today</span>
          </div>
          <p className="text-3xl font-bold text-gray-900">8</p>
          <p className="text-sm text-gray-600">Interviews</p>
        </div>
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <div className="flex items-center justify-between mb-2">
            <div className="w-12 h-12 bg-orange-100 rounded-lg flex items-center justify-center text-2xl">✅</div>
            <span className="px-2 py-1 bg-orange-100 text-orange-700 rounded text-xs">Month</span>
          </div>
          <p className="text-3xl font-bold text-gray-900">12</p>
          <p className="text-sm text-gray-600">New Hires</p>
        </div>
      </div>

      <div className="grid grid-cols-3 gap-6 mb-6">
        {/* Pipeline */}
        <div className="col-span-2 bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-lg font-bold text-gray-900">Recruitment Pipeline</h2>
            <div className="flex gap-2">
              <button className="px-3 py-1 bg-blue-500 text-white rounded text-sm">Q1</button>
              <button className="px-3 py-1 text-gray-700 hover:bg-gray-100 rounded text-sm">Q2</button>
              <button className="px-3 py-1 text-gray-700 hover:bg-gray-100 rounded text-sm">Q3</button>
            </div>
          </div>

          <div className="grid grid-cols-4 gap-4">
            {pipelineData.map((stage, i) => (
              <div key={i} className={`${stage.color} rounded-lg p-4 text-center`}>
                <div className="text-3xl mb-2">{stage.icon}</div>
                <p className="font-bold text-gray-900">{stage.stage}</p>
                <p className="text-3xl font-bold text-gray-900 my-2">{stage.count}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Top Recruiters */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <h3 className="font-bold text-gray-900 mb-6">Top Recruiters</h3>
          <div className="space-y-4">
            {recruiters.map((recruiter, i) => (
              <div key={i} className="flex items-center gap-3">
                <Avatar>
                  <AvatarImage src={recruiter.avatar} />
                  <AvatarFallback>{recruiter.name[0]}</AvatarFallback>
                </Avatar>
                <div className="flex-1">
                  <p className="font-medium text-gray-900 text-sm">{recruiter.name}</p>
                  <p className="text-xs text-gray-600">Senior Recruiter</p>
                </div>
                <div className="text-right">
                  <p className="font-bold text-gray-900">{recruiter.hires}</p>
                  <p className="text-xs text-gray-600">Hires</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Recent Applications Table */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200">
        <div className="p-6 border-b border-gray-200 flex items-center justify-between">
          <h2 className="text-lg font-bold text-gray-900">Recent Applications</h2>
          <div className="flex gap-2">
            <button className="px-3 py-1 border border-gray-300 rounded text-sm hover:bg-gray-50">🔍 Filter</button>
            <button className="px-3 py-1 border border-gray-300 rounded text-sm hover:bg-gray-50">📤 Export</button>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50 border-b border-gray-200">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Candidate</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Position</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Department</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Applied</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Status</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Recruiter</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {candidates.map((candidate, i) => (
                <tr key={i} className="hover:bg-gray-50">
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <Avatar>
                        <AvatarImage src={candidate.avatar} />
                        <AvatarFallback>{candidate.name[0]}</AvatarFallback>
                      </Avatar>
                      <div>
                        <p className="font-medium text-gray-900">{candidate.name}</p>
                        <p className="text-sm text-gray-500">{candidate.role}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <span className="px-2 py-1 bg-blue-100 text-blue-700 rounded text-xs">{candidate.dept}</span>
                  </td>
                  <td className="px-6 py-4 text-gray-900">{candidate.position}</td>
                  <td className="px-6 py-4 text-gray-900">{candidate.applied}</td>
                  <td className="px-6 py-4">
                    <span className={`px-3 py-1 rounded text-xs font-medium ${candidate.statusBadge}`}>{candidate.status}</span>
                  </td>
                  <td className="px-6 py-4 text-gray-900">{candidate.recruiter}</td>
                  <td className="px-6 py-4">
                    <button className="text-blue-600 hover:underline text-sm">{candidate.action}</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
