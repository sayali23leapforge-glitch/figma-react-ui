import { Plus, X, Upload, Mail, Monitor, Users } from "lucide-react";

export function CreateOnboardingTask() {
  return (
    <div className="p-6">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Create Onboarding Task</h1>
          <nav className="flex items-center gap-2 text-sm text-gray-500 mt-2">
            <span>Home</span>
            <span>/</span>
            <span>Onboarding</span>
            <span>/</span>
            <span className="text-gray-900">New Task</span>
          </nav>
        </div>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-8 max-w-4xl mx-auto">
        <div className="bg-orange-50 border border-orange-200 rounded-xl p-6 mb-8">
          <div className="flex items-start gap-4">
            <div className="w-12 h-12 bg-orange-500 rounded-lg flex items-center justify-center flex-shrink-0">
              <Plus className="w-6 h-6 text-white" />
            </div>
            <div>
              <h2 className="font-bold text-gray-900 mb-1">New Onboarding Task</h2>
              <p className="text-sm text-gray-700">Create a new task for the onboarding process</p>
            </div>
          </div>
        </div>

        <form className="space-y-8">
          {/* Task Details */}
          <div>
            <h3 className="font-bold text-gray-900 mb-6">Task Details</h3>
            
            <div className="grid grid-cols-2 gap-6">
              <div className="col-span-2 md:col-span-1">
                <label className="block text-sm font-medium text-gray-700 mb-2">Task Name *</label>
                <input
                  type="text"
                  placeholder="Enter task name"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg"
                />
              </div>
              <div className="col-span-2 md:col-span-1">
                <label className="block text-sm font-medium text-gray-700 mb-2">Category *</label>
                <select className="w-full px-4 py-2 border border-gray-300 rounded-lg">
                  <option>Select category</option>
                  <option>Documentation</option>
                  <option>IT Setup</option>
                  <option>Training</option>
                  <option>Orientation</option>
                </select>
              </div>
              <div className="col-span-2">
                <label className="block text-sm font-medium text-gray-700 mb-2">Description</label>
                <textarea
                  rows={4}
                  placeholder="Describe the task requirements and objectives..."
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg resize-none"
                />
              </div>
            </div>
          </div>

          {/* Task Configuration */}
          <div className="border-t border-gray-200 pt-8">
            <div className="grid grid-cols-3 gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Priority Level</label>
                <select className="w-full px-4 py-2 border border-gray-300 rounded-lg">
                  <option>Medium</option>
                  <option>High</option>
                  <option>Low</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Estimated Duration</label>
                <input
                  type="text"
                  defaultValue="30 minutes"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Task Type</label>
                <select className="w-full px-4 py-2 border border-gray-300 rounded-lg">
                  <option>Manual</option>
                  <option>Automated</option>
                  <option>Hybrid</option>
                </select>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-6 mt-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Assigned To</label>
                <select className="w-full px-4 py-2 border border-gray-300 rounded-lg">
                  <option>Select assignee</option>
                  <option>HR Team</option>
                  <option>IT Department</option>
                  <option>Manager</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Department</label>
                <select className="w-full px-4 py-2 border border-gray-300 rounded-lg">
                  <option>All Departments</option>
                  <option>Engineering</option>
                  <option>Product</option>
                  <option>Design</option>
                </select>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-6 mt-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Trigger Timing</label>
                <select className="w-full px-4 py-2 border border-gray-300 rounded-lg">
                  <option>Day 1 (First Day)</option>
                  <option>Day 3</option>
                  <option>Week 1</option>
                  <option>Week 2</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Depends On</label>
                <select className="w-full px-4 py-2 border border-gray-300 rounded-lg">
                  <option>No Dependencies</option>
                  <option>Previous Task</option>
                  <option>Manager Approval</option>
                </select>
              </div>
            </div>
          </div>

          {/* Resources & Links */}
          <div className="border-t border-gray-200 pt-8">
            <h3 className="font-bold text-gray-900 mb-4">Resources & Links</h3>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Resource URL (optional)</label>
              <input
                type="url"
                placeholder="Resource URL (optional)"
                className="w-full px-4 py-2 border border-gray-300 rounded-lg"
              />
            </div>

            <div className="mt-6 border-2 border-dashed border-gray-300 rounded-lg p-8">
              <div className="text-center">
                <Upload className="w-12 h-12 text-gray-400 mx-auto mb-3" />
                <p className="text-sm text-gray-600 mb-1">Drag and drop files here, or <button className="text-blue-600">browse</button></p>
                <p className="text-xs text-gray-500">PNG, DOC, PDF (up to 10MB)</p>
              </div>
            </div>
          </div>

          {/* Notification Settings */}
          <div className="border-t border-gray-200 pt-8">
            <h3 className="font-bold text-gray-900 mb-4">Notification Settings</h3>
            
            <div className="space-y-3">
              <label className="flex items-start gap-3">
                <input type="checkbox" defaultChecked className="mt-1 rounded" />
                <div>
                  <p className="font-medium text-gray-900">Send email notification to assignee</p>
                  <p className="text-sm text-gray-600">Notify the assigned person when task is created</p>
                </div>
              </label>
              <label className="flex items-start gap-3">
                <input type="checkbox" className="mt-1 rounded" />
                <div>
                  <p className="font-medium text-gray-900">Send reminder 1 day before due date</p>
                  <p className="text-sm text-gray-600">Automated reminder notification</p>
                </div>
              </label>
              <label className="flex items-start gap-3">
                <input type="checkbox" defaultChecked className="mt-1 rounded" />
                <div>
                  <p className="font-medium text-gray-900">Notify manager on task completion</p>
                  <p className="text-sm text-gray-600">Alert manager when employee completes this task</p>
                </div>
              </label>
            </div>
          </div>

          {/* Quick Templates */}
          <div className="border-t border-gray-200 pt-8">
            <h3 className="font-bold text-gray-900 mb-4">Quick Templates</h3>
            <p className="text-sm text-gray-600 mb-4">Use these pre-built templates to create common onboarding tasks</p>
            
            <div className="grid grid-cols-3 gap-4">
              <div className="border border-gray-200 rounded-lg p-4 hover:border-blue-500 cursor-pointer">
                <Mail className="w-8 h-8 text-blue-600 mb-3" />
                <p className="font-medium text-gray-900 mb-1">Welcome Email</p>
                <p className="text-xs text-gray-600">Automated welcome email with company information</p>
              </div>
              <div className="border border-gray-200 rounded-lg p-4 hover:border-blue-500 cursor-pointer">
                <Monitor className="w-8 h-8 text-green-600 mb-3" />
                <p className="font-medium text-gray-900 mb-1">IT Setup</p>
                <p className="text-xs text-gray-600">Hardware allocation and system access setup</p>
              </div>
              <div className="border border-gray-200 rounded-lg p-4 hover:border-blue-500 cursor-pointer">
                <Users className="w-8 h-8 text-purple-600 mb-3" />
                <p className="font-medium text-gray-900 mb-1">Team Meet</p>
                <p className="text-xs text-gray-600">Introduction meeting with team members</p>
              </div>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex items-center gap-3 pt-6">
            <button type="submit" className="px-6 py-2 bg-orange-500 text-white rounded-lg hover:bg-orange-600 flex items-center gap-2">
              <Plus className="w-4 h-4" />
              Create Task
            </button>
            <button type="button" className="px-6 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 flex items-center gap-2">
              <Plus className="w-4 h-4" />
              Save & Add Another
            </button>
            <button type="button" className="px-6 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 flex items-center gap-2">
              <X className="w-4 h-4" />
              Cancel
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
