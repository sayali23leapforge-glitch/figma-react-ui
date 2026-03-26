import { useState } from "react";
import { Users, ChevronDown, ChevronRight, Mail, Phone, Building2, Search, Download, ZoomIn, ZoomOut } from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "../../components/ui/avatar";
import { Badge } from "../../components/ui/badge";
import { Button } from "../../components/ui/button";
import { Link } from "react-router";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../../components/ui/select";

export function OrganizationChart() {
  const [expandedDepts, setExpandedDepts] = useState<string[]>(["engineering", "sales"]);
  const [zoomLevel, setZoomLevel] = useState(100);

  const ceo = {
    id: "ceo-1",
    name: "Robert Anderson",
    title: "Chief Executive Officer",
    email: "robert.a@company.com",
    phone: "+1 (555) 100-0001",
    avatar: "https://i.pravatar.cc/150?img=15",
    department: "Executive",
  };

  const executiveTeam = [
    {
      id: "cto-1",
      name: "Michael Chen",
      title: "Chief Technology Officer",
      email: "michael.c@company.com",
      phone: "+1 (555) 100-0002",
      avatar: "https://i.pravatar.cc/150?img=8",
      department: "Engineering",
      deptId: "engineering",
      teamSize: 82,
      color: "bg-blue-500",
      teams: [
        {
          name: "Frontend Team",
          lead: "Sarah Johnson",
          avatar: "https://i.pravatar.cc/150?img=1",
          members: 24,
        },
        {
          name: "Backend Team",
          lead: "David Park",
          avatar: "https://i.pravatar.cc/150?img=16",
          members: 28,
        },
        {
          name: "DevOps Team",
          lead: "Alex Morgan",
          avatar: "https://i.pravatar.cc/150?img=11",
          members: 12,
        },
        {
          name: "QA Team",
          lead: "Emma Wilson",
          avatar: "https://i.pravatar.cc/150?img=17",
          members: 18,
        },
      ],
    },
    {
      id: "cso-1",
      name: "Jennifer Martinez",
      title: "Chief Sales Officer",
      email: "jennifer.m@company.com",
      phone: "+1 (555) 100-0003",
      avatar: "https://i.pravatar.cc/150?img=9",
      department: "Sales",
      deptId: "sales",
      teamSize: 45,
      color: "bg-green-500",
      teams: [
        {
          name: "Enterprise Sales",
          lead: "Lisa Chen",
          avatar: "https://i.pravatar.cc/150?img=5",
          members: 18,
        },
        {
          name: "SMB Sales",
          lead: "Tom Rodriguez",
          avatar: "https://i.pravatar.cc/150?img=18",
          members: 15,
        },
        {
          name: "Sales Operations",
          lead: "Kate Williams",
          avatar: "https://i.pravatar.cc/150?img=19",
          members: 12,
        },
      ],
    },
    {
      id: "cmo-1",
      name: "David Rodriguez",
      title: "Chief Marketing Officer",
      email: "david.r@company.com",
      phone: "+1 (555) 100-0004",
      avatar: "https://i.pravatar.cc/150?img=4",
      department: "Marketing",
      deptId: "marketing",
      teamSize: 35,
      color: "bg-yellow-500",
      teams: [
        {
          name: "Content Marketing",
          lead: "Sophie Turner",
          avatar: "https://i.pravatar.cc/150?img=20",
          members: 12,
        },
        {
          name: "Digital Marketing",
          lead: "Chris Anderson",
          avatar: "https://i.pravatar.cc/150?img=21",
          members: 15,
        },
        {
          name: "Brand & Creative",
          lead: "Maya Patel",
          avatar: "https://i.pravatar.cc/150?img=22",
          members: 8,
        },
      ],
    },
    {
      id: "cpo-1",
      name: "Amanda Taylor",
      title: "Chief Product Officer",
      email: "amanda.t@company.com",
      phone: "+1 (555) 100-0005",
      avatar: "https://i.pravatar.cc/150?img=23",
      department: "Product",
      deptId: "product",
      teamSize: 32,
      color: "bg-purple-500",
      teams: [
        {
          name: "Product Management",
          lead: "Mark Wilson",
          avatar: "https://i.pravatar.cc/150?img=2",
          members: 18,
        },
        {
          name: "Product Design",
          lead: "Emily Davis",
          avatar: "https://i.pravatar.cc/150?img=3",
          members: 14,
        },
      ],
    },
    {
      id: "chro-1",
      name: "Patricia Lee",
      title: "Chief Human Resources Officer",
      email: "patricia.l@company.com",
      phone: "+1 (555) 100-0006",
      avatar: "https://i.pravatar.cc/150?img=24",
      department: "HR & Admin",
      deptId: "hr",
      teamSize: 25,
      color: "bg-pink-500",
      teams: [
        {
          name: "Recruitment",
          lead: "James Wilson",
          avatar: "https://i.pravatar.cc/150?img=25",
          members: 8,
        },
        {
          name: "HR Operations",
          lead: "Rachel Green",
          avatar: "https://i.pravatar.cc/150?img=26",
          members: 10,
        },
        {
          name: "L&D",
          lead: "Oliver Brown",
          avatar: "https://i.pravatar.cc/150?img=27",
          members: 7,
        },
      ],
    },
  ];

  const toggleDepartment = (deptId: string) => {
    setExpandedDepts(prev =>
      prev.includes(deptId)
        ? prev.filter(id => id !== deptId)
        : [...prev, deptId]
    );
  };

  const handleZoomIn = () => setZoomLevel(prev => Math.min(prev + 10, 150));
  const handleZoomOut = () => setZoomLevel(prev => Math.max(prev - 10, 50));

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b border-gray-200 px-8 py-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Organization Chart</h1>
            <nav className="flex items-center gap-2 text-sm text-gray-500 mt-2">
              <Link to="/karnovate" className="hover:text-gray-700">Home</Link>
              <span>/</span>
              <span className="hover:text-gray-700">HRM</span>
              <span>/</span>
              <span className="text-gray-900">Organization</span>
            </nav>
          </div>
          <div className="flex gap-3">
            <div className="flex items-center gap-2 bg-gray-100 rounded-lg p-1">
              <Button variant="ghost" size="icon" onClick={handleZoomOut}>
                <ZoomOut className="w-4 h-4" />
              </Button>
              <span className="text-sm font-medium px-2">{zoomLevel}%</span>
              <Button variant="ghost" size="icon" onClick={handleZoomIn}>
                <ZoomIn className="w-4 h-4" />
              </Button>
            </div>
            <Select defaultValue="all">
              <SelectTrigger className="w-[180px]">
                <SelectValue placeholder="Department" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Departments</SelectItem>
                <SelectItem value="engineering">Engineering</SelectItem>
                <SelectItem value="sales">Sales</SelectItem>
                <SelectItem value="marketing">Marketing</SelectItem>
                <SelectItem value="product">Product</SelectItem>
                <SelectItem value="hr">HR & Admin</SelectItem>
              </SelectContent>
            </Select>
            <Button variant="outline">
              <Download className="w-4 h-4 mr-2" />
              Export
            </Button>
          </div>
        </div>
      </div>

      <div className="p-8">
        {/* Search Bar */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-4 mb-6">
          <div className="relative max-w-md">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
            <input
              type="text"
              placeholder="Search employees..."
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
            />
          </div>
        </div>

        {/* Organization Chart */}
        <div 
          className="overflow-x-auto pb-8"
          style={{ transform: `scale(${zoomLevel / 100})`, transformOrigin: 'top center', transition: 'transform 0.2s' }}
        >
          <div className="inline-flex flex-col items-center min-w-full">
            {/* CEO */}
            <div className="bg-white rounded-xl shadow-lg border-2 border-orange-500 p-6 mb-8 w-80">
              <div className="flex items-start gap-4">
                <Avatar className="w-16 h-16">
                  <AvatarImage src={ceo.avatar} />
                  <AvatarFallback>{ceo.name.charAt(0)}</AvatarFallback>
                </Avatar>
                <div className="flex-1">
                  <h3 className="font-bold text-gray-900 text-lg">{ceo.name}</h3>
                  <p className="text-sm text-orange-600 font-medium">{ceo.title}</p>
                  <div className="mt-3 space-y-1">
                    <div className="flex items-center gap-2 text-xs text-gray-600">
                      <Mail className="w-3 h-3" />
                      <span>{ceo.email}</span>
                    </div>
                    <div className="flex items-center gap-2 text-xs text-gray-600">
                      <Phone className="w-3 h-3" />
                      <span>{ceo.phone}</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Connector Line */}
            <div className="w-0.5 h-12 bg-gray-300" />

            {/* Executive Team */}
            <div className="relative">
              {/* Horizontal Line */}
              <div className="absolute top-0 left-0 right-0 h-0.5 bg-gray-300" />
              
              <div className="flex gap-8 pt-12">
                {executiveTeam.map((exec, index) => (
                  <div key={exec.id} className="relative">
                    {/* Vertical Connector */}
                    <div className="absolute -top-12 left-1/2 -translate-x-1/2 w-0.5 h-12 bg-gray-300" />
                    
                    {/* Executive Card */}
                    <div className="bg-white rounded-xl shadow-md border border-gray-200 p-5 w-72 mb-4">
                      <div className="flex items-start gap-3 mb-3">
                        <Avatar className="w-14 h-14">
                          <AvatarImage src={exec.avatar} />
                          <AvatarFallback>{exec.name.charAt(0)}</AvatarFallback>
                        </Avatar>
                        <div className="flex-1">
                          <h4 className="font-semibold text-gray-900">{exec.name}</h4>
                          <p className="text-xs text-gray-600 mb-1">{exec.title}</p>
                          <Badge className={`${exec.color} text-white text-xs`}>
                            {exec.department}
                          </Badge>
                        </div>
                      </div>
                      <div className="space-y-1 mb-3">
                        <div className="flex items-center gap-2 text-xs text-gray-600">
                          <Mail className="w-3 h-3" />
                          <span className="truncate">{exec.email}</span>
                        </div>
                        <div className="flex items-center gap-2 text-xs text-gray-600">
                          <Users className="w-3 h-3" />
                          <span>{exec.teamSize} team members</span>
                        </div>
                      </div>
                      <button
                        onClick={() => toggleDepartment(exec.deptId)}
                        className="w-full flex items-center justify-center gap-2 text-sm text-orange-600 hover:text-orange-700 font-medium"
                      >
                        {expandedDepts.includes(exec.deptId) ? (
                          <>
                            <ChevronDown className="w-4 h-4" />
                            Hide Teams
                          </>
                        ) : (
                          <>
                            <ChevronRight className="w-4 h-4" />
                            Show Teams
                          </>
                        )}
                      </button>
                    </div>

                    {/* Department Teams */}
                    {expandedDepts.includes(exec.deptId) && exec.teams && (
                      <div className="relative">
                        {/* Connector Line */}
                        <div className="absolute -top-4 left-1/2 -translate-x-1/2 w-0.5 h-8 bg-gray-300" />
                        
                        <div className="relative pt-4">
                          {/* Horizontal Line for Teams */}
                          {exec.teams.length > 1 && (
                            <div className="absolute top-4 left-0 right-0 h-0.5 bg-gray-300" />
                          )}
                          
                          <div className="flex gap-4 pt-8">
                            {exec.teams.map((team, teamIndex) => (
                              <div key={teamIndex} className="relative">
                                {/* Vertical Connector */}
                                <div className="absolute -top-8 left-1/2 -translate-x-1/2 w-0.5 h-8 bg-gray-300" />
                                
                                {/* Team Card */}
                                <div className="bg-gray-50 rounded-lg border border-gray-200 p-3 w-56">
                                  <div className="flex items-center gap-2 mb-2">
                                    <Avatar className="w-8 h-8">
                                      <AvatarImage src={team.avatar} />
                                      <AvatarFallback>{team.lead.charAt(0)}</AvatarFallback>
                                    </Avatar>
                                    <div className="flex-1">
                                      <h5 className="text-sm font-medium text-gray-900">{team.name}</h5>
                                      <p className="text-xs text-gray-600">{team.lead}</p>
                                    </div>
                                  </div>
                                  <div className="flex items-center gap-1 text-xs text-gray-600">
                                    <Users className="w-3 h-3" />
                                    <span>{team.members} members</span>
                                  </div>
                                </div>
                              </div>
                            ))}
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Department Summary */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 mt-8">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">Department Overview</h2>
          <div className="grid grid-cols-5 gap-4">
            {executiveTeam.map((dept) => (
              <div key={dept.id} className="border border-gray-200 rounded-lg p-4 text-center">
                <div className={`w-12 h-12 ${dept.color} rounded-full mx-auto mb-3 flex items-center justify-center`}>
                  <Building2 className="w-6 h-6 text-white" />
                </div>
                <h3 className="font-semibold text-gray-900 mb-1">{dept.department}</h3>
                <p className="text-2xl font-bold text-gray-900 mb-1">{dept.teamSize}</p>
                <p className="text-xs text-gray-600">Employees</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
