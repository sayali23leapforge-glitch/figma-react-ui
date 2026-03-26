import { CheckCircle, AlertTriangle, TrendingUp } from "lucide-react";

export function EmployeeSelfReview() {
  const reviewSections = [
    {
      icon: "🎯",
      title: "Goals & Achievements",
      subtitle: "Reflect on your goals and what you've achieved",
      progress: 100,
      status: "Complete",
      statusColor: "bg-green-100 text-green-700",
      color: "bg-green-50",
    },
    {
      icon: "📊",
      title: "Core Competencies",
      subtitle: "Assess your skills and performance across key areas",
      progress: 32,
      status: "In Progress",
      statusColor: "bg-blue-100 text-blue-700",
      color: "bg-blue-50",
    },
    {
      icon: "🎨",
      title: "Complexity and Modularity Project",
      subtitle: "Target: 70% Completion / Status: Architecture design",
      progress: 85,
      status: "Nearly Complete",
      statusColor: "bg-yellow-100 text-yellow-700",
      color: "bg-purple-50",
    },
    {
      icon: "👔",
      title: "Master-Junior Developers",
      subtitle: "Target: 2 developers",
      progress: 0,
      status: "Not Started",
      statusColor: "bg-gray-100 text-gray-700",
      color: "bg-orange-50",
    },
    {
      icon: "✅",
      title: "Code Completeness",
      subtitle: "Target: 0% of code to fix",
      progress: 100,
      status: "Complete",
      statusColor: "bg-green-100 text-green-700",
      color: "bg-green-50",
    },
    {
      icon: "📈",
      title: "Development Areas",
      subtitle: "Identify areas for growth and development",
      progress: 0,
      status: "Enabled",
      statusColor: "bg-purple-100 text-purple-700",
      color: "bg-gray-50",
    },
  ];

  const competencyRatings = [
    { skill: "Technical Skills", rating: 4, outOf: 5 },
    { skill: "Communication", rating: 4, outOf: 5 },
    { skill: "Collaboration", rating: 5, outOf: 5 },
    { skill: "Innovation", rating: 4, outOf: 5 },
    { skill: "Recognition", rating: 3, outOf: 5 },
  ];

  return (
    <div className="p-6">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Employee Self Review</h1>
          <nav className="flex items-center gap-2 text-sm text-gray-500 mt-2">
            <span>Home</span>
            <span>/</span>
            <span>Self Reviews</span>
            <span>/</span>
            <span className="text-gray-900">Q1 2024</span>
          </nav>
        </div>
        <button className="px-4 py-2 bg-orange-500 text-white rounded-lg hover:bg-orange-600">
          Submit Q1
        </button>
      </div>

      {/* Review Header */}
      <div className="bg-blue-50 border border-blue-200 rounded-xl p-6 mb-8">
        <div className="flex items-start gap-4">
          <div className="w-12 h-12 bg-blue-500 rounded-lg flex items-center justify-center text-white text-2xl">
            📝
          </div>
          <div className="flex-1">
            <div className="flex items-center gap-3 mb-2">
              <h2 className="text-xl font-bold text-gray-900">Q1 2024 Self Review</h2>
              <span className="px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-sm font-medium">
                🕐 Due: Apr 15, 2024
              </span>
              <span className="px-3 py-1 bg-green-100 text-green-700 rounded-full text-sm font-medium">
                📋 52% Complete
              </span>
            </div>
            <p className="text-sm text-gray-700">Review Period: Jan 01 - Mar 31, 2024</p>
          </div>
        </div>
      </div>

      {/* Review Progress */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 mb-8">
        <h2 className="text-lg font-bold text-gray-900 mb-6">Review Progress</h2>
        <div className="space-y-4">
          {reviewSections.map((section) => (
            <div key={section.title} className={`${section.color} border border-gray-200 rounded-lg p-5`}>
              <div className="flex items-start gap-4">
                <div className="text-3xl">{section.icon}</div>
                <div className="flex-1">
                  <div className="flex items-start justify-between mb-2">
                    <div>
                      <h3 className="font-bold text-gray-900 mb-1">{section.title}</h3>
                      <p className="text-sm text-gray-700">{section.subtitle}</p>
                    </div>
                    <span className={`px-2 py-1 rounded text-xs font-medium ${section.statusColor}`}>
                      {section.status}
                    </span>
                  </div>
                  <div className="mt-3">
                    <div className="flex items-center justify-between text-sm mb-1">
                      <span className="text-gray-600">Progress</span>
                      <span className="font-bold text-gray-900">{section.progress}%</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div
                        className={`h-2 rounded-full ${
                          section.progress === 100
                            ? "bg-green-500"
                            : section.progress > 50
                            ? "bg-blue-500"
                            : section.progress > 0
                            ? "bg-yellow-500"
                            : "bg-gray-300"
                        }`}
                        style={{ width: `${section.progress}%` }}
                      />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
        {/* Goals Assessment */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center">
              <CheckCircle className="w-5 h-5 text-green-600" />
            </div>
            <div>
              <h2 className="font-bold text-gray-900">Goals & Achievements</h2>
              <p className="text-sm text-gray-600">3 of 4 goals completed</p>
            </div>
          </div>

          <div className="space-y-4">
            <div className="bg-green-50 border border-green-200 rounded-lg p-4">
              <div className="flex items-start justify-between mb-2">
                <p className="font-medium text-gray-900">Improve Code Quality & Performance</p>
                <span className="px-2 py-1 bg-green-100 text-green-700 rounded text-xs font-medium">
                  Exceeded Target
                </span>
              </div>
              <p className="text-sm text-gray-700 mb-3">
                Target: Reduce code review comments by 30% | Actual: 42% reduction achieved. Built automated testing
                framework that caught 85% of issues before code review
              </p>
              <div className="w-full bg-green-200 rounded-full h-2">
                <div className="bg-green-500 h-2 rounded-full" style={{ width: "95%" }} />
              </div>
            </div>

            <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
              <div className="flex items-start justify-between mb-2">
                <p className="font-medium text-gray-900">Not Achieved</p>
                <span className="px-2 py-1 bg-yellow-100 text-yellow-700 rounded text-xs font-medium">
                  Needs Improvement
                </span>
              </div>
              <p className="text-sm text-gray-700 mb-3">
                Complete 3 major client initiatives by end of Q1. Completed 1/3 initiatives. Remaining 2 delayed due to
                scope changes; will carry forward to Q2 with adjusted timeline.
              </p>
              <div className="w-full bg-yellow-200 rounded-full h-2">
                <div className="bg-yellow-500 h-2 rounded-full" style={{ width: "32%" }} />
              </div>
            </div>
          </div>
        </div>

        {/* Core Competencies */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
              <TrendingUp className="w-5 h-5 text-blue-600" />
            </div>
            <div>
              <h2 className="font-bold text-gray-900">Core Competencies</h2>
              <p className="text-sm text-gray-600">Assess your skills and performance</p>
            </div>
          </div>

          <div className="space-y-4">
            {competencyRatings.map((comp) => (
              <div key={comp.skill}>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm font-medium text-gray-900">{comp.skill}</span>
                  <span className="text-sm font-bold text-gray-900">
                    {comp.rating}/{comp.outOf}
                  </span>
                </div>
                <div className="flex gap-1">
                  {[...Array(comp.outOf)].map((_, i) => (
                    <div
                      key={i}
                      className={`flex-1 h-2 rounded ${
                        i < comp.rating ? "bg-blue-500" : "bg-gray-200"
                      }`}
                    />
                  ))}
                </div>
              </div>
            ))}
          </div>

          <div className="mt-6 bg-blue-50 border border-blue-200 rounded-lg p-4">
            <p className="text-sm font-medium text-gray-900 mb-2">📊 Information</p>
            <p className="text-sm text-blue-900">
              Use the rating scale to self-assess your performance across these key competencies.
            </p>
          </div>
        </div>
      </div>

      {/* Summary Section */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
        <div className="flex items-center gap-3 mb-6">
          <div className="w-10 h-10 bg-yellow-100 rounded-lg flex items-center justify-center text-xl">
            💡
          </div>
          <div>
            <h2 className="font-bold text-gray-900">Overall Summary</h2>
            <p className="text-sm text-gray-600">Provide an overall review summary</p>
          </div>
        </div>

        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Overall Self Assessment</label>
            <textarea
              rows={4}
              placeholder="Provide a summary of your overall performance and achievements..."
              className="w-full px-4 py-3 border border-gray-300 rounded-lg resize-none"
            />
          </div>

          <div className="bg-orange-50 border border-orange-200 rounded-lg p-4">
            <div className="flex items-center gap-2 mb-2">
              <span className="text-xl">⚠️</span>
              <p className="font-medium text-gray-900">On Track</p>
            </div>
            <p className="text-sm text-gray-700">
              Overall performance is on track. Continue current approach to meet Q2 targets.
            </p>
          </div>
        </div>

        <div className="mt-6 flex justify-between">
          <button className="px-6 py-2 border border-gray-300 rounded-lg hover:bg-gray-50">
            Save Draft
          </button>
          <div className="flex gap-3">
            <button className="px-6 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600">
              Submit Review
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
