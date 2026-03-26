import { ArrowRight, Bell, Check, Shield, Users } from "lucide-react";

export function TicketLifecycle() {
  const stats = [
    { label: "Created", value: "1,247", change: "+8 today", color: "bg-blue-500" },
    { label: "In Progress", value: "43", change: "Active now", color: "bg-purple-500" },
    { label: "Resolved", value: "1,189", change: "+74 today", color: "bg-green-500" },
    { label: "Success Rate", value: "98%", change: "+2% avg", color: "bg-orange-500" },
  ];

  const lifecycle = [
    {
      step: "Created",
      title: "Ticket Created",
      description: "Customer submits request",
      icon: Bell,
      color: "bg-blue-500",
      details: ["Auto-assigned", "Priority set", "Tags applied"],
    },
    {
      step: "Triage",
      title: "Initial Review",
      description: "Agent assessment",
      icon: Users,
      color: "bg-purple-500",
      details: ["Agent assigned", "Category confirmed", "SLA started"],
    },
    {
      step: "Resolution",
      title: "Work in Progress",
      description: "Issue being resolved",
      icon: Shield,
      color: "bg-orange-500",
      details: ["Solution applied", "Customer updated", "Testing done"],
    },
    {
      step: "Closed",
      title: "Ticket Closed",
      description: "Successfully resolved",
      icon: Check,
      color: "bg-green-500",
      details: ["Customer satisfied", "Feedback collected", "Archived"],
    },
  ];

  const recentActivity = [
    {
      id: "TKT-1850",
      title: "Password reset request",
      customer: "Emma Wilson",
      status: "closed",
      resolution: "15m",
      agent: "Alex Morgan",
    },
    {
      id: "TKT-1849",
      title: "Feature inquiry about API limits",
      customer: "David Chen",
      status: "in-progress",
      resolution: "2h 30m",
      agent: "Sarah Johnson",
    },
    {
      id: "TKT-1848",
      title: "Billing discrepancy report",
      customer: "Michael Brown",
      status: "closed",
      resolution: "45m",
      agent: "Mike Davis",
    },
  ];

  return (
    <div className="p-6">
      <div className="mb-6">
        <h1 className="text-3xl font-bold text-gray-900">Ticket Lifecycle</h1>
        <p className="text-gray-500">Track tickets through their complete journey</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
        {stats.map((stat) => (
          <div key={stat.label} className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <div className={`w-2 h-2 ${stat.color} rounded-full mb-3`}></div>
            <p className="text-3xl font-bold text-gray-900">{stat.value}</p>
            <p className="text-sm font-medium text-gray-700 mt-1">{stat.label}</p>
            <p className="text-xs text-gray-500 mt-1">{stat.change}</p>
          </div>
        ))}
      </div>

      {/* Lifecycle Flow */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-8 mb-8">
        <h2 className="text-xl font-bold text-gray-900 mb-6">Ticket Journey</h2>
        
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          {lifecycle.map((stage, index) => (
            <div key={stage.step} className="relative">
              <div className="flex flex-col items-center text-center">
                {/* Icon */}
                <div className={`${stage.color} w-16 h-16 rounded-full flex items-center justify-center mb-4 shadow-lg`}>
                  <stage.icon className="w-8 h-8 text-white" />
                </div>
                
                {/* Content */}
                <h3 className="font-bold text-gray-900 mb-1">{stage.title}</h3>
                <p className="text-sm text-gray-500 mb-4">{stage.description}</p>
                
                {/* Details */}
                <div className="w-full bg-gray-50 rounded-lg p-4">
                  <ul className="space-y-2 text-xs text-gray-600">
                    {stage.details.map((detail, i) => (
                      <li key={i} className="flex items-center gap-2">
                        <Check className="w-3 h-3 text-green-500 flex-shrink-0" />
                        <span>{detail}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
              
              {/* Arrow */}
              {index < lifecycle.length - 1 && (
                <div className="hidden md:block absolute top-8 left-full w-full">
                  <ArrowRight className="w-6 h-6 text-gray-300 -ml-3" />
                </div>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Recent Activity */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200">
        <div className="p-6 border-b border-gray-200">
          <h2 className="text-xl font-bold text-gray-900">Recent Activity</h2>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50 border-b border-gray-200">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Ticket ID</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Title</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Customer</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Agent</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Status</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Resolution Time</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {recentActivity.map((ticket) => (
                <tr key={ticket.id} className="hover:bg-gray-50">
                  <td className="px-6 py-4 text-sm font-mono text-gray-900">{ticket.id}</td>
                  <td className="px-6 py-4 text-sm text-gray-900">{ticket.title}</td>
                  <td className="px-6 py-4 text-sm text-gray-600">{ticket.customer}</td>
                  <td className="px-6 py-4 text-sm text-gray-600">{ticket.agent}</td>
                  <td className="px-6 py-4">
                    <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                      ticket.status === "closed" ? "bg-green-100 text-green-700" :
                      "bg-purple-100 text-purple-700"
                    }`}>
                      {ticket.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-sm text-gray-600">{ticket.resolution}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
