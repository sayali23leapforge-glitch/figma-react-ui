import { Search, Download, List, Grid, Plus } from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "../../components/ui/avatar";

export function EmployeeDirectoryGrid() {
  const employees = [
    { name: "John Smith", role: "Senior Software Engineer", dept: "Engineering", email: "john.smith@karnovate.com", phone: "+1 (555) 123-4567", location: "San Francisco, CA", empId: "EMP001", joined: "Jan 15, 2020", dob: "March 12, 1985", avatar: "https://i.pravatar.cc/150?img=7" },
    { name: "Lisa Chen", role: "Marketing Manager", dept: "Marketing", email: "lisa.chen@karnovate.com", phone: "+1 (555) 234-5678", location: "New York, NY", empId: "EMP002", joined: "Feb 20, 2019", dob: "July 8, 1988", avatar: "https://i.pravatar.cc/150?img=5" },
    { name: "David Park", role: "Sales Director", dept: "Sales", email: "david.park@karnovate.com", phone: "+1 (555) 345-6789", location: "Chicago, IL", empId: "EMP003", joined: "May 10, 2018", dob: "Nov 21, 1982", avatar: "https://i.pravatar.cc/150?img=11" },
    { name: "Maria Garcia", role: "Product Designer", dept: "Design", email: "maria.garcia@karnovate.com", phone: "+1 (555) 456-7890", location: "Austin, TX", empId: "EMP004", joined: "Aug 5, 2021", dob: "Apr 18, 1990", avatar: "https://i.pravatar.cc/150?img=9" },
    { name: "Tom Anderson", role: "Finance Manager", dept: "Finance", email: "tom.anderson@karnovate.com", phone: "+1 (555) 567-9801", location: "Boston, MA", empId: "EMP005", joined: "Dec 3, 2017", dob: "Sep 14, 1984", avatar: "https://i.pravatar.cc/150?img=12" },
    { name: "Sarah Johnson", role: "HR Specialist", dept: "Human Resources", email: "sarah.johnson@karnovate.com", phone: "+1 (555) 678-9012", location: "Seattle, WA", empId: "EMP006", joined: "Mar 22, 2020", dob: "Jan 30, 1992", avatar: "https://i.pravatar.cc/150?img=13" },
    { name: "James Wilson", role: "DevOps Engineer", dept: "Engineering", email: "james.wilson@karnovate.com", phone: "+1 (555) 789-0123", location: "Denver, CO", empId: "EMP007", joined: "Jun 15, 2019", dob: "Feb 5, 1987", avatar: "https://i.pravatar.cc/150?img=15" },
    { name: "Emma Davis", role: "Content Strategist", dept: "Marketing", email: "emma.davis@karnovate.com", phone: "+1 (555) 890-1234", location: "Portland, OR", empId: "EMP008", joined: "Oct 12, 2021", dob: "May 20, 1993", avatar: "https://i.pravatar.cc/150?img=14" },
  ];

  return (
    <div className="p-6">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Employee Directory</h1>
          <nav className="flex items-center gap-2 text-sm text-gray-500 mt-2">
            <span className="text-blue-600">Home</span>
            <span>/</span>
            <span className="text-blue-600">HRM</span>
            <span>/</span>
            <span className="text-gray-900">Employee Directory</span>
          </nav>
        </div>
        <div className="flex items-center gap-3">
          <button className="w-10 h-10 bg-red-100 rounded-full flex items-center justify-center relative">
            <span className="text-lg">🔔</span>
            <span className="absolute top-0 right-0 w-5 h-5 bg-red-500 text-white text-xs rounded-full flex items-center justify-center">1</span>
          </button>
          <button className="px-4 py-2 bg-orange-500 text-white rounded-lg hover:bg-orange-600 flex items-center gap-2">
            <Plus className="w-4 h-4" />
            New Employee
          </button>
        </div>
      </div>

      {/* Filters and Actions */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-4 mb-6">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3 flex-1">
            <div className="relative flex-1 max-w-md">
              <input
                type="text"
                placeholder="Search employees..."
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
              <Search className="w-4 h-4 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
            </div>
            <select className="px-4 py-2 border border-gray-300 rounded-lg">
              <option>All Departments</option>
              <option>Engineering</option>
              <option>Sales</option>
              <option>Marketing</option>
              <option>Design</option>
            </select>
            <select className="px-4 py-2 border border-gray-300 rounded-lg">
              <option>All Roles</option>
              <option>Manager</option>
              <option>Engineer</option>
              <option>Designer</option>
            </select>
          </div>
          <div className="flex items-center gap-2">
            <button className="px-3 py-2 border border-gray-300 rounded-lg text-sm flex items-center gap-1 hover:bg-gray-50">
              <Download className="w-4 h-4" />
              Export
            </button>
            <div className="flex border border-gray-300 rounded-lg overflow-hidden">
              <button className="p-2 bg-blue-500 text-white">
                <Grid className="w-4 h-4" />
              </button>
              <button className="p-2 hover:bg-gray-100">
                <List className="w-4 h-4 text-gray-600" />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-6 gap-4 mb-6">
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-4 text-center">
          <p className="text-3xl font-bold text-blue-600">247</p>
          <p className="text-sm text-gray-600">Total Employees</p>
        </div>
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-4 text-center">
          <p className="text-3xl font-bold text-green-600">42</p>
          <p className="text-sm text-gray-600">New Hires</p>
        </div>
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-4 text-center">
          <p className="text-3xl font-bold text-purple-600">15</p>
          <p className="text-sm text-gray-600">Managers</p>
        </div>
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-4 text-center">
          <p className="text-3xl font-bold text-orange-600">8</p>
          <p className="text-sm text-gray-600">Departments</p>
        </div>
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-4 text-center">
          <p className="text-3xl font-bold text-yellow-600">12</p>
          <p className="text-sm text-gray-600">On Leave</p>
        </div>
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-4 text-center">
          <p className="text-3xl font-bold text-red-600">3</p>
          <p className="text-sm text-gray-600">Remote</p>
        </div>
      </div>

      {/* Employee Grid */}
      <div className="grid grid-cols-4 gap-6">
        {employees.map((emp, i) => (
          <div key={i} className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 hover:shadow-md transition-shadow">
            <div className="text-center mb-4">
              <Avatar className="w-20 h-20 mx-auto mb-3">
                <AvatarImage src={emp.avatar} />
                <AvatarFallback>{emp.name[0]}</AvatarFallback>
              </Avatar>
              <h3 className="font-bold text-gray-900 mb-1">{emp.name}</h3>
              <p className="text-sm text-blue-600 mb-1">{emp.role}</p>
              <span className="px-2 py-1 bg-gray-100 text-gray-700 rounded text-xs">{emp.dept}</span>
            </div>

            <div className="space-y-2 mb-4 text-sm">
              <div className="flex items-center gap-2">
                <span className="text-gray-500">✉️</span>
                <span className="text-gray-700 truncate">{emp.email}</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-gray-500">📱</span>
                <span className="text-gray-700">{emp.phone}</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-gray-500">📍</span>
                <span className="text-gray-700">{emp.location}</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-gray-500">🆔</span>
                <span className="text-gray-700">{emp.empId}</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-gray-500">📅</span>
                <span className="text-gray-700">Joined: {emp.joined}</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-gray-500">🎂</span>
                <span className="text-gray-700">{emp.dob}</span>
              </div>
            </div>

            <div className="flex gap-2">
              <button className="flex-1 px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 text-sm font-medium">
                View Profile
              </button>
              <button className="p-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50">
                ⋮
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Pagination */}
      <div className="flex items-center justify-center gap-2 mt-8">
        <button className="px-3 py-1 border border-gray-300 rounded text-sm hover:bg-gray-50">&lt;</button>
        <button className="px-3 py-1 bg-blue-500 text-white rounded text-sm">1</button>
        <button className="px-3 py-1 border border-gray-300 rounded text-sm hover:bg-gray-50">2</button>
        <button className="px-3 py-1 border border-gray-300 rounded text-sm hover:bg-gray-50">3</button>
        <span className="px-3 py-1">...</span>
        <button className="px-3 py-1 border border-gray-300 rounded text-sm hover:bg-gray-50">31</button>
        <button className="px-3 py-1 border border-gray-300 rounded text-sm hover:bg-gray-50">&gt;</button>
      </div>

      <p className="text-center text-sm text-gray-600 mt-4">Showing 1-8 of 247 employees</p>
    </div>
  );
}
