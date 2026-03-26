import { Briefcase, MapPin, DollarSign, Clock, Users, Send, Eye, BookmarkPlus, Share2, TrendingUp, Calendar } from "lucide-react";
import { Badge } from "../../components/ui/badge";
import { Button } from "../../components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "../../components/ui/avatar";
import { Progress } from "../../components/ui/progress";
import { Link } from "react-router";

export function JobPostingDetail() {
  const jobPosting = {
    id: "JOB-2026-045",
    title: "Senior Frontend Developer",
    department: "Engineering",
    location: "San Francisco, CA (Hybrid)",
    type: "Full-time",
    salary: "$120,000 - $160,000",
    experience: "5+ years",
    posted: "March 15, 2026",
    deadline: "April 15, 2026",
    status: "active",
    applicants: 42,
    views: 387,
    shortlisted: 8,
  };

  const stats = [
    { label: "Total Applicants", value: "42", icon: Users, color: "text-blue-600", bg: "bg-blue-50", iconBg: "bg-blue-100" },
    { label: "Views", value: "387", icon: Eye, color: "text-green-600", bg: "bg-green-50", iconBg: "bg-green-100" },
    { label: "Shortlisted", value: "8", icon: BookmarkPlus, color: "text-orange-600", bg: "bg-orange-50", iconBg: "bg-orange-100" },
    { label: "Days Remaining", value: "23", icon: Clock, color: "text-purple-600", bg: "bg-purple-50", iconBg: "bg-purple-100" },
  ];

  const jobDescription = {
    overview: "We're looking for an experienced Senior Frontend Developer to join our growing Engineering team. You'll be responsible for building high-quality, scalable web applications using modern JavaScript frameworks.",
    responsibilities: [
      "Lead frontend development for our core product features",
      "Mentor junior developers and conduct code reviews",
      "Collaborate with designers, product managers, and backend engineers",
      "Optimize application performance and user experience",
      "Contribute to technical architecture decisions",
      "Maintain high code quality standards and best practices",
    ],
    requirements: [
      "5+ years of professional experience in frontend development",
      "Expert knowledge of React, TypeScript, and modern JavaScript",
      "Strong understanding of HTML5, CSS3, and responsive design",
      "Experience with state management (Redux, MobX, or similar)",
      "Proficiency with RESTful APIs and GraphQL",
      "Excellent problem-solving and communication skills",
      "Experience with testing frameworks (Jest, React Testing Library)",
    ],
    preferred: [
      "Experience with Next.js or similar frameworks",
      "Knowledge of CI/CD pipelines and DevOps practices",
      "Contributions to open-source projects",
      "Experience with design systems and component libraries",
    ],
  };

  const benefits = [
    "Competitive salary and equity package",
    "Comprehensive health, dental, and vision insurance",
    "401(k) matching up to 6%",
    "Flexible work schedule and remote options",
    "Professional development budget",
    "Generous PTO and parental leave",
  ];

  const hiringProcess = [
    { step: "Application Review", duration: "1-2 days", status: "active" },
    { step: "Phone Screening", duration: "30 mins", status: "pending" },
    { step: "Technical Assessment", duration: "1-2 hours", status: "pending" },
    { step: "Team Interview", duration: "1 hour", status: "pending" },
    { step: "Final Interview", duration: "45 mins", status: "pending" },
    { step: "Offer", duration: "1-2 days", status: "pending" },
  ];

  const recentApplicants = [
    {
      name: "Alex Morgan",
      email: "alex.morgan@email.com",
      experience: "7 years",
      skills: ["React", "TypeScript", "Node.js"],
      appliedDate: "Mar 22, 2026",
      status: "shortlisted",
      avatar: "https://i.pravatar.cc/150?img=11",
    },
    {
      name: "Jordan Lee",
      email: "jordan.lee@email.com",
      experience: "6 years",
      skills: ["React", "GraphQL", "AWS"],
      appliedDate: "Mar 21, 2026",
      status: "reviewing",
      avatar: "https://i.pravatar.cc/150?img=12",
    },
    {
      name: "Taylor Smith",
      email: "taylor.smith@email.com",
      experience: "8 years",
      skills: ["Vue", "TypeScript", "Docker"],
      appliedDate: "Mar 20, 2026",
      status: "shortlisted",
      avatar: "https://i.pravatar.cc/150?img=13",
    },
    {
      name: "Casey Johnson",
      email: "casey.j@email.com",
      experience: "5 years",
      skills: ["React", "Redux", "Jest"],
      appliedDate: "Mar 19, 2026",
      status: "reviewing",
      avatar: "https://i.pravatar.cc/150?img=14",
    },
  ];

  const sourceMetrics = [
    { source: "LinkedIn", applicants: 18, percentage: 43 },
    { source: "Company Website", applicants: 12, percentage: 29 },
    { source: "Indeed", applicants: 7, percentage: 17 },
    { source: "Referrals", applicants: 5, percentage: 11 },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b border-gray-200 px-8 py-6">
        <div className="flex items-center justify-between">
          <div>
            <div className="flex items-center gap-3 mb-2">
              <h1 className="text-3xl font-bold text-gray-900">{jobPosting.title}</h1>
              <Badge className="bg-green-100 text-green-700">Active</Badge>
            </div>
            <nav className="flex items-center gap-2 text-sm text-gray-500 mt-2">
              <Link to="/karnovate" className="hover:text-gray-700">Home</Link>
              <span>/</span>
              <Link to="/karnovate/hrm/recruitment" className="hover:text-gray-700">Recruitment</Link>
              <span>/</span>
              <span className="text-gray-900">{jobPosting.id}</span>
            </nav>
          </div>
          <div className="flex gap-3">
            <Button variant="outline">
              <Share2 className="w-4 h-4 mr-2" />
              Share Job
            </Button>
            <Link to="/karnovate/hrm/recruitment/edit-job">
              <Button variant="outline">Edit Job</Button>
            </Link>
            <Button className="bg-red-600 hover:bg-red-700 text-white">
              Close Posting
            </Button>
          </div>
        </div>
      </div>

      <div className="p-8">
        {/* Stats Cards */}
        <div className="grid grid-cols-4 gap-6 mb-6">
          {stats.map((stat, index) => {
            const Icon = stat.icon;
            return (
              <div key={index} className={`${stat.bg} rounded-xl shadow-sm border border-gray-200 p-6`}>
                <div className="flex items-start justify-between">
                  <div>
                    <p className="text-sm text-gray-600 mb-1">{stat.label}</p>
                    <h3 className="text-3xl font-bold text-gray-900">{stat.value}</h3>
                  </div>
                  <div className={`${stat.iconBg} p-3 rounded-lg`}>
                    <Icon className={`w-6 h-6 ${stat.color}`} />
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        <div className="grid grid-cols-3 gap-6">
          {/* Main Content */}
          <div className="col-span-2 space-y-6">
            {/* Job Details */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
              <h2 className="text-lg font-semibold text-gray-900 mb-4">Job Details</h2>
              <div className="grid grid-cols-2 gap-6">
                <div className="flex items-center gap-3">
                  <Briefcase className="w-5 h-5 text-gray-400" />
                  <div>
                    <p className="text-sm text-gray-600">Department</p>
                    <p className="font-medium text-gray-900">{jobPosting.department}</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <MapPin className="w-5 h-5 text-gray-400" />
                  <div>
                    <p className="text-sm text-gray-600">Location</p>
                    <p className="font-medium text-gray-900">{jobPosting.location}</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <DollarSign className="w-5 h-5 text-gray-400" />
                  <div>
                    <p className="text-sm text-gray-600">Salary Range</p>
                    <p className="font-medium text-gray-900">{jobPosting.salary}</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <Clock className="w-5 h-5 text-gray-400" />
                  <div>
                    <p className="text-sm text-gray-600">Employment Type</p>
                    <p className="font-medium text-gray-900">{jobPosting.type}</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <Calendar className="w-5 h-5 text-gray-400" />
                  <div>
                    <p className="text-sm text-gray-600">Posted On</p>
                    <p className="font-medium text-gray-900">{jobPosting.posted}</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <Calendar className="w-5 h-5 text-gray-400" />
                  <div>
                    <p className="text-sm text-gray-600">Application Deadline</p>
                    <p className="font-medium text-gray-900">{jobPosting.deadline}</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Job Description */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
              <h2 className="text-lg font-semibold text-gray-900 mb-4">Job Description</h2>
              <p className="text-gray-700 leading-relaxed mb-6">{jobDescription.overview}</p>

              <h3 className="font-semibold text-gray-900 mb-3">Responsibilities</h3>
              <ul className="space-y-2 mb-6">
                {jobDescription.responsibilities.map((item, index) => (
                  <li key={index} className="flex items-start gap-2 text-gray-700">
                    <div className="w-1.5 h-1.5 bg-orange-500 rounded-full flex-shrink-0 mt-2" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <h3 className="font-semibold text-gray-900 mb-3">Requirements</h3>
              <ul className="space-y-2 mb-6">
                {jobDescription.requirements.map((item, index) => (
                  <li key={index} className="flex items-start gap-2 text-gray-700">
                    <div className="w-1.5 h-1.5 bg-orange-500 rounded-full flex-shrink-0 mt-2" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <h3 className="font-semibold text-gray-900 mb-3">Preferred Qualifications</h3>
              <ul className="space-y-2">
                {jobDescription.preferred.map((item, index) => (
                  <li key={index} className="flex items-start gap-2 text-gray-700">
                    <div className="w-1.5 h-1.5 bg-blue-500 rounded-full flex-shrink-0 mt-2" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Benefits */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
              <h2 className="text-lg font-semibold text-gray-900 mb-4">Benefits & Perks</h2>
              <div className="grid grid-cols-2 gap-3">
                {benefits.map((benefit, index) => (
                  <div key={index} className="flex items-center gap-2 text-gray-700">
                    <div className="w-2 h-2 bg-green-500 rounded-full" />
                    <span className="text-sm">{benefit}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Recent Applicants */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-lg font-semibold text-gray-900">Recent Applicants</h2>
                <Link to="/karnovate/hrm/recruitment/applicants">
                  <Button variant="outline" size="sm">View All</Button>
                </Link>
              </div>
              <div className="space-y-3">
                {recentApplicants.map((applicant, index) => (
                  <div key={index} className="flex items-center gap-4 p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors">
                    <Avatar className="w-12 h-12">
                      <AvatarImage src={applicant.avatar} />
                      <AvatarFallback>{applicant.name.charAt(0)}</AvatarFallback>
                    </Avatar>
                    <div className="flex-1">
                      <h3 className="font-medium text-gray-900">{applicant.name}</h3>
                      <p className="text-sm text-gray-600">{applicant.email}</p>
                      <div className="flex items-center gap-2 mt-1">
                        <span className="text-xs text-gray-500">{applicant.experience}</span>
                        <span className="text-gray-300">•</span>
                        <span className="text-xs text-gray-500">Applied {applicant.appliedDate}</span>
                      </div>
                    </div>
                    <div className="flex flex-wrap gap-1">
                      {applicant.skills.slice(0, 3).map((skill, idx) => (
                        <Badge key={idx} className="bg-blue-100 text-blue-700 text-xs">{skill}</Badge>
                      ))}
                    </div>
                    {applicant.status === "shortlisted" ? (
                      <Badge className="bg-green-100 text-green-700">Shortlisted</Badge>
                    ) : (
                      <Badge className="bg-gray-100 text-gray-700">Reviewing</Badge>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Hiring Process */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Hiring Process</h3>
              <div className="space-y-3">
                {hiringProcess.map((step, index) => (
                  <div key={index} className="flex gap-3">
                    <div className="flex flex-col items-center">
                      <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
                        step.status === "active" ? "bg-orange-100 text-orange-600" : "bg-gray-100 text-gray-400"
                      }`}>
                        {index + 1}
                      </div>
                      {index < hiringProcess.length - 1 && (
                        <div className="w-0.5 h-8 bg-gray-200" />
                      )}
                    </div>
                    <div className="flex-1">
                      <h4 className="font-medium text-gray-900 text-sm">{step.step}</h4>
                      <p className="text-xs text-gray-500">{step.duration}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Application Sources */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Application Sources</h3>
              <div className="space-y-3">
                {sourceMetrics.map((source, index) => (
                  <div key={index}>
                    <div className="flex items-center justify-between text-sm mb-1">
                      <span className="text-gray-700">{source.source}</span>
                      <span className="font-medium text-gray-900">{source.applicants}</span>
                    </div>
                    <Progress value={source.percentage} className="h-2" />
                  </div>
                ))}
              </div>
            </div>

            {/* Quick Actions */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Quick Actions</h3>
              <div className="space-y-2">
                <Button variant="outline" className="w-full justify-start">
                  <Send className="w-4 h-4 mr-2" />
                  Send to Job Board
                </Button>
                <Button variant="outline" className="w-full justify-start">
                  <Users className="w-4 h-4 mr-2" />
                  Share with Team
                </Button>
                <Button variant="outline" className="w-full justify-start">
                  <TrendingUp className="w-4 h-4 mr-2" />
                  View Analytics
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
