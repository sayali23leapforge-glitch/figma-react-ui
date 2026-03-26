import { CheckCircle, Download, ExternalLink } from "lucide-react";

export function CandidateApplication() {
  const skills = {
    frontend: ["React", "TypeScript", "JavaScript (ES6+)", "Next.js", "Redux", "HTML/CSS3"],
    tools: ["Git", "Webpack", "Jest", "Cypress", "Tailwind CSS", "Figma"],
    other: ["Agile/Scrum", "Team Leadership", "Code Review", "Performance Optimization", "Accessibility (WCAG)"],
  };

  return (
    <div className="p-6">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Candidate Application</h1>
          <nav className="flex items-center gap-2 text-sm text-gray-500 mt-1">
            <span className="text-blue-600">Home</span>
            <span>/</span>
            <span className="text-blue-600">Recruitment</span>
            <span>/</span>
            <span className="text-blue-600">Senior Frontend Developer</span>
            <span>/</span>
            <span className="text-gray-900">Application</span>
          </nav>
        </div>
        <button className="px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600">+ New Application</button>
      </div>

      {/* Success Banner */}
      <div className="bg-green-50 border border-green-200 rounded-lg p-4 mb-6">
        <div className="flex items-center gap-3">
          <CheckCircle className="w-6 h-6 text-green-600" />
          <div>
            <p className="font-bold text-gray-900">Application Received</p>
            <p className="text-sm text-gray-600">New candidate application has been submitted for the Senior Frontend Developer position.</p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4 mb-6">
        <div className="bg-blue-50 border border-blue-200 rounded-lg p-3 flex items-center gap-2">
          <span className="text-blue-600">📅</span>
          <div className="text-sm">
            <span className="font-medium">Applied:</span> <span className="text-gray-700">January 20, 2024</span>
          </div>
        </div>
        <div className="bg-purple-50 border border-purple-200 rounded-lg p-3 flex items-center gap-2">
          <span className="text-purple-600">🆔</span>
          <div className="text-sm">
            <span className="font-medium">APP-2024-087</span>
          </div>
        </div>
        <div className="bg-green-50 border border-green-200 rounded-lg p-3 flex items-center gap-2">
          <span className="text-green-600">⏰</span>
          <div className="text-sm">
            <span className="font-medium">Time:</span> <span className="text-gray-700">2:40 PM EST</span>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-3 gap-6">
        {/* Candidate Profile */}
        <div className="col-span-2 space-y-6">
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <div className="flex items-start justify-between mb-6">
              <div className="flex items-center gap-4">
                <div className="w-20 h-20 bg-gray-200 rounded-lg overflow-hidden">
                  <img src="https://i.pravatar.cc/150?img=7" alt="Candidate" className="w-full h-full object-cover" />
                </div>
                <div>
                  <h2 className="text-xl font-bold text-gray-900">Alex Thompson</h2>
                  <p className="text-gray-600">Senior Frontend Developer</p>
                  <div className="flex items-center gap-3 mt-2 text-sm text-gray-600">
                    <span>✉️ alex.thompson@email.com</span>
                    <span>📱 +1 (555) 123-4567</span>
                    <span>📍 San Francisco, CA</span>
                    <span>💼 7+ years experience</span>
                  </div>
                </div>
              </div>
              <span className="px-3 py-1 bg-blue-500 text-white rounded font-medium">Match Score: 92%</span>
            </div>

            <div className="grid grid-cols-4 gap-4 mb-6">
              <div className="bg-blue-50 border border-blue-200 rounded-lg p-3 text-center">
                <span className="text-2xl">🎓</span>
                <p className="font-medium text-gray-900 mt-1 text-sm">Education</p>
                <p className="text-xs text-gray-600">BS Computer Science</p>
                <p className="text-xs text-gray-500">Stanford University</p>
              </div>
              <div className="bg-purple-50 border border-purple-200 rounded-lg p-3 text-center">
                <span className="text-2xl">🎯</span>
                <p className="font-medium text-gray-900 mt-1 text-sm">Skills Match</p>
                <p className="text-xs text-gray-600">11 of 12</p>
                <p className="text-xs text-gray-500">Required skills</p>
              </div>
              <div className="bg-green-50 border border-green-200 rounded-lg p-3 text-center">
                <span className="text-2xl">💰</span>
                <p className="font-medium text-gray-900 mt-1 text-sm">Salary Expectation</p>
                <p className="text-xs text-gray-600">$95,000</p>
                <p className="text-xs text-gray-500">Within range</p>
              </div>
              <div className="bg-orange-50 border border-orange-200 rounded-lg p-3 text-center">
                <span className="text-2xl">📅</span>
                <p className="font-medium text-gray-900 mt-1 text-sm">Availability</p>
                <p className="text-xs text-gray-600">2 Weeks</p>
                <p className="text-xs text-gray-500">Notice period</p>
              </div>
            </div>

            {/* Professional Summary */}
            <div className="mb-6">
              <h3 className="font-bold text-gray-900 mb-3">Professional Summary</h3>
              <p className="text-gray-700 text-sm leading-relaxed">
                Passionate and results-driven Senior Frontend Developer with 7+ years of experience building scalable, high-performance
                web applications in React, TypeScript, and modern JavaScript frameworks. Proven track record of leading
                development teams, mentoring junior developers, and delivering exceptional user experiences. Strong focus on code
                quality, performance optimization, and accessibility standards.
              </p>
            </div>

            {/* Work Experience */}
            <div className="mb-6">
              <h3 className="font-bold text-gray-900 mb-4">Work Experience</h3>
              <div className="space-y-4">
                <div className="border-l-4 border-blue-500 pl-4">
                  <div className="flex items-start justify-between mb-2">
                    <div>
                      <h4 className="font-bold text-gray-900">Senior Frontend Developer</h4>
                      <p className="text-sm text-gray-600">TechVision Solutions, San Francisco</p>
                    </div>
                    <span className="text-sm text-gray-500">2020 - Present</span>
                  </div>
                  <ul className="space-y-1 text-sm text-gray-700">
                    <li>• Led development of customer-facing React applications serving 100K+ users</li>
                    <li>• Mentored team of 4 developers and conducted code reviews</li>
                    <li>• Implemented comprehensive testing strategy increasing code coverage to 85%</li>
                    <li>• Modernized codebase, reducing load times by 40%</li>
                  </ul>
                </div>

                <div className="border-l-4 border-green-500 pl-4">
                  <div className="flex items-start justify-between mb-2">
                    <div>
                      <h4 className="font-bold text-gray-900">Frontend Developer</h4>
                      <p className="text-sm text-gray-600">Digital Innovations Inc., San Jose</p>
                    </div>
                    <span className="text-sm text-gray-500">2018 - 2020</span>
                  </div>
                  <ul className="space-y-1 text-sm text-gray-700">
                    <li>• Developed responsive web applications using React and Redux</li>
                    <li>• Collaborated with UX designers to implement pixel-perfect designs</li>
                    <li>• Integrated RESTful APIs and implemented state management patterns</li>
                  </ul>
                </div>

                <div className="border-l-4 border-purple-500 pl-4">
                  <div className="flex items-start justify-between mb-2">
                    <div>
                      <h4 className="font-bold text-gray-900">Junior Frontend Developer</h4>
                      <p className="text-sm text-gray-600">StartupHub, Mountain View</p>
                    </div>
                    <span className="text-sm text-gray-500">2017 - 2018</span>
                  </div>
                  <ul className="space-y-1 text-sm text-gray-700">
                    <li>• Built reusable UI components using React and Material-UI</li>
                    <li>• Participated in agile development process and stand-ups</li>
                  </ul>
                </div>
              </div>
            </div>

            {/* Technical Skills */}
            <div>
              <h3 className="font-bold text-gray-900 mb-4">Technical Skills</h3>
              <div className="space-y-3">
                <div>
                  <p className="text-sm font-medium text-gray-700 mb-2">Frontend Technologies:</p>
                  <div className="flex flex-wrap gap-2">
                    {skills.frontend.map((skill, i) => (
                      <span key={i} className="px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-xs font-medium">{skill}</span>
                    ))}
                  </div>
                </div>
                <div>
                  <p className="text-sm font-medium text-gray-700 mb-2">Tools & Frameworks:</p>
                  <div className="flex flex-wrap gap-2">
                    {skills.tools.map((skill, i) => (
                      <span key={i} className="px-3 py-1 bg-purple-100 text-purple-700 rounded-full text-xs font-medium">{skill}</span>
                    ))}
                  </div>
                </div>
                <div>
                  <p className="text-sm font-medium text-gray-700 mb-2">Other Skills:</p>
                  <div className="flex flex-wrap gap-2">
                    {skills.other.map((skill, i) => (
                      <span key={i} className="px-3 py-1 bg-green-100 text-green-700 rounded-full text-xs font-medium">{skill}</span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Attachments */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <h3 className="font-bold text-gray-900 mb-4">Attachments</h3>
            <div className="grid grid-cols-2 gap-4">
              <div className="flex items-center gap-3 p-4 bg-red-50 border border-red-200 rounded-lg">
                <div className="w-12 h-12 bg-red-100 rounded flex items-center justify-center">
                  <span className="text-red-600 font-bold text-sm">PDF</span>
                </div>
                <div className="flex-1">
                  <p className="font-medium text-gray-900 text-sm">Resume_AlexThompson.pdf</p>
                  <p className="text-xs text-gray-600">340 KB</p>
                </div>
                <button className="p-2 hover:bg-red-100 rounded">
                  <Download className="w-4 h-4 text-red-600" />
                </button>
              </div>

              <div className="flex items-center gap-3 p-4 bg-blue-50 border border-blue-200 rounded-lg">
                <div className="w-12 h-12 bg-blue-100 rounded flex items-center justify-center">
                  <span className="text-blue-600 font-bold text-sm">DOC</span>
                </div>
                <div className="flex-1">
                  <p className="font-medium text-gray-900 text-sm">CoverLetter_AlexThompson.docx</p>
                  <p className="text-xs text-gray-600">128 KB</p>
                </div>
                <button className="p-2 hover:bg-blue-100 rounded">
                  <Download className="w-4 h-4 text-blue-600" />
                </button>
              </div>

              <div className="flex items-center gap-3 p-4 bg-purple-50 border border-purple-200 rounded-lg">
                <div className="w-12 h-12 bg-purple-100 rounded flex items-center justify-center">
                  <span className="text-purple-600 text-xl">🌐</span>
                </div>
                <div className="flex-1">
                  <p className="font-medium text-gray-900 text-sm">Portfolio Website</p>
                  <p className="text-xs text-gray-600">alexthompson.dev</p>
                </div>
                <button className="p-2 hover:bg-purple-100 rounded">
                  <ExternalLink className="w-4 h-4 text-purple-600" />
                </button>
              </div>

              <div className="flex items-center gap-3 p-4 bg-gray-900 border border-gray-700 rounded-lg">
                <div className="w-12 h-12 bg-gray-700 rounded flex items-center justify-center">
                  <span className="text-white text-xl">💻</span>
                </div>
                <div className="flex-1">
                  <p className="font-medium text-white text-sm">GitHub Profile</p>
                  <p className="text-xs text-gray-400">github.com/alexthompson</p>
                </div>
                <button className="p-2 hover:bg-gray-700 rounded">
                  <ExternalLink className="w-4 h-4 text-white" />
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Actions Sidebar */}
        <div className="space-y-6">
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <h3 className="font-bold text-gray-900 mb-4">Application Actions</h3>
            <div className="space-y-2">
              <button className="w-full px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600">👁️ Move to Screening</button>
              <button className="w-full px-4 py-2 bg-green-500 text-white rounded-lg hover:bg-green-600">📅 Schedule Interview</button>
              <button className="w-full px-4 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600">✗ Reject</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
