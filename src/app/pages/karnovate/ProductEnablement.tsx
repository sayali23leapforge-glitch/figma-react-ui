export function ProductEnablement() {
  const products = [
    {
      icon: "📊",
      name: "Analytics Suite",
      desc: "Advanced data analytics and reporting",
      color: "bg-blue-100",
      enabled: true,
      features: [
        "Real-time dashboards and visualizations",
        "Custom report builder",
        "Data export capabilities",
        "API access for integrations",
      ],
      currentStatus: "Current Status",
      activeUsers: "23 users actively using analytics features",
      usage: "156 reports generated this month",
      lastAccessed: "2 hours ago",
    },
    {
      icon: "🤖",
      name: "AI Assistant",
      desc: "Intelligent automation and insights",
      color: "bg-purple-100",
      enabled: true,
      features: [
        "Natural language query processing",
        "Automated workflow suggestions",
        "Predictive analytics",
        "Smart notifications",
      ],
      currentStatus: "Current Status",
      activeUsers: "31 users leveraging AI features",
      usage: "89 AI queries processed today",
      lastAccessed: "15 minutes ago",
    },
    {
      icon: "👥",
      name: "Collaboration Hub",
      desc: "Team communication and project management",
      color: "bg-green-100",
      enabled: false,
      features: [
        "Real-time messaging and chat",
        "Project boards and task management",
        "File sharing and version control",
        "Video conferencing integration",
      ],
      impact: "Impact Warning",
      impactDesc: "Enabling this will affect all users. Consider notifying your team before activation.",
      status: "Not Activated",
    },
    {
      icon: "🔒",
      name: "Advanced Security",
      desc: "Enhanced security monitoring and controls",
      color: "bg-red-100",
      enabled: true,
      features: [
        "Multi-factor authentication enforcement",
        "Advanced threat detection",
        "Security audit trails",
        "Compliance reporting",
      ],
      critical: "Critical Warning",
      criticalDesc: "High Impact: Disabling will remove MFA requirements and security monitoring for all 47 users.",
      lastScan: "1 hour ago",
    },
    {
      icon: "📱",
      name: "Mobile Access",
      desc: "Native mobile applications",
      color: "bg-blue-100",
      enabled: true,
      features: [
        "iOS and Android applications",
        "Offline data synchronization",
        "Push notifications",
        "Biometric authentication",
      ],
      currentStatus: "Current Status",
      activeUsers: "Active on mobile",
      usage: "12 active mobile sessions",
      lastAccessed: "10 minutes ago",
    },
  ];

  return (
    <div className="p-6">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Product Enablement</h1>
          <nav className="flex items-center gap-2 text-sm text-gray-500 mt-1">
            <span className="text-blue-600">Home</span>
            <span>/</span>
            <span className="text-blue-600">IAM</span>
            <span>/</span>
            <span className="text-blue-600">Tenants</span>
            <span>/</span>
            <span className="text-gray-900">Product Enablement</span>
          </nav>
        </div>
        <button className="px-4 py-2 bg-orange-500 text-white rounded-lg hover:bg-orange-600">
          💾 Save Changes
        </button>
      </div>

      {/* Tenant Info */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 mb-6">
        <div className="flex items-center gap-4">
          <div className="w-16 h-16 bg-purple-500 rounded-xl flex items-center justify-center text-white text-2xl font-bold">
            AC
          </div>
          <div className="flex-1">
            <h2 className="text-xl font-bold text-gray-900">Acme Corporation</h2>
            <div className="flex items-center gap-4 mt-1 text-sm text-gray-600">
              <span>Tenant ID: TKT-001 • Domain: acme.example.com</span>
            </div>
            <div className="flex items-center gap-3 mt-2">
              <span className="px-2 py-1 bg-purple-100 text-purple-700 rounded text-xs font-medium">
                Enterprise Plan
              </span>
              <span className="px-2 py-1 bg-green-100 text-green-700 rounded text-xs font-medium">
                ● Active
              </span>
              <span className="text-sm text-gray-600">47 Users</span>
            </div>
          </div>
        </div>
      </div>

      {/* Important Notice */}
      <div className="bg-yellow-50 border border-yellow-200 rounded-xl p-4 mb-6">
        <div className="flex items-start gap-3">
          <span className="text-yellow-600 text-xl">⚠️</span>
          <div>
            <p className="font-bold text-yellow-900">Important Notice</p>
            <p className="text-sm text-gray-700 mt-1">
              Disabling products will immediately revoke access for all tenant users. This action cannot be undone and may affect ongoing operations.
            </p>
          </div>
        </div>
      </div>

      {/* Products Grid */}
      <div className="grid grid-cols-2 gap-6">
        {products.map((product, i) => (
          <div key={i} className="bg-white rounded-xl shadow-sm border border-gray-200">
            <div className="p-6">
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center gap-4">
                  <div className={`w-14 h-14 ${product.color} rounded-xl flex items-center justify-center text-3xl`}>
                    {product.icon}
                  </div>
                  <div>
                    <h3 className="font-bold text-gray-900 text-lg">{product.name}</h3>
                    <p className="text-sm text-gray-600">{product.desc}</p>
                  </div>
                </div>
                <label className="relative inline-flex items-center cursor-pointer">
                  <input type="checkbox" className="sr-only peer" defaultChecked={product.enabled} />
                  <div className="w-14 h-7 bg-gray-200 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-6 after:w-6 after:transition-all peer-checked:bg-blue-600"></div>
                </label>
              </div>

              <ul className="space-y-2 mb-4">
                {product.features.map((feature, j) => (
                  <li key={j} className="flex items-start gap-2 text-sm text-gray-700">
                    <span className="text-green-600">✓</span>
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>

              {product.enabled && product.currentStatus && (
                <div className="bg-green-50 border border-green-200 rounded-lg p-3">
                  <p className="font-medium text-green-900 text-sm mb-2">
                    <span className="inline-block w-2 h-2 bg-green-500 rounded-full mr-2"></span>
                    {product.currentStatus}
                  </p>
                  {product.activeUsers && (
                    <p className="text-sm text-gray-700 mb-1">
                      <span className="font-medium">Active:</span> {product.activeUsers}
                    </p>
                  )}
                  {product.usage && (
                    <p className="text-sm text-gray-700 mb-1">
                      <span className="font-medium">Usage:</span> {product.usage}
                    </p>
                  )}
                  {product.lastAccessed && (
                    <p className="text-xs text-gray-600">Last accessed: {product.lastAccessed}</p>
                  )}
                  {product.lastScan && (
                    <p className="text-xs text-gray-600">Last security scan: {product.lastScan}</p>
                  )}
                </div>
              )}

              {!product.enabled && product.impact && (
                <div className="bg-red-50 border border-red-200 rounded-lg p-3">
                  <p className="font-medium text-red-900 text-sm mb-1">
                    <span className="inline-block w-2 h-2 bg-red-500 rounded-full mr-2"></span>
                    {product.impact}
                  </p>
                  <p className="text-sm text-gray-700">{product.impactDesc}</p>
                  {product.status && (
                    <p className="text-xs text-gray-600 mt-2">Status: {product.status}</p>
                  )}
                </div>
              )}

              {product.enabled && product.critical && (
                <div className="bg-orange-50 border border-orange-200 rounded-lg p-3">
                  <p className="font-medium text-orange-900 text-sm mb-1">
                    <span className="inline-block w-2 h-2 bg-orange-500 rounded-full mr-2"></span>
                    {product.critical}
                  </p>
                  <p className="text-sm text-gray-700">{product.criticalDesc}</p>
                </div>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
