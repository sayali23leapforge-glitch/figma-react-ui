import { Calendar, Users, CheckCircle, AlertCircle, Video } from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "../../components/ui/avatar";

export function InterviewManagement() {
  const upcomingInterviews = [
    {
      date: "15 Jan",
      time: "2:00 PM",
      name: "Alex Rodriguez",
      role: "Senior Frontend Developer",
      round: "Technical Round",
      duration: "45 minutes",
      type: "Video Call",
      interviewer: "John Smith",
      status: "Scheduled",
      statusColor: "bg-blue-100 text-blue-700",
      avatar: "https://i.pravatar.cc/150?img=1",
    },
    {
      date: "15 Jan",
      time: "4:30 PM",
      name: "Emma Thompson",
      role: "Senior Frontend Developer",
      round: "HR Round",
      duration: "30 minutes",
      type: "Video Call",
      interviewer: "Sarah Johnson",
      status: "In Progress",
      statusColor: "bg-green-100 text-green-700",
      avatar: "https://i.pravatar.cc/150?img=5",
    },
    {
      date: "16 Jan",
      time: "10:00 AM",
      name: "Sarah Wilson",
      role: "Senior Frontend Developer",
      round: "Final Round",
      duration: "60 minutes",
      type: "In Person",
      interviewer: "Mike Chen",
      status: "Scheduled",
      statusColor: "bg-blue-100 text-blue-700",
      avatar: "https://i.pravatar.cc/150?img=9",
    },
  ];

  return (
    <div className="p-6">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Interview Management</h1>
          <nav className="flex items-center gap-2 text-sm text-gray-500 mt-2">
            <span>Home</span>
            <span>/</span>
            <span>Recruitment</span>
            <span>/</span>
            <span className="text-gray-900">Interviews</span>
          </nav>
        </div>
        <button className="px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600">
          + Schedule Interview
        </button>
      </div>

      {/* Interview Overview */}
      <div className="grid grid-cols-4 gap-6 mb-8">
        <div className="bg-blue-50 rounded-xl p-6 border border-blue-200">
          <div className="flex items-center justify-between mb-3">
            <div className="w-12 h-12 bg-blue-500 rounded-lg flex items-center justify-center">
              <Calendar className="w-6 h-6 text-white" />
            </div>
            <span className="px-2 py-1 bg-blue-100 text-blue-700 rounded text-xs font-medium">This week</span>
          </div>
          <p className="text-3xl font-bold text-gray-900 mb-1">12</p>
          <p className="text-sm text-gray-600">Scheduled</p>
        </div>

        <div className="bg-green-50 rounded-xl p-6 border border-green-200">
          <div className="flex items-center justify-between mb-3">
            <div className="w-12 h-12 bg-green-500 rounded-lg flex items-center justify-center">
              <CheckCircle className="w-6 h-6 text-white" />
            </div>
            <span className="px-2 py-1 bg-green-100 text-green-700 rounded text-xs font-medium">Awaiting feedback</span>
          </div>
          <p className="text-3xl font-bold text-gray-900 mb-1">7</p>
          <p className="text-sm text-gray-600">Completed</p>
        </div>

        <div className="bg-yellow-50 rounded-xl p-6 border border-yellow-200">
          <div className="flex items-center justify-between mb-3">
            <div className="w-12 h-12 bg-yellow-500 rounded-lg flex items-center justify-center">
              <Users className="w-6 h-6 text-white" />
            </div>
            <span className="px-2 py-1 bg-yellow-100 text-yellow-700 rounded text-xs font-medium">Currently ongoing</span>
          </div>
          <p className="text-3xl font-bold text-gray-900 mb-1">3</p>
          <p className="text-sm text-gray-600">In Progress</p>
        </div>

        <div className="bg-red-50 rounded-xl p-6 border border-red-200">
          <div className="flex items-center justify-between mb-3">
            <div className="w-12 h-12 bg-red-500 rounded-lg flex items-center justify-center">
              <AlertCircle className="w-6 h-6 text-white" />
            </div>
            <span className="px-2 py-1 bg-red-100 text-red-700 rounded text-xs font-medium">Need rescheduling</span>
          </div>
          <p className="text-3xl font-bold text-gray-900 mb-1">2</p>
          <p className="text-sm text-gray-600">Cancelled</p>
        </div>
      </div>

      {/* Upcoming Interviews */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 mb-6">
        <div className="p-6 border-b border-gray-200 flex items-center justify-between">
          <div>
            <h2 className="text-lg font-bold text-gray-900">Upcoming Interviews</h2>
            <p className="text-sm text-gray-600">Scheduled for this week</p>
          </div>
          <div className="flex gap-2">
            <button className="px-3 py-1 bg-blue-500 text-white rounded text-sm">Today</button>
            <button className="px-3 py-1 bg-gray-100 text-gray-700 rounded text-sm hover:bg-gray-200">All Types</button>
          </div>
        </div>

        <div className="p-6">
          <div className="space-y-4">
            {upcomingInterviews.map((interview, i) => (
              <div key={i} className="flex items-start gap-4 p-4 bg-gray-50 rounded-lg border border-gray-200">
                <div className="text-center min-w-[60px]">
                  <p className="text-2xl font-bold text-gray-900">{interview.date.split(' ')[0]}</p>
                  <p className="text-sm text-gray-600">{interview.date.split(' ')[1]}</p>
                  <p className="text-sm text-gray-600 mt-1">{interview.time}</p>
                </div>

                <div className="flex items-start gap-3 flex-1">
                  <Avatar>
                    <AvatarImage src={interview.avatar} />
                    <AvatarFallback>{interview.name[0]}</AvatarFallback>
                  </Avatar>
                  <div className="flex-1">
                    <div className="flex items-start justify-between mb-2">
                      <div>
                        <p className="font-bold text-gray-900">{interview.name}</p>
                        <p className="text-sm text-gray-600">{interview.role}</p>
                      </div>
                      <span className={`px-2 py-1 rounded text-xs font-medium ${interview.statusColor}`}>
                        {interview.status}
                      </span>
                    </div>
                    <div className="flex items-center gap-4 text-sm text-gray-600">
                      <span>{interview.round}</span>
                      <span>•</span>
                      <span>{interview.duration}</span>
                      <span>•</span>
                      <span className="flex items-center gap-1">
                        <Video className="w-4 h-4" />
                        {interview.type}
                      </span>
                    </div>
                    <div className="mt-2 text-sm">
                      <span className="text-gray-600">Interviewer: </span>
                      <span className="font-medium text-gray-900">{interview.interviewer}</span>
                    </div>
                  </div>
                  <div className="flex gap-2">
                    <button className="p-2 bg-blue-500 text-white rounded hover:bg-blue-600">
                      📹
                    </button>
                    <button className="p-2 bg-gray-200 text-gray-700 rounded hover:bg-gray-300">
                      ✏️
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Interview Templates */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200">
        <div className="p-6 border-b border-gray-200">
          <h2 className="text-lg font-bold text-gray-900">Interview Templates</h2>
        </div>
        <div className="p-6">
          <div className="grid grid-cols-3 gap-6">
            <div className="bg-blue-50 border border-blue-200 rounded-lg p-6">
              <div className="flex items-center gap-3 mb-4">
                <span className="text-3xl">💻</span>
                <h3 className="font-bold text-gray-900">Technical Interview</h3>
              </div>
              <ul className="space-y-2 text-sm text-gray-700 mb-4">
                <li>• Coding challenges</li>
                <li>• System design questions</li>
                <li>• Technical problem solving</li>
                <li>• Code review simulation</li>
              </ul>
              <p className="text-xs text-gray-600 mb-3">Duration: 60 mins</p>
              <button className="w-full px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600">
                Use Template
              </button>
            </div>

            <div className="bg-green-50 border border-green-200 rounded-lg p-6">
              <div className="flex items-center gap-3 mb-4">
                <span className="text-3xl">👥</span>
                <h3 className="font-bold text-gray-900">Behavioral Interview</h3>
              </div>
              <ul className="space-y-2 text-sm text-gray-700 mb-4">
                <li>• Cultural fit assessment</li>
                <li>• Past experience review</li>
                <li>• Situational questions</li>
                <li>• Career goals discussion</li>
              </ul>
              <p className="text-xs text-gray-600 mb-3">Duration: 45 mins</p>
              <button className="w-full px-4 py-2 bg-green-500 text-white rounded hover:bg-green-600">
                Use Template
              </button>
            </div>

            <div className="bg-purple-50 border border-purple-200 rounded-lg p-6">
              <div className="flex items-center gap-3 mb-4">
                <span className="text-3xl">🎯</span>
                <h3 className="font-bold text-gray-900">Final Interview</h3>
              </div>
              <ul className="space-y-2 text-sm text-gray-700 mb-4">
                <li>• Executive presentation</li>
                <li>• Salary negotiation</li>
                <li>• Role expectations</li>
                <li>• Next steps discussion</li>
              </ul>
              <p className="text-xs text-gray-600 mb-3">Duration: 30 mins</p>
              <button className="w-full px-4 py-2 bg-purple-500 text-white rounded hover:bg-purple-600">
                Use Template
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
