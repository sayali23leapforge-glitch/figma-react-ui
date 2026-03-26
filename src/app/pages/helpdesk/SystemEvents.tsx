import { Activity, ArrowRight, Filter, TrendingUp } from "lucide-react";
import { PieChart, Pie, Cell, ResponsiveContainer, Legend } from "recharts";

export function SystemEvents() {
  const stats = [
    { label: "Events Today", value: "1,247", change: "+6.8k from yesterday", color: "bg-purple-500" },
    { label: "Processing", value: "43", change: "in queue", color: "bg-blue-500" },
    { label: "Completed", value: "1,189", change: "+4.3k success rate", color: "bg-green-500" },
    { label: "Failed", value: "15", change: "requires attention", color: "bg-red-500" },
  ];

  const flowSteps = [
    {
      phase: 1,
      title: "Event Captured",
      subtitle: "Incoming event logged",
      color: "bg-purple-500",
      items: ["Timestamp recorded", "Event type identified", "Metadata extracted", "Priority assigned"],
      percentage: 25,
    },
    {
      phase: 2,
      title: "Rules Evaluated",
      subtitle: "Business logic applied",
      color: "bg-blue-500",
      items: ["Automated rules checked", "Conditions validated", "Workflow triggered", "Actions queued"],
      percentage: 68,
    },
    {
      phase: 3,
      title: "Recipients Filtered",
      subtitle: "Target audience selected",
      color: "bg-green-500",
      items: ["User preferences checked", "Permissions validated", "Notification list created", "Delivery optimized"],
      percentage: 92,
    },
  ];

  const eventData = [
    { name: "Ticket Created", value: 583, color: "#8b5cf6" },
    { name: "Status Update", value: 354, color: "#3b82f6" },
    { name: "Comment Added", value: 187, color: "#10b981" },
    { name: "Assignment", value: 123, color: "#f59e0b" },
  ];

  const liveEvents = [
    {
      id: "EVT-001",
      type: "Ticket Created",
      eventId: "TKT-2024-00145*",
      ticket: "#TK-001",
      priority: "High",
      status: "Processing rules",
      time: "Just now",
    },
    {
      id: "EVT-002",
      type: "Agent Assignment",
      eventId: "Event ID: EVT-2024-00148",
      ticket: "#TK-024",
      priority: "Medium",
      status: "Notification sent",
      time: "2m ago",
    },
    {
      id: "EVT-003",
      type: "Ticket Resolved",
      eventId: "Event ID: EVT-2024-00146",
      ticket: "#TK-003",
      priority: "Low",
      status: "Completed",
      time: "5m ago",
    },
  ];

  return (
    <div className="p-6">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">System Event Monitor</h1>
          <p className="text-gray-500">Real-time event tracking and processing</p>
        </div>
        <button className="px-4 py-2 bg-purple-500 text-white rounded-lg font-medium hover:bg-purple-600 flex items-center gap-2">
          <Activity className="w-4 h-4" />
          Create Event
        </button>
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

      {/* Event Processing Flow */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-8 mb-8">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-bold text-gray-900">Event Processing Flow</h2>
          <div className="flex items-center gap-2">
            <span className="px-3 py-1 bg-purple-100 text-purple-700 rounded-full text-xs font-medium">
              Real-time
            </span>
            <span className="px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-xs font-medium">
              Automated
            </span>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {flowSteps.map((step, index) => (
            <div key={step.phase} className="relative">
              <div className={`${step.color} h-2 rounded-full mb-4`}>
                <div 
                  className="bg-white h-full rounded-full transition-all"
                  style={{ width: `${100 - step.percentage}%`, marginLeft: 'auto' }}
                />
              </div>
              
              <div className="bg-gradient-to-br from-gray-50 to-white rounded-xl p-6 border border-gray-200">
                <div className="flex items-center justify-between mb-4">
                  <div className={`${step.color} w-10 h-10 rounded-lg flex items-center justify-center`}>
                    <span className="text-white font-bold">{step.phase}</span>
                  </div>
                  <span className="text-2xl font-bold text-gray-900">{step.percentage}%</span>
                </div>

                <h3 className="font-bold text-gray-900 mb-1">{step.title}</h3>
                <p className="text-sm text-gray-500 mb-4">{step.subtitle}</p>

                <ul className="space-y-2">
                  {step.items.map((item, i) => (
                    <li key={i} className="flex items-center gap-2 text-xs text-gray-600">
                      <div className={`w-1.5 h-1.5 ${step.color} rounded-full`}></div>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {index < flowSteps.length - 1 && (
                <div className="hidden md:block absolute top-6 left-full w-full">
                  <ArrowRight className="w-6 h-6 text-gray-300 -ml-3" />
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Event Processing Pipeline */}
        <div className="mt-8 grid grid-cols-3 gap-6">
          <div className="bg-purple-50 rounded-xl p-4 border border-purple-200">
            <div className="flex items-center gap-2 mb-2">
              <Activity className="w-5 h-5 text-purple-600" />
              <h4 className="font-medium text-gray-900">Event Queue</h4>
            </div>
            <p className="text-sm text-gray-600 mb-2">Events buffered for processing</p>
            <div className="bg-purple-200 h-2 rounded-full overflow-hidden">
              <div className="bg-purple-600 h-full" style={{ width: "25%" }}></div>
            </div>
            <p className="text-xs text-gray-500 mt-1">25%</p>
          </div>

          <div className="bg-blue-50 rounded-xl p-4 border border-blue-200">
            <div className="flex items-center gap-2 mb-2">
              <TrendingUp className="w-5 h-5 text-blue-600" />
              <h4 className="font-medium text-gray-900">Processing Engine</h4>
            </div>
            <p className="text-sm text-gray-600 mb-2">Rules and logic execution</p>
            <div className="bg-blue-200 h-2 rounded-full overflow-hidden">
              <div className="bg-blue-600 h-full" style={{ width: "68%" }}></div>
            </div>
            <p className="text-xs text-gray-500 mt-1">68%</p>
          </div>

          <div className="bg-green-50 rounded-xl p-4 border border-green-200">
            <div className="flex items-center gap-2 mb-2">
              <Filter className="w-5 h-5 text-green-600" />
              <h4 className="font-medium text-gray-900">Delivery Queue</h4>
            </div>
            <p className="text-sm text-gray-600 mb-2">Ready for notification dispatch</p>
            <div className="bg-green-200 h-2 rounded-full overflow-hidden">
              <div className="bg-green-600 h-full" style={{ width: "92%" }}></div>
            </div>
            <p className="text-xs text-gray-500 mt-1">92%</p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Live Event Stream */}
        <div className="lg:col-span-2 bg-white rounded-xl shadow-sm border border-gray-200">
          <div className="p-6 border-b border-gray-200 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <h2 className="text-lg font-bold text-gray-900">Live Event Stream</h2>
              <div className="flex items-center gap-2 bg-green-50 px-2 py-1 rounded">
                <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                <span className="text-xs font-medium text-green-700">Live</span>
              </div>
            </div>
            <button className="px-3 py-1 border border-gray-300 rounded text-sm hover:bg-gray-50">
              Filter
            </button>
          </div>
          <div className="divide-y divide-gray-200">
            {liveEvents.map((event) => (
              <div key={event.id} className="p-6 hover:bg-gray-50">
                <div className="flex items-start justify-between mb-2">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-2">
                      <span className={`px-3 py-1 rounded text-xs font-medium ${
                        event.type === "Ticket Created" ? "bg-purple-100 text-purple-700" :
                        event.type === "Agent Assignment" ? "bg-blue-100 text-blue-700" :
                        "bg-green-100 text-green-700"
                      }`}>
                        {event.type}
                      </span>
                      <span className="text-xs text-gray-500">{event.time}</span>
                    </div>
                    <p className="text-sm font-mono text-gray-600">{event.eventId}</p>
                    <div className="flex items-center gap-4 mt-2 text-sm text-gray-600">
                      <span>Ticket: {event.ticket}</span>
                      <span className={`px-2 py-0.5 rounded text-xs ${
                        event.priority === "High" ? "bg-red-100 text-red-700" :
                        event.priority === "Medium" ? "bg-yellow-100 text-yellow-700" :
                        "bg-gray-100 text-gray-700"
                      }`}>
                        {event.priority}
                      </span>
                    </div>
                  </div>
                  <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                    event.status === "Completed" ? "bg-green-100 text-green-700" :
                    "bg-blue-100 text-blue-700"
                  }`}>
                    {event.status}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Event Types Distribution */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200">
          <div className="p-6 border-b border-gray-200">
            <h2 className="text-lg font-bold text-gray-900">Event Types Distribution</h2>
          </div>
          <div className="p-6">
            <ResponsiveContainer width="100%" height={200}>
              <PieChart>
                <Pie
                  data={eventData}
                  cx="50%"
                  cy="50%"
                  innerRadius={50}
                  outerRadius={80}
                  paddingAngle={2}
                  dataKey="value"
                >
                  {eventData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
              </PieChart>
            </ResponsiveContainer>
            
            <div className="mt-6 space-y-3">
              {eventData.map((item) => (
                <div key={item.name} className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 rounded" style={{ backgroundColor: item.color }}></div>
                    <span className="text-sm text-gray-700">{item.name}</span>
                  </div>
                  <span className="text-sm font-bold text-gray-900">{item.value}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Event Filters */}
          <div className="p-6 border-t border-gray-200">
            <h3 className="font-medium text-gray-900 mb-3">Event Filters</h3>
            <div className="space-y-2">
              <select className="w-full px-3 py-2 border border-gray-300 rounded text-sm">
                <option>All Types</option>
              </select>
              <select className="w-full px-3 py-2 border border-gray-300 rounded text-sm">
                <option>All Priorities</option>
              </select>
              <select className="w-full px-3 py-2 border border-gray-300 rounded text-sm">
                <option>All Status</option>
              </select>
              <select className="w-full px-3 py-2 border border-gray-300 rounded text-sm">
                <option>Last 24 Hours</option>
              </select>
              <button className="w-full px-4 py-2 bg-purple-500 text-white rounded text-sm font-medium hover:bg-purple-600">
                Apply Filters
              </button>
              <button className="w-full px-4 py-2 border border-gray-300 rounded text-sm hover:bg-gray-50">
                Reset Filters
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
