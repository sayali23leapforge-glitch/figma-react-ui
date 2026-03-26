import { Upload, FileText, CheckCircle, AlertCircle, Trash2, Download, Plus } from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "../../components/ui/avatar";

export function DocumentUpload() {
  const employees = [
    {
      name: "Sarah Johnson",
      role: "Software Engineer",
      status: "New Hire",
      id: "EMP001",
      avatar: "https://i.pravatar.cc/150?img=5",
      badge: "bg-green-100 text-green-700",
    },
    {
      name: "Alex Rodriguez",
      role: "Product Manager",
      status: "Pending",
      id: "EMP002",
      avatar: "https://i.pravatar.cc/150?img=7",
      badge: "bg-yellow-100 text-yellow-700",
    },
    {
      name: "Emily Chen",
      role: "UX Designer",
      status: "Starting Soon",
      id: "EMP003",
      avatar: "https://i.pravatar.cc/150?img=9",
      badge: "bg-blue-100 text-blue-700",
    },
  ];

  const documentCategories = [
    { icon: "🆔", name: "Identity", description: "ID, Passport, etc.", color: "bg-blue-50 border-blue-200" },
    { icon: "❤️", name: "Medical", description: "Health Records", color: "bg-red-50 border-red-200" },
    { icon: "🎓", name: "Education", description: "Certificates, Degrees", color: "bg-green-50 border-green-200" },
    { icon: "⚖️", name: "Legal", description: "Contracts, Forms", color: "bg-yellow-50 border-yellow-200" },
    { icon: "💼", name: "Experience", description: "Work History", color: "bg-purple-50 border-purple-200" },
    { icon: "📂", name: "Other", description: "Miscellaneous", color: "bg-gray-50 border-gray-200" },
  ];

  const uploadedDocuments = [
    {
      filename: "passport_sarah_johnson.pdf",
      size: "2.3 MB",
      category: "Identity",
      status: "Verified",
      uploaded: "5 min ago",
      statusColor: "bg-green-100 text-green-700",
      icon: "📄",
    },
    {
      filename: "resume_sarah_johnson.docx",
      size: "1.8 MB",
      category: "Experience",
      status: "Pending Review",
      uploaded: "10 min ago",
      statusColor: "bg-yellow-100 text-yellow-700",
      icon: "📄",
    },
  ];

  return (
    <div className="p-6">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Document Upload</h1>
          <nav className="flex items-center gap-2 text-sm text-gray-500 mt-2">
            <span>Home</span>
            <span>/</span>
            <span>Onboarding</span>
            <span>/</span>
            <span className="text-gray-900">Document Upload</span>
          </nav>
        </div>
      </div>

      {/* Info Banner */}
      <div className="bg-green-50 border border-green-200 rounded-xl p-6 mb-8">
        <div className="flex items-start gap-4">
          <div className="w-12 h-12 bg-green-500 rounded-lg flex items-center justify-center text-white flex-shrink-0">
            <Upload className="w-6 h-6" />
          </div>
          <div className="flex-1">
            <h2 className="font-bold text-gray-900 mb-1">Document Upload Center</h2>
            <p className="text-sm text-gray-700 mb-3">Upload and manage onboarding documents for new employees</p>
            <div className="flex items-center gap-2">
              <span className="text-xs text-gray-600 bg-white px-3 py-1 rounded-full">
                ℹ️ Max 10MB per file
              </span>
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Select Employee */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <h2 className="font-bold text-gray-900 mb-2">Select Employee</h2>
          <p className="text-sm text-gray-600 mb-4">Choose employee for document upload</p>

          <div className="mb-4">
            <input
              type="text"
              placeholder="Search employees..."
              className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm"
            />
          </div>

          <div className="space-y-3">
            {employees.map((employee) => (
              <div
                key={employee.id}
                className="p-4 border border-gray-200 rounded-lg hover:border-blue-500 cursor-pointer"
              >
                <div className="flex items-center gap-3 mb-2">
                  <Avatar>
                    <AvatarImage src={employee.avatar} />
                    <AvatarFallback>{employee.name[0]}</AvatarFallback>
                  </Avatar>
                  <div className="flex-1">
                    <p className="font-medium text-gray-900">{employee.name}</p>
                    <p className="text-sm text-gray-600">{employee.role}</p>
                  </div>
                  <div className="w-6 h-6 rounded-full border-2 border-blue-500 bg-blue-500 flex items-center justify-center">
                    <CheckCircle className="w-4 h-4 text-white" />
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <span className={`px-2 py-0.5 rounded text-xs font-medium ${employee.badge}`}>
                    {employee.status}
                  </span>
                  <span className="text-xs text-gray-500">ID: {employee.id}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Document Upload */}
        <div className="lg:col-span-2 space-y-6">
          {/* Upload Section */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <h2 className="font-bold text-gray-900 mb-2">Document Upload</h2>
            <p className="text-sm text-gray-600 mb-6">Upload required onboarding documents</p>

            {/* Document Categories */}
            <div className="mb-6">
              <h3 className="font-medium text-gray-900 mb-4">Document Categories</h3>
              <div className="grid grid-cols-3 gap-4">
                {documentCategories.map((category) => (
                  <div
                    key={category.name}
                    className={`${category.color} border rounded-lg p-4 cursor-pointer hover:shadow-md transition-shadow`}
                  >
                    <div className="text-3xl mb-2">{category.icon}</div>
                    <p className="font-medium text-gray-900 text-sm mb-1">{category.name}</p>
                    <p className="text-xs text-gray-600">{category.description}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Upload Area */}
            <div className="border-2 border-dashed border-gray-300 rounded-xl p-12 text-center bg-gray-50 hover:border-blue-500 transition-colors cursor-pointer">
              <div className="w-16 h-16 bg-gray-200 rounded-full flex items-center justify-center mx-auto mb-4">
                <Upload className="w-8 h-8 text-gray-400" />
              </div>
              <h3 className="font-medium text-gray-900 mb-2">Drop files here or click to upload</h3>
              <p className="text-sm text-gray-600 mb-4">
                Support for PDF, DOC, DOCX, JPG, PNG files up to 10MB
              </p>
              <button className="px-6 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 flex items-center gap-2 mx-auto">
                <Plus className="w-4 h-4" />
                Choose Files
              </button>
            </div>

            {/* Uploaded Documents */}
            <div className="mt-8">
              <h3 className="font-medium text-gray-900 mb-4">Uploaded Documents</h3>
              <div className="space-y-3">
                {uploadedDocuments.map((doc, i) => (
                  <div
                    key={i}
                    className="flex items-center gap-4 p-4 bg-gray-50 border border-gray-200 rounded-lg"
                  >
                    <div className="w-10 h-10 bg-red-100 rounded-lg flex items-center justify-center text-xl">
                      {doc.icon}
                    </div>
                    <div className="flex-1">
                      <p className="font-medium text-gray-900 text-sm mb-1">{doc.filename}</p>
                      <div className="flex items-center gap-3 text-xs text-gray-600">
                        <span>{doc.size}</span>
                        <span>•</span>
                        <span>{doc.category}</span>
                        <span>•</span>
                        <span>Uploaded {doc.uploaded}</span>
                      </div>
                    </div>
                    <span className={`px-2 py-1 rounded text-xs font-medium ${doc.statusColor}`}>
                      {doc.status}
                    </span>
                    <button className="p-2 text-blue-600 hover:bg-blue-50 rounded">
                      <Download className="w-4 h-4" />
                    </button>
                    <button className="p-2 text-red-600 hover:bg-red-50 rounded">
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}