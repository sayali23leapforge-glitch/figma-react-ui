import { useState } from "react";
import { Link } from "react-router";
import {
  Bell, User, Plus, Shield, ChevronDown, Settings, Server, FileText,
  Activity, HelpCircle, Headphones, Lock, Smartphone, Clock, Eye, UserCheck, MapPin
} from "lucide-react";

export function SecurityPolicyCenter() {
  return (
    <div className="flex min-h-screen bg-gray-50">
      {/* Sidebar */}
      <div className="w-64 bg-slate-800 text-white flex flex-col">
        <div className="p-4 border-b border-slate-700">
          <div className="flex items-center gap-2 mb-4">
            <div className="w-10 h-10 bg-orange-500 rounded-lg flex items-center justify-center">
              <span className="text-xl">K</span>
            </div>
            <div>
              <h1 className="font-semibold">Karnovate</h1>
              <p className="text-xs text-gray-400">Enterprise Suite</p>
            </div>
          </div>
          <div className="flex items-center gap-2 px-3 py-2 bg-green-500/20 rounded-md">
            <div className="w-2 h-2 bg-green-500 rounded-full"></div>
            <span className="text-sm text-green-400">Production</span>
          </div>
        </div>

        <div className="p-4 border-b border-slate-700">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 bg-orange-500 rounded-full flex items-center justify-center">
              <span className="text-sm">IA</span>
            </div>
            <div className="flex-1">
              <p className="text-sm font-medium">IAM Admin</p>
              <p className="text-xs text-gray-400">Identity & Access</p>
            </div>
            <ChevronDown className="w-4 h-4" />
          </div>
        </div>

        <nav className="flex-1 py-4">
          <Link to="/karnovate" className="flex items-center gap-3 px-4 py-2.5 text-gray-300 hover:bg-slate-700">
            <Activity className="w-5 h-5" />
            <span>Dashboard</span>
          </Link>

          <div className="mt-6 px-4 text-xs font-semibold text-gray-500 mb-2">CORE MANAGEMENT</div>
          <Link to="/karnovate/tenants" className="flex items-center gap-3 px-4 py-2.5 text-gray-300 hover:bg-slate-700">
            <Server className="w-5 h-5" />
            <span>Tenants</span>
          </Link>

          <div className="mt-6 px-4 text-xs font-semibold text-gray-500 mb-2">SECURITY</div>
          <Link to="/karnovate/security" className="flex items-center gap-3 px-4 py-2.5 bg-slate-700 text-white border-l-4 border-orange-500">
            <Shield className="w-5 h-5" />
            <span>Security Policies</span>
            <span className="ml-auto text-xs bg-yellow-600 px-2 py-0.5 rounded-full">⚠</span>
          </Link>
        </nav>

        <div className="p-4 border-t border-slate-700">
          <div className="flex items-center gap-3">
            <img
              src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop"
              alt="User"
              className="w-10 h-10 rounded-full"
            />
            <div className="flex-1">
              <p className="text-sm font-medium">Michael Chen</p>
              <p className="text-xs text-gray-400">Super Admin</p>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1">
        <div className="bg-white border-b px-8 py-4">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-semibold text-gray-900">Security Policies</h1>
              <div className="flex items-center gap-2 text-sm text-gray-500 mt-1">
                <Link to="/" className="hover:text-gray-700">Home</Link>
                <span>/</span>
                <Link to="/karnovate" className="hover:text-gray-700">IAM</Link>
                <span>/</span>
                <span className="text-gray-900">Security Policies</span>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <button className="p-2 hover:bg-gray-100 rounded-lg relative">
                <Bell className="w-5 h-5 text-gray-600" />
                <span className="absolute top-1 right-1 w-2 h-2 bg-orange-500 rounded-full"></span>
              </button>
              <button className="flex items-center gap-2 px-4 py-2 bg-orange-500 text-white rounded-lg hover:bg-orange-600">
                <Plus className="w-4 h-4" />
                <span>Create Policy</span>
              </button>
            </div>
          </div>
        </div>

        <div className="p-8">
          {/* Policy Configuration Center */}
          <div className="bg-gradient-to-r from-blue-600 to-blue-700 rounded-xl p-8 text-white mb-8">
            <div className="flex items-start justify-between">
              <div className="flex-1">
                <h2 className="text-2xl font-semibold mb-2">Policy Configuration Center</h2>
                <p className="text-blue-100 mb-4">
                  Manage authentication, authorization, and session policies to ensure enterprise-grade security across your organization
                </p>
                <div className="flex items-center gap-6">
                  <div className="flex items-center gap-2">
                    <Shield className="w-5 h-5" />
                    <span className="text-sm">3 Active Policies</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Activity className="w-5 h-5" />
                    <span className="text-sm">2 Require Review</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle className="w-5 h-5" />
                    <span className="text-sm">98% Compliance Score</span>
                  </div>
                </div>
              </div>
              <div className="w-20 h-20 bg-white/20 rounded-full flex items-center justify-center backdrop-blur-sm">
                <Shield className="w-10 h-10" />
              </div>
            </div>
          </div>

          {/* Compliance Status */}
          <div className="bg-white border border-gray-200 rounded-lg p-6 mb-8">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center">
                <svg className="w-6 h-6 text-green-600" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                </svg>
              </div>
              <div>
                <h3 className="font-semibold text-gray-900">Compliance Status: Excellent</h3>
                <p className="text-sm text-gray-500">All critical policies are active and meet industry standards (ISO 2, ISO 27001)</p>
              </div>
            </div>
            <button className="text-sm text-blue-600 hover:text-blue-700 flex items-center gap-1">
              View Full Report
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </button>
          </div>

          {/* Policy Cards */}
          <div className="grid grid-cols-3 gap-6 mb-8">
            {/* Password Policy */}
            <div className="bg-gradient-to-br from-purple-50 to-purple-100 border border-purple-200 rounded-xl p-6 relative overflow-hidden">
              <div className="absolute top-4 right-4">
                <span className="px-3 py-1 bg-green-500 text-white text-xs font-semibold rounded-full flex items-center gap-1">
                  <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-11a1 1 0 10-2 0v3.586L7.707 9.293a1 1 0 00-1.414 1.414l3 3a1 1 0 001.414 0l3-3a1 1 0 00-1.414-1.414L11 10.586V7z" />
                  </svg>
                  ACTIVE
                </span>
              </div>

              <div className="w-12 h-12 bg-purple-500 rounded-xl flex items-center justify-center mb-4">
                <Lock className="w-6 h-6 text-white" />
              </div>

              <h3 className="text-lg font-semibold text-gray-900 mb-2">Password Policy</h3>
              <p className="text-sm text-gray-600 mb-4">
                Enforce strong password requirements and expiration rules
              </p>

              <div className="space-y-3 mb-4">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-gray-600">Minimum Length</span>
                  <span className="font-semibold text-gray-900">12 characters</span>
                </div>
                <div className="flex items-center justify-between text-sm">
                  <span className="text-gray-600">Complexity</span>
                  <span className="font-semibold text-gray-900">High</span>
                </div>
                <div className="flex items-center justify-between text-sm">
                  <span className="text-gray-600">Rotation Period</span>
                  <span className="font-semibold text-gray-900">90 days</span>
                </div>
                <div className="flex items-center justify-between text-sm">
                  <span className="text-gray-600">History Check</span>
                  <span className="font-semibold text-gray-900">Last 5</span>
                </div>
              </div>

              <div className="mb-4">
                <div className="text-xs text-gray-600 mb-1">Compliance Score</div>
                <div className="w-full bg-purple-200 rounded-full h-2">
                  <div className="bg-purple-600 h-2 rounded-full" style={{ width: "100%" }}></div>
                </div>
              </div>

              <div className="flex items-center gap-2 mb-4">
                <div className="flex items-center gap-1 text-xs">
                  <svg className="w-3 h-3 text-green-600" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                  </svg>
                  <span className="text-green-700 font-medium">SOC 2</span>
                </div>
                <div className="flex items-center gap-1 text-xs">
                  <svg className="w-3 h-3 text-green-600" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                  </svg>
                  <span className="text-green-700 font-medium">NIST</span>
                </div>
              </div>

              <button className="w-full px-4 py-2.5 bg-purple-600 text-white rounded-lg hover:bg-purple-700 font-medium">
                Configure
              </button>
            </div>

            {/* MFA Policy */}
            <div className="bg-gradient-to-br from-blue-50 to-blue-100 border border-blue-200 rounded-xl p-6 relative overflow-hidden">
              <div className="absolute top-4 right-4">
                <span className="px-3 py-1 bg-green-500 text-white text-xs font-semibold rounded-full flex items-center gap-1">
                  <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-11a1 1 0 10-2 0v3.586L7.707 9.293a1 1 0 00-1.414 1.414l3 3a1 1 0 001.414 0l3-3a1 1 0 00-1.414-1.414L11 10.586V7z" />
                  </svg>
                  ACTIVE
                </span>
              </div>

              <div className="w-12 h-12 bg-blue-500 rounded-xl flex items-center justify-center mb-4">
                <Smartphone className="w-6 h-6 text-white" />
              </div>

              <h3 className="text-lg font-semibold text-gray-900 mb-2">MFA Policy</h3>
              <p className="text-sm text-gray-600 mb-4">
                Multi-factor authentication requirements and trusted device management
              </p>

              <div className="space-y-3 mb-4">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-gray-600">Enforcement</span>
                  <span className="font-semibold text-gray-900">Mandatory</span>
                </div>
                <div className="flex items-center justify-between text-sm">
                  <span className="text-gray-600">Methods Allowed</span>
                  <span className="font-semibold text-gray-900">3 types</span>
                </div>
                <div className="flex items-center justify-between text-sm">
                  <span className="text-gray-600">Remember Device</span>
                  <span className="font-semibold text-gray-900">30 days</span>
                </div>
                <div className="flex items-center justify-between text-sm">
                  <span className="text-gray-600">Grace Period</span>
                  <span className="font-semibold text-gray-900">7 days</span>
                </div>
              </div>

              <div className="mb-4">
                <div className="text-xs text-gray-600 mb-1">Compliance Score</div>
                <div className="w-full bg-blue-200 rounded-full h-2">
                  <div className="bg-blue-600 h-2 rounded-full" style={{ width: "98%" }}></div>
                </div>
              </div>

              <div className="flex items-center gap-2 mb-4">
                <div className="flex items-center gap-1 text-xs">
                  <svg className="w-3 h-3 text-green-600" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                  </svg>
                  <span className="text-green-700 font-medium">SOC 2</span>
                </div>
                <div className="flex items-center gap-1 text-xs">
                  <svg className="w-3 h-3 text-green-600" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                  </svg>
                  <span className="text-green-700 font-medium">NIST</span>
                </div>
              </div>

              <button className="w-full px-4 py-2.5 bg-blue-600 text-white rounded-lg hover:bg-blue-700 font-medium">
                Configure
              </button>
            </div>

            {/* Session Policy */}
            <div className="bg-gradient-to-br from-orange-50 to-orange-100 border border-orange-200 rounded-xl p-6 relative overflow-hidden">
              <div className="absolute top-4 right-4">
                <span className="px-3 py-1 bg-yellow-500 text-white text-xs font-semibold rounded-full flex items-center gap-1">
                  <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M8.257 3.099c.765-1.36 2.722-1.36 3.486 0l5.58 9.92c.75 1.334-.213 2.98-1.742 2.98H4.42c-1.53 0-2.493-1.646-1.743-2.98l5.58-9.92zM11 13a1 1 0 11-2 0 1 1 0 012 0zm-1-8a1 1 0 00-1 1v3a1 1 0 002 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
                  </svg>
                  REVIEW
                </span>
              </div>

              <div className="w-12 h-12 bg-orange-500 rounded-xl flex items-center justify-center mb-4">
                <Clock className="w-6 h-6 text-white" />
              </div>

              <h3 className="text-lg font-semibold text-gray-900 mb-2">Session Policy</h3>
              <p className="text-sm text-gray-600 mb-4">
                Session timeout, idle detection, and concurrent session limits
              </p>

              <div className="space-y-3 mb-4">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-gray-600">Max Duration</span>
                  <span className="font-semibold text-gray-900">8 hours</span>
                </div>
                <div className="flex items-center justify-between text-sm">
                  <span className="text-gray-600">Idle Timeout</span>
                  <span className="font-semibold text-gray-900">30 minutes</span>
                </div>
                <div className="flex items-center justify-between text-sm">
                  <span className="text-gray-600">Concurrent Max</span>
                  <span className="font-semibold text-gray-900">3 max</span>
                </div>
                <div className="flex items-center justify-between text-sm">
                  <span className="text-gray-600">Refresh Token</span>
                  <span className="font-semibold text-gray-900">7 days</span>
                </div>
              </div>

              <div className="mb-4">
                <div className="text-xs text-gray-600 mb-1">Compliance Score</div>
                <div className="w-full bg-orange-200 rounded-full h-2">
                  <div className="bg-orange-600 h-2 rounded-full" style={{ width: "85%" }}></div>
                </div>
              </div>

              <div className="flex items-center gap-2 mb-4">
                <div className="flex items-center gap-1 text-xs">
                  <svg className="w-3 h-3 text-yellow-600" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-11a1 1 0 10-2 0v3.586L7.707 9.293a1 1 0 00-1.414 1.414l3 3a1 1 0 001.414 0l3-3a1 1 0 00-1.414-1.414L11 10.586V7z" clipRule="evenodd" />
                  </svg>
                  <span className="text-yellow-700 font-medium">ANSI 2</span>
                </div>
                <div className="flex items-center gap-1 text-xs">
                  <svg className="w-3 h-3 text-green-600" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                  </svg>
                  <span className="text-green-700 font-medium">ISO 27001</span>
                </div>
              </div>

              <button className="w-full px-4 py-2.5 bg-orange-600 text-white rounded-lg hover:bg-orange-700 font-medium">
                Configure
              </button>
            </div>
          </div>

          {/* Additional Policy Controls */}
          <div>
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold text-gray-900">Additional Policy Controls</h3>
              <button className="text-sm text-blue-600 hover:text-blue-700 flex items-center gap-1">
                + Add Policy
              </button>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="bg-white border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow">
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-10 h-10 bg-cyan-100 rounded-lg flex items-center justify-center">
                    <UserCheck className="w-5 h-5 text-cyan-600" />
                  </div>
                  <div className="flex-1">
                    <h4 className="font-semibold text-gray-900">Account Lockout Policy</h4>
                    <p className="text-xs text-gray-500">Define thresholds for failed login attempts and lockout duration</p>
                  </div>
                </div>
                <div className="text-xs bg-gray-100 text-gray-600 px-2 py-1 rounded inline-block">
                  Not Configured
                </div>
              </div>

              <div className="bg-white border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow">
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-10 h-10 bg-pink-100 rounded-lg flex items-center justify-center">
                    <Eye className="w-5 h-5 text-pink-600" />
                  </div>
                  <div className="flex-1">
                    <h4 className="font-semibold text-gray-900">Biometric Policy</h4>
                    <p className="text-xs text-gray-500">Configure biometric authentication options and fallbacks</p>
                  </div>
                </div>
                <div className="text-xs bg-gray-100 text-gray-600 px-2 py-1 rounded inline-block">
                  Not Configured
                </div>
              </div>

              <div className="bg-white border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow">
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-10 h-10 bg-teal-100 rounded-lg flex items-center justify-center">
                    <Shield className="w-5 h-5 text-teal-600" />
                  </div>
                  <div className="flex-1">
                    <h4 className="font-semibold text-gray-900">IP Whitelist Policy</h4>
                    <p className="text-xs text-gray-500">Restrict access to trusted IP addresses and networks</p>
                  </div>
                </div>
                <div className="text-xs bg-gray-100 text-gray-600 px-2 py-1 rounded inline-block">
                  Not Configured
                </div>
              </div>

              <div className="bg-white border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow">
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-10 h-10 bg-yellow-100 rounded-lg flex items-center justify-center">
                    <MapPin className="w-5 h-5 text-yellow-600" />
                  </div>
                  <div className="flex-1">
                    <h4 className="font-semibold text-gray-900">Geo-Location Policy</h4>
                    <p className="text-xs text-gray-500">Control access based on geographic location and travel patterns</p>
                  </div>
                </div>
                <div className="text-xs bg-gray-100 text-gray-600 px-2 py-1 rounded inline-block">
                  Not Configured
                </div>
              </div>
            </div>
          </div>

          {/* Recent Policy Changes */}
          <div className="mt-8">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Recent Policy Changes</h3>
            <div className="bg-white border border-gray-200 rounded-lg divide-y">
              <div className="p-4 flex items-center gap-4">
                <div className="w-8 h-8 bg-purple-100 rounded-lg flex items-center justify-center">
                  <Lock className="w-4 h-4 text-purple-600" />
                </div>
                <div className="flex-1">
                  <h4 className="font-semibold text-gray-900 text-sm">Password Policy Updated</h4>
                  <p className="text-xs text-gray-500">Minimum password length increased from 10 to 12 characters</p>
                </div>
                <div className="text-right">
                  <p className="text-xs text-gray-500">2 hours ago</p>
                  <div className="flex items-center gap-1 text-xs">
                    <img
                      src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=20&h=20&fit=crop"
                      alt="User"
                      className="w-4 h-4 rounded-full"
                    />
                    <span className="text-gray-600">by Michael Chen</span>
                  </div>
                </div>
              </div>

              <div className="p-4 flex items-center gap-4">
                <div className="w-8 h-8 bg-blue-100 rounded-lg flex items-center justify-center">
                  <Smartphone className="w-4 h-4 text-blue-600" />
                </div>
                <div className="flex-1">
                  <h4 className="font-semibold text-gray-900 text-sm">MFA Policy Enforcement Extended</h4>
                  <p className="text-xs text-gray-500">Grace period extended to 7 days for new user onboarding</p>
                </div>
                <div className="text-right">
                  <p className="text-xs text-gray-500">1 day ago</p>
                  <div className="flex items-center gap-1 text-xs">
                    <img
                      src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=20&h=20&fit=crop"
                      alt="User"
                      className="w-4 h-4 rounded-full"
                    />
                    <span className="text-gray-600">by Sarah Williams</span>
                  </div>
                </div>
              </div>

              <div className="p-4 flex items-center gap-4">
                <div className="w-8 h-8 bg-orange-100 rounded-lg flex items-center justify-center">
                  <Clock className="w-4 h-4 text-orange-600" />
                </div>
                <div className="flex-1">
                  <h4 className="font-semibold text-gray-900 text-sm">Session Policy Review Scheduled</h4>
                  <p className="text-xs text-gray-500">Quarterly review flagged for compliance optimization</p>
                </div>
                <div className="text-right">
                  <p className="text-xs text-gray-500">3 days ago</p>
                  <div className="flex items-center gap-1 text-xs">
                    <div className="w-4 h-4 bg-gray-300 rounded-full flex items-center justify-center text-[8px] text-gray-600">
                      SA
                    </div>
                    <span className="text-gray-600">by System Automation</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

const CheckCircle = ({ className }: { className?: string }) => (
  <svg className={className} fill="currentColor" viewBox="0 0 20 20">
    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
  </svg>
);
