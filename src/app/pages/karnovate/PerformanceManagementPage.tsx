import { Star, CheckCircle, Clock, Award, Filter, Download } from "lucide-react";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";
import { Avatar, AvatarFallback, AvatarImage } from "../../components/ui/avatar";

export function PerformanceManagementPage() {
  const performanceTrends = [
    { month: "Jan", overall: 3.9, topPerformers: 4.0 },
    { month: "Feb", overall: 4.0, topPerformers: 4.2 },
    { month: "Mar", overall: 4.2, topPerformers: 4.3 },
    { month: "Apr", overall: 4.3, topPerformers: 4.5 },
    { month: "May", overall: 4.2, topPerformers: 4.4 },
    { month: "Jun", overall: 4.3, topPerformers: 4.5 },
  ];

  const ratingDistribution = [
    { stars: 5, percentage: 42, color: "bg-green-500" },
    { stars: 4, percentage: 35, color: "bg-blue-500" },
    { stars: 3, percentage: 18, color: "bg-yellow-500" },
    { stars: 2, percentage: 4, color: "bg-orange-500" },
    { stars: 1, percentage: 1, color: "bg-red-500" },
  ];

  const topPerformers = [
    { name: "Sarah Mitchell", role: "Design Lead", rating: "4.9", avatar: "https://i.pravatar.cc/150?img=5" },
    { name: "David Park", role: "Senior Developer", rating: "4.8", avatar: "https://i.pravatar.cc/150?img=11" },
    { name: "Anna Thompson", role: "Marketing Manager", rating: "4.7", avatar: "https://i.pravatar.cc/150?img=9" },
  ];

  const performanceReviews = [
    {
      name: "Sarah Mitchell",
      role: "Design Lead",
      avatar: "https://i.pravatar.cc/150?img=5",
      department: "Design",
      reviewer: "Michael Chen",
      period: "Q2 2024",
      rating: "4.9",
      status: "Completed",
      statusBadge: "bg-green-100 text-green-700",
    },
    {
      name: "James Rodriguez",
      role: "Software Engineer",
      avatar: "https://i.pravatar.cc/150?img=7",
      department: "Engineering",
      reviewer: "Michael Chen",
      period: "Q2 2024",
      rating: "4.3",
      status: "Completed",
      statusBadge: "bg-green-100 text-green-700",
    },
    {
      name: "David Park",
      role: "Senior Developer",
      avatar: "https://i.pravatar.cc/150?img=11",
      department: "Engineering",
      reviewer: "Michael Chen",
      period: "Q2 2024",
      rating: "4.8",
      status: "Completed",
      statusBadge: "bg-green-100 text-green-700",
    },
    {
      name: "Robert Wilson",
      role: "Product Manager",
      avatar: "https://i.pravatar.cc/150?img=12",
      department: "Product",
      reviewer: "Michael Chen",
      period: "Q2 2024",
      rating: "4.1",
      status: "In Review",
      statusBadge: "bg-yellow-100 text-yellow-700",
    },
    {
      name: "Anna Thompson",
      role: "Marketing Manager",
      avatar: "https://i.pravatar.cc/150?img=9",
      department: "Marketing",
      reviewer: "Michael Chen",
      period: "Q2 2024",
      rating: "4.7",
      status: "Completed",
      statusBadge: "bg-green-100 text-green-700",
    },
  ];

  return (
    <div className="p-6">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Performance Management</h1>
          <nav className="flex items-center gap-2 text-sm text-gray-500 mt-2">
            <span className="text-blue-600">Home</span>
            <span>/</span>
            <span className="text-blue-600">HRM</span>
            <span>/</span>
            <span className="text-gray-900">Performance Management</span>
          </nav>
        </div>
        <div className="flex items-center gap-3">
          <button className="w-10 h-10 bg-red-100 rounded-full flex items-center justify-center relative">
            <span className="text-lg">🔔</span>
            <span className="absolute top-0 right-0 w-5 h-5 bg-red-500 text-white text-xs rounded-full flex items-center justify-center">1</span>
          </button>
          <button className="px-4 py-2 bg-orange-500 text-white rounded-lg hover:bg-orange-600">+ New Review</button>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-4 gap-6 mb-8">
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <div className="flex items-center justify-between mb-3">
            <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
              <Star className="w-6 h-6 text-blue-600" />
            </div>
            <span className="px-2 py-1 bg-blue-100 text-blue-700 rounded text-xs font-medium">Average</span>
          </div>
          <p className="text-3xl font-bold text-gray-900 mb-1">4.2</p>
          <p className="text-sm text-gray-600">Overall Rating</p>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <div className="flex items-center justify-between mb-3">
            <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
              <CheckCircle className="w-6 h-6 text-green-600" />
            </div>
            <span className="px-2 py-1 bg-green-100 text-green-700 rounded text-xs font-medium">Completed</span>
          </div>
          <p className="text-3xl font-bold text-gray-900 mb-1">189</p>
          <p className="text-sm text-gray-600">Reviews Done</p>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <div className="flex items-center justify-between mb-3">
            <div className="w-12 h-12 bg-yellow-100 rounded-lg flex items-center justify-center">
              <Clock className="w-6 h-6 text-yellow-600" />
            </div>
            <span className="px-2 py-1 bg-yellow-100 text-yellow-700 rounded text-xs font-medium">Pending</span>
          </div>
          <p className="text-3xl font-bold text-gray-900 mb-1">32</p>
          <p className="text-sm text-gray-600">Awaiting Review</p>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <div className="flex items-center justify-between mb-3">
            <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center">
              <Award className="w-6 h-6 text-purple-600" />
            </div>
            <span className="px-2 py-1 bg-purple-100 text-purple-700 rounded text-xs font-medium">Top</span>
          </div>
          <p className="text-3xl font-bold text-gray-900 mb-1">47</p>
          <p className="text-sm text-gray-600">High Performers</p>
        </div>
      </div>

      <div className="grid grid-cols-3 gap-6 mb-6">
        {/* Performance Trends */}
        <div className="col-span-2 bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-lg font-bold text-gray-900">Performance Trends</h2>
            <div className="flex gap-2">
              <button className="px-3 py-1 text-sm text-gray-700 hover:bg-gray-100 rounded">Q1</button>
              <button className="px-3 py-1 text-sm bg-blue-500 text-white rounded">Q2</button>
              <button className="px-3 py-1 text-sm text-gray-700 hover:bg-gray-100 rounded">Q3</button>
            </div>
          </div>

          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={performanceTrends}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
              <XAxis dataKey="month" stroke="#666" style={{ fontSize: "12px" }} />
              <YAxis stroke="#666" style={{ fontSize: "12px" }} domain={[3.5, 5]} />
              <Tooltip />
              <Line type="monotone" dataKey="overall" stroke="#3b82f6" strokeWidth={2} name="Overall Rating" />
              <Line type="monotone" dataKey="topPerformers" stroke="#10b981" strokeWidth={2} name="Top Performers" />
            </LineChart>
          </ResponsiveContainer>
        </div>

        {/* Rating Distribution & Top Performers */}
        <div className="space-y-6">
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <h3 className="font-bold text-gray-900 mb-6">Rating Distribution</h3>
            <div className="space-y-3">
              {ratingDistribution.map((rating) => (
                <div key={rating.stars}>
                  <div className="flex items-center justify-between mb-1">
                    <div className="flex items-center gap-1">
                      {[...Array(rating.stars)].map((_, i) => (
                        <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                      ))}
                      {[...Array(5 - rating.stars)].map((_, i) => (
                        <Star key={i} className="w-4 h-4 text-gray-300" />
                      ))}
                    </div>
                    <span className="text-sm font-medium text-gray-900">{rating.percentage}%</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div className={`${rating.color} h-2 rounded-full`} style={{ width: `${rating.percentage}%` }}></div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <h3 className="font-bold text-gray-900 mb-6">Top Performers</h3>
            <div className="space-y-4">
              {topPerformers.map((performer, i) => (
                <div key={i} className="flex items-center gap-3">
                  <Avatar>
                    <AvatarImage src={performer.avatar} />
                    <AvatarFallback>{performer.name[0]}</AvatarFallback>
                  </Avatar>
                  <div className="flex-1">
                    <p className="font-medium text-gray-900 text-sm">{performer.name}</p>
                    <p className="text-xs text-gray-600">{performer.role}</p>
                  </div>
                  <div className="flex items-center gap-1">
                    <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                    <span className="font-bold text-gray-900">{performer.rating}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Performance Reviews Table */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200">
        <div className="p-6 border-b border-gray-200 flex items-center justify-between">
          <h2 className="text-lg font-bold text-gray-900">Performance Reviews</h2>
          <div className="flex gap-2">
            <button className="px-3 py-1 border border-gray-300 rounded text-sm flex items-center gap-1 hover:bg-gray-50">
              <Filter className="w-4 h-4" />
              Filter
            </button>
            <button className="px-3 py-1 border border-gray-300 rounded text-sm flex items-center gap-1 hover:bg-gray-50">
              <Download className="w-4 h-4" />
              Export
            </button>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50 border-b border-gray-200">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Employee</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Department</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Reviewer</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Period</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Rating</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Status</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {performanceReviews.map((review, i) => (
                <tr key={i} className="hover:bg-gray-50">
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <Avatar>
                        <AvatarImage src={review.avatar} />
                        <AvatarFallback>{review.name[0]}</AvatarFallback>
                      </Avatar>
                      <div>
                        <p className="font-medium text-gray-900">{review.name}</p>
                        <p className="text-sm text-gray-500">{review.role}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <span className="px-2 py-1 bg-gray-100 text-gray-700 rounded text-xs">{review.department}</span>
                  </td>
                  <td className="px-6 py-4 text-gray-900">{review.reviewer}</td>
                  <td className="px-6 py-4 text-gray-900">{review.period}</td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-1">
                      <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                      <span className="font-bold text-gray-900">{review.rating}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <span className={`px-3 py-1 rounded text-xs font-medium ${review.statusBadge}`}>
                      {review.status}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <button className="text-blue-600 hover:underline text-sm">
                      {review.status === "Completed" ? "View" : "Continue"}
                    </button>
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
