import { Shield, Users, Monitor, CreditCard, FileText, HelpCircle, Book, Headphones, Download, RotateCcw, Trash2, AlertCircle } from "lucide-react";
import { Badge } from "../../components/ui/badge";
import { Button } from "../../components/ui/button";
import { Switch } from "../../components/ui/switch";
import { Avatar, AvatarFallback, AvatarImage } from "../../components/ui/avatar";
import { Progress } from "../../components/ui/progress";
import { Link } from "react-router";
import { useState } from "react";

export function SubscriptionSettings() {
  const [addons, setAddons] = useState({
    advancedAnalytics: true,
    prioritySupport: true,
    whiteLabelSolution: false,
    extraStorage: false,
  });

  const subscriptionData = {
    tenant: {
      name: "Acme Corporation",
      initials: "AC",
    },
    plan: {
      name: "Enterprise",
      cost: "$299",
      billingCycle: "Annually",
      nextBilling: "March 15, 2024",
    },
    usage: {
      users: { current: 247, total: "Unlimited", percentage: 0 },
      storage: { current: "2.3 TB", total: "10 TB", percentage: 23 },
      apiCalls: { current: "1.2M", total: "5M", percentage: 24 },
      integrations: { current: 12, total: "Unlimited", percentage: 0 },
    },
    billing: {
      email: "billing@acme.com",
      companyName: "Acme Corporation",
      taxId: "US-123456789",
      billingCycle: "Annually",
      billingAddress: "123 Business Ave\nSan Francisco, CA 94105\nUnited States",
    },
    payment: {
      cardNumber: "**** **** **** 4242",
      expires: "12/25",
    },
  };

  const features = {
    basic: [
      { name: "Unlimited Users", checked: true },
      { name: "24/7 Support", checked: true },
      { name: "Custom Integrations", checked: true },
    ],
    addons: [
      { name: "Advanced Analytics", price: "$49/month", enabled: true, key: "advancedAnalytics" },
      { name: "Priority Support", price: "$99/month", enabled: true, key: "prioritySupport" },
      { name: "White-label Solution", price: "$199/month", enabled: false, key: "whiteLabelSolution" },
      { name: "Extra Storage", price: "$29/month", enabled: false, key: "extraStorage" },
    ],
  };

  const handleAddonToggle = (key: string) => {
    setAddons({ ...addons, [key]: !addons[key as keyof typeof addons] });
  };

  const calculateTotal = () => {
    let total = 299; // Base price
    if (addons.advancedAnalytics) total += 49;
    if (addons.prioritySupport) total += 99;
    if (addons.whiteLabelSolution) total += 199;
    if (addons.extraStorage) total += 29;
    return total;
  };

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

          <div className="pt-4">
            <p className="text-xs text-slate-500 uppercase px-3 mb-2">Support</p>
            <Link to="/support/help" className="flex items-center gap-3 px-3 py-2 rounded-lg text-slate-300 hover:bg-slate-800">
              <HelpCircle className="w-4 h-4" />
              <span className="text-sm">Help Center</span>
            </Link>
            <Link to="/support/docs" className="flex items-center gap-3 px-3 py-2 rounded-lg text-slate-300 hover:bg-slate-800">
              <Book className="w-4 h-4" />
              <span className="text-sm">Documentation</span>
            </Link>
            <Link to="/support" className="flex items-center gap-3 px-3 py-2 rounded-lg text-slate-300 hover:bg-slate-800">
              <Headphones className="w-4 h-4" />
              <span className="text-sm">Support</span>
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
              <h1 className="text-2xl font-bold text-gray-900">Subscription Settings</h1>
              <nav className="flex items-center gap-2 text-sm text-gray-500 mt-1">
                <Link to="/karnovate" className="text-blue-600 hover:text-blue-700">Home</Link>
                <span>/</span>
                <Link to="/karnovate/iam" className="text-blue-600 hover:text-blue-700">IAM</Link>
                <span>/</span>
                <Link to="/karnovate/tenants" className="text-blue-600 hover:text-blue-700">Tenants</Link>
                <span>/</span>
                <Link to="/karnovate/subscription" className="text-blue-600 hover:text-blue-700">Acme Corporation</Link>
                <span>/</span>
                <span className="text-gray-900">Subscription</span>
              </nav>
            </div>
            <div className="flex items-center gap-3">
              <Button variant="outline">Cancel</Button>
              <Button className="bg-blue-600 hover:bg-blue-700 text-white">Save Changes</Button>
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
                  <p className="text-gray-600">Manage subscription and billing settings</p>
                  <div className="flex items-center gap-3 mt-2">
                    <Badge className="bg-green-100 text-green-700">
                      {subscriptionData.plan.name} Plan
                    </Badge>
                    <Badge className="bg-blue-100 text-blue-700">Active</Badge>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-3 gap-6">
            {/* Current Plan */}
            <div className="col-span-2 space-y-6">
              <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
                <h3 className="text-lg font-bold text-gray-900 mb-4">Current Plan</h3>

                <div className="bg-purple-50 border border-purple-200 rounded-xl p-6 mb-6">
                  <div className="flex items-start justify-between mb-4">
                    <div>
                      <h4 className="text-2xl font-bold text-gray-900 mb-2">{subscriptionData.plan.name}</h4>
                      <p className="text-gray-600">Advanced features for large organizations</p>
                    </div>
                    <div className="text-right">
                      <p className="text-3xl font-bold text-purple-600">{subscriptionData.plan.cost}</p>
                      <p className="text-sm text-gray-600">per month</p>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4 mb-4">
                    {features.basic.map((feature, index) => (
                      <div key={index} className="flex items-center gap-2">
                        <div className="w-5 h-5 bg-green-500 rounded-full flex items-center justify-center">
                          <span className="text-white text-xs">✓</span>
                        </div>
                        <span className="text-sm text-gray-900">{feature.name}</span>
                      </div>
                    ))}
                  </div>

                  <div className="pt-4 border-t border-purple-200">
                    <p className="text-sm text-gray-600">Next billing date: {subscriptionData.plan.nextBilling}</p>
                    <Button variant="link" className="text-blue-600 p-0 h-auto mt-2">
                      Change Plan
                    </Button>
                  </div>
                </div>

                {/* Usage & Limits */}
                <h3 className="text-lg font-bold text-gray-900 mb-4">Usage & Limits</h3>

                <div className="space-y-4">
                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm text-gray-600">Active Users</span>
                      <span className="text-sm font-semibold text-gray-900">
                        {subscriptionData.usage.users.current} / {subscriptionData.usage.users.total}
                      </span>
                    </div>
                    <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
                      <div className="h-full bg-blue-600" style={{ width: '50%' }} />
                    </div>
                  </div>

                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm text-gray-600">Storage Used</span>
                      <span className="text-sm font-semibold text-gray-900">
                        {subscriptionData.usage.storage.current} / {subscriptionData.usage.storage.total}
                      </span>
                    </div>
                    <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
                      <div className="h-full bg-yellow-500" style={{ width: `${subscriptionData.usage.storage.percentage}%` }} />
                    </div>
                  </div>

                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm text-gray-600">API Calls (Monthly)</span>
                      <span className="text-sm font-semibold text-gray-900">
                        {subscriptionData.usage.apiCalls.current} / {subscriptionData.usage.apiCalls.total}
                      </span>
                    </div>
                    <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
                      <div className="h-full bg-orange-500" style={{ width: `${subscriptionData.usage.apiCalls.percentage}%` }} />
                    </div>
                  </div>

                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm text-gray-600">Integrations</span>
                      <span className="text-sm font-semibold text-gray-900">
                        {subscriptionData.usage.integrations.current} / {subscriptionData.usage.integrations.total}
                      </span>
                    </div>
                    <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
                      <div className="h-full bg-purple-500" style={{ width: '30%' }} />
                    </div>
                  </div>
                </div>
              </div>

              {/* Billing Information */}
              <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
                <h3 className="text-lg font-bold text-gray-900 mb-4">Billing Information</h3>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="text-sm text-gray-600 mb-2 block">Billing Email</label>
                    <input
                      type="email"
                      defaultValue={subscriptionData.billing.email}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    />
                  </div>
                  <div>
                    <label className="text-sm text-gray-600 mb-2 block">Company Name</label>
                    <input
                      type="text"
                      defaultValue={subscriptionData.billing.companyName}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    />
                  </div>
                  <div>
                    <label className="text-sm text-gray-600 mb-2 block">Tax ID</label>
                    <input
                      type="text"
                      defaultValue={subscriptionData.billing.taxId}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    />
                  </div>
                  <div>
                    <label className="text-sm text-gray-600 mb-2 block">Billing Cycle</label>
                    <input
                      type="text"
                      defaultValue={subscriptionData.billing.billingCycle}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    />
                  </div>
                  <div className="col-span-2">
                    <label className="text-sm text-gray-600 mb-2 block">Billing Address</label>
                    <textarea
                      rows={3}
                      defaultValue={subscriptionData.billing.billingAddress}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none"
                    />
                  </div>
                </div>
              </div>

              {/* Add-ons & Features */}
              <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
                <h3 className="text-lg font-bold text-gray-900 mb-4">Add-ons & Features</h3>

                <div className="space-y-4">
                  {features.addons.map((addon, index) => (
                    <div key={index} className="flex items-center justify-between p-4 border border-gray-200 rounded-lg">
                      <div>
                        <p className="font-medium text-gray-900">{addon.name}</p>
                        <p className="text-sm text-gray-600">
                          {addon.enabled ? "Enhanced reporting and analytics dashboard" : addon.name === "Priority Support" ? "Dedicated support team with faster response times" : addon.name === "White-label Solution" ? "Custom branding and domain configuration" : "Additional 10TB storage capacity"}
                        </p>
                        <p className="text-sm font-semibold text-gray-900 mt-1">{addon.price}</p>
                      </div>
                      <Switch
                        checked={addon.enabled}
                        onCheckedChange={() => handleAddonToggle(addon.key)}
                        className="data-[state=checked]:bg-blue-600"
                      />
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Sidebar */}
            <div className="space-y-6">
              {/* Billing Summary */}
              <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
                <h3 className="text-lg font-bold text-gray-900 mb-4">Billing Summary</h3>

                <div className="space-y-3 mb-4">
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-600">{subscriptionData.plan.name} Plan</span>
                    <span className="font-medium text-gray-900">{subscriptionData.plan.cost}</span>
                  </div>
                  {addons.advancedAnalytics && (
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-600">Advanced Analytics</span>
                      <span className="font-medium text-gray-900">$49.00</span>
                    </div>
                  )}
                  {addons.prioritySupport && (
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-600">Priority Support</span>
                      <span className="font-medium text-gray-900">$99.00</span>
                    </div>
                  )}
                  {addons.whiteLabelSolution && (
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-600">White-label Solution</span>
                      <span className="font-medium text-gray-900">$199.00</span>
                    </div>
                  )}
                  {addons.extraStorage && (
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-600">Extra Storage</span>
                      <span className="font-medium text-gray-900">$29.00</span>
                    </div>
                  )}
                  <div className="flex justify-between text-sm pt-2 border-t border-gray-200">
                    <span className="text-gray-600">Subtotal</span>
                    <span className="font-medium text-gray-900">${calculateTotal() - 38}.00</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-600">Tax (8.5%)</span>
                    <span className="font-medium text-gray-900">$38.00</span>
                  </div>
                </div>

                <div className="pt-4 border-t border-gray-200 mb-4">
                  <div className="flex justify-between items-center mb-2">
                    <span className="font-semibold text-gray-900">Total</span>
                    <span className="text-2xl font-bold text-gray-900">${calculateTotal()}.00</span>
                  </div>
                  <Badge className="bg-green-100 text-green-700">
                    <span className="mr-1">✓</span>
                    Annual Discount: 20% Off
                  </Badge>
                </div>
              </div>

              {/* Payment Method */}
              <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
                <h3 className="text-lg font-bold text-gray-900 mb-4">Payment Method</h3>

                <div className="flex items-center gap-3 p-4 bg-blue-50 border border-blue-200 rounded-lg mb-4">
                  <div className="bg-blue-600 p-2 rounded">
                    <CreditCard className="w-5 h-5 text-white" />
                  </div>
                  <div className="flex-1">
                    <p className="font-medium text-gray-900">{subscriptionData.payment.cardNumber}</p>
                    <p className="text-sm text-gray-600">Expires {subscriptionData.payment.expires}</p>
                  </div>
                  <Button variant="outline" size="sm">Edit</Button>
                </div>

                <Button variant="outline" className="w-full">
                  + Add Payment Method
                </Button>
              </div>

              {/* Quick Actions */}
              <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
                <h3 className="text-lg font-bold text-gray-900 mb-4">Quick Actions</h3>

                <div className="space-y-2">
                  <Button variant="outline" className="w-full justify-start">
                    <Download className="w-4 h-4 mr-2" />
                    Download Invoice
                  </Button>
                  <Button variant="outline" className="w-full justify-start">
                    <RotateCcw className="w-4 h-4 mr-2" />
                    Billing History
                  </Button>
                  <Button variant="outline" className="w-full justify-start">
                    <FileText className="w-4 h-4 mr-2" />
                    Update Payment
                  </Button>
                  <Button variant="outline" className="w-full justify-start text-red-600 hover:bg-red-50 hover:text-red-700">
                    <Trash2 className="w-4 h-4 mr-2" />
                    Cancel Subscription
                  </Button>
                </div>
              </div>

              {/* Need Help */}
              <div className="bg-blue-50 border border-blue-200 rounded-xl p-6">
                <h3 className="font-bold text-blue-900 mb-2">Need Help?</h3>
                <div className="space-y-2 text-sm">
                  <Link to="/docs/billing" className="flex items-center gap-2 text-blue-700 hover:text-blue-800">
                    <Book className="w-4 h-4" />
                    Billing Documentation
                  </Link>
                  <Link to="/support" className="flex items-center gap-2 text-blue-700 hover:text-blue-800">
                    <Headphones className="w-4 h-4" />
                    Contact Support
                  </Link>
                  <Link to="/faq" className="flex items-center gap-2 text-blue-700 hover:text-blue-800">
                    <HelpCircle className="w-4 h-4" />
                    FAQ
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}