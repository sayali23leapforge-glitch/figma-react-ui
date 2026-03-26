import { useState } from "react";
import { CheckCircle, Zap, Filter, Play, Save, ArrowLeft, Clock, TrendingUp } from "lucide-react";

type Step = 1 | 2 | 3 | 4 | 5 | 6;

export function AutomationBuilder() {
  const [currentStep, setCurrentStep] = useState<Step>(1);
  const [ruleName, setRuleName] = useState("VIP Customer Priority Handling");

  const steps = [
    { number: 1, title: "Create Rule", icon: CheckCircle, completed: true },
    { number: 2, title: "Select Trigger", icon: CheckCircle, completed: currentStep > 2 },
    { number: 3, title: "Add Conditions", icon: Filter, completed: currentStep > 3 },
    { number: 4, title: "Define Actions", icon: Play, completed: currentStep > 4 },
    { number: 5, title: "Preview Execution", icon: TrendingUp, completed: currentStep > 5 },
    { number: 6, title: "Activate", icon: Zap, completed: false },
  ];

  return (
    <div className="p-6">
      <div className="mb-6">
        <h1 className="text-3xl font-bold text-gray-900">Automation Builder</h1>
        <p className="text-gray-500">Create automated workflows for ticket management</p>
      </div>

      {/* Progress Steps */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 mb-8">
        <div className="flex items-center justify-between">
          {steps.map((step, index) => (
            <div key={step.number} className="flex items-center flex-1">
              <div className="flex flex-col items-center">
                <div 
                  className={`w-10 h-10 rounded-full flex items-center justify-center transition-all ${
                    step.completed ? "bg-green-500" :
                    currentStep === step.number ? "bg-blue-500" :
                    "bg-gray-200"
                  }`}
                >
                  <step.icon className={`w-5 h-5 ${
                    step.completed || currentStep === step.number ? "text-white" : "text-gray-400"
                  }`} />
                </div>
                <div className="text-center mt-2">
                  <p className={`text-xs font-medium ${
                    currentStep === step.number ? "text-blue-600" :
                    step.completed ? "text-green-600" :
                    "text-gray-400"
                  }`}>
                    {step.title}
                  </p>
                </div>
              </div>
              {index < steps.length - 1 && (
                <div className={`flex-1 h-1 mx-4 rounded ${
                  step.completed ? "bg-green-500" : "bg-gray-200"
                }`} />
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Step Content */}
      {currentStep === 1 && (
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-8">
          <div className="bg-green-50 border border-green-200 rounded-xl p-6 mb-6">
            <div className="flex items-center gap-3">
              <CheckCircle className="w-6 h-6 text-green-500" />
              <div>
                <h3 className="font-bold text-gray-900">Rule Ready for Activation</h3>
                <p className="text-sm text-gray-600">Your automation rule has been configured and tested successfully</p>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-3 gap-6 mb-6">
            <div>
              <p className="text-sm text-gray-600 mb-2">Trigger</p>
              <p className="font-medium text-gray-900">Ticket Created</p>
            </div>
            <div>
              <p className="text-sm text-gray-600 mb-2">Conditions</p>
              <p className="font-medium text-gray-900">2 conditions</p>
            </div>
            <div>
              <p className="text-sm text-gray-600 mb-2">Actions</p>
              <p className="font-medium text-gray-900">3 actions</p>
            </div>
          </div>

          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Rule Name
              </label>
              <input
                type="text"
                value={ruleName}
                onChange={(e) => setRuleName(e.target.value)}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
              <p className="text-xs text-gray-500 mt-1">Give your rule a descriptive name for easy identification</p>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Activation Mode
              </label>
              <div className="space-y-3">
                <label className="flex items-start gap-3 p-4 border border-gray-300 rounded-lg hover:border-blue-500 cursor-pointer">
                  <input
                    type="radio"
                    name="activation"
                    defaultChecked
                    className="mt-1"
                  />
                  <div>
                    <p className="font-medium text-gray-900">Activate Immediately</p>
                    <p className="text-sm text-gray-600">Rule will start working right after activation</p>
                  </div>
                </label>
                <label className="flex items-start gap-3 p-4 border border-gray-300 rounded-lg hover:border-blue-500 cursor-pointer">
                  <input
                    type="radio"
                    name="activation"
                    className="mt-1"
                  />
                  <div>
                    <p className="font-medium text-gray-900">Schedule Activation</p>
                    <p className="text-sm text-gray-600">Set a specific date and time to activate</p>
                  </div>
                </label>
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Notifications
              </label>
              <div className="space-y-2">
                <label className="flex items-center gap-2">
                  <input type="checkbox" defaultChecked className="rounded" />
                  <span className="text-sm text-gray-700">Email notifications when rule is triggered</span>
                </label>
                <label className="flex items-center gap-2">
                  <input type="checkbox" className="rounded" />
                  <span className="text-sm text-gray-700">Slack notifications for rule execution</span>
                </label>
                <label className="flex items-center gap-2">
                  <input type="checkbox" defaultChecked className="rounded" />
                  <span className="text-sm text-gray-700">Daily summary reports</span>
                </label>
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Rule Priority
              </label>
              <select className="w-full px-4 py-2 border border-gray-300 rounded-lg">
                <option>High Priority</option>
                <option>Medium Priority</option>
                <option>Low Priority</option>
              </select>
              <p className="text-xs text-gray-500 mt-1">High priority rules are executed first when multiple rules match</p>
            </div>
          </div>
        </div>
      )}

      {currentStep === 2 && (
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-8">
          <div className="bg-blue-50 border border-blue-200 rounded-xl p-6 mb-6">
            <h3 className="font-bold text-gray-900 mb-2">Selected Trigger: Ticket Created</h3>
            <p className="text-sm text-gray-600">This rule will run when a new ticket is submitted</p>
          </div>

          <h3 className="text-lg font-bold text-gray-900 mb-4">Available Triggers</h3>
          <div className="grid grid-cols-2 gap-4">
            {["Ticket Created", "Status Changed", "Assigned to Agent", "Customer Reply", "SLA Warning", "Ticket Resolved"].map((trigger) => (
              <button
                key={trigger}
                className="p-4 border-2 border-blue-500 rounded-lg text-left hover:bg-blue-50 bg-blue-50"
              >
                <p className="font-medium text-gray-900">{trigger}</p>
                <p className="text-sm text-gray-600 mt-1">Trigger when {trigger.toLowerCase()}</p>
              </button>
            ))}
          </div>
        </div>
      )}

      {currentStep === 3 && (
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-8">
          <h3 className="text-lg font-bold text-gray-900 mb-4">Add Conditions</h3>
          <p className="text-sm text-gray-600 mb-6">Define when this automation rule should run</p>

          <div className="mb-6">
            <label className="block text-sm font-medium text-gray-700 mb-3">Condition Logic</label>
            <div className="flex gap-4">
              <label className="flex items-center gap-2">
                <input type="radio" name="logic" defaultChecked />
                <span className="text-sm">ALL conditions must be met</span>
              </label>
              <label className="flex items-center gap-2">
                <input type="radio" name="logic" />
                <span className="text-sm">ANY condition can be met</span>
              </label>
            </div>
          </div>

          <div className="space-y-4 mb-6">
            <div className="p-4 border border-gray-300 rounded-lg">
              <div className="grid grid-cols-3 gap-4">
                <select className="px-3 py-2 border border-gray-300 rounded">
                  <option>Customer Type</option>
                </select>
                <select className="px-3 py-2 border border-gray-300 rounded">
                  <option>is</option>
                </select>
                <input type="text" value="VIP" className="px-3 py-2 border border-gray-300 rounded" />
              </div>
            </div>

            <div className="p-4 border border-gray-300 rounded-lg">
              <div className="grid grid-cols-3 gap-4">
                <select className="px-3 py-2 border border-gray-300 rounded">
                  <option>Priority</option>
                </select>
                <select className="px-3 py-2 border border-gray-300 rounded">
                  <option>is</option>
                </select>
                <select className="px-3 py-2 border border-gray-300 rounded">
                  <option>High</option>
                </select>
              </div>
            </div>
          </div>

          <button className="text-blue-600 text-sm font-medium hover:text-blue-700">
            + Add Another Condition
          </button>
        </div>
      )}

      {/* Navigation Buttons */}
      <div className="flex items-center justify-between mt-8">
        <button
          onClick={() => currentStep > 1 && setCurrentStep((currentStep - 1) as Step)}
          className="flex items-center gap-2 px-4 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50 disabled:opacity-50"
          disabled={currentStep === 1}
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Preview
        </button>

        <div className="flex gap-3">
          <button className="flex items-center gap-2 px-4 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50">
            <Save className="w-4 h-4" />
            Save as Draft
          </button>
          <button 
            onClick={() => currentStep < 6 && setCurrentStep((currentStep + 1) as Step)}
            className="px-6 py-2 bg-green-500 text-white rounded-lg font-medium hover:bg-green-600 flex items-center gap-2"
          >
            {currentStep === 1 ? (
              <>
                <Zap className="w-4 h-4" />
                Activate Rule
              </>
            ) : (
              "Continue"
            )}
          </button>
        </div>
      </div>

      {/* Performance Estimates */}
      {currentStep === 1 && (
        <div className="mt-8 bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <h3 className="font-bold text-gray-900 mb-4">Performance Estimates</h3>
          <div className="grid grid-cols-3 gap-6">
            <div className="text-center">
              <Clock className="w-8 h-8 text-blue-500 mx-auto mb-2" />
              <p className="text-2xl font-bold text-blue-600">&lt; 2 seconds</p>
              <p className="text-sm text-gray-600">Execution Speed</p>
              <p className="text-xs text-gray-500">Average processing time</p>
            </div>
            <div className="text-center">
              <TrendingUp className="w-8 h-8 text-green-500 mx-auto mb-2" />
              <p className="text-2xl font-bold text-green-600">15-20</p>
              <p className="text-sm text-gray-600">Expected Matches</p>
              <p className="text-xs text-gray-500">Tickets per day estimated</p>
            </div>
            <div className="text-center">
              <Zap className="w-8 h-8 text-purple-500 mx-auto mb-2" />
              <p className="text-2xl font-bold text-purple-600">2.5 hours</p>
              <p className="text-sm text-gray-600">Time Saved</p>
              <p className="text-xs text-gray-500">Per day automated</p>
            </div>
          </div>

          <div className="mt-6 bg-yellow-50 border border-yellow-200 rounded-lg p-4">
            <div className="flex gap-2">
              <div className="text-yellow-600">⚠️</div>
              <div>
                <p className="font-medium text-gray-900 text-sm">Important Notice</p>
                <p className="text-xs text-gray-600 mt-1">
                  This rule will automatically process matching tickets. Make sure to monitor its performance and adjust as needed. 
                  You can pause or modify the rule at any time from the Automation Builder.
                </p>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
