import { Star, CheckCircle, TrendingUp, Award } from "lucide-react";

export function ManagerReview() {
  const performanceRatings = [
    { category: "Communication", rating: 4, color: "bg-blue-500" },
    { category: "Problem Solving", rating: 5, color: "bg-green-500" },
    { category: "Efficiency", rating: 4, color: "bg-yellow-500" },
    { category: "Teamwork", rating: 5, color: "bg-purple-500" },
    { category: "Outstanding", rating: 5, color: "bg-orange-500" },
  ];

  return (
    <div className="p-6">
      <div className="flex items-center justify-between mb-6">
        <div>
          <div className="flex items-center gap-3 mb-2">
            <div className="w-12 h-12 bg-purple-500 rounded-xl flex items-center justify-center text-white text-2xl">
              📋
            </div>
            <div>
              <h1 className="text-3xl font-bold text-gray-900">Q1 2024 Manager Review</h1>
              <p className="text-sm text-gray-600">
                Review for: <span className="font-medium">Sarah Johnson - Senior Developer | Marketing</span> • Mar
                01, 2024
              </p>
            </div>
          </div>
        </div>
        <button className="px-4 py-2 bg-orange-500 text-white rounded-lg hover:bg-orange-600 font-medium">
          Edit Review
        </button>
      </div>

      {/* Status Badges */}
      <div className="flex items-center gap-3 mb-8">
        <span className="px-3 py-1 bg-green-100 text-green-700 rounded-lg text-sm font-medium flex items-center gap-1">
          <CheckCircle className="w-4 h-4" />
          Self-rated (5/5)
        </span>
        <span className="px-3 py-1 bg-purple-100 text-purple-700 rounded-lg text-sm font-medium">
          ✓ Manager Rated (5/5)
        </span>
        <span className="px-3 py-1 bg-orange-100 text-orange-700 rounded-lg text-sm font-medium">
          🚨 Manager Review In-Progress
        </span>
      </div>

      <div className="grid grid-cols-3 gap-6">
        {/* Left Column */}
        <div className="col-span-2 space-y-6">
          {/* Employee Self-Review Summary */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <h2 className="font-bold text-gray-900 mb-4">Employee Self-Review Summary</h2>
            <p className="text-sm text-gray-600 mb-4">
              Review the employee's self-assessment and provide your rating
            </p>

            <div className="grid grid-cols-2 gap-6 mb-6">
              <div className="bg-gray-50 rounded-lg p-4">
                <h3 className="font-bold text-gray-900 mb-2">Goal Achievement</h3>
                <p className="text-sm text-gray-600 mb-3">Self-rated:</p>
                <div className="flex items-center gap-2 mb-2">
                  <div className="flex gap-1">
                    {[1, 2, 3, 4, 5].map((i) => (
                      <Star key={i} className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                    ))}
                  </div>
                  <span className="text-sm font-bold text-gray-900">5.0 Excellent</span>
                </div>
                <p className="text-sm text-gray-600 mb-2">Manager Rating:</p>
                <div className="flex gap-1">
                  {[1, 2, 3, 4, 5].map((i) => (
                    <button
                      key={i}
                      className="w-8 h-8 rounded border-2 border-yellow-400 hover:bg-yellow-400 transition-colors"
                    >
                      <Star className="w-5 h-5 text-yellow-400 mx-auto" />
                    </button>
                  ))}
                </div>
              </div>

              <div className="bg-gray-50 rounded-lg p-4">
                <h3 className="font-bold text-gray-900 mb-2">Consistency Rating</h3>
                <p className="text-sm text-gray-600 mb-3">Self-rated:</p>
                <div className="flex items-center gap-2 mb-2">
                  <div className="flex gap-1">
                    {[1, 2, 3, 4].map((i) => (
                      <Star key={i} className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                    ))}
                    <Star className="w-5 h-5 text-gray-300" />
                  </div>
                  <span className="text-sm font-bold text-gray-900">4.0 Good</span>
                </div>
                <p className="text-sm text-gray-600 mb-2">Manager Rating:</p>
                <div className="flex gap-1">
                  {[1, 2, 3, 4, 5].map((i) => (
                    <button
                      key={i}
                      className="w-8 h-8 rounded border-2 border-yellow-400 hover:bg-yellow-400 transition-colors"
                    >
                      <Star className="w-5 h-5 text-yellow-400 mx-auto" />
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Manager Evaluation: Goals & Achievements */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <h2 className="font-bold text-gray-900 mb-4">Manager Evaluation: Goals & Achievements</h2>
            <p className="text-sm text-gray-600 mb-6">
              Rate and comment on each goal's achievement vs employee's self-evaluation
            </p>

            <div className="space-y-6">
              <div className="border border-gray-200 rounded-lg p-4">
                <div className="flex items-center justify-between mb-3">
                  <h3 className="font-bold text-gray-900">Overall Star Performance Rating</h3>
                  <span className="text-sm text-gray-600">★ Exceeds Expectations</span>
                </div>

                <div className="grid grid-cols-5 gap-3 mb-4">
                  {performanceRatings.map((rating) => (
                    <div key={rating.category} className="text-center">
                      <div className={`w-12 h-12 ${rating.color} rounded-lg mx-auto mb-2 flex items-center justify-center text-white font-bold text-lg`}>
                        {rating.rating}
                      </div>
                      <p className="text-xs text-gray-600">{rating.category}</p>
                    </div>
                  ))}
                </div>

                <div className="bg-gray-50 rounded-lg p-4 mb-4">
                  <h4 className="font-medium text-gray-900 mb-2">
                    Employee's Comment: Goals & Achievements
                  </h4>
                  <p className="text-sm text-gray-600">
                    I am truly delighted with the results I've achieved. I believe that a great deal of credit and
                    thanks should go to the team, the stakeholders, and the clients who made this possible. I learned
                    a lot and I sincerely want to thank everyone.
                  </p>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Manager's Comment:
                  </label>
                  <textarea
                    placeholder="Add your evaluation comment here..."
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    rows={4}
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Manager Evaluation: Core Competencies */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <h2 className="font-bold text-gray-900 mb-4">Manager Evaluation: Core Competencies</h2>
            <p className="text-sm text-gray-600 mb-6">
              Assess the employee's skills and provide constructive feedback
            </p>

            <div className="space-y-4">
              <div className="border border-gray-200 rounded-lg p-4">
                <div className="flex items-center justify-between mb-3">
                  <h3 className="font-bold text-gray-900">Optimized Sales & Lead Flow</h3>
                  <div className="flex items-center gap-2">
                    <span className="text-sm text-gray-600">★ Exceeds Expectations</span>
                  </div>
                </div>
                <p className="text-sm text-gray-600 mb-4">
                  I believe that high performance rating should go to our sales and marketing strategy. I believe our
                  clients will be very delighted with the experience we deliver.
                </p>
                <textarea
                  placeholder="Provide feedback on this competency..."
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  rows={3}
                />
              </div>

              <div className="border border-gray-200 rounded-lg p-4">
                <div className="flex items-center justify-between mb-3">
                  <h3 className="font-bold text-gray-900">Communication & Collaboration</h3>
                  <div className="flex items-center gap-2">
                    <span className="text-sm text-gray-600">★ Outstanding</span>
                  </div>
                </div>
                <p className="text-sm text-gray-600 mb-4">
                  Excellent communication skills and actively seeks to uncover the true needs. Our team has built up a
                  solid reputation across the board. And we thank all stakeholders for believing in us.
                </p>
                <textarea
                  placeholder="Provide feedback on this competency..."
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  rows={3}
                />
              </div>
            </div>
          </div>

          {/* Development Areas & Recommendations */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <h2 className="font-bold text-gray-900 mb-4">Development Areas & Recommendations</h2>
            <p className="text-sm text-gray-600 mb-6">Identify areas for growth and suggest action plans</p>

            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Key Strengths</label>
                <textarea
                  placeholder="Highlight the employee's top strengths and achievements..."
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  rows={3}
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Areas for Improvement
                </label>
                <textarea
                  placeholder="Identify specific areas where the employee can grow..."
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  rows={3}
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Recommended Development Actions
                </label>
                <textarea
                  placeholder="Suggest training, projects, or resources to support development..."
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  rows={3}
                />
              </div>
            </div>
          </div>
        </div>

        {/* Right Sidebar */}
        <div className="space-y-6">
          {/* Overall Performance Rating */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <h3 className="font-bold text-gray-900 mb-4">Overall Performance Rating</h3>

            <div className="bg-gradient-to-br from-purple-500 to-blue-500 rounded-xl p-6 text-white text-center mb-4">
              <div className="flex items-center justify-center gap-2 mb-2">
                {[1, 2, 3, 4, 5].map((i) => (
                  <Star key={i} className="w-6 h-6 fill-white" />
                ))}
              </div>
              <p className="text-4xl font-bold mb-1">5.0</p>
              <p className="text-sm">Outstanding</p>
            </div>

            <div className="space-y-3">
              <button className="w-full px-4 py-3 bg-green-500 text-white rounded-lg hover:bg-green-600 font-medium">
                5 - Outstanding
              </button>
              <button className="w-full px-4 py-3 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50">
                4 - Exceeds Expectations
              </button>
              <button className="w-full px-4 py-3 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50">
                3 - Meets Expectations
              </button>
              <button className="w-full px-4 py-3 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50">
                2 - Needs Improvement
              </button>
              <button className="w-full px-4 py-3 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50">
                1 - Unsatisfactory
              </button>
            </div>
          </div>

          {/* Review Status */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <h3 className="font-bold text-gray-900 mb-4">Review Status</h3>

            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center">
                  <CheckCircle className="w-5 h-5 text-green-600" />
                </div>
                <div>
                  <p className="font-medium text-gray-900">Self-Review</p>
                  <p className="text-sm text-gray-600">Completed</p>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center">
                  <TrendingUp className="w-5 h-5 text-blue-600" />
                </div>
                <div>
                  <p className="font-medium text-gray-900">Manager Review</p>
                  <p className="text-sm text-blue-600">In Progress</p>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-gray-100 rounded-full flex items-center justify-center">
                  <Award className="w-5 h-5 text-gray-400" />
                </div>
                <div>
                  <p className="font-medium text-gray-900">Final Review</p>
                  <p className="text-sm text-gray-600">Pending</p>
                </div>
              </div>
            </div>
          </div>

          {/* Actions */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <button className="w-full px-4 py-3 bg-blue-500 text-white rounded-lg hover:bg-blue-600 font-medium mb-3">
              Save Draft
            </button>
            <button className="w-full px-4 py-3 bg-green-500 text-white rounded-lg hover:bg-green-600 font-medium mb-3">
              Submit Review
            </button>
            <button className="w-full px-4 py-3 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50">
              Back to Reviews
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
