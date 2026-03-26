import { BookOpen, Clock, Users, Award, TrendingUp, Calendar, Play, CheckCircle, Star } from "lucide-react";
import { Badge } from "../../components/ui/badge";
import { Button } from "../../components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "../../components/ui/avatar";
import { Progress } from "../../components/ui/progress";
import { Link } from "react-router";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../../components/ui/tabs";

export function TrainingProgramsPage() {
  const stats = [
    { label: "Active Programs", value: "24", icon: BookOpen, color: "text-blue-600", bg: "bg-blue-50", iconBg: "bg-blue-100" },
    { label: "Total Enrollments", value: "387", icon: Users, color: "text-green-600", bg: "bg-green-50", iconBg: "bg-green-100" },
    { label: "Completion Rate", value: "87%", icon: TrendingUp, color: "text-purple-600", bg: "bg-purple-50", iconBg: "bg-purple-100" },
    { label: "Certifications", value: "142", icon: Award, color: "text-orange-600", bg: "bg-orange-50", iconBg: "bg-orange-100" },
  ];

  const featuredPrograms = [
    {
      id: 1,
      title: "Advanced React Development",
      description: "Master modern React patterns, hooks, and performance optimization techniques",
      category: "Technical",
      duration: "8 weeks",
      level: "Advanced",
      enrolled: 45,
      capacity: 50,
      progress: 90,
      instructor: "Sarah Johnson",
      instructorAvatar: "https://i.pravatar.cc/150?img=1",
      rating: 4.8,
      reviews: 28,
      startDate: "April 1, 2026",
      status: "enrolling",
      thumbnail: "https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=400",
    },
    {
      id: 2,
      title: "Leadership Fundamentals",
      description: "Essential leadership skills for emerging managers and team leads",
      category: "Leadership",
      duration: "6 weeks",
      level: "Intermediate",
      enrolled: 32,
      capacity: 40,
      progress: 80,
      instructor: "Michael Chen",
      instructorAvatar: "https://i.pravatar.cc/150?img=8",
      rating: 4.9,
      reviews: 35,
      startDate: "April 8, 2026",
      status: "enrolling",
      thumbnail: "https://images.unsplash.com/photo-1552664730-d307ca884978?w=400",
    },
    {
      id: 3,
      title: "Data Analytics with Python",
      description: "Learn data analysis, visualization, and machine learning basics with Python",
      category: "Technical",
      duration: "10 weeks",
      level: "Intermediate",
      enrolled: 38,
      capacity: 45,
      progress: 84,
      instructor: "Emily Davis",
      instructorAvatar: "https://i.pravatar.cc/150?img=3",
      rating: 4.7,
      reviews: 22,
      startDate: "April 15, 2026",
      status: "enrolling",
      thumbnail: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=400",
    },
  ];

  const ongoingPrograms = [
    {
      title: "Agile Project Management",
      participants: 28,
      completion: 65,
      nextSession: "Mar 25, 2026",
      instructor: "David Rodriguez",
    },
    {
      title: "UI/UX Design Principles",
      participants: 22,
      completion: 45,
      nextSession: "Mar 26, 2026",
      instructor: "Lisa Chen",
    },
    {
      title: "Cloud Architecture (AWS)",
      participants: 18,
      completion: 80,
      nextSession: "Mar 24, 2026",
      instructor: "James Wilson",
    },
  ];

  const categories = [
    { name: "Technical Skills", count: 12, color: "bg-blue-500" },
    { name: "Leadership", count: 6, color: "bg-purple-500" },
    { name: "Soft Skills", count: 4, color: "bg-green-500" },
    { name: "Compliance", count: 2, color: "bg-red-500" },
  ];

  const upcomingCourses = [
    {
      title: "Cybersecurity Essentials",
      startDate: "April 22, 2026",
      duration: "4 weeks",
      seats: 30,
    },
    {
      title: "Effective Communication",
      startDate: "May 1, 2026",
      duration: "3 weeks",
      seats: 25,
    },
    {
      title: "DevOps Best Practices",
      startDate: "May 10, 2026",
      duration: "6 weeks",
      seats: 20,
    },
  ];

  const recentCompletions = [
    {
      name: "Alex Morgan",
      course: "Advanced React Development",
      completedDate: "Mar 20, 2026",
      score: 95,
      avatar: "https://i.pravatar.cc/150?img=11",
    },
    {
      name: "Jordan Lee",
      course: "Leadership Fundamentals",
      completedDate: "Mar 18, 2026",
      score: 88,
      avatar: "https://i.pravatar.cc/150?img=12",
    },
    {
      name: "Taylor Smith",
      course: "Data Analytics with Python",
      completedDate: "Mar 15, 2026",
      score: 92,
      avatar: "https://i.pravatar.cc/150?img=13",
    },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b border-gray-200 px-8 py-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Training & Development</h1>
            <nav className="flex items-center gap-2 text-sm text-gray-500 mt-2">
              <Link to="/karnovate" className="hover:text-gray-700">Home</Link>
              <span>/</span>
              <span className="hover:text-gray-700">HRM</span>
              <span>/</span>
              <span className="text-gray-900">Training Programs</span>
            </nav>
          </div>
          <Link to="/karnovate/hrm/training/create">
            <Button className="bg-orange-500 hover:bg-orange-600 text-white">
              <BookOpen className="w-4 h-4 mr-2" />
              Create Program
            </Button>
          </Link>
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

        <Tabs defaultValue="featured" className="space-y-6">
          <TabsList>
            <TabsTrigger value="featured">Featured Programs</TabsTrigger>
            <TabsTrigger value="ongoing">Ongoing</TabsTrigger>
            <TabsTrigger value="upcoming">Upcoming</TabsTrigger>
            <TabsTrigger value="completions">Recent Completions</TabsTrigger>
          </TabsList>

          {/* Featured Programs */}
          <TabsContent value="featured" className="space-y-6">
            <div className="grid grid-cols-3 gap-6">
              {featuredPrograms.map((program) => (
                <div key={program.id} className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden hover:shadow-md transition-shadow">
                  <div className="h-40 bg-gradient-to-br from-orange-400 to-orange-600 relative">
                    <div className="absolute top-4 right-4">
                      <Badge className="bg-white text-gray-900">{program.level}</Badge>
                    </div>
                    <div className="absolute bottom-4 left-4 right-4">
                      <h3 className="text-xl font-bold text-white mb-1">{program.title}</h3>
                    </div>
                  </div>
                  <div className="p-6">
                    <Badge className="bg-blue-100 text-blue-700 mb-3">{program.category}</Badge>
                    <p className="text-sm text-gray-600 mb-4">{program.description}</p>
                    
                    <div className="flex items-center gap-3 mb-4">
                      <Avatar className="w-8 h-8">
                        <AvatarImage src={program.instructorAvatar} />
                        <AvatarFallback>{program.instructor.charAt(0)}</AvatarFallback>
                      </Avatar>
                      <div>
                        <p className="text-sm font-medium text-gray-900">{program.instructor}</p>
                        <p className="text-xs text-gray-500">Instructor</p>
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-3 mb-4 text-sm">
                      <div className="flex items-center gap-2 text-gray-600">
                        <Clock className="w-4 h-4" />
                        <span>{program.duration}</span>
                      </div>
                      <div className="flex items-center gap-2 text-gray-600">
                        <Users className="w-4 h-4" />
                        <span>{program.enrolled}/{program.capacity}</span>
                      </div>
                      <div className="flex items-center gap-2 text-gray-600">
                        <Calendar className="w-4 h-4" />
                        <span>{program.startDate}</span>
                      </div>
                      <div className="flex items-center gap-2 text-gray-600">
                        <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                        <span>{program.rating} ({program.reviews})</span>
                      </div>
                    </div>

                    <div className="mb-4">
                      <div className="flex items-center justify-between text-sm mb-1">
                        <span className="text-gray-600">Enrollment</span>
                        <span className="font-medium text-gray-900">{program.progress}%</span>
                      </div>
                      <Progress value={program.progress} className="h-2" />
                    </div>

                    <Button className="w-full bg-orange-500 hover:bg-orange-600 text-white">
                      <Play className="w-4 h-4 mr-2" />
                      Enroll Now
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          </TabsContent>

          {/* Ongoing Programs */}
          <TabsContent value="ongoing">
            <div className="grid grid-cols-2 gap-6">
              <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
                <h2 className="text-lg font-semibold text-gray-900 mb-4">Active Training Sessions</h2>
                <div className="space-y-4">
                  {ongoingPrograms.map((program, index) => (
                    <div key={index} className="border border-gray-200 rounded-lg p-4">
                      <div className="flex items-start justify-between mb-3">
                        <div>
                          <h3 className="font-medium text-gray-900">{program.title}</h3>
                          <p className="text-sm text-gray-600">Instructor: {program.instructor}</p>
                        </div>
                        <Badge className="bg-blue-100 text-blue-700">Active</Badge>
                      </div>
                      <div className="flex items-center gap-4 text-sm text-gray-600 mb-3">
                        <div className="flex items-center gap-1">
                          <Users className="w-4 h-4" />
                          <span>{program.participants} enrolled</span>
                        </div>
                        <div className="flex items-center gap-1">
                          <Calendar className="w-4 h-4" />
                          <span>Next: {program.nextSession}</span>
                        </div>
                      </div>
                      <div className="flex items-center justify-between text-sm mb-1">
                        <span className="text-gray-600">Progress</span>
                        <span className="font-medium text-gray-900">{program.completion}%</span>
                      </div>
                      <Progress value={program.completion} className="h-2" />
                    </div>
                  ))}
                </div>
              </div>

              <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
                <h2 className="text-lg font-semibold text-gray-900 mb-4">Categories</h2>
                <div className="space-y-3">
                  {categories.map((category, index) => (
                    <div key={index} className="flex items-center justify-between p-4 border border-gray-200 rounded-lg">
                      <div className="flex items-center gap-3">
                        <div className={`w-3 h-3 rounded-full ${category.color}`} />
                        <span className="font-medium text-gray-900">{category.name}</span>
                      </div>
                      <Badge className="bg-gray-100 text-gray-700">{category.count} programs</Badge>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </TabsContent>

          {/* Upcoming Programs */}
          <TabsContent value="upcoming">
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
              <h2 className="text-lg font-semibold text-gray-900 mb-4">Upcoming Courses</h2>
              <div className="space-y-3">
                {upcomingCourses.map((course, index) => (
                  <div key={index} className="flex items-center justify-between p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors">
                    <div>
                      <h3 className="font-medium text-gray-900 mb-1">{course.title}</h3>
                      <div className="flex items-center gap-4 text-sm text-gray-600">
                        <div className="flex items-center gap-1">
                          <Calendar className="w-4 h-4" />
                          <span>Starts {course.startDate}</span>
                        </div>
                        <div className="flex items-center gap-1">
                          <Clock className="w-4 h-4" />
                          <span>{course.duration}</span>
                        </div>
                        <div className="flex items-center gap-1">
                          <Users className="w-4 h-4" />
                          <span>{course.seats} seats</span>
                        </div>
                      </div>
                    </div>
                    <Button variant="outline">Notify Me</Button>
                  </div>
                ))}
              </div>
            </div>
          </TabsContent>

          {/* Recent Completions */}
          <TabsContent value="completions">
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
              <h2 className="text-lg font-semibold text-gray-900 mb-4">Recent Completions</h2>
              <div className="space-y-3">
                {recentCompletions.map((completion, index) => (
                  <div key={index} className="flex items-center gap-4 p-4 border border-gray-200 rounded-lg">
                    <Avatar className="w-12 h-12">
                      <AvatarImage src={completion.avatar} />
                      <AvatarFallback>{completion.name.charAt(0)}</AvatarFallback>
                    </Avatar>
                    <div className="flex-1">
                      <h3 className="font-medium text-gray-900">{completion.name}</h3>
                      <p className="text-sm text-gray-600">{completion.course}</p>
                      <p className="text-xs text-gray-500 mt-1">Completed on {completion.completedDate}</p>
                    </div>
                    <div className="text-right">
                      <div className="flex items-center gap-2 mb-1">
                        <CheckCircle className="w-5 h-5 text-green-600" />
                        <span className="font-semibold text-gray-900">{completion.score}%</span>
                      </div>
                      <Badge className="bg-green-100 text-green-700">Certified</Badge>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}
