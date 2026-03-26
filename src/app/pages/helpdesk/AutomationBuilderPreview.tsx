import { Play, Clock, CheckCircle, TrendingUp } from "lucide-react";

export function AutomationBuilderPreview() {
  return (
    <div className="p-6">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Automation Builder</h1>
          <nav className="flex items-center gap-2 text-sm text-gray-500 mt-1">
            <span className="text-blue-600">Home</span>
            <span>/</span>
            <span className="text-blue-600">Automation</span>
            <span>/</span>
            <span className="text-gray-900">Builder</span>
          </nav>
        </div>
        <button className="px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600">💾 Save Rule</button>
      </div>

      {/* Progress Steps */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 mb-6">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-green-500 rounded-full flex items-center justify-center text-white">✓</div>
            <div>
              <p className="font-medium text-gray-900">Create Rule</p>
            </div>
          </div>

          <div className="flex-1 h-0.5 bg-green-500 mx-4"></div>

          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-green-500 rounded-full flex items-center justify-center text-white">✓</div>
            <div>
              <p className="font-medium text-gray-900">Select Trigger</p>
            </div>
          </div>

          <div className="flex-1 h-0.5 bg-green-500 mx-4"></div>

          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-green-500 rounded-full flex items-center justify-center text-white">✓</div>
            <div>
              <p className="font-medium text-gray-900">Add Conditions</p>
            </div>
          </div>

          <div className="flex-1 h-0.5 bg-green-500 mx-4"></div>

          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-green-500 rounded-full flex items-center justify-center text-white">✓</div>
            <div>
              <p className="font-medium text-gray-900">Define Actions</p>
            </div>
          </div>

          <div className="flex-1 h-0.5 bg-blue-500 mx-4"></div>

          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-blue-500 rounded-full flex items-center justify-center text-white">5</div>
            <div>
              <p className="font-medium text-blue-600">Preview Execution</p>
            </div>
          </div>

          <div className="flex-1 h-0.5 bg-gray-200 mx-4"></div>

          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-gray-200 rounded-full flex items-center justify-center text-gray-500">6</div>
            <div>
              <p className="font-medium text-gray-500">Activate Rule</p>
            </div>
          </div>
        </div>
      </div>

      {/* Preview Rule Execution */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 mb-6">
        <div className="flex items-center gap-3 mb-6">
          <Play className="w-6 h-6 text-blue-600" />
          <div>
            <h2 className="text-lg font-bold text-gray-900">Preview Rule Execution</h2>
            <p className="text-sm text-gray-600">Review how your automation rule will work</p>
          </div>
        </div>

        {/* Rule Summary */}
        <div className="bg-gray-50 rounded-lg p-4 mb-6">
          <h3 className="font-bold text-gray-900 mb-3">Rule Summary</h3>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <p className="text-sm text-gray-600 mb-1">Rule Name</p>
              <p className="font-medium text-gray-900">Auto-assign High Priority Tickets</p>
            </div>
            <div>
              <p className="text-sm text-gray-600 mb-1">Status</p>
              <span className="px-2 py-1 bg-yellow-100 text-yellow-700 rounded text-xs font-medium">⚫ Draft</span>
            </div>
          </div>
        </div>

        {/* Execution Flow */}
        <div className="mb-6">
          <h3 className="font-bold text-gray-900 mb-4">Execution Flow</h3>

          <div className="space-y-4">
            <div className="flex items-start gap-4">
              <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center flex-shrink-0">
                <span className="text-blue-600 text-lg">⚡</span>
              </div>
              <div className="flex-1 bg-blue-50 border border-blue-200 rounded-lg p-4">
                <p className="font-bold text-gray-900 mb-1">Trigger</p>
                <p className="text-sm text-gray-700">When a new ticket is created</p>
              </div>
            </div>

            <div className="flex justify-center">
              <div className="w-0.5 h-8 bg-gray-300"></div>
            </div>

            <div className="flex items-start gap-4">
              <div className="w-10 h-10 bg-orange-100 rounded-full flex items-center justify-center flex-shrink-0">
                <span className="text-orange-600 text-lg">⚙️</span>
              </div>
              <div className="flex-1 bg-orange-50 border border-orange-200 rounded-lg p-4">
                <p className="font-bold text-gray-900 mb-2">Conditions</p>
                <ul className="space-y-1 text-sm text-gray-700">
                  <li>• Priority equals "High"</li>
                  <li>• Category equals "Technical Issue"</li>
                  <li>• Customer tier equals "Premium"</li>
                </ul>
              </div>
            </div>

            <div className="flex justify-center">
              <div className="w-0.5 h-8 bg-gray-300"></div>
            </div>

            <div className="flex items-start gap-4">
              <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center flex-shrink-0">
                <span className="text-green-600 text-lg">✓</span>
              </div>
              <div className="flex-1 bg-green-50 border border-green-200 rounded-lg p-4">
                <p className="font-bold text-gray-900 mb-2">Actions</p>
                <ul className="space-y-1 text-sm text-gray-700">
                  <li>• Assign to Alex Morgan</li>
                  <li>• Set priority to "Urgent"</li>
                  <li>• Send notification to customer</li>
                  <li>• Add tag "auto-assigned"</li>
                </ul>
              </div>
            </div>
          </div>
        </div>

        {/* Test Simulation */}
        <div className="border-t border-gray-200 pt-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-bold text-gray-900">Test Simulation</h3>
            <button className="px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 flex items-center gap-2">
              ▶ Run Test
            </button>
          </div>
          <p className="text-sm text-gray-600 mb-4">See how your rule would handle sample tickets</p>

          <div className="grid grid-cols-2 gap-6">
            <div className="bg-gray-50 rounded-lg p-4">
              <h4 className="font-bold text-gray-900 mb-3">Sample Ticket</h4>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-gray-600">ID:</span>
                  <span className="font-medium text-gray-900">#TKT-7246</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Subject:</span>
                  <span className="font-medium text-gray-900">Database Connection Error</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Priority:</span>
                  <span className="px-2 py-0.5 bg-red-100 text-red-700 rounded text-xs font-medium">High</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Category:</span>
                  <span className="font-medium text-gray-900">Technical Issue</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Customer:</span>
                  <span className="font-medium text-gray-900">Premium Tier</span>
                </div>
              </div>
            </div>

            <div className="bg-green-50 border border-green-200 rounded-lg p-4">
              <h4 className="font-bold text-gray-900 mb-3">Expected Result</h4>
              <div className="space-y-2 text-sm">
                <div className="flex items-center gap-2">
                  <CheckCircle className="w-4 h-4 text-green-600" />
                  <span className="text-green-700">Rule will be triggered</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle className="w-4 h-4 text-green-600" />
                  <span className="text-green-700">Conditions match</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle className="w-4 h-4 text-green-600" />
                  <span className="text-green-700">Actions will execute</span>
                </div>
              </div>
              <div className="mt-3 pt-3 border-t border-green-300">
                <p className="text-sm text-gray-700">Ticket will be auto-assigned to Alex Morgan with urgent priority</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Performance Metrics */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
        <h3 className="font-bold text-gray-900 mb-6">Performance Metrics</h3>

        <div className="grid grid-cols-4 gap-6">
          <div className="text-center">
            <div className="flex items-center justify-center gap-2 mb-2">
              <Clock className="w-5 h-5 text-blue-600" />
              <p className="text-sm text-gray-600">Execution Time</p>
            </div>
            <p className="text-2xl font-bold text-blue-600 mb-1">~2.3s</p>
            <p className="text-xs text-gray-500">Average processing</p>
          </div>

          <div className="text-center">
            <div className="flex items-center justify-center gap-2 mb-2">
              <TrendingUp className="w-5 h-5 text-green-600" />
              <p className="text-sm text-gray-600">Success Rate</p>
            </div>
            <p className="text-2xl font-bold text-green-600 mb-1">98.5%</p>
            <p className="text-xs text-gray-500">Estimated accuracy</p>
          </div>

          <div className="text-center">
            <div className="flex items-center justify-center gap-2 mb-2">
              <span className="text-lg">⚡</span>
              <p className="text-sm text-gray-600">Triggers/Day</p>
            </div>
            <p className="text-2xl font-bold text-orange-600 mb-1">~15</p>
            <p className="text-xs text-gray-500">Expected volume</p>
          </div>

          <div className="text-center">
            <div className="flex items-center justify-center gap-2 mb-2">
              <span className="text-lg">⏰</span>
              <p className="text-sm text-gray-600">Time Saved</p>
            </div>
            <p className="text-2xl font-bold text-purple-600 mb-1">2.5h</p>
            <p className="text-xs text-gray-500">Daily estimate</p>
          </div>
        </div>
      </div>

      {/* Action Buttons */}
      <div className="flex items-center justify-between mt-6">
        <button className="px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 flex items-center gap-2">
          ← Back to Actions
        </button>
        <div className="flex gap-3">
          <button className="px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 flex items-center gap-2">
            📝 Edit Rule
          </button>
          <button className="px-6 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 flex items-center gap-2">
            Continue to Activation →
          </button>
        </div>
      </div>
    </div>
  );
}
