import { useState } from "react";
import { Shield, LogOut, Star } from "lucide-react";

interface Organization {
  id: string;
  name: string;
  domain: string;
  role: string;
  lastAccessed: string;
  avatar: string;
  color: string;
  isLastUsed?: boolean;
}

export function SelectOrganizationMobile() {
  const [selectedOrg, setSelectedOrg] = useState<string | null>("acme");

  const organizations: Organization[] = [
    {
      id: "acme",
      name: "Acme Corporatio",
      domain: "acme-corp.karnovate.com",
      role: "Admin",
      lastAccessed: "2 hours ago",
      avatar: "AC",
      color: "bg-blue-500",
      isLastUsed: true,
    },
    {
      id: "techstart",
      name: "TechStart Industries",
      domain: "techstart.karnovate.com",
      role: "Manager",
      lastAccessed: "2 days ago",
      avatar: "TI",
      color: "bg-purple-500",
    },
    {
      id: "global",
      name: "Global Innovations Lt",
      domain: "global-innovations.karnovate.com",
      role: "Viewer",
      lastAccessed: "7 days ago",
      avatar: "GI",
      color: "bg-green-500",
    },
    {
      id: "enterprise",
      name: "Enterprise Solutions In",
      domain: "enterprise-solutions.karnovate.com",
      role: "Admin",
      lastAccessed: "12 days ago",
      avatar: "ES",
      color: "bg-orange-500",
    },
  ];

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      {/* Header */}
      <div className="bg-slate-800 text-white px-4 py-4">
        <div className="flex items-center justify-between mb-3">
          <h2 className="text-lg font-semibold">Select Organization</h2>
          <button className="flex items-center gap-1.5 px-3 py-1.5 bg-slate-700 hover:bg-slate-600 rounded-lg text-sm">
            <LogOut className="w-4 h-4" />
            <span>Logout</span>
          </button>
        </div>
        <p className="text-sm text-gray-300">Choose an organization to continu</p>
      </div>

      {/* Logo */}
      <div className="bg-white py-6 text-center border-b">
        <div className="w-16 h-16 bg-slate-800 rounded-2xl flex items-center justify-center mx-auto mb-3">
          <Shield className="w-10 h-10 text-orange-500" />
        </div>
        <h1 className="text-xl font-bold text-gray-900">Karnovate</h1>
        <p className="text-sm text-gray-500">Enterprise Suite</p>
      </div>

      {/* Organizations List */}
      <div className="flex-1 overflow-y-auto p-4 space-y-3">
        {organizations.map((org) => (
          <button
            key={org.id}
            onClick={() => setSelectedOrg(org.id)}
            className={`w-full flex items-center gap-3 p-4 rounded-xl border-2 transition-all ${
              selectedOrg === org.id
                ? "border-orange-500 bg-orange-50"
                : "border-gray-200 bg-white"
            }`}
          >
            <div className={`w-12 h-12 ${org.color} rounded-xl flex items-center justify-center flex-shrink-0`}>
              <span className="text-lg font-bold text-white">{org.avatar}</span>
            </div>

            <div className="flex-1 text-left min-w-0">
              <div className="flex items-center gap-2 mb-1">
                <h3 className="font-semibold text-gray-900 truncate">{org.name}</h3>
                {org.isLastUsed && (
                  <span className="px-2 py-0.5 bg-orange-100 text-orange-700 text-xs font-semibold rounded flex-shrink-0">
                    LAST USED
                  </span>
                )}
              </div>
              <p className="text-xs text-gray-600 mb-2 truncate">{org.domain}</p>
              <div className="flex items-center gap-2">
                <span className={`inline-flex items-center gap-1 px-2 py-0.5 rounded text-xs ${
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
                <span className="flex items-center gap-1 text-xs text-gray-500">
                  <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-12a1 1 0 10-2 0v4a1 1 0 00.293.707l2.828 2.829a1 1 0 101.415-1.415L11 9.586V6z" clipRule="evenodd" />
                  </svg>
                  {org.lastAccessed}
                </span>
              </div>
            </div>

            {selectedOrg === org.id ? (
              <svg className="w-5 h-5 text-orange-500 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
              </svg>
            ) : (
              <svg className="w-5 h-5 text-gray-400 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            )}
          </button>
        ))}
      </div>

      {/* Footer */}
      <div className="bg-white border-t p-4 space-y-3">
        <div className="flex items-center gap-2 text-sm text-gray-600">
          <svg className="w-4 h-4 text-orange-500 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
            <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd" />
          </svg>
          <span>Select an organization to continu</span>
        </div>

        <button
          disabled={!selectedOrg}
          className={`w-full py-3 rounded-lg font-medium flex items-center justify-center gap-2 transition-colors ${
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

        <div className="flex items-center justify-center gap-2 text-xs text-gray-500">
          <Shield className="w-4 h-4 text-green-600" />
          <span>Protected by enterprise IAM</span>
        </div>
        <p className="text-center text-xs text-gray-400">© 2024 Karnovate. All rights reserved</p>
      </div>
    </div>
  );
}
