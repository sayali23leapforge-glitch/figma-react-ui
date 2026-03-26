import { useState } from "react";
import { Search, Shield, LogOut, Star, ChevronDown } from "lucide-react";

interface Organization {
  id: string;
  name: string;
  domain: string;
  role: string;
  lastAccessed: string;
  avatar: string;
  color: string;
  isLastUsed?: boolean;
  isFavorite?: boolean;
}

export function SelectOrganizationDesktop() {
  const [selectedOrg, setSelectedOrg] = useState<string | null>("acme");
  const [searchQuery, setSearchQuery] = useState("");

  const organizations: Organization[] = [
    {
      id: "acme",
      name: "Acme Corporation",
      domain: "acme-corp.karnovate.com",
      role: "Admin",
      lastAccessed: "Last accessed 2 hours ago",
      avatar: "AC",
      color: "bg-blue-500",
      isLastUsed: true,
      isFavorite: true,
    },
    {
      id: "techstart",
      name: "TechStart Industries",
      domain: "techstart.karnovate.com",
      role: "Manager",
      lastAccessed: "Last accessed 2 days ago",
      avatar: "TI",
      color: "bg-purple-500",
      isFavorite: false,
    },
    {
      id: "global",
      name: "Global Innovations Ltd",
      domain: "global-innovations.karnovate.com",
      role: "Viewer",
      lastAccessed: "Last accessed 7 days ago",
      avatar: "GI",
      color: "bg-green-500",
      isFavorite: true,
    },
    {
      id: "enterprise",
      name: "Enterprise Solutions Inc",
      domain: "enterprise-solutions.karnovate.com",
      role: "Admin",
      lastAccessed: "Last accessed 12 days ago",
      avatar: "ES",
      color: "bg-orange-500",
      isFavorite: false,
    },
    {
      id: "digital",
      name: "Digital Dynamics",
      domain: "digital-dynamics.karnovate.com",
      role: "Manager",
      lastAccessed: "Last accessed 17 days ago",
      avatar: "DD",
      color: "bg-pink-500",
      isFavorite: false,
    },
  ];

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center p-8">
      <div className="w-full max-w-3xl">
        {/* Logo */}
        <div className="text-center mb-8">
          <div className="w-16 h-16 bg-slate-800 rounded-2xl flex items-center justify-center mx-auto mb-4">
            <Shield className="w-10 h-10 text-orange-500" />
          </div>
          <h1 className="text-2xl font-bold text-gray-900">Karnovate</h1>
          <p className="text-sm text-gray-500">Enterprise Suite</p>
        </div>

        {/* Main Card */}
        <div className="bg-white rounded-2xl shadow-xl overflow-hidden">
          {/* Header */}
          <div className="bg-slate-800 text-white px-8 py-6 flex items-center justify-between">
            <div>
              <h2 className="text-xl font-semibold mb-1">Select Organization</h2>
              <p className="text-sm text-gray-300">Choose an organization to continue</p>
            </div>
            <button className="flex items-center gap-2 px-4 py-2 bg-slate-700 hover:bg-slate-600 rounded-lg transition-colors">
              <LogOut className="w-4 h-4" />
              <span className="text-sm">Logout</span>
            </button>
          </div>

          {/* Search & Filter */}
          <div className="p-8 border-b border-gray-200">
            <div className="flex items-center gap-4">
              <div className="relative flex-1">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                <input
                  type="text"
                  placeholder="Search organizations..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-12 pr-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
              <button className="flex items-center gap-2 px-4 py-3 border border-gray-300 rounded-lg hover:bg-gray-50">
                <span className="text-sm text-gray-700">All Organizations</span>
                <ChevronDown className="w-4 h-4 text-gray-500" />
              </button>
            </div>
          </div>

          {/* Organizations List */}
          <div className="p-8 space-y-4 max-h-[500px] overflow-y-auto">
            {organizations.map((org) => (
              <button
                key={org.id}
                onClick={() => setSelectedOrg(org.id)}
                className={`w-full flex items-center gap-4 p-4 rounded-xl border-2 transition-all ${
                  selectedOrg === org.id
                    ? "border-orange-500 bg-orange-50"
                    : "border-gray-200 hover:border-gray-300 bg-white"
                }`}
              >
                <div className={`w-14 h-14 ${org.color} rounded-xl flex items-center justify-center flex-shrink-0`}>
                  <span className="text-xl font-bold text-white">{org.avatar}</span>
                </div>

                <div className="flex-1 text-left">
                  <div className="flex items-center gap-2 mb-1">
                    <h3 className="font-semibold text-gray-900">{org.name}</h3>
                    {org.isLastUsed && (
                      <span className="px-2 py-0.5 bg-orange-100 text-orange-700 text-xs font-semibold rounded">
                        LAST USED
                      </span>
                    )}
                    {org.isFavorite && (
                      <Star className="w-4 h-4 text-orange-500 fill-orange-500" />
                    )}
                    {selectedOrg === org.id && (
                      <svg className="w-5 h-5 text-orange-500 ml-auto" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                      </svg>
                    )}
                  </div>
                  <p className="text-sm text-gray-600 mb-2">{org.domain}</p>
                  <div className="flex items-center gap-4 text-xs text-gray-500">
                    <span className={`inline-flex items-center gap-1 px-2 py-0.5 rounded ${
                      org.role === "Admin"
                        ? "bg-red-100 text-red-700"
                        : org.role === "Manager"
                        ? "bg-blue-100 text-blue-700"
                        : "bg-gray-100 text-gray-700"
                    }`}>
                      <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M10 9a3 3 0 100-6 3 3 0 000 6zm-7 9a7 7 0 1114 0H3z" clipRule="evenodd" />
                      </svg>
                      {org.role}
                    </span>
                    <span className="flex items-center gap-1">
                      <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-12a1 1 0 10-2 0v4a1 1 0 00.293.707l2.828 2.829a1 1 0 101.415-1.415L11 9.586V6z" clipRule="evenodd" />
                      </svg>
                      {org.lastAccessed}
                    </span>
                  </div>
                </div>

                {!selectedOrg || selectedOrg !== org.id ? (
                  <svg className="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                ) : null}
              </button>
            ))}
          </div>

          {/* Footer */}
          <div className="px-8 py-6 bg-gray-50 border-t border-gray-200">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2 text-sm text-gray-600">
                <svg className="w-4 h-4 text-orange-500" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd" />
                </svg>
                <span>Select an organization to continue</span>
              </div>
              <button
                disabled={!selectedOrg}
                className={`px-6 py-2.5 rounded-lg font-medium flex items-center gap-2 transition-colors ${
                  selectedOrg
                    ? "bg-orange-500 text-white hover:bg-orange-600"
                    : "bg-gray-200 text-gray-400 cursor-not-allowed"
                }`}
              >
                <span>Continue</span>
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </button>
            </div>

            <div className="flex items-center justify-center gap-2 text-xs text-gray-500">
              <Shield className="w-4 h-4 text-green-600" />
              <span>Protected by enterprise IAM</span>
            </div>
            <p className="text-center text-xs text-gray-400 mt-2">© 2024 Karnovate. All rights reserved.</p>
          </div>
        </div>
      </div>
    </div>
  );
}
