import { CheckCircle, Clock, TrendingUp, Download, Eye, Mail } from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "../../components/ui/avatar";

export function OfferAcceptance() {
  const stats = [
    { label: "Accepted", value: "6", sublabel: "This month", icon: CheckCircle, color: "bg-green-500" },
    { label: "Onboarding", value: "8", sublabel: "In progress", icon: Clock, color: "bg-blue-500" },
    { label: "Started", value: "3", sublabel: "First week", icon: TrendingUp, color: "bg-purple-500" },
    { label: "Acceptance Rate", value: "85%", sublabel: "This quarter", icon: TrendingUp, color: "bg-orange-500" },
  ];

  const acceptedOffers = [
    {
      name: "Sarah Wilson",
      avatar: "https://i.pravatar.cc/150?img=5",
      role: "Senior Frontend Developer",
      department: "Engineering",
      salary: "$125,000",
      status: "onboarding",
      startDate: "Jan 15, 2024",
      offerDate: "Feb 1, 2024",
      progress: 75,
    },
    {
      name: "David Park",
      avatar: "https://i.pravatar.cc/150?img=8",
      role: "Backend Engineer",
      department: "Engineering",
      salary: "$118,000",
      status: "started",
      startDate: "Jan 18, 2024",
      offerDate: "Feb 5, 2024",
      progress: 100,
    },
    {
      name: "Marcus Johnson",
      avatar: "https://i.pravatar.cc/150?img=12",
      role: "Full Stack Developer",
      department: "Engineering",
      salary: "$110,000",
      status: "onboarding",
      startDate: "Jan 28, 2024",
      offerDate: "Feb 12, 2024",
      progress: 45,
    },
  ];

  const onboardingProgress = [
    { name: "Sarah Wilson", step: "IT Setup Complete", progress: 75, avatar: "https://i.pravatar.cc/150?img=5" },
    { name: "Marcus Johnson", step: "IT Setup", progress: 45, avatar: "https://i.pravatar.cc/150?img=12" },
  ];

  return (
    <div className="p-6">
      <div className="mb-6">
        <h1 className="text-3xl font-bold text-gray-900">Offer Acceptance</h1>
        <nav className="flex items-center gap-2 text-sm text-gray-500 mt-2">
          <span>Home</span>
          <span>/</span>
          <span>Recruitment</span>
          <span>/</span>
          <span className="text-gray-900">Acceptance</span>
        </nav>
      </div>

      {/* Overview Stats */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 mb-6">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-lg font-bold text-gray-900">Acceptance Overview</h2>
          <div className="flex gap-2">
            <button className="px-4 py-2 bg-green-500 text-white rounded-lg hover:bg-green-600 flex items-center gap-2">
              <TrendingUp className="w-4 h-4" />
              Track Acceptance
            </button>
            <button className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 flex items-center gap-2">
              <Download className="w-4 h-4" />
              Export Report
            </button>
          </div>
        </div>

        <div className="grid grid-cols-4 gap-6">
          {stats.map((stat) => (
            <div key={stat.label} className="text-center">
              <div className={`${stat.color} w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-3`}>
                <stat.icon className="w-6 h-6 text-white" />
              </div>
              <p className="text-3xl font-bold text-gray-900">{stat.value}</p>
              <p className="text-sm font-medium text-gray-700 mt-1">{stat.label}</p>
              <p className="text-xs text-gray-500">{stat.sublabel}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Filters */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-4 mb-6 flex items-center gap-4">
        <select className="px-4 py-2 border border-gray-300 rounded-lg">
          <option>All Positions</option>
          <option>Engineering</option>
          <option>Design</option>
        </select>
        <select className="px-4 py-2 border border-gray-300 rounded-lg">
          <option>All Status</option>
          <option>Onboarding</option>
          <option>Started</option>
        </select>
      </div>

      {/* Accepted Offers */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 mb-6">
        <div className="p-6 border-b border-gray-200">
          <h2 className="text-lg font-bold text-gray-900">Accepted Offers</h2>
        </div>
        <div className="divide-y divide-gray-200">
          {acceptedOffers.map((offer) => (
            <div key={offer.name} className="p-6 hover:bg-gray-50">
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center gap-4">
                  <Avatar className="w-12 h-12">
                    <AvatarImage src={offer.avatar} />
                    <AvatarFallback>{offer.name[0]}</AvatarFallback>
                  </Avatar>
                  <div>
                    <h3 className="font-bold text-gray-900">{offer.name}</h3>
                    <p className="text-sm text-blue-600">{offer.role}</p>
                    <p className="text-sm text-gray-500">{offer.department}</p>
                  </div>
                </div>
                
                <div className="text-right">
                  <p className="text-lg font-bold text-gray-900">{offer.salary}</p>
                  <p className="text-sm text-gray-500">Base Salary</p>
                </div>
              </div>

              <div className="grid grid-cols-3 gap-4 mb-4">
                <div>
                  <p className="text-sm text-gray-600">Start Date</p>
                  <p className="font-medium text-gray-900">{offer.startDate}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-600">Offer Date</p>
                  <p className="font-medium text-gray-900">{offer.offerDate}</p>
                </div>
                <div>
                  <span className={`px-3 py-1 rounded-full text-sm font-medium ${
                    offer.status === "started" ? "bg-green-100 text-green-700" :
                    "bg-blue-100 text-blue-700"
                  }`}>
                    {offer.status === "started" ? "Started" : "Onboarding"}
                  </span>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <button className="px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 flex items-center gap-2">
                  <Eye className="w-4 h-4" />
                  View Profile
                </button>
                <button className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 flex items-center gap-2">
                  <Mail className="w-4 h-4" />
                  Send Message
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Onboarding Progress */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200">
        <div className="p-6 border-b border-gray-200">
          <h2 className="text-lg font-bold text-gray-900">Onboarding Progress</h2>
        </div>
        <div className="divide-y divide-gray-200">
          {onboardingProgress.map((item) => (
            <div key={item.name} className="p-6">
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-3">
                  <Avatar>
                    <AvatarImage src={item.avatar} />
                    <AvatarFallback>{item.name[0]}</AvatarFallback>
                  </Avatar>
                  <div>
                    <p className="font-medium text-gray-900">{item.name}</p>
                    <p className="text-sm text-gray-600">{item.step}</p>
                  </div>
                </div>
                <span className="text-sm font-medium text-gray-900">{item.progress}% Complete</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div 
                  className="bg-green-500 h-2 rounded-full transition-all"
                  style={{ width: `${item.progress}%` }}
                />
              </div>
              
              <div className="flex gap-2 mt-4">
                {["Documents Submitted", "IT Setup Complete", "Security Training"].map((step, i) => (
                  <div key={step} className={`flex items-center gap-2 text-sm ${
                    i < (item.progress / 33) ? "text-green-600" : "text-gray-400"
                  }`}>
                    <CheckCircle className="w-4 h-4" />
                    <span>{step}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
