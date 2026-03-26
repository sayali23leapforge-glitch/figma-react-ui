import { Shield, Users, Monitor, TrendingUp, Database, CreditCard, CheckCircle, BarChart3, HeadphonesIcon, Zap, Crown, UserPlus, Package } from "lucide-react";
import { Badge } from "../../components/ui/badge";
import { Button } from "../../components/ui/button";
import { Progress } from "../../components/ui/progress";
import { Avatar, AvatarFallback, AvatarImage } from "../../components/ui/avatar";
import { Link } from "react-router";

export function SubscriptionConfiguration() {
  const subscriptionData = {
    tenant: {
      name: "Acme Corporation",
      id: "TNT-001",
      domain: "acme.example.com",
      initials: "AC",
    },
    plan: {
      name: "Enterprise",
      cost: "$2,499",
      billing: "Monthly Cost",
    },
    users: {
      current: 47,
      total: 100,
      percentage: 47,
    },
    storage: {
      current: "2.3 TB",
      total: "10 TB",
      percentage: 23,
    },
    billing: {
      status: "Current",
      nextPayment: "Feb 15, 2024",
      paymentMethod: "**** 4521",
      autoRenewal: "Enabled",
    },
    usage: {
      apiCalls: "847K / 1M",
      dataTransfer: "1.2 TB / 5 TB",
      supportTickets: "12 / Unlimited",
    },
  };

  const billingHistory = [
    { month: "January 2024", invoice: "#INV-2024-001", amount: "$2,499.00", status: "Paid" },
    { month: "December 2023", invoice: "#INV-2023-012", amount: "$2,499.00", status: "Paid" },
    { month: "November 2023", invoice: "#INV-2023-011", amount: "$2,499.00", status: "Paid" },
    { month: "October 2023", invoice: "#INV-2023-010", amount: "$1,999.00", status: "Paid" },
  ];

  const features = [
    { name: "SSO Integration", enabled: true },
    { name: "Advanced Analytics", enabled: true },
    { name: "24/7 Support", enabled: true },
    { name: "Custom Integrations", enabled: true },
  ];

  const upgrades = [
    {
      icon: Crown,
      iconBg: "bg-purple-100",
      iconColor: "text-purple-600",
      name: "Enterprise Plus",
      price: "$3,999/month",
      features: [
        "500 User Licenses",
        "50 TB Storage",
        "10M API Calls",
        "Dedicated Support",
      ],
      buttonText: "Upgrade to Plus",
      buttonClass: "bg-purple-600 hover:bg-purple-700",
    },
    {
      icon: UserPlus,
      iconBg: "bg-blue-100",
      iconColor: "text-blue-600",
      name: "Additional Users",
      price: "$25 per user/month",
      features: [
        "Add user licenses",
        "No plan change needed",
        "Instant activation",
        "Prorated billing",
      ],
      buttonText: "Add Users",
      buttonClass: "bg-blue-600 hover:bg-blue-700",
    },
    {
      icon: Package,
      iconBg: "bg-green-100",
      iconColor: "text-green-600",
      name: "Extra Storage",
      price: "$199 per TB/month",
      features: [
        "Additional storage space",
        "High-performance SSD",
        "Automatic scaling",
        "99.9% uptime SLA",
      ],
      buttonText: "Add Storage",
      buttonClass: "bg-green-600 hover:bg-green-700",
    },
  ];

  return (
    <div className="flex h-screen bg-gray-50">
      {/* Sidebar */}
      <div className="w-64 bg-slate-900 text-white flex flex-col">
        <div className="p-4 border-b border-slate-800">
          <div className="flex items-center gap-3">
            <div className="bg-orange-500 p-2 rounded-lg">
              <Shield className="w-5 h-5" />
            </div>
            <div>
              <h1 className="font-bold">Karnovate</h1>
              <p className="text-xs text-slate-400">Enterprise Suite</p>
            </div>
          </div>
          <div className="flex items-center gap-2 mt-3">
            <div className="w-2 h-2 bg-green-500 rounded-full" />
            <span className="text-xs text-green-400">Production</span>
          </div>
        </div>

        <div className="p-4 border-b border-slate-800">
          <div className="flex items-center gap-2">
            <div className="bg-blue-600 p-2 rounded-full">
              <Users className="w-4 h-4" />
            </div>
            <div>
              <p className="text-sm font-semibold">IAM Admin</p>
              <p className="text-xs text-slate-400">Identity & Access</p>
            </div>
          </div>
        </div>

        <nav className="flex-1 p-4 space-y-1">
          <Link
            to="/karnovate"
            className="flex items-center gap-3 px-3 py-2 rounded-lg text-slate-300 hover:bg-slate-800"
          >
            <Monitor className="w-4 h-4" />
            <span className="text-sm">Dashboard</span>
            <Badge className="ml-auto bg-orange-500 text-white">12</Badge>
          </Link>

          <div className="pt-4">
            <p className="text-xs text-slate-500 uppercase px-3 mb-2">Core Management</p>
            <Link
              to="/karnovate/tenants"
              className="flex items-center gap-3 px-3 py-2 rounded-lg bg-orange-500 text-white"
            >
              <Shield className="w-4 h-4" />
              <span className="text-sm">Tenants</span>
              <Badge className="ml-auto bg-orange-600 text-white">3</Badge>
            </Link>
            <Link
              to="/karnovate/users"
              className="flex items-center gap-3 px-3 py-2 rounded-lg text-slate-300 hover:bg-slate-800"
            >
              <Users className="w-4 h-4" />
              <span className="text-sm">Users</span>
              <Badge className="ml-auto bg-slate-700 text-white">247</Badge>
            </Link>
          </div>
        </nav>

        <div className="p-4 border-t border-slate-800">
          <div className="flex items-center gap-3">
            <Avatar className="w-10 h-10">
              <AvatarImage src="https://i.pravatar.cc/150?img=33" />
              <AvatarFallback>MC</AvatarFallback>
            </Avatar>
            <div>
              <p className="text-sm font-semibold">Michael Chen</p>
              <p className="text-xs text-slate-400">Super Admin</p>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Header */}
        <div className="bg-white border-b border-gray-200 px-8 py-6">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold text-gray-900">Subscription Configuration</h1>
              <nav className="flex items-center gap-2 text-sm text-gray-500 mt-1">
                <Link to="/karnovate" className="text-blue-600 hover:text-blue-700">Home</Link>
                <span>/</span>
                <Link to="/karnovate/iam" className="text-blue-600 hover:text-blue-700">IAM</Link>
                <span>/</span>
                <Link to="/karnovate/tenants" className="text-blue-600 hover:text-blue-700">Tenants</Link>
                <span>/</span>
                <span className="text-gray-900">Subscription</span>
              </nav>
            </div>
            <div className="flex items-center gap-3">
              <div className="relative">
                <div className="absolute -top-1 -right-1 w-5 h-5 bg-red-500 rounded-full flex items-center justify-center">
                  <span className="text-white text-xs font-semibold">3</span>
                </div>
                <Button variant="outline" size="icon" className="w-10 h-10">
                  <span className="text-xl">🔔</span>
                </Button>
              </div>
              <Button className="bg-orange-500 hover:bg-orange-600 text-white">
                ↑ Upgrade Plan
              </Button>
            </div>
          </div>
        </div>

        <div className="flex-1 overflow-auto p-8">
          {/* Tenant Header */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 mb-6">
            <div className="flex items-start justify-between">
              <div className="flex items-center gap-4">
                <div className="bg-blue-600 w-16 h-16 rounded-xl flex items-center justify-center">
                  <span className="text-white text-2xl font-bold">{subscriptionData.tenant.initials}</span>
                </div>
                <div>
                  <h2 className="text-xl font-bold text-gray-900">{subscriptionData.tenant.name}</h2>
                  <p className="text-gray-600">
                    Tenant ID: {subscriptionData.tenant.id} • Domain: {subscriptionData.tenant.domain}
                  </p>
                  <div className="flex items-center gap-3 mt-2">
                    <Badge className="bg-blue-100 text-blue-700">
                      <Crown className="w-3 h-3 mr-1" />
                      {subscriptionData.plan.name} Plan
                    </Badge>
                    <Badge className="bg-green-100 text-green-700">
                      <CheckCircle className="w-3 h-3 mr-1" />
                      Active
                    </Badge>
                    <span className="text-sm text-gray-600">
                      47 Users • Next billing: {subscriptionData.billing.nextPayment}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-3 gap-6 mb-6">
            {/* Current Plan */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
              <div className="flex items-center gap-3 mb-4">
                <div className="bg-purple-100 p-2 rounded-lg">
                  <Crown className="w-5 h-5 text-purple-600" />
                </div>
                <h3 className="font-semibold text-gray-900">{subscriptionData.plan.name} Plan</h3>
              </div>
              <div className="space-y-3 mb-4">
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600">{subscriptionData.plan.billing}</span>
                  <span className="font-bold text-gray-900">{subscriptionData.plan.cost}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600">User Licenses</span>
                  <span className="font-medium text-gray-900">{subscriptionData.users.current} / {subscriptionData.users.total}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600">Storage Used</span>
                  <span className="font-medium text-gray-900">{subscriptionData.storage.current} / {subscriptionData.storage.total}</span>
                </div>
              </div>
            </div>

            {/* Billing Status */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
              <div className="flex items-center gap-3 mb-4">
                <div className="bg-green-100 p-2 rounded-lg">
                  <CreditCard className="w-5 h-5 text-green-600" />
                </div>
                <h3 className="font-semibold text-gray-900">Billing Status</h3>
              </div>
              <div className="space-y-3">
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600">Next Payment</span>
                  <span className="font-medium text-gray-900">{subscriptionData.billing.nextPayment}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600">Payment Method</span>
                  <span className="font-medium text-gray-900">{subscriptionData.billing.paymentMethod}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600">Auto-Renewal</span>
                  <Badge className="bg-green-100 text-green-700">{subscriptionData.billing.autoRenewal}</Badge>
                </div>
              </div>
            </div>

            {/* Usage This Month */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
              <div className="flex items-center gap-3 mb-4">
                <div className="bg-blue-100 p-2 rounded-lg">
                  <BarChart3 className="w-5 h-5 text-blue-600" />
                </div>
                <h3 className="font-semibold text-gray-900">Usage This Month</h3>
              </div>
              <div className="space-y-3 text-sm">
                <div className="flex justify-between">
                  <span className="text-gray-600">API Calls</span>
                  <span className="font-medium text-gray-900">{subscriptionData.usage.apiCalls}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Data Transfer</span>
                  <span className="font-medium text-gray-900">{subscriptionData.usage.dataTransfer}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Support Tickets</span>
                  <span className="font-medium text-gray-900">{subscriptionData.usage.supportTickets}</span>
                </div>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-3 gap-6">
            {/* Plan Limits & Features */}
            <div className="col-span-2 bg-white rounded-xl shadow-sm border border-gray-200 p-6">
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-lg font-bold text-gray-900">Plan Limits & Features</h3>
                <Link to="/karnovate/subscription-settings" className="text-sm text-blue-600 hover:text-blue-700">
                  View All
                </Link>
              </div>

              <div className="space-y-6">
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center gap-2">
                      <Users className="w-4 h-4 text-gray-600" />
                      <span className="font-medium text-gray-900">User Licenses</span>
                    </div>
                    <span className="text-sm font-semibold text-gray-900">
                      {subscriptionData.users.current} / {subscriptionData.users.total}
                    </span>
                  </div>
                  <Progress value={subscriptionData.users.percentage} className="bg-gray-200" />
                  <style>{`.bg-gray-200 [data-slot="progress-indicator"] { background-color: #2563eb; }`}</style>
                </div>

                <div>
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center gap-2">
                      <Database className="w-4 h-4 text-gray-600" />
                      <span className="font-medium text-gray-900">Storage</span>
                    </div>
                    <span className="text-sm font-semibold text-gray-900">
                      {subscriptionData.storage.current} / {subscriptionData.storage.total}
                    </span>
                  </div>
                  <Progress value={subscriptionData.storage.percentage} className="bg-gray-200" />
                  <style>{`.bg-gray-200:nth-of-type(2) [data-slot="progress-indicator"] { background-color: #16a34a; }`}</style>
                </div>

                <div>
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center gap-2">
                      <Zap className="w-4 h-4 text-gray-600" />
                      <span className="font-medium text-gray-900">API Calls</span>
                    </div>
                    <span className="text-sm font-semibold text-gray-900">847K / 1M</span>
                  </div>
                  <Progress value={85} className="bg-gray-200" />
                  <style>{`.bg-gray-200:nth-of-type(3) [data-slot="progress-indicator"] { background-color: #ca8a04; }`}</style>
                </div>

                <div className="pt-4 border-t border-gray-200 space-y-2">
                  {features.map((feature, index) => (
                    <div key={index} className="flex items-center justify-between">
                      <span className="text-sm text-gray-700">{feature.name}</span>
                      <CheckCircle className="w-5 h-5 text-green-600" />
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Billing History */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-bold text-gray-900">Billing History</h3>
                <Link to="/karnovate/billing-history" className="text-sm text-blue-600 hover:text-blue-700">
                  View All
                </Link>
              </div>

              <div className="space-y-3">
                {billingHistory.map((item, index) => (
                  <div key={index} className="border-b border-gray-100 pb-3 last:border-0">
                    <div className="flex justify-between items-start mb-1">
                      <div>
                        <p className="font-medium text-gray-900 text-sm">{item.month}</p>
                        <p className="text-xs text-gray-600">{item.invoice}</p>
                      </div>
                      <Badge className="bg-green-100 text-green-700">
                        <CheckCircle className="w-3 h-3 mr-1" />
                        {item.status}
                      </Badge>
                    </div>
                    <p className="font-semibold text-gray-900">{item.amount}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Available Upgrades */}
          <div className="mt-6 bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <h3 className="text-lg font-bold text-gray-900 mb-2">Available Upgrades</h3>
            <p className="text-gray-600 mb-6">Enhance your subscription with additional features and capacity</p>

            <div className="grid grid-cols-3 gap-6">
              {upgrades.map((upgrade, index) => {
                const Icon = upgrade.icon;
                return (
                  <div key={index} className="border border-gray-200 rounded-xl p-6">
                    <div className={`${upgrade.iconBg} w-12 h-12 rounded-lg flex items-center justify-center mb-4`}>
                      <Icon className={`w-6 h-6 ${upgrade.iconColor}`} />
                    </div>
                    <h4 className="font-bold text-gray-900 mb-1">{upgrade.name}</h4>
                    <p className="text-sm text-gray-600 mb-4">{upgrade.price}</p>
                    <ul className="space-y-2 mb-6">
                      {upgrade.features.map((feature, idx) => (
                        <li key={idx} className="text-sm text-gray-700 flex items-start gap-2">
                          <span className="text-gray-400">•</span>
                          <span>{feature}</span>
                        </li>
                      ))}
                    </ul>
                    <Button className={`w-full text-white ${upgrade.buttonClass}`}>
                      {upgrade.buttonText}
                    </Button>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}