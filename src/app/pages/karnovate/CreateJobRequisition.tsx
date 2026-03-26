import { Save, X, Calendar } from "lucide-react";

export function CreateJobRequisition() {
  return (
    <div className="p-6">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Create Job Requisition</h1>
          <nav className="flex items-center gap-2 text-sm text-gray-500 mt-2">
            <span>Home</span>
            <span>/</span>
            <span>Recruitment</span>
            <span>/</span>
            <span className="text-gray-900">New Requisition</span>
          </nav>
        </div>
        <button className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50">
          <X className="w-4 h-4 inline mr-2" />
          Save Draft
        </button>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-8 max-w-4xl mx-auto">
        <form className="space-y-8">
          {/* Basic Information */}
          <div>
            <h2 className="text-lg font-bold text-gray-900 mb-6">Basic Information</h2>
            <div className="grid grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Job Title *</label>
                <input
                  type="text"
                  placeholder="e.g., Senior Frontend Engineer"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Department *</label>
                <select className="w-full px-4 py-2 border border-gray-300 rounded-lg">
                  <option>Select Department</option>
                  <option>Engineering</option>
                  <option>Product</option>
                  <option>Design</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Employment Type *</label>
                <select className="w-full px-4 py-2 border border-gray-300 rounded-lg">
                  <option>Full-time</option>
                  <option>Part-time</option>
                  <option>Contract</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Location *</label>
                <input
                  type="text"
                  placeholder="Remote"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Experience Level *</label>
                <select className="w-full px-4 py-2 border border-gray-300 rounded-lg">
                  <option>Entry Level 0-2 years</option>
                  <option>Mid Level 3-5 years</option>
                  <option>Senior Level 6-8 years</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Reporting Manager *</label>
                <select className="w-full px-4 py-2 border border-gray-300 rounded-lg">
                  <option>Select Manager</option>
                  <option>John Smith - Engineering Director</option>
                </select>
              </div>
            </div>
          </div>

          {/* Job Description */}
          <div className="border-t border-gray-200 pt-8">
            <h2 className="text-lg font-bold text-gray-900 mb-6">Job Description</h2>
            
            <div className="space-y-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Job Summary *</label>
                <textarea
                  rows={3}
                  placeholder="Provide a brief overview of the role and its purpose..."
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg resize-none"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Key Responsibilities *</label>
                <textarea
                  rows={5}
                  placeholder="List the main responsibilities and duties..."
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg resize-none"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Required Qualifications *</label>
                <textarea
                  rows={4}
                  placeholder="Education, experience, certifications needed..."
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg resize-none"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Preferred Qualifications</label>
                <textarea
                  rows={3}
                  placeholder="Nice-to-have qualifications and skills..."
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg resize-none"
                />
              </div>
            </div>
          </div>

          {/* Compensation & Benefits */}
          <div className="border-t border-gray-200 pt-8">
            <h2 className="text-lg font-bold text-gray-900 mb-6">Compensation & Benefits</h2>
            
            <div className="grid grid-cols-3 gap-6 mb-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Salary Range *</label>
                <div className="flex items-center gap-2">
                  <input
                    type="text"
                    placeholder="Min salary"
                    className="flex-1 px-4 py-2 border border-gray-300 rounded-lg"
                  />
                  <span className="text-gray-500">-</span>
                  <input
                    type="text"
                    placeholder="Max salary"
                    className="flex-1 px-4 py-2 border border-gray-300 rounded-lg"
                  />
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Currency</label>
                <select className="w-full px-4 py-2 border border-gray-300 rounded-lg">
                  <option>USD</option>
                  <option>EUR</option>
                  <option>GBP</option>
                </select>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-6">
              <div>
                <p className="text-sm font-medium text-gray-700 mb-3">Benefits Package *</p>
                <div className="space-y-2">
                  <label className="flex items-center gap-2">
                    <input type="checkbox" className="rounded" />
                    <span className="text-sm">Health Insurance</span>
                  </label>
                  <label className="flex items-center gap-2">
                    <input type="checkbox" className="rounded" />
                    <span className="text-sm">401(k) Match</span>
                  </label>
                  <label className="flex items-center gap-2">
                    <input type="checkbox" className="rounded" />
                    <span className="text-sm">Paid Time Off</span>
                  </label>
                  <label className="flex items-center gap-2">
                    <input type="checkbox" className="rounded" />
                    <span className="text-sm">Dental Insurance</span>
                  </label>
                </div>
              </div>

              <div>
                <p className="text-sm font-medium text-gray-700 mb-3">Additional Perks</p>
                <div className="space-y-2">
                  <label className="flex items-center gap-2">
                    <input type="checkbox" className="rounded" />
                    <span className="text-sm">Flexible Schedule</span>
                  </label>
                  <label className="flex items-center gap-2">
                    <input type="checkbox" className="rounded" />
                    <span className="text-sm">Vision Insurance</span>
                  </label>
                  <label className="flex items-center gap-2">
                    <input type="checkbox" className="rounded" />
                    <span className="text-sm">Professional Development</span>
                  </label>
                  <label className="flex items-center gap-2">
                    <input type="checkbox" className="rounded" />
                    <span className="text-sm">Stock Options</span>
                  </label>
                </div>
              </div>
            </div>
          </div>

          {/* Hiring Process */}
          <div className="border-t border-gray-200 pt-8">
            <h2 className="text-lg font-bold text-gray-900 mb-6">Hiring Process</h2>
            
            <div className="grid grid-cols-2 gap-6 mb-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Number of Positions *</label>
                <input
                  type="number"
                  defaultValue="1"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Priority Level *</label>
                <select className="w-full px-4 py-2 border border-gray-300 rounded-lg">
                  <option>High</option>
                  <option>Medium</option>
                  <option>Low</option>
                </select>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Target Start Date</label>
                <input
                  type="date"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Application Deadline</label>
                <input
                  type="date"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg"
                />
              </div>
            </div>

            <div className="mt-6">
              <p className="text-sm font-medium text-gray-700 mb-3">Interview Process</p>
              <div className="space-y-2">
                <label className="flex items-center gap-2">
                  <input type="checkbox" defaultChecked className="rounded" />
                  <span className="text-sm">Initial Video Screening</span>
                </label>
                <label className="flex items-center gap-2">
                  <input type="checkbox" defaultChecked className="rounded" />
                  <span className="text-sm">Technical Assessment</span>
                </label>
                <label className="flex items-center gap-2">
                  <input type="checkbox" defaultChecked className="rounded" />
                  <span className="text-sm">Panel Interview</span>
                </label>
                <label className="flex items-center gap-2">
                  <input type="checkbox" className="rounded" />
                  <span className="text-sm">Reference Check</span>
                </label>
              </div>
            </div>
          </div>

          {/* Additional Information */}
          <div className="border-t border-gray-200 pt-8">
            <h2 className="text-lg font-bold text-gray-900 mb-6">Additional Information</h2>
            
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Special Requirements</label>
                <textarea
                  rows={3}
                  placeholder="e.g., travel requirements, background checks, security clearance, etc."
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg resize-none"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Instructions</label>
                <textarea
                  rows={2}
                  placeholder="Enter notes for HR (team or hiring managers..."
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg resize-none"
                />
              </div>

              <div className="space-y-2">
                <label className="flex items-center gap-2">
                  <input type="checkbox" className="rounded" />
                  <span className="text-sm">This position requires background check</span>
                </label>
                <label className="flex items-center gap-2">
                  <input type="checkbox" className="rounded" />
                  <span className="text-sm">Post this job on public job boards</span>
                </label>
                <label className="flex items-center gap-2">
                  <input type="checkbox" className="rounded" />
                  <span className="text-sm">Post this job on internal job boards</span>
                </label>
              </div>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="border-t border-gray-200 pt-8 flex items-center justify-between">
            <button type="button" className="px-6 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50">
              Cancel
            </button>
            <div className="flex gap-3">
              <button type="button" className="px-6 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50">
                Save as Draft
              </button>
              <button type="submit" className="px-6 py-2 bg-orange-500 text-white rounded-lg hover:bg-orange-600">
                Submit for Approval
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}
