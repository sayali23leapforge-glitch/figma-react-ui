import { Star, TrendingUp, Target, Award, MessageSquare, Calendar, User, CheckCircle } from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "../../components/ui/avatar";
import { Badge } from "../../components/ui/badge";
import { Button } from "../../components/ui/button";
import { Progress } from "../../components/ui/progress";
import { Textarea } from "../../components/ui/textarea";
import { Link } from "react-router";

export function PerformanceReviewDetail() {
  const review = {
    employee: {
      name: "Sarah Johnson",
      position: "Senior Developer",
      department: "Engineering",
      avatar: "https://i.pravatar.cc/150?img=1",
      employeeId: "EMP-001",
      manager: "Michael Chen",
    },
    period: "Q4 2025 (Oct - Dec)",
    reviewDate: "January 15, 2026",
    status: "completed",
    overallRating: 4.5,
    reviewCycle: "Quarterly Review",
  };

  const competencyRatings = [
    { 
      category: "Technical Skills", 
      rating: 4.5, 
      weight: 30,
      description: "Strong proficiency in React, TypeScript, and modern web technologies",
      color: "bg-blue-500"
    },
    { 
      category: "Communication", 
      rating: 4.0, 
      weight: 20,
      description: "Excellent written and verbal communication with team members",
      color: "bg-green-500"
    },
    { 
      category: "Problem Solving", 
      rating: 5.0, 
      weight: 25,
      description: "Outstanding ability to tackle complex technical challenges",
      color: "bg-purple-500"
    },
    { 
      category: "Teamwork", 
      rating: 4.5, 
      weight: 15,
      description: "Great collaboration and mentorship of junior developers",
      color: "bg-yellow-500"
    },
    { 
      category: "Leadership", 
      rating: 4.0, 
      weight: 10,
      description: "Shows initiative in leading small projects and initiatives",
      color: "bg-pink-500"
    },
  ];

  const goals = [
    {
      title: "Complete E-commerce Platform Redesign",
      status: "completed",
      progress: 100,
      dueDate: "Dec 15, 2025",
      achievement: "Delivered 2 weeks ahead of schedule with excellent code quality",
    },
    {
      title: "Mentor 2 Junior Developers",
      status: "completed",
      progress: 100,
      dueDate: "Dec 31, 2025",
      achievement: "Successfully mentored Emily and John, both showing significant improvement",
    },
    {
      title: "Improve Code Review Process",
      status: "in-progress",
      progress: 80,
      dueDate: "Dec 31, 2025",
      achievement: "Implemented new PR templates and guidelines, adoption ongoing",
    },
  ];

  const achievements = [
    "Led the successful migration to TypeScript, improving code quality by 40%",
    "Reduced build time by 60% through webpack optimization",
    "Created comprehensive documentation for the frontend architecture",
    "Mentored 3 junior developers who received positive feedback",
    "Presented at monthly tech talks on React best practices",
  ];

  const areasForImprovement = [
    "Time management for parallel projects",
    "More proactive communication in cross-functional meetings",
    "Delegation of tasks to team members",
  ];

  const futureGoals = [
    {
      title: "Lead Frontend Architecture Initiative",
      description: "Design and implement scalable frontend architecture for new product line",
      targetDate: "Q2 2026",
    },
    {
      title: "Obtain AWS Certification",
      description: "Complete AWS Solutions Architect certification",
      targetDate: "Q1 2026",
    },
    {
      title: "Expand Leadership Skills",
      description: "Take on team lead responsibilities for mobile app project",
      targetDate: "Q3 2026",
    },
  ];

  const managerComments = {
    strengths: "Sarah consistently delivers high-quality work and shows exceptional problem-solving skills. Her technical expertise is invaluable to the team, and she's become a go-to person for complex frontend challenges. Her mentorship of junior developers has been outstanding.",
    improvements: "While Sarah excels technically, she could benefit from improving her project management skills when handling multiple initiatives. I'd also like to see her take more initiative in cross-team collaborations and strategic planning discussions.",
    overall: "Sarah is a top performer and a key contributor to our team's success. Her technical skills and dedication are exemplary. I'm excited to see her continue to grow into more leadership responsibilities.",
  };

  const getRatingColor = (rating: number) => {
    if (rating >= 4.5) return "text-green-600";
    if (rating >= 3.5) return "text-blue-600";
    if (rating >= 2.5) return "text-yellow-600";
    return "text-red-600";
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b border-gray-200 px-8 py-6">
        <div className="flex items-center justify-between">
          <div>
            <div className="flex items-center gap-3 mb-2">
              <h1 className="text-3xl font-bold text-gray-900">Performance Review</h1>
              <Badge className="bg-green-100 text-green-700">Completed</Badge>
            </div>
            <nav className="flex items-center gap-2 text-sm text-gray-500 mt-2">
              <Link to="/karnovate" className="hover:text-gray-700">Home</Link>
              <span>/</span>
              <Link to="/karnovate/hrm/performance" className="hover:text-gray-700">Performance</Link>
              <span>/</span>
              <span className="text-gray-900">Review Details</span>
            </nav>
          </div>
          <Button variant="outline">
            <MessageSquare className="w-4 h-4 mr-2" />
            Export Report
          </Button>
        </div>
      </div>

      <div className="max-w-7xl mx-auto p-8">
        {/* Employee Info & Overall Rating */}
        <div className="grid grid-cols-3 gap-6 mb-6">
          <div className="col-span-2 bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <div className="flex items-start gap-4">
              <Avatar className="w-20 h-20">
                <AvatarImage src={review.employee.avatar} />
                <AvatarFallback>{review.employee.name.charAt(0)}</AvatarFallback>
              </Avatar>
              <div className="flex-1">
                <h2 className="text-2xl font-bold text-gray-900">{review.employee.name}</h2>
                <p className="text-gray-600">{review.employee.position}</p>
                <div className="flex items-center gap-4 mt-3 text-sm text-gray-500">
                  <div className="flex items-center gap-1">
                    <User className="w-4 h-4" />
                    <span>{review.employee.department}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Calendar className="w-4 h-4" />
                    <span>{review.period}</span>
                  </div>
                  <div>Manager: {review.employee.manager}</div>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-gradient-to-br from-orange-500 to-orange-600 rounded-xl shadow-sm p-6 text-white">
            <div className="flex items-center gap-2 mb-3">
              <Award className="w-6 h-6" />
              <h3 className="font-semibold">Overall Rating</h3>
            </div>
            <div className="flex items-baseline gap-2">
              <span className="text-5xl font-bold">{review.overallRating}</span>
              <span className="text-xl opacity-90">/ 5.0</span>
            </div>
            <div className="flex gap-1 mt-3">
              {[1, 2, 3, 4, 5].map((star) => (
                <Star
                  key={star}
                  className={`w-5 h-5 ${star <= Math.floor(review.overallRating) ? "fill-white" : "fill-white/30"}`}
                />
              ))}
            </div>
            <p className="text-sm opacity-90 mt-3">Excellent Performance</p>
          </div>
        </div>

        {/* Competency Ratings */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 mb-6">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">Competency Ratings</h2>
          <div className="space-y-4">
            {competencyRatings.map((comp, index) => (
              <div key={index} className="border border-gray-200 rounded-lg p-4">
                <div className="flex items-start justify-between mb-3">
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-1">
                      <h3 className="font-medium text-gray-900">{comp.category}</h3>
                      <Badge className="bg-gray-100 text-gray-700">{comp.weight}% weight</Badge>
                    </div>
                    <p className="text-sm text-gray-600">{comp.description}</p>
                  </div>
                  <div className="text-right ml-4">
                    <div className={`text-3xl font-bold ${getRatingColor(comp.rating)}`}>{comp.rating}</div>
                    <div className="flex gap-0.5 mt-1">
                      {[1, 2, 3, 4, 5].map((star) => (
                        <Star
                          key={star}
                          className={`w-4 h-4 ${
                            star <= Math.floor(comp.rating) 
                              ? "fill-orange-400 text-orange-400" 
                              : star - comp.rating < 1 
                              ? "fill-orange-200 text-orange-200"
                              : "fill-gray-200 text-gray-200"
                          }`}
                        />
                      ))}
                    </div>
                  </div>
                </div>
                <Progress value={comp.rating * 20} className="h-2" />
              </div>
            ))}
          </div>
        </div>

        {/* Goals & Achievements */}
        <div className="grid grid-cols-2 gap-6 mb-6">
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <div className="flex items-center gap-2 mb-4">
              <Target className="w-5 h-5 text-orange-600" />
              <h2 className="text-lg font-semibold text-gray-900">Goals Progress</h2>
            </div>
            <div className="space-y-4">
              {goals.map((goal, index) => (
                <div key={index} className="border border-gray-200 rounded-lg p-4">
                  <div className="flex items-start justify-between mb-2">
                    <h3 className="font-medium text-gray-900">{goal.title}</h3>
                    {goal.status === "completed" ? (
                      <Badge className="bg-green-100 text-green-700">Completed</Badge>
                    ) : (
                      <Badge className="bg-blue-100 text-blue-700">In Progress</Badge>
                    )}
                  </div>
                  <div className="flex items-center gap-2 text-sm text-gray-600 mb-2">
                    <Calendar className="w-4 h-4" />
                    <span>Due: {goal.dueDate}</span>
                  </div>
                  <Progress value={goal.progress} className="h-2 mb-2" />
                  <p className="text-sm text-gray-600">{goal.achievement}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <div className="flex items-center gap-2 mb-4">
              <TrendingUp className="w-5 h-5 text-green-600" />
              <h2 className="text-lg font-semibold text-gray-900">Key Achievements</h2>
            </div>
            <ul className="space-y-3">
              {achievements.map((achievement, index) => (
                <li key={index} className="flex items-start gap-2 text-sm text-gray-700">
                  <CheckCircle className="w-4 h-4 text-green-600 flex-shrink-0 mt-0.5" />
                  <span>{achievement}</span>
                </li>
              ))}
            </ul>

            <div className="mt-6 pt-6 border-t border-gray-200">
              <h3 className="font-medium text-gray-900 mb-3">Areas for Improvement</h3>
              <ul className="space-y-2">
                {areasForImprovement.map((area, index) => (
                  <li key={index} className="flex items-start gap-2 text-sm text-gray-700">
                    <div className="w-1.5 h-1.5 bg-orange-500 rounded-full flex-shrink-0 mt-2" />
                    <span>{area}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* Manager Comments */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 mb-6">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">Manager's Assessment</h2>
          <div className="space-y-4">
            <div>
              <h3 className="font-medium text-gray-900 mb-2">Strengths</h3>
              <p className="text-gray-700 leading-relaxed">{managerComments.strengths}</p>
            </div>
            <div>
              <h3 className="font-medium text-gray-900 mb-2">Areas for Development</h3>
              <p className="text-gray-700 leading-relaxed">{managerComments.improvements}</p>
            </div>
            <div>
              <h3 className="font-medium text-gray-900 mb-2">Overall Comments</h3>
              <p className="text-gray-700 leading-relaxed">{managerComments.overall}</p>
            </div>
          </div>
        </div>

        {/* Future Goals */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 mb-6">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">Goals for Next Period</h2>
          <div className="grid grid-cols-3 gap-4">
            {futureGoals.map((goal, index) => (
              <div key={index} className="border border-gray-200 rounded-lg p-4">
                <h3 className="font-medium text-gray-900 mb-2">{goal.title}</h3>
                <p className="text-sm text-gray-600 mb-3">{goal.description}</p>
                <div className="flex items-center gap-2 text-sm text-gray-500">
                  <Calendar className="w-4 h-4" />
                  <span>Target: {goal.targetDate}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Employee Feedback Section */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">Employee Feedback</h2>
          <Textarea
            placeholder="Add your comments and feedback on this review..."
            rows={4}
            className="resize-none mb-4"
          />
          <div className="flex justify-between items-center">
            <p className="text-sm text-gray-500">This review has been acknowledged by the employee</p>
            <div className="flex gap-3">
              <Button variant="outline">Save Draft</Button>
              <Button className="bg-orange-500 hover:bg-orange-600 text-white">
                Submit Feedback
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
