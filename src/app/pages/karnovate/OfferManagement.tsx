import { FileText, CheckCircle, AlertCircle, XCircle, Plus, Download, Edit } from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "../../components/ui/avatar";

export function OfferManagement() {
  const pendingOffers = [
    {
      name: "Alex Rodriguez",
      role: "Senior Frontend Developer",
      avatar: "https://i.pravatar.cc/150?img=12",
      salary: "$120,000",
      salaryType: "Base Salary",
      sentDate: "Jan 10, 2024",
      expiresDate: "Jan 25, 2024",
      status: "Pending",
      statusBadge: "bg-blue-100 text-blue-700",
    },
    {
      name: "Emma Thompson",
      role: "Product Manager",
      avatar: "https://i.pravatar.cc/150?img=9",
      salary: "$135,000",
      salaryType: "Base Salary",
      sentDate: "Jan 12, 2024",
      expiresDate: "Jan 26, 2024",
      status: "Negotiating",
      statusBadge: "bg-yellow-100 text-yellow-700",
    },
    {
      name: "Michael Chen",
      role: "Backend Engineer",
      avatar: "https://i.pravatar.cc/150?img=7",
      salary: "$115,000",
      salaryType: "Base Salary",
      sentDate: "Jan 8, 2024",
      expiresDate: "Jan 22, 2024",
      status: "Pending",
      statusBadge: "bg-blue-100 text-blue-700",
    },
  ];

  const offerTemplates = [
    {
      title: "Software Engineer",
      icon: "💻",
      color: "text-blue-600",
      salary: "$90K - $150K",
      benefits: [
        "Base salary: $90K - $150K",
        "Equity package included",
        "Health & dental benefits",
        "4 weeks PTO",
      ],
      usedTimes: 15,
    },
    {
      title: "Product Manager",
      icon: "📊",
      color: "text-purple-600",
      salary: "$120K - $180K",
      benefits: [
        "Base salary: $120K - $180K",
        "Performance bonuses",
        "Stock options",
        "Flexible work arrangement",
      ],
      usedTimes: 8,
    },
    {
      title: "UI/UX Designer",
      icon: "✏️",
      color: "text-pink-600",
      salary: "$80K - $130K",
      benefits: [
        "Base salary: $80K - $130K",
        "Creative development budget",
        "Conference attendance",
        "Remote work options",
      ],
      usedTimes: 6,
    },
  ];

  const recentActivity = [
    {
      icon: CheckCircle,
      iconColor: "text-green-600",
      bgColor: "bg-green-50",
      action: "Sarah Wilson accepted the offer",
      details: "Senior Frontend Developer • $125,000 base salary",
      time: "2 hours ago",
    },
    {
      icon: AlertCircle,
      iconColor: "text-yellow-600",
      bgColor: "bg-yellow-50",
      action: "Emma Thompson requested salary negotiation",
      details: "Product Manager • Requested $140,000 (current: $135,000)",
      time: "5 hours ago",
    },
    {
      icon: FileText,
      iconColor: "text-blue-600",
      bgColor: "bg-blue-50",
      action: "New offer sent to David Park",
      details: "Backend Engineer • $118,000 base salary",
      time: "1 day ago",
    },
    {
      icon: XCircle,
      iconColor: "text-red-600",
      bgColor: "bg-red-50",
      action: "James Miller declined the offer",
      details: "Full Stack Developer • Reason: Better offer elsewhere",
      time: "2 days ago",
    },
  ];

  return (
    <div className="p-6">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Offer Management</h1>
          <nav className="flex items-center gap-2 text-sm text-gray-500 mt-2">
            <span className="text-blue-600">Home</span>
            <span>/</span>
            <span className="text-blue-600">Recruitment</span>
            <span>/</span>
            <span className="text-gray-900">Offers</span>
          </nav>
        </div>
        <div className="flex gap-3">
          <button className="px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 flex items-center gap-2">
            <Download className="w-4 h-4" />
            Export Report
          </button>
          <button className="px-4 py-2 bg-green-500 text-white rounded-lg hover:bg-green-600 flex items-center gap-2">
            <Plus className="w-4 h-4" />
            Create Offer
          </button>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 mb-8">
        <h2 className="font-bold text-gray-900 mb-6">Offer Overview</h2>

        <div className="grid grid-cols-4 gap-6">
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 bg-blue-100 rounded-xl flex items-center justify-center">
              <FileText className="w-7 h-7 text-blue-600" />
            </div>
            <div>
              <p className="text-3xl font-bold text-blue-600">5</p>
              <p className="text-sm text-gray-600">Pending</p>
              <p className="text-xs text-gray-500">Awaiting response</p>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <div className="w-14 h-14 bg-green-100 rounded-xl flex items-center justify-center">
              <CheckCircle className="w-7 h-7 text-green-600" />
            </div>
            <div>
              <p className="text-3xl font-bold text-green-600">12</p>
              <p className="text-sm text-gray-600">Accepted</p>
              <p className="text-xs text-gray-500">This month</p>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <div className="w-14 h-14 bg-yellow-100 rounded-xl flex items-center justify-center">
              <AlertCircle className="w-7 h-7 text-yellow-600" />
            </div>
            <div>
              <p className="text-3xl font-bold text-yellow-600">3</p>
              <p className="text-sm text-gray-600">Under Review</p>
              <p className="text-xs text-gray-500">Negotiation phase</p>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <div className="w-14 h-14 bg-red-100 rounded-xl flex items-center justify-center">
              <XCircle className="w-7 h-7 text-red-600" />
            </div>
            <div>
              <p className="text-3xl font-bold text-red-600">4</p>
              <p className="text-sm text-gray-600">Declined</p>
              <p className="text-xs text-gray-500">This month</p>
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-3 gap-6">
        {/* Pending Offers */}
        <div className="col-span-2 space-y-6">
          <div className="bg-white rounded-xl shadow-sm border border-gray-200">
            <div className="p-6 border-b border-gray-200 flex items-center justify-between">
              <div>
                <h2 className="text-lg font-bold text-gray-900">Pending Offers</h2>
                <div className="flex items-center gap-3 mt-2">
                  <select className="px-3 py-1 border border-gray-300 rounded text-sm">
                    <option>All Positions</option>
                    <option>Engineering</option>
                    <option>Product</option>
                    <option>Design</option>
                  </select>
                  <select className="px-3 py-1 border border-gray-300 rounded text-sm">
                    <option>All Departments</option>
                  </select>
                </div>
              </div>
            </div>

            <div className="p-6">
              <div className="space-y-4">
                {pendingOffers.map((offer, i) => (
                  <div key={i} className="border border-gray-200 rounded-xl p-6">
                    <div className="flex items-start gap-4 mb-4">
                      <Avatar className="w-14 h-14">
                        <AvatarImage src={offer.avatar} />
                        <AvatarFallback>{offer.name[0]}</AvatarFallback>
                      </Avatar>
                      <div className="flex-1">
                        <div className="flex items-center justify-between mb-2">
                          <div>
                            <h3 className="font-bold text-gray-900">{offer.name}</h3>
                            <p className="text-sm text-gray-600">{offer.role}</p>
                          </div>
                          <div className="flex items-center gap-2">
                            <span className={`px-3 py-1 rounded text-xs font-medium ${offer.statusBadge}`}>
                              {offer.status}
                            </span>
                            <button className="p-2 text-blue-600 hover:bg-blue-50 rounded">
                              <Edit className="w-4 h-4" />
                            </button>
                          </div>
                        </div>
                        <div className="grid grid-cols-3 gap-4 text-sm">
                          <div>
                            <p className="text-gray-500">Offer Amount</p>
                            <p className="font-bold text-gray-900">{offer.salary}</p>
                            <p className="text-xs text-gray-500">{offer.salaryType}</p>
                          </div>
                          <div>
                            <p className="text-gray-500">Sent Date</p>
                            <p className="font-medium text-gray-900">{offer.sentDate}</p>
                          </div>
                          <div>
                            <p className="text-gray-500">Expires</p>
                            <p className="font-medium text-red-600">{offer.expiresDate}</p>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="flex gap-2">
                      <button className="px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 text-sm">
                        View Details
                      </button>
                      <button className="px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 text-sm">
                        Send Reminder
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Offer Templates */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <h2 className="text-lg font-bold text-gray-900 mb-6">Offer Templates</h2>

            <div className="grid grid-cols-3 gap-6">
              {offerTemplates.map((template, i) => (
                <div key={i} className="border border-gray-200 rounded-xl p-4 hover:border-blue-500 transition-colors">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-10 h-10 bg-gray-100 rounded-lg flex items-center justify-center text-2xl">
                      {template.icon}
                    </div>
                    <div>
                      <h3 className="font-bold text-gray-900 text-sm">{template.title}</h3>
                    </div>
                  </div>
                  <ul className="space-y-2 mb-4">
                    {template.benefits.map((benefit, j) => (
                      <li key={j} className="text-xs text-gray-600 flex items-start gap-1">
                        <span className="text-green-600 mt-0.5">•</span>
                        {benefit}
                      </li>
                    ))}
                  </ul>
                  <div className="flex items-center justify-between pt-4 border-t border-gray-200">
                    <span className="text-xs text-gray-500">Used {template.usedTimes} times</span>
                    <button className="px-3 py-1 bg-blue-500 text-white rounded text-xs hover:bg-blue-600">
                      Use Template
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Recent Activity */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <h2 className="text-lg font-bold text-gray-900 mb-6">Recent Activity</h2>

          <div className="space-y-4">
            {recentActivity.map((activity, i) => (
              <div key={i} className={`${activity.bgColor} border border-gray-200 rounded-lg p-4`}>
                <div className="flex items-start gap-3">
                  <div className={`w-10 h-10 ${activity.bgColor} rounded-full flex items-center justify-center flex-shrink-0`}>
                    <activity.icon className={`w-5 h-5 ${activity.iconColor}`} />
                  </div>
                  <div className="flex-1">
                    <p className="font-medium text-gray-900 text-sm mb-1">{activity.action}</p>
                    <p className="text-xs text-gray-600 mb-2">{activity.details}</p>
                    <p className="text-xs text-gray-500">{activity.time}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
