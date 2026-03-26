import { Calendar, Users, TrendingUp, Plus, Edit, Copy, Trash2 } from "lucide-react";

export function AccrualRules() {
  const rules = [
    {
      id: "rule-001",
      name: "Annual Leave Accrual",
      type: "Vacation accrual",
      icon: Calendar,
      color: "bg-blue-500",
      accrualRate: "2.08 days/month",
      maxCarryOver: "5 days",
      waitingPeriod: "90 days",
      prorated: true,
      employees: 247,
      status: "active",
    },
    {
      id: "rule-002",
      name: "Sick Leave Accrual",
      type: "Medical accrual",
      icon: Calendar,
      color: "bg-red-500",
      accrualRate: "1.0 day/month",
      maxCarryOver: "3 days",
      waitingPeriod: "30 days",
      prorated: true,
      employees: 247,
      status: "active",
    },
    {
      id: "rule-003",
      name: "Personal Time Accrual",
      type: "Personal days",
      icon: Users,
      color: "bg-green-500",
      accrualRate: "2.0 days/quarter",
      maxCarryOver: "2 days",
      waitingPeriod: "180 days",
      prorated: false,
      employees: 198,
      status: "active",
    },
  ];

  const insights = [
    { label: "Total Active Rules", value: "6", icon: Calendar },
    { label: "Employees Covered", value: "247", icon: Users },
    { label: "Avg Accrual Rate", value: "1.69", icon: TrendingUp },
  ];

  return (
    <div className="p-6">
      <div className="mb-6">
        <h1 className="text-3xl font-bold text-gray-900">Accrual Rules Management</h1>
        <nav className="flex items-center gap-2 text-sm text-gray-500 mt-2">
          <span>Home</span>
          <span>/</span>
          <span>HRM</span>
          <span>/</span>
          <span>Leave Management</span>
          <span>/</span>
          <span className="text-gray-900">Accrual Rules</span>
        </nav>
      </div>

      {/* Tabs */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 mb-6">
        <div className="border-b border-gray-200 px-6">
          <nav className="flex gap-8">
            {["General Policies", "Leave Types", "Accrual Rules", "Approval Rules", "Calendar Settings"].map((tab, i) => (
              <button
                key={tab}
                className={`py-4 text-sm font-medium border-b-2 transition-colors ${
                  i === 2
                    ? "border-orange-500 text-orange-600"
                    : "border-transparent text-gray-500 hover:text-gray-700"
                }`}
              >
                {tab}
              </button>
            ))}
          </nav>
        </div>
      </div>

      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-2">
          <span className="px-3 py-1 bg-green-100 text-green-700 rounded-full text-sm font-medium flex items-center gap-2">
            <div className="w-2 h-2 bg-green-500 rounded-full"></div>
            6 Active Rules
          </span>
          <span className="px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-sm font-medium flex items-center gap-2">
            <Users className="w-3 h-3" />
            All Configured
          </span>
        </div>
        <button className="px-4 py-2 bg-orange-500 text-white rounded-lg hover:bg-orange-600 flex items-center gap-2">
          <Plus className="w-4 h-4" />
          Add Accrual Rule
        </button>
      </div>

      {/* Accrual Rules Grid */}
      <div className="grid grid-cols-1 gap-6 mb-6">
        {rules.map((rule) => (
          <div key={rule.id} className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
            <div className="p-6">
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center gap-4">
                  <div className={`${rule.color} w-12 h-12 rounded-lg flex items-center justify-center`}>
                    <rule.icon className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-gray-900">{rule.name}</h3>
                    <p className="text-sm text-gray-500">{rule.type}</p>
                  </div>
                </div>
                
                <div className="flex items-center gap-2">
                  <span className="px-3 py-1 bg-green-100 text-green-700 rounded-full text-xs font-medium">
                    {rule.status}
                  </span>
                  <button className="p-2 hover:bg-gray-100 rounded">
                    <Edit className="w-4 h-4 text-gray-600" />
                  </button>
                  <button className="p-2 hover:bg-gray-100 rounded">
                    <Copy className="w-4 h-4 text-gray-600" />
                  </button>
                  <button className="p-2 hover:bg-gray-100 rounded">
                    <Trash2 className="w-4 h-4 text-red-600" />
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-5 gap-6">
                <div>
                  <p className="text-sm text-gray-600 mb-1">Accrual Rate</p>
                  <p className="font-bold text-gray-900">{rule.accrualRate}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-600 mb-1">Frequency</p>
                  <p className="font-bold text-gray-900">
                    {rule.accrualRate.includes("month") ? "Monthly" : "Quarterly"}
                  </p>
                </div>
                <div>
                  <p className="text-sm text-gray-600 mb-1">Max Carry Over</p>
                  <p className="font-bold text-gray-900">{rule.maxCarryOver}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-600 mb-1">Employees</p>
                  <p className="font-bold text-gray-900">{rule.employees}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-600 mb-1">Status</p>
                  <p className="font-bold text-green-600">Active</p>
                </div>
              </div>

              <div className="mt-4 flex items-center gap-6 text-sm text-gray-600">
                <div className="flex items-center gap-2">
                  <Calendar className="w-4 h-4" />
                  <span>Waiting Period: {rule.waitingPeriod}</span>
                </div>
                <div className="flex items-center gap-2">
                  {rule.prorated ? (
                    <>
                      <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                      <span>Prorated: Yes</span>
                    </>
                  ) : (
                    <>
                      <div className="w-2 h-2 bg-red-500 rounded-full"></div>
                      <span>Prorated: No</span>
                    </>
                  )}
                </div>
              </div>
            </div>
            
            <div className={`${rule.color} h-1`}></div>
          </div>
        ))}
      </div>

      {/* Accrual Rules Configuration Table */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200">
        <div className="p-6 border-b border-gray-200 flex items-center justify-between">
          <h2 className="text-lg font-bold text-gray-900">Accrual Rules Configuration</h2>
          <div className="flex gap-2">
            <input
              type="text"
              placeholder="Search accrual rules..."
              className="px-4 py-2 border border-gray-300 rounded-lg"
            />
            <button className="p-2 border border-gray-300 rounded-lg hover:bg-gray-50">
              <TrendingUp className="w-4 h-4" />
            </button>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50 border-b border-gray-200">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Rule Name</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Accrual Rate</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Frequency</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Max Carry</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Employees</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Status</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {rules.map((rule) => (
                <tr key={rule.id} className="hover:bg-gray-50">
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <div className={`${rule.color} w-8 h-8 rounded-lg flex items-center justify-center`}>
                        <rule.icon className="w-4 h-4 text-white" />
                      </div>
                      <div>
                        <p className="font-medium text-gray-900">{rule.name}</p>
                        <p className="text-sm text-gray-500">{rule.type}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-sm font-medium text-gray-900">{rule.accrualRate.split(" ")[0]}</td>
                  <td className="px-6 py-4 text-sm text-gray-900">
                    {rule.accrualRate.includes("month") ? "Monthly" : "Quarterly"}
                  </td>
                  <td className="px-6 py-4 text-sm text-gray-900">{rule.maxCarryOver}</td>
                  <td className="px-6 py-4 text-sm text-gray-900">{rule.employees}</td>
                  <td className="px-6 py-4">
                    <span className="px-2 py-1 bg-green-100 text-green-700 rounded text-xs font-medium">
                      {rule.status}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-1">
                      <button className="p-1 hover:bg-gray-100 rounded">
                        <Edit className="w-4 h-4 text-blue-600" />
                      </button>
                      <button className="p-1 hover:bg-gray-100 rounded">
                        <Copy className="w-4 h-4 text-gray-600" />
                      </button>
                      <button className="p-1 hover:bg-gray-100 rounded">
                        <Trash2 className="w-4 h-4 text-red-600" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Accrual Insights */}
      <div className="mt-6 bg-white rounded-xl shadow-sm border border-gray-200 p-6">
        <h2 className="text-lg font-bold text-gray-900 mb-4">Accrual Insights</h2>
        <div className="grid grid-cols-3 gap-6">
          {insights.map((insight) => (
            <div key={insight.label} className="text-center">
              <insight.icon className="w-8 h-8 text-orange-500 mx-auto mb-2" />
              <p className="text-3xl font-bold text-gray-900">{insight.value}</p>
              <p className="text-sm text-gray-600">{insight.label}</p>
              <p className="text-xs text-gray-500 mt-1">days per month</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
