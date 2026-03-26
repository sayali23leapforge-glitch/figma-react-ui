import { CheckCircle, Circle, Clock, AlertCircle, Calendar, User, FileText, Shield, Laptop } from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "../../components/ui/avatar";
import { Badge } from "../../components/ui/badge";
import { Button } from "../../components/ui/button";
import { Progress } from "../../components/ui/progress";
import { Link } from "react-router";

export function OnboardingChecklistDetail() {
  const employee = {
    name: "Sarah Johnson",
    position: "Senior Developer",
    department: "Engineering",
    startDate: "March 23, 2026",
    avatar: "https://i.pravatar.cc/150?img=1",
    progress: 65,
  };

  const checklistSections = [
    {
      title: "Pre-boarding (Before Day 1)",
      status: "completed",
      tasks: [
        {
          icon: FileText,
          title: "Send welcome email",
          description: "Welcome email sent with company information",
          status: "completed",
          assignee: "HR Team",
          dueDate: "Mar 16, 2026",
        },
        {
          icon: FileText,
          title: "Complete employment documents",
          description: "All contracts and legal documents signed",
          status: "completed",
          assignee: "Sarah Johnson",
          dueDate: "Mar 18, 2026",
        },
        {
          icon: Laptop,
          title: "Order equipment",
          description: "MacBook Pro, monitor, keyboard ordered",
          status: "completed",
          assignee: "IT Department",
          dueDate: "Mar 19, 2026",
        },
      ],
    },
    {
      title: "Day 1 Orientation",
      status: "in-progress",
      tasks: [
        {
          icon: User,
          title: "Office tour and introductions",
          description: "Meet the team and explore the office",
          status: "completed",
          assignee: "Manager",
          dueDate: "Mar 23, 2026",
        },
        {
          icon: Shield,
          title: "Setup access credentials",
          description: "Email, Slack, GitHub, and system access",
          status: "in-progress",
          assignee: "IT Support",
          dueDate: "Mar 23, 2026",
        },
        {
          icon: FileText,
          title: "Review employee handbook",
          description: "Company policies and procedures overview",
          status: "pending",
          assignee: "Sarah Johnson",
          dueDate: "Mar 23, 2026",
        },
      ],
    },
    {
      title: "First Week",
      status: "pending",
      tasks: [
        {
          icon: Calendar,
          title: "Schedule 1:1 with manager",
          description: "Weekly check-in meeting setup",
          status: "pending",
          assignee: "Manager",
          dueDate: "Mar 25, 2026",
        },
        {
          icon: User,
          title: "Meet team members",
          description: "Individual meetings with team",
          status: "pending",
          assignee: "Team Lead",
          dueDate: "Mar 27, 2026",
        },
        {
          icon: FileText,
          title: "Complete training modules",
          description: "Security and compliance training",
          status: "pending",
          assignee: "Sarah Johnson",
          dueDate: "Mar 27, 2026",
        },
      ],
    },
    {
      title: "First Month",
      status: "pending",
      tasks: [
        {
          icon: FileText,
          title: "Complete onboarding survey",
          description: "Feedback on onboarding experience",
          status: "pending",
          assignee: "Sarah Johnson",
          dueDate: "Apr 23, 2026",
        },
        {
          icon: User,
          title: "30-day check-in",
          description: "Review progress and set goals",
          status: "pending",
          assignee: "Manager",
          dueDate: "Apr 23, 2026",
        },
      ],
    },
  ];

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "completed":
        return <CheckCircle className="w-5 h-5 text-green-600" />;
      case "in-progress":
        return <Clock className="w-5 h-5 text-blue-600" />;
      default:
        return <Circle className="w-5 h-5 text-gray-400" />;
    }
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "completed":
        return <Badge className="bg-green-100 text-green-700">Completed</Badge>;
      case "in-progress":
        return <Badge className="bg-blue-100 text-blue-700">In Progress</Badge>;
      default:
        return <Badge className="bg-gray-100 text-gray-700">Pending</Badge>;
    }
  };

  const getSectionStatusBadge = (status: string) => {
    switch (status) {
      case "completed":
        return <Badge className="bg-green-100 text-green-700">All Completed</Badge>;
      case "in-progress":
        return <Badge className="bg-blue-100 text-blue-700">In Progress</Badge>;
      default:
        return <Badge className="bg-gray-100 text-gray-700">Not Started</Badge>;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b border-gray-200 px-8 py-6">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Onboarding Checklist</h1>
          <nav className="flex items-center gap-2 text-sm text-gray-500 mt-2">
            <Link to="/karnovate" className="hover:text-gray-700">Home</Link>
            <span>/</span>
            <Link to="/karnovate/hrm/onboarding" className="hover:text-gray-700">Onboarding</Link>
            <span>/</span>
            <span className="text-gray-900">Checklist</span>
          </nav>
        </div>
      </div>

      <div className="max-w-7xl mx-auto p-8">
        {/* Employee Info Card */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 mb-6">
          <div className="flex items-start justify-between mb-6">
            <div className="flex items-center gap-4">
              <Avatar className="w-16 h-16">
                <AvatarImage src={employee.avatar} />
                <AvatarFallback>{employee.name.charAt(0)}</AvatarFallback>
              </Avatar>
              <div>
                <h2 className="text-2xl font-bold text-gray-900">{employee.name}</h2>
                <p className="text-gray-600">{employee.position} • {employee.department}</p>
                <p className="text-sm text-gray-500 mt-1">Start Date: {employee.startDate}</p>
              </div>
            </div>
            <Badge className="bg-blue-100 text-blue-700">Onboarding</Badge>
          </div>

          <div className="space-y-2">
            <div className="flex items-center justify-between text-sm">
              <span className="text-gray-600">Overall Progress</span>
              <span className="font-semibold text-gray-900">{employee.progress}%</span>
            </div>
            <Progress value={employee.progress} className="h-2" />
          </div>
        </div>

        {/* Checklist Sections */}
        <div className="space-y-6">
          {checklistSections.map((section, sectionIndex) => (
            <div key={sectionIndex} className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
              <div className="bg-gray-50 border-b border-gray-200 px-6 py-4">
                <div className="flex items-center justify-between">
                  <h3 className="text-lg font-semibold text-gray-900">{section.title}</h3>
                  {getSectionStatusBadge(section.status)}
                </div>
              </div>

              <div className="divide-y divide-gray-200">
                {section.tasks.map((task, taskIndex) => {
                  const Icon = task.icon;
                  return (
                    <div key={taskIndex} className="p-6 hover:bg-gray-50 transition-colors">
                      <div className="flex items-start gap-4">
                        <div className="flex-shrink-0 mt-1">
                          {getStatusIcon(task.status)}
                        </div>
                        <div className="flex-1">
                          <div className="flex items-start justify-between mb-2">
                            <div className="flex items-center gap-2">
                              <Icon className="w-5 h-5 text-gray-400" />
                              <h4 className="font-medium text-gray-900">{task.title}</h4>
                            </div>
                            {getStatusBadge(task.status)}
                          </div>
                          <p className="text-sm text-gray-600 mb-3">{task.description}</p>
                          <div className="flex items-center gap-6 text-sm text-gray-500">
                            <div className="flex items-center gap-2">
                              <User className="w-4 h-4" />
                              <span>{task.assignee}</span>
                            </div>
                            <div className="flex items-center gap-2">
                              <Calendar className="w-4 h-4" />
                              <span>Due: {task.dueDate}</span>
                            </div>
                          </div>
                        </div>
                        {task.status === "pending" && (
                          <Button size="sm" variant="outline">
                            Mark Complete
                          </Button>
                        )}
                        {task.status === "in-progress" && (
                          <Button size="sm" className="bg-blue-600 hover:bg-blue-700 text-white">
                            Complete
                          </Button>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          ))}
        </div>

        {/* Action Buttons */}
        <div className="flex items-center justify-between mt-8">
          <Link to="/karnovate/hrm/onboarding">
            <Button variant="outline">Back to Onboarding</Button>
          </Link>
          <div className="flex gap-3">
            <Button variant="outline">Export Checklist</Button>
            <Button className="bg-orange-500 hover:bg-orange-600 text-white">
              Send Reminder
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
