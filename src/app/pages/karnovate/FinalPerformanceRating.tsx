import { Download, CheckCircle, Users, Scale } from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "../../components/ui/avatar";

export function FinalPerformanceRating() {
  const competencies = [
    {
      name: "Technical Skills",
      rating: 4.5,
      description: "Exceptional expertise in React, TypeScript, and modern frontend architecture. Delivered complex features ahead of schedule.",
      color: "bg-green-500",
    },
    {
      name: "Collaboration & Teamwork",
      rating: 4.0,
      description: "Strong team player who actively mentors junior developers and facilitates knowledge sharing sessions.",
      color: "bg-green-500",
    },
    {
      name: "Problem Solving",
      rating: 4.0,
      description: "Consistently identifies root causes and implements effective solutions. Reduced critical bugs by 35%.",
      color: "bg-green-500",
    },
    {
      name: "Communication",
      rating: 3.5,
      description: "Clear technical documentation and code reviews. Opportunity to improve stakeholder communication.",
      color: "bg-blue-500",
    },
    {
      name: "Initiative & Innovation",
      rating: 4.0,
      description: "Proactively proposed and implemented performance optimization that improved page load times by 40%.",
      color: "bg-green-500",
    },
  ];

  const achievements = [
    {
      icon: "🚀",
      title: "Product Launch Excellence",
      description: "Led frontend development for new customer dashboard, delivered 2 weeks ahead of schedule with zero critical bugs.",
      color: "bg-green-50 border-green-200",
    },
    {
      icon: "⚡",
      title: "Performance Optimization",
      description: "Implemented lazy loading and code splitting, reducing initial bundle size by 45% and improving Core Web Vitals.",
      color: "bg-blue-50 border-blue-200",
    },
    {
      icon: "👥",
      title: "Mentorship Impact",
      description: "Mentored 3 junior developers, established code review guidelines that improved team code quality by 30%.",
      color: "bg-purple-50 border-purple-200",
    },
    {
      icon: "💡",
      title: "Technical Innovation",
      description: "Introduced automated testing framework that increased test coverage from 45% to 85%.",
      color: "bg-orange-50 border-orange-200",
    },
  ];

  const developmentOpportunities = [
    {
      icon: "🎯",
      title: "Stakeholder Communication",
      description: "Focus on improving non-technical communication for better cross-functional collaboration.",
      color: "bg-blue-50 border-blue-200",
    },
    {
      icon: "💡",
      title: "Project Management",
      description: "Develop skills in agile methodologies and sprint planning.",
      color: "bg-yellow-50 border-yellow-200",
    },
  ];

  return (
    <div className="p-6">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Final Performance Rating</h1>
          <nav className="flex items-center gap-2 text-sm text-gray-500 mt-2">
            <span>Home</span>
            <span>/</span>
            <span>Performance</span>
            <span>/</span>
            <span className="text-gray-900">Final Rating</span>
          </nav>
        </div>
        <button className="px-4 py-2 bg-orange-500 text-white rounded-lg hover:bg-orange-600 flex items-center gap-2">
          <Download className="w-4 h-4" />
          Export Report
        </button>
      </div>

      {/* Employee Header */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-8 mb-6">
        <div className="flex items-start justify-between">
          <div className="flex items-start gap-4">
            <Avatar className="w-20 h-20">
              <AvatarImage src="https://i.pravatar.cc/150?img=3" />
              <AvatarFallback>JS</AvatarFallback>
            </Avatar>
            <div>
              <h2 className="text-2xl font-bold text-gray-900 mb-2">John Smith</h2>
              <p className="text-lg text-gray-700 mb-3">Senior Software Engineer</p>
              <div className="flex items-center gap-4 text-sm">
                <span className="flex items-center gap-1">
                  <Users className="w-4 h-4 text-blue-600" />
                  <span className="text-blue-600 font-medium">Frontend Team</span>
                </span>
                <span className="flex items-center gap-1">
                  <Users className="w-4 h-4 text-purple-600" />
                  <span className="text-purple-600 font-medium">Manager: Sarah Johnson</span>
                </span>
                <span className="px-2 py-1 bg-green-100 text-green-700 rounded text-xs font-medium">
                  ✓ Q1 2024
                </span>
              </div>
            </div>
          </div>

          <div className="bg-green-50 border-2 border-green-500 rounded-xl p-6 text-center">
            <p className="text-sm text-gray-600 mb-1">Final Rating</p>
            <p className="text-5xl font-bold text-green-600 mb-1">4.0</p>
            <p className="text-sm font-medium text-green-700">Exceeds Expectations</p>
          </div>
        </div>
      </div>

      {/* Rating Breakdown */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 mb-6">
        <h2 className="text-lg font-bold text-gray-900 mb-6">Rating Breakdown</h2>

        <div className="grid grid-cols-3 gap-6 mb-6">
          <div className="bg-blue-50 border border-blue-200 rounded-xl p-6 text-center">
            <div className="w-12 h-12 bg-blue-500 rounded-lg flex items-center justify-center mx-auto mb-3">
              <Users className="w-6 h-6 text-white" />
            </div>
            <p className="text-sm text-gray-600 mb-2">Self Assessment</p>
            <p className="text-3xl font-bold text-blue-600 mb-1">4.0</p>
            <p className="text-sm text-gray-700">Exceeds Expectations</p>
          </div>

          <div className="bg-purple-50 border border-purple-200 rounded-xl p-6 text-center">
            <div className="w-12 h-12 bg-purple-500 rounded-lg flex items-center justify-center mx-auto mb-3">
              <Users className="w-6 h-6 text-white" />
            </div>
            <p className="text-sm text-gray-600 mb-2">Manager Review</p>
            <p className="text-3xl font-bold text-purple-600 mb-1">3.5</p>
            <p className="text-sm text-gray-700">Meets+ Expectations</p>
          </div>

          <div className="bg-green-50 border border-green-200 rounded-xl p-6 text-center">
            <div className="w-12 h-12 bg-green-500 rounded-lg flex items-center justify-center mx-auto mb-3">
              <Scale className="w-6 h-6 text-white" />
            </div>
            <p className="text-sm text-gray-600 mb-2">Calibrated Rating</p>
            <p className="text-3xl font-bold text-green-600 mb-1">4.0</p>
            <p className="text-sm text-gray-700">Exceeds Expectations</p>
          </div>
        </div>

        <div className="bg-green-50 border border-green-200 rounded-lg p-4">
          <div className="flex items-start gap-3">
            <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
            <div>
              <p className="font-medium text-gray-900 mb-1">Calibration Decision</p>
              <p className="text-sm text-gray-700">
                After calibration discussion, the rating was adjusted to <span className="font-bold">4.0 - Exceeds Expectations</span> based on consistent high performance, project impact, and technical leadership demonstrated throughout Q1 2024.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Performance by Competency */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 mb-6">
        <h2 className="text-lg font-bold text-gray-900 mb-6">Performance by Competency</h2>

        <div className="space-y-6">
          {competencies.map((comp) => (
            <div key={comp.name}>
              <div className="flex items-center justify-between mb-3">
                <h3 className="font-bold text-gray-900">{comp.name}</h3>
                <span className="text-2xl font-bold text-green-600">{comp.rating}</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-3 mb-3">
                <div
                  className={`${comp.color} h-3 rounded-full`}
                  style={{ width: `${(comp.rating / 5) * 100}%` }}
                />
              </div>
              <p className="text-sm text-gray-700">{comp.description}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Key Achievements */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <h2 className="text-lg font-bold text-gray-900 mb-6">Key Achievements</h2>

          <div className="space-y-4">
            {achievements.map((achievement) => (
              <div key={achievement.title} className={`${achievement.color} border rounded-lg p-4`}>
                <div className="flex items-start gap-3">
                  <span className="text-3xl">{achievement.icon}</span>
                  <div>
                    <h3 className="font-bold text-gray-900 mb-1">{achievement.title}</h3>
                    <p className="text-sm text-gray-700">{achievement.description}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Development Opportunities */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <h2 className="text-lg font-bold text-gray-900 mb-6">Development Opportunities</h2>

          <div className="space-y-4">
            {developmentOpportunities.map((opportunity) => (
              <div key={opportunity.title} className={`${opportunity.color} border rounded-lg p-4`}>
                <div className="flex items-start gap-3">
                  <span className="text-3xl">{opportunity.icon}</span>
                  <div>
                    <h3 className="font-bold text-gray-900 mb-1">{opportunity.title}</h3>
                    <p className="text-sm text-gray-700">{opportunity.description}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-6 bg-purple-50 border border-purple-200 rounded-lg p-4">
            <h3 className="font-bold text-gray-900 mb-3">Recommended Actions</h3>
            <ul className="space-y-2 text-sm text-gray-700">
              <li className="flex items-start gap-2">
                <span className="text-purple-600">•</span>
                <span>Enroll in "Effective Stakeholder Communication" course</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-purple-600">•</span>
                <span>Shadow senior PM for Q2 sprint planning</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-purple-600">•</span>
                <span>Lead one cross-functional project in Q2</span>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
